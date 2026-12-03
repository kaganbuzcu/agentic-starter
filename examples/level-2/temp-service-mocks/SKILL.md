---
name: temp-service-mocks
description: Use when a screen must be tested locally/dev but the environment has no data and the user cannot create any (no DB access, no mobile app). Pattern for temporary, contract-shaped mock data injected into the service layer: never committed, one-command revert, savable as a patch for demos/reviews.
---

<!--
Born from: agents scattered ad hoc mock data across components and hooks to test empty dev screens, and some of it nearly got committed.
What yours needs instead: point the rules at your own service layer, DTO types and pagination params, and keep the one-file, never-commit core.
-->

# Temp service mocks (dev has no data)

Purpose: user test UI on dev, backend return empty. Inject mock at SERVICE layer. UI code untouched, mock exercise real component wiring.

## Rules

1. **One file only**: the `<domain>.service.ts` under test. Revert = `git restore <that file>`. Never spread mock across components/hooks.
2. **Header marker mandatory** at top of mock block:
   ```ts
   // ============================================================================
   // TEMP MOCK DATA. LOCAL TESTING ONLY, DO NOT COMMIT
   // Revert this whole file with:
   //   git restore app/services/<domain>/<domain>.service.ts
   // ============================================================================
   ```
3. **Contract-shaped.** Mock return typed as real response DTO (`const response: SearchXResponseDto = {...}`), built from verified API contract. `tsc --noEmit` must stay green.
4. **Behave like backend:**
   - honor `page` / `pageSize` (slice), return real `totalCount` / `totalPages` / `hasNextPage`
   - honor `orderByField` / `orderDirection` (simple sort helper)
   - honor filter params user will click (at least the ones in `filterableFields`)
   - `orderableFields` filled, so sorting testable
   - fixed delay const (`MOCK_DELAY_MS` about 300 to 600), so loading states visible
5. **Cover UI states in dataset:** enough rows for 2+ pages, empty-children/empty-list cases, all enum values (statuses, types), long names. Deterministic ids: `mockUuid(group, index)` helper, valid uuid format. No `Math.random()`, repeatable.
6. **Mock whole click path**, not just target service: list screen, then detail, then target table. User must be able to NAVIGATE to screen under test.
7. **NEVER commit.** Stage explicit paths on every commit while mock alive (no `git add -A`). Method bodies replaced in place; original restored by git, so no commented-out original code.
8. **Keep for later** (demo / review meeting): `git diff <file> > .tmp-<topic>-mock.patch` before revert. Reapply: `git apply .tmp-<topic>-mock.patch`. `.tmp-*` files never committed, cleaned before PR.
