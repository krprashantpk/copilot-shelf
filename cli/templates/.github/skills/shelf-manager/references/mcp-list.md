# MCP: List

Show available MCP server configurations from the registry and which are configured locally.

## Steps

1. Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.
2. Parse the `mcp:` section to get all available MCP servers with their descriptions.
3. Read local `.vscode/mcp.json` and list the keys under `servers` (if the file exists).
4. Present a table to the user:

| MCP Server | Description | Status |
| --- | --- | --- |
| azure | Azure MCP server (resources, deployments) | ✅ Configured |
| github | GitHub MCP server (repos, issues, PRs) | ✅ Configured |
| docs | Microsoft Docs MCP server | ❌ Not configured |

5. If the user wants to add any, follow the [mcp-add](./mcp-add.md) procedure.
