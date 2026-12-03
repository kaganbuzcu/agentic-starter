---
name: semantic-versioning
description: How the app's version number is decided and when it must change. The version lives ONLY in package.json, is derived from the Conventional Commits on the current branch, and MUST be bumped before every pull request. Use whenever you are about to open or update a pull request, whenever you are asked what a change does to the version, and whenever a commit might be breaking. Never edit the version field by hand.
---

<!--
Born from: hand-edited version numbers that disagreed with the commit history and collided across parallel branches.
What yours needs instead: your own commit type table, your own definition of "breaking", and your bump command names.
-->

# Semantic versioning

## The rule

The version is **derived, never typed**. `scripts/version-bump.mjs` reads the Conventional Commits
between the base branch and `HEAD`, takes the highest release level among them, and writes the
result into `package.json`.

| Commit type | Level |
|---|---|
| `feat` | minor |
| `fix`, `refactor`, `style`, `revert`, `perf` | patch |
| `docs`, `test`, `chore` | no change |
| `!` after the type or scope, or a `BREAKING CHANGE:` footer | major |

## What counts as breaking here

Write your own definition. An app with no API consumers has no mechanical answer, so make it a
narrow, deliberate decision. Example: a capability is removed outright; the permission model
changes meaning; stored state is invalidated so users must sign in again or reset.

When in doubt, it is not breaking. Ask the user instead of deciding alone.

## Pre-1.0

While the major is `0`, a breaking change is applied as a minor bump. The script does this. Do not
propose 1.0.0 unless the user asks; that is a business decision, not a commit-log outcome.

## Workflow

On the feature branch, after the last code commit and BEFORE opening the pull request:

```bash
npm run version:bump    # writes the new version into package.json
npm run version:check   # verifies package.json matches what the commits imply
```

Commit it as `chore: bump version to <x.y.z>`, then open the PR. The range is `origin/main..HEAD`,
so a second run reports "already up to date" instead of bumping again.

## Hard rules

- **Never edit the `version` field by hand.** A wrong number means wrong commit messages; fix those.
- **Never create a git tag by hand** if tags trigger deployment in your pipeline.
- **No CHANGELOG.md** when many branches are in flight: every second PR would conflict on it. Git
  history is the record.
- Compute the version on the feature branch. Squash or merge commits on the base branch often carry
  a prefix that no Conventional Commits parser can read through.
