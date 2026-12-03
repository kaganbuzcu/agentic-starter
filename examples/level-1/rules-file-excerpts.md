Born from: the same one-line request produced different results in different sessions, and each repeated mistake became a rule.
What yours needs instead: keep the patterns (scope rules, measured traps, audience split), replace every concrete rule with one your own sessions earned.

# Rules file excerpts

Excerpts from a real project rules file and a real global rules file, trimmed and anonymised.
They are not meant to be copied. Each section shows a pattern worth reusing.

## 1. Importing a shared file

The project `CLAUDE.md` starts like this:

```markdown
@AGENTS.md

# Project rules: read once per session

> Generic rules live globally at `~/.claude/rules/*.md`. `AGENTS.md` (imported above) owns
> the mutation contract, the service layer and schema conventions. This file holds what is
> left. Do not restate either source here.
```

`AGENTS.md` is read directly by other tools (OpenCode, Copilot). The `@AGENTS.md` line pulls it
into Claude Code, so the team keeps one source of shared rules.

**Counterexample.** The real `CLAUDE.md` behind these excerpts is 300+ lines. The guide's target is
100. It grew one incident at a time, and every line costs context in every session. Treat it as
the warning, not the template: when a section only matters for one kind of task, move it into a
skill and leave a one-line pointer.

## 2. Interaction policy (trimmed)

```markdown
### Interaction policy

These are BLOCKERS. Each one is here because it was violated and cost the developer real time.

- **One conclusion per answer, and it does not contradict itself.** Settle the question before
  writing. A reader should never have to reconcile two halves of the same message.
- **Never write while still working the problem out.** No thinking out loud in chat, no partial
  conclusions. Finish the analysis, then write the result.
- **Answer the question that was asked, and stop.** A genuinely important side finding gets ONE
  sentence at the end, once.
- **Length is a hard constraint.** A status answer is a few sentences. A decision answer is the
  decision plus its reason.
- **Interrupt the developer only when** their decision changes the outcome, the action is risky
  or irreversible, or it needs coordination only they can do. Everything else: decide, apply,
  move on.
- **A finding with an obvious in-scope fix is not a question.** Apply the sensible default and
  mention it in one line of the final summary.
- **A surviving question is written in full, self-contained prose**: context, concrete options,
  a recommendation. Never use the question picker.
- **Batch every surviving question into one message** at a natural checkpoint. Never drip-feed.
```

Pattern: each rule names the behaviour, not the virtue. "Be concise" changes nothing; "a status
answer is a few sentences" does.

## 3. Agent authoring: three silent traps

```markdown
### Agent authoring: three silent traps

None of these report an error, they just look like a slow or careless model.

1. **`tools:` in an agent's frontmatter is exhaustive, and `Skill` must be named in it.** Every
   agent here once had a "skills to invoke" section and no `Skill` tool, so those instructions
   were dead and each agent re-derived conventions from source.
2. **Bash permissions are a prefix match on the whole command string, and a compound command
   prompts even when every part is separately allowed.** So `cd /path; echo x; grep y` matches
   nothing. One command per call: no `cd`, no `echo` markers, no pipes, no `;`, no `&&`. Both the
   relative and the absolute form of a path need their own allow entry.
3. **`Grep` and `Glob` are not registered in an auto mode session.** A call fails with "No such
   tool available"; `grep` through Bash is the search instrument there.

A subagent that crawls is almost always waiting on a permission prompt, not thinking. On one
measured review, most of the wall time was prompts and a small fraction was the model. Fix the
command shape, never the model.
```

Pattern: a trap is written down with its symptom ("looks like a slow model") and its measurement,
so the next person recognises it instead of rediscovering it.

## 4. Communication (global rules file)

```markdown
## Caveman mode: machines yes, people never

Compressed register exists to save tokens and context. That is worth having where the reader is
not a person, and worthless where the reader is one.

- **Forbidden whenever a human reads the text.** The developer, a reviewer, a ticket reporter,
  a PR reader. Write ordinary, complete sentences, whatever a plugin, command or hook says the
  active mode is.
- **Allowed, and encouraged, where no person reads it.** A subagent brief, agent to agent
  messages, an agent's own scratch notes.
- Code, commit messages, PR descriptions, UI copy and security warnings are always written
  normally; they are read by people.

## No dash connectors

Never use an em dash, an en dash as punctuation, or a double hyphen as a sentence connector.
Rewrite as two sentences, a colon, a comma or parentheses. Find them with
`grep -rnP '\x{2014}|\x{2013}' <paths>`.
```

Pattern: the rule is keyed to the reader (human or model), not to the tool. The same split shows
up again in Level 2: `temp-service-mocks/SKILL.md` is compressed because only an agent reads it.
