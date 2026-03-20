# MCP: Remove

Remove an MCP server configuration from the local workspace.

## Steps

1. The user provides an MCP server name (e.g., "azure").
2. Read `.vscode/mcp.json`.
   - If it doesn't exist, inform the user there are no MCP servers configured.
3. Check if the server key exists under `servers`:
   - If it doesn't exist, inform the user that this server is not configured.
4. Remove the server entry from the `servers` object.
5. Write the updated `.vscode/mcp.json`.
6. Confirm to the user what was removed.
