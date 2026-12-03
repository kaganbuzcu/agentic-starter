---
name: intake
description: Turn a free-text requirement list into reviewed designs and implementation-ready stories, then build the stories in parallel waves of git worktrees. Resumable through a state file. Use when new requirements, feature requests or a revision list arrive, and when resuming a paused intake.
argument-hint: "<free-text requirements> | <existing intake slug> | (empty = list open intakes)"
disable-model-invocation: true
---

<!--
Born from: stories written straight from a one-line request, then rebuilt after the first screen review, while parallel branches collided on rebase.
What yours needs instead: point the state file, design folder, story template and worktree script at the paths and tools your repo really uses.
-->

You orchestrate every phase yourself and dispatch the workers (`design-author`, `story-author`,
implementers) one phase at a time. All state lives in `docs/intake/<date>-<slug>.md`, so the flow
survives a session break: `/intake <slug>` reads the file and continues at its `status`.

## Phase 0: Route and guard

Empty input lists open intakes and asks which to resume. A matching slug resumes. Anything else is a
new intake: cut `docs/intake-<slug>` from `origin/main`, create the state file with the requirements
verbatim, `status: questions`.

## Phase 1: Questions first

Ask before writing anything. One question at a time, multiple choice where possible, plain prose.
Use `grill-me` when scope is fuzzy. Questions the code can answer are not questions: read the code.

Ends only when the disposition table (each item: new story, change request on an existing story, or
in-place revision of an unshipped story) and a one-line wave plan are quoted back and explicitly
confirmed. You derive each row's `ui` flag yourself; never ask whether a design is wanted.

## Phase 2: Spec

Write the analysis into the state file: requirements, decisions, open risks, acceptance criteria per
item. This is what the design and the stories are checked against later.

## Phase 3: Design for review (mandatory stop)

ONE `design-author` dispatch covers every `ui: true` item and produces a single self-contained HTML
file under `docs/designs/<slug>/`. Never two in parallel: they share files. Serve it
(`python3 -m http.server 8123 -d docs/designs/<slug>`), give the URL and the click paths, and stop.

Each feedback round is appended verbatim to the state file before re-dispatching. Only explicit
approval advances. Design approval is not implementation approval.

## Phase 4: Stories

Dispatch `story-author` with the state file path. Verify every disposition row produced a file, show
`git diff --stat`, and ask before committing roadmap or tracker changes. Commit as `docs:`, push, open
the merge request.

## Phase 5: Parallel waves

Only after the developer starts implementation.

1. Split the stories into waves of **at most 3**. Stories in one wave must not edit the same
   component body; if they would, they go into different waves.
2. Each story gets its own worktree: `./scripts/worktree-bootstrap.sh feature/<story-slug>`
   (branch off `origin/main`, env copy, install, free dev port). Never hand-roll `git worktree add`.
3. Dispatch one implementer per worktree, all in the same message so they run concurrently.
4. **The first story that finishes** goes through review and opens its merge request.
5. Every other story rebases onto fresh `origin/main` once that one merges, and resolves conflicts
   with the `conflict-resolve` skill. A hard collision stops that story and goes to the developer.
6. The next wave starts when the current one is merged.

## Forbidden

- Skipping the design review stop, or asking whether a design is wanted.
- More than one `design-author` per round, or more than 3 stories per wave.
- Silent roadmap or tracker commits.
- Running on `main`.
