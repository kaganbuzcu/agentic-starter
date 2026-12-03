Born from: an agent hook that stopped every bad push from the agent, while the same push typed by a person in their own terminal went straight through.
What yours needs instead: your own protected branch names, your own base branch, and your own decision about which cases are allow, ask or deny.

# Two gates: an agent hook binds the agent, a git hook binds everyone

A Claude Code `PreToolUse` hook runs only when the agent calls a tool. A developer typing
`git push` in a terminal never passes through it. A git hook (`.git/hooks/pre-push`, or a husky
`pre-push`) runs for every push from that clone, whoever typed it. Rules that must hold for humans
too need the second gate.

| | Agent hook (`.claude/hooks/git-flow-guard.mjs`) | Git hook (`.husky/pre-push`) |
|---|---|---|
| Binds | the agent only | the agent and the human terminal |
| Runs | before the command executes | after git resolved the refs, before objects are sent |
| Can | allow, ask the developer, deny, or fix and continue (rebase) | only verify and refuse |
| Feedback | stderr goes back to the model, so it can correct itself | stderr goes to whoever is pushing |

## The three decisions in the agent hook

Exit 0 allows. Exit 2 denies and hands stderr to the model. An "ask" decision printed on stdout
turns the call into a prompt the developer answers.

```js
function allow() {
  process.exit(0);
}

function ask(lines) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: lines.join("\n")
      }
    })
  );
  process.exit(0);
}

function block(lines) {
  process.stderr.write(`${lines.join("\n")}\n`);
  process.exit(2);
}
```

How the cases map, from the push guard:

- **deny**: pushing a tag, pushing straight to `main`, pushing mid-rebase, a stale branch that is
  already published (rewriting it needs a human).
- **ask**: committing directly on `main`, pushing from a detached HEAD, pushing a branch that is not
  the checked out one. The guard cannot decide these safely, so the developer does.
- **allow**: the branch already contains the latest `origin/main`, or the guard rebased an
  unpublished branch cleanly and says so in a note.

## Dispatch

```js
function main() {
  const command = readCommand();
  if (!command || !/\bgit\b/.test(command)) allow();

  for (const tokens of gitInvocations(command)) {
    const subcommand = readSubcommand(tokens);
    if (!subcommand) continue;
    if (subcommand.name === "push") guardPush(subcommand);
    if (subcommand.name === "commit" && PROTECTED_BRANCHES.has(currentBranch())) {
      ask(["Committing directly on a protected branch.", "Put the work on its own branch first."]);
    }
  }
  allow();
}
```

Anything that is not a git command is allowed immediately, so the hook stays cheap on every Bash call.

## The git hook side

git passes one `<local ref> <local sha> <remote ref> <remote sha>` line per pushed ref on stdin. A
non-zero exit aborts the push before anything is transferred.

```sh
while read -r local_ref local_sha remote_ref remote_sha; do
  case "$remote_ref" in
    refs/tags/*)
      echo "Push refused: tags are cut by the release flow, never pushed from a checkout." >&2
      exit 1
      ;;
    refs/heads/main | refs/heads/master)
      echo "Push refused: ${remote_ref#refs/heads/} is never pushed to directly. Open a pull request." >&2
      exit 1
      ;;
  esac
done
```

Order the checks cheapest first (ref names, then a fetch and ancestry check, then a full build last),
so a push that is going to be refused never pays for a build.

## Takeaway

Put a rule in the agent hook when you want the agent to get a precise, self-correcting refusal or
when "ask" is the right answer. Put it in the git hook as well when a human breaking it would cost
the same. Keep both messages saying the same thing.
