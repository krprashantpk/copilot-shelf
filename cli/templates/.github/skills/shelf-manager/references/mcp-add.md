# MCP: Add

Add an MCP server configuration from the registry to the local workspace.

## Steps

1. The user provides an MCP server name (e.g., "azure").
2. Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.
3. Find the MCP entry in `registry.yaml` matching the requested name under the `mcp:` section.
4. Determine the source repo:
   - If the entry has a `repo` field → fetch from that external repo.
   - If no `repo` field → fetch from `krprashantpk/copilot-shelf` itself.
5. Fetch the MCP config file (JSON) from GitHub using `get_file_contents`.
6. Parse the fetched JSON — it contains a server entry object.
7. Check if `.vscode/mcp.json` exists locally:
   - **If it exists**: read it, parse the JSON, and merge the new server entry into the `servers` object. If a server with the same key already exists, ask the user before overwriting.
   - **If it doesn't exist**: create `.vscode/mcp.json` with the structure:
     ```json
     {
       "servers": {
         "<server-name>": { ...fetched config... }
       }
     }
     ```
8. Write the updated `.vscode/mcp.json`.
9. Confirm to the user what was added.

## If MCP server name not found

List all available MCP servers from `registry.yaml` with their descriptions and ask the user to pick one.
