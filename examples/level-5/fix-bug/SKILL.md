---
name: fix-bug
description: Fix one bug end to end from a Jira key or a free-text report. Reproduce, find the root cause, fix, verify at the right cost tier, review, push and open the merge request, then take any migration to dev. Runs to completion without a confirmation gate. Jira stays read-only unless the developer asks for a fix report.
argument-hint: "<PROJ-1234 | free-text bug description>"
disable-model-invocation: true
---

<!--
Born from: an agent that kept asking "shall I proceed?" after every step, then fixed a guess instead of a reproduced bug.
What yours needs instead: replace every script, skill name, key pattern and branch rule below with the ones your repo actually has.
-->

You are fixing ONE bug, in this session. You are the orchestrator: you run the protocol and
dispatch specialists yourself.

**Input:** $ARGUMENTS

## Places this command stops. There is no other one.

The developer already decided to fix this bug by typing the command. Asking them to confirm it again
costs a round trip and buys nothing. Each stop below is a case where continuing produces wrong work.

1. No argument at all. There is no task.
2. The Jira key is not a `Bug` (Story, Task). Say what it is and stop; features go through `/intake`.
3. The report describes intended behaviour. Say what the code does, why it is deliberate, and stop.
4. Reproduction fails and the root cause cannot be pinned. Report attempts, eliminations and the
   remaining hypotheses. Never fix a guess.
5. The only fix is feature-sized (rewrites a component, changes a contract, moves a boundary). Ship
   the contained fix if one exists and hand the structural work to `/intake`.
6. A free-text report has two readings the code cannot settle (Step 1b bar). Run `grill-me` and wait.
7. Step 10 needs the VPN. Only the developer can switch it on, and the fix is already shipped.

## Step 0: Classify the input

| Shape | Example | Go to |
|---|---|---|
| Jira key | `PROJ-1234`, `proj-1234` | Step 1a |
| Free text | `the date filter on the orders list shifts one day back` | Step 1b |
| Empty | | Stop reason 1 |

A key is the project prefix plus digits and nothing else. A sentence that mentions a key in passing
is free text with a reference: read the referenced issue for context, treat the sentence as truth.

## Step 1a: Jira input

Read the issue through the Jira MCP. On ANY MCP failure fall back to the REST script
(`node .claude/skills/jira-access/jira-rest.mjs get-issue <KEY> --comments`), which reads the token
itself so it never appears in the transcript. Check the issue type first: not `Bug` is stop reason 2.

## Step 1b: Free-text input

A lookup, not an interview. Resolve from the code: the surface (route, handler, service), who can
reach it, which recent commits touched it (`git log -p --since=<date> -- <paths>`), and expected
versus actual in two sentences of your own. Missing details (browser, locale, theme) are derived or
assumed out loud, never asked.

Stop reason 6 applies only when ALL three hold:

1. You already read the routes, handlers and recent commits, and they support both readings.
2. The two fixes land in different files or push behaviour in opposite directions.
3. The wrong choice would not be obvious in the diff.

Otherwise fix the reading the code supports and name the alternative in the report. Never file a new
Jira issue from here.

## Step 2: State the reading, then keep going

One block, then Step 3 in the same turn:

```
Bug:      <expected versus actual, one sentence>
Surface:  <route / handler / service>
Size:     <one-liner | contained | structural>
Assuming: <what you derived rather than were told, only when there is any>
Leaving:  <what you are not doing and why, only when there is any>
```

If the reading is wrong the developer interrupts. That is faster than asking.

## Step 3: Branch

`git fetch origin main && git checkout -b bugfix/<slug> origin/main`, before the first edit,
including exploratory ones. Edits already in the tree: stash, branch, pop.

## Step 4: Reproduce, then root cause

Dispatch the `debugger` subagent with `systematic-debugging`. Order is fixed: reproduce, root cause,
fix. Use the cheapest instrument that shows the failure:

| Instrument | When |
|---|---|
| A failing unit test | Pure logic: schema, mapper, formatter. Preferred, it becomes the regression test. |
| A query against the local database | Migration, stored procedure, access policy. `./db/psql.sh` |
| A scratch script | A service or job with no UI. |
| The running dev server | Only when the failure lives in the rendered runtime. |

State the root cause in one sentence that names the mechanism before writing any fix. Cannot? Stop
reason 4.

## Step 5: Fix

The minimal correct change at the root cause. No cleanup, no adjacent refactor. Read the skill that
owns the surface instead of recalling it:

| Surface | Skill |
|---|---|
| API handler, error envelope | `api-conventions` |
| Service, schema, DTO | `service-layer` |
| Data access, policies | `data-access` |
| Form, table, dialog | `form-usage`, `table-usage`, `dialog-usage` |

Feature-sized after all? Stop reason 5: ship what is contained, name the rest for `/intake`.

## Step 6: Migration, only when the fix needs one

Skip when no `.sql` changed, and say so.

1. **Write** `db/migrations/<NNN>_<verb>_<entity>.sql`, `NNN` = highest existing number plus one,
   checked across open branches and worktrees too. Never edit a shipped migration; correct it with
   a new file.
2. **Replay** both ways: `./db/replay.sh --from <NNN>` (your state) and `./db/replay.sh --fresh`
   (an empty database). Passing only the first is not done.
3. **Classify**, because Step 10 branches on it:
   - *Additive*: only creates things. The running image ignores it, so it may land on dev early.
   - *Narrowing*: drops, renames or tightens something shipped. Waits until after deployment.

## Step 7: Verify at the tier the bug earns

- **Tier 0, always:** typecheck and lint clean, and the Step 4 reproduction now passes.
- **Tier 1:** a regression test whenever a test can reach the logic. Red first, then green.
- **Tier 2:** one targeted look at the running app, only for visual or runtime-only failures.
- **Tier 3:** the ONE existing end-to-end spec that covers the journey, never the whole suite.

Never reach Tier 2 or 3 without writing in the report why Tier 1 could not answer the question.

## Step 8: Review

Dispatch the `code-reviewer` subagent with the branch diff.

- SHIP: go to Step 9.
- PATCH: apply the patches, re-review. Not a developer decision.
- BLOCK: fix and re-review. A blocker that survives two passes is structural: stop reason 5.

## Step 9: Ship

1. Commit `fix(<scope>): <symptom in plain words>`, key in the body. Stage explicit paths only.
2. Version bump after the last code commit: `npm run version:bump`, commit the result. A
   `PreToolUse` hook refuses the merge request when the version is stale.
3. `git push -u origin <branch>`. Never `--no-verify`, never `--force`.
4. Open the merge request against `main`:
   ```bash
   glab mr create --source-branch <branch> --target-branch main --title "<title>" --description "<body>"
   ```
5. Never merge, approve or close it. The developer owns the merge.

## Step 10: Migration to dev

Skip when Step 6 was skipped. A narrowing migration never goes from here: put the exact command in
the report as outstanding. An additive one does: run `./db/apply-remote.sh dev --status` first.

Cannot connect means the VPN is off. Do not debug it, do not retry. Send one message and wait:

> The fix is shipped and the merge request is open. The dev database is unreachable, so the VPN is
> off. Switch it on and tell me when it is up. Waiting to apply `<NNN>_<name>.sql`. Nothing else is
> blocked.

Then `./db/apply-remote.sh dev --from <NNN>` (it asks for its own confirmation). Never read `.env`
values, never apply to test or prod from this command.

## Step 11: Report

```
Bug: <key + title, or the one-sentence restatement>
Root cause: <one sentence, naming the mechanism>
Fix: <what changed, in behaviour terms>
Files changed: <paths>
Migration: <none | NNN additive, local + dev | NNN additive, dev PENDING (VPN) | NNN narrowing, deferred>
Verification: <tiers run, what each said>
Review: <ship | patched then ship>
Branch / MR: <branch> / <url>
Outstanding: <pending migration command, the other reading, anything deliberately left>
```

## Step 12: Jira, ONLY when asked

Jira is read-only through every step above. When the developer explicitly asks for a fix report on
one issue, use the comment template in the `jira-access` skill: comment, transition, and reassign to
the reporter. One request covers one issue.
