---
name: browser-verification
description: When a browser check is allowed and how to run it. Browser automation (Playwright MCP, a browser extension) is expensive in tokens and is the LAST resort, not a routine verification step. Use before opening any browser tool against this app, and whenever you are tempted to "just look at the page" after a change.
---

<!--
Born from: one-line copy fixes that each triggered a full browser session, burning more tokens than the fix itself.
What yours needs instead: your own dev URL, login procedure and the list of change types that truly need a browser.
-->

# Browser verification

## The rule

**Do not open a browser to verify a change unless the change can only be verified by looking at it.**

The static gate is the normal path: typecheck, lint, tests, plus reading the code you changed. A
browser session costs many times more tokens and is slower, so it has to earn its place.

## Justified

- A layout, spacing or overflow defect that reading the markup does not settle.
- Runtime-only behaviour: drag and drop, focus and keyboard traps, sticky or scroll positioning,
  animation, canvas or map rendering.
- A reported defect whose reproduction path is unclear from the code.
- A fix whose failure mode is visual, so a passing test would not catch a regression.
- The developer explicitly asked to see the screen or for a screenshot.

## Forbidden

Never open a browser for these. Report the static gate instead:

- Copy, label and translation changes. Read the message file.
- Validation schema changes. Assert them in the schema and, when worth it, in a test.
- Type-only changes, service layer changes, refactors with no visual surface.
- Any fix where reading the diff already proves the behaviour. "It is a one-liner, let me confirm
  in the UI" is exactly the case this rule exists to stop.
- Browsing around for general context, or repeating an unchanged snapshot.

If a change is partly visual, verify the rest statically and take only the visual part to the browser.

## Budget when a check is justified

- Write down the exact click path and the exact assertion before opening anything.
- One navigation, one snapshot per assertion. Prefer an accessibility snapshot over a screenshot;
  take a screenshot only when the question is about pixels.
- Do not explore adjacent screens. If the check fails, report the failure; no debugging tour.

## Login

- Use the URL your app is really served from locally (behind whatever auth layer it has), not a raw
  port that skips auth and makes every check meaningless.
- Start headed while unauthenticated. If the first navigation lands on a login page, stop, tell the
  developer in one sentence which URL needs a login, and wait. Never type credentials and never
  automate the identity provider.
- Once a session exists, continue headless.

## Reporting

State what was checked, at which URL, and the result in one or two sentences. A passing browser
check is evidence only for what was actually observed. Do not widen the claim.
