---
name: fix-bug
description: Fix a bug from a ticket key (read-only) or a direct report. Root-cause via systematic debugging, fix, review.
argument-hint: "[TICKET-123 | bug description]"
disable-model-invocation: true
---

<!--
Born from: the same "fix this bug" request was retyped every time, and agents kept commenting on and transitioning tickets nobody asked them to touch.
What yours needs instead: swap the ticket skill, the debugging skill, the contract check and the review command for the ones your project actually has.
-->

Fix the bug described by: $ARGUMENTS

1. **Read context.** If `$ARGUMENTS` is a ticket key, use the `jira-access` skill to fetch repro,
   expected and actual. Reading is all this step does: the tracker stays read-only.
2. **Root cause.** Use `superpowers:systematic-debugging`: reproduce, isolate, find the root cause
   before proposing a fix. If the root cause is a backend contract deviation, run
   `bff-contract-check` and report it neutrally for backend escalation (via the user).
3. **Fix** with the minimal correct change. Follow project standards and the relevant skills.
4. **Review.** Run `/review-changes`.
5. **Reporting back to the tracker is a separate, explicitly requested step.** Never comment,
   transition or reassign as part of finishing the fix. When the developer does ask for it,
   `fix-comment-template.md` in the `jira-access` skill owns the comment shape, the status path
   and the assignment.
