---
name: conflict-resolve
description: How to resolve git rebase conflicts when a feature branch rebases onto fresh main after a parallel branch merged. Covers append-only file merges (message catalogs, constants, route lists), lockfile resolution and renumbering of numbered files such as migrations. Use when `git rebase origin/main` reports CONFLICT. Does NOT apply to hard collisions, which go to the developer.
---

<!--
Born from: parallel worktree branches that kept losing each other's new message keys to a careless `git checkout --theirs` during rebase.
What yours needs instead: replace the example paths, the install command and the verification commands with your repo's real ones.
-->

# Conflict resolve

Recipes for the conflicts parallel work is expected to produce. Run from inside the feature worktree.

## When NOT to use this skill

- **Hard collisions:** two branches changed the same component body, service method or schema
  definition. That is a story-split error. Stop and hand it to the developer.
- **Contradictory intent:** both sides edited the same logic in different directions. Developer.
- **Any file not covered below.** Developer.

## Recipes

### 1. Append-only files (message catalogs, constants, route lists)

Examples: `src/messages/<locale>/*.ts`, `src/constants/*.ts`, `src/routes/config.ts`.

1. Take BOTH sides' new entries.
2. Keep the file's ordering rule (alphabetical within a group for keys, arrival order for routes).
3. Remove the markers. Repeat in every locale file.
4. Same key on both sides with DIFFERENT values: stop, developer.
5. `npx tsc --noEmit`, then `git add` the files.

### 2. Lockfile, any conflict

```bash
git checkout --theirs package-lock.json
npm install --no-fund --no-audit
git add package-lock.json
```

Taking main's lockfile and reinstalling merges both dependency sets. A huge diff afterwards usually
means main shipped a major bump: confirm it was intentional.

### 3. Numbered file collision (migrations and similar)

Both branches added `db/migrations/<NNN>_*.sql` with the same number. Main keeps its number; yours
moves.

1. List your branch's files: `git diff --name-only origin/main...HEAD -- db/migrations/`
2. Next free number: `ls db/migrations/ | sort -n | tail -1`, plus one, same zero padding.
3. `git mv db/migrations/<old>_<slug>.sql db/migrations/<new>_<slug>.sql`
4. Update every reference to the old name, then confirm `grep -rn "<old>_<slug>" .` is empty.
5. Check the sequence has no gaps or duplicates.
6. `git add db/migrations/`

This is mechanical. Do it yourself, do not hand it to the developer.

## Finish the rebase

```bash
git rebase --continue
npm install --no-fund --no-audit
npx tsc --noEmit
npm run lint
git push --force-with-lease origin <branch>
```

Repeat the recipes if a later commit conflicts again. Push only after every gate passes.

## Forbidden

- `git checkout --theirs` on append-only files: it silently drops your new entries.
- Deleting one side's entries to make the conflict go away.
- Hand-merging generated files. Regenerate them from source.
- `git rebase --skip`: it drops real commit content.
- Plain `git push --force`. Only `--force-with-lease`.
