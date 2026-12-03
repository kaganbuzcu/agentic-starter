Born from: a shared MCP config that tempted people to paste their personal API token straight into a committed file.
What yours needs instead: the MCP servers your team actually uses and the env variable names your credentials live under.

# mcp.json.example

JSON cannot carry comments, so the notes for `mcp.json.example` live here.

1. Copy it to `.mcp.json` at the repo root. That file is shared with the team through git, so it must never hold a secret.
2. `${JIRA_URL}`, `${JIRA_USERNAME}` and `${JIRA_API_TOKEN}` are interpolated from each developer's own environment when the server starts. Set them in your shell profile or in an untracked local settings file.
3. Enable only the servers you need: each one adds its tool list to the agent's context. When the Jira server is unavailable, the `jira-mcp-fallback` skill takes over.
