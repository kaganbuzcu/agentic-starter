---
name: jira-access
description: Use when any flow needs to read from or write to Jira (a fix-bug or new-feature run that starts from an issue key, a lookup, or a report the developer explicitly asked for), and ESPECIALLY when a Jira MCP call fails, times out, is blocked for the user's account, or the Jira MCP tools are absent from the session. MCP being unavailable is NOT a reason to stop a Jira flow: this skill defines the REST fallback.
---

<!--
Born from: bug flows that aborted with "please fix the MCP first" for teammates whose accounts had the MCP app blocked.
What yours needs instead: your own fallback script, env variable names, project key and write policy.
-->

# Jira access: MCP first, REST fallback

Two transports, fixed order:

1. **Jira MCP** (`mcp__jira__*`), the default. Try it first.
2. **REST fallback**, the bundled script `jira-rest.mjs` in this folder, the moment MCP is not viable.

**MCP unavailable is not Jira unavailable.** The flow continues over REST. Never abort, never ask the
user to fix the MCP first.

## When to switch

Switch on the FIRST occurrence, and do not retry MCP blindly:

- The Jira MCP tools are not present in the session.
- A transport or auth error: 401/403, "blocked", connection refused, timeout.
- An error that is clearly not a Jira data error. "Issue does not exist" IS a real answer: surface
  it, do not fall back.

## REST fallback

```bash
node .claude/skills/jira-access/jira-rest.mjs <command>   # from the repo root
```

The script has no dependencies, uses built-in `fetch`, and talks only to the configured Jira base
URL. If `curl` and `wget` are denied in your settings, this script is the sanctioned HTTP path.

| Need | MCP tool | Fallback command |
|---|---|---|
| Read an issue with comments | `jira_get_issue` | `get-issue PROJ-123 --comments` |
| Search by JQL | `jira_search` | `search '<JQL>' [--max N]` |
| Comment (write) | `jira_add_comment` | `add-comment PROJ-123 --body-file <file>` |
| List transitions | `jira_get_transitions` | `transitions PROJ-123` |
| Anything else (read) | various | `get "/rest/api/2/..."` |

## Credentials

- Read from the environment: `JIRA_URL`, `JIRA_USERNAME`, `JIRA_API_TOKEN`. Each developer uses
  their own token. Nothing is committed.
- **Never print, echo or log the token**, and never paste it into a command line. The script reads
  it from the environment itself.
- Script exit 2 means credentials are missing: relay the setup instructions to the user.
- A 401 or 403 on a call that used to work means the token expired. Both transports share it, so do
  not switch or retry. Say the token needs replacing and continue with the parts that do not need Jira.
- Script exit 1 is a real Jira API error. Surface status and body, never fabricate success.

## Write policy: read-only by default

- Reading an issue or running a search to start work needs no permission.
- Commenting, transitioning, assigning and editing are writes. Each needs an explicit request from
  the developer, per issue, and the grant covers only the issues named in it.
- The policy does not change with the transport. REST is not a way around it.
- Read the available transitions before picking a target: a transition name is not the status it
  leads to.
