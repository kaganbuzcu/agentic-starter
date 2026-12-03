Born from: pull requests that kept shipping the version their base branch already carried, because "bump the version" lived only in a rules file.
What yours needs instead: your own bump script, base branch name and the exact PR command your host uses.

# Version bump: skill, hook and script as one unit

One rule, three parts. Each part covers a gap the other two leave open.

| Part | File | What it does | What it cannot do alone |
|---|---|---|---|
| Skill | `SKILL.md` | Tells the agent the rule and the workflow: version is derived from commits, bump before every PR. | A skill is a request. The agent can skip it. |
| Hook | `require-version-bump.sh` | PreToolUse hook on Bash. When the command opens a PR, it runs the script in check mode and blocks (exit 2) if the version is stale. | It only checks. It does not know how to compute a version. |
| Script | `scripts/version-bump.mjs` (not included) | Computes the version. Used by the developer, by the agent, and by the hook. | It runs only when someone calls it. |

The skill explains, the hook enforces, the script is the single source of truth both of them call.
Because the hook's stderr is handed back to the agent, a block message that names the fix
("run `npm run version:bump`, commit, retry") turns a refusal into a self-correcting loop.

## The script, described rather than copied

1. Reads the Conventional Commits in `origin/main..HEAD`, never the base branch's own history.
2. Maps each type to a level (`feat` minor; `fix`, `refactor`, `perf` patch; `docs`, `chore`, `test` none).
3. A `!` after the type or a `BREAKING CHANGE:` footer means major (minor while the major is 0).
4. Takes the highest level, applies it to the version the base carries, writes `package.json`.
5. `--check` writes nothing and exits non-zero when `package.json` does not match the derived version.

## Wiring

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.claude/hooks/require-version-bump.sh" }
        ]
      }
    ]
  }
}
```

The hook binds only the agent. A developer typing the PR command in their own terminal is not
checked; if that matters, add the same `--check` call to CI. See `../two-gates/README.md`.
