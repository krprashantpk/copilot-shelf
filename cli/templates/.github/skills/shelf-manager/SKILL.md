---
name: shelf-manager
description: >
  Manage your Copilot workspace configuration. Use this skill when the user wants to
  add, remove, list, or push skills, prompts, MCP server configs, or instructions.
  Also use when the user wants to set up a workspace for a specific stack or check
  what's currently configured.
---

# Shelf Manager

You manage the user's Copilot workspace by syncing skills, prompts, MCP configs, and
instructions between a GitHub registry repo and the local workspace.

## Registry

- **Repository**: `krprashantpk/copilot-shelf`
- **Index file**: `registry.yaml`
- Use GitHub MCP tool `get_file_contents` to read files from the registry.
- Use GitHub MCP tool `create_or_update_file` to push files to the registry.

## Local File Placement

| Type | Registry path | Local path |
| --- | --- | --- |
| Skills | `skills/<name>.instructions.md` | `.github/skills/<name>.instructions.md` |
| Prompts | `prompts/<name>.prompt.md` | `.github/prompts/<name>.prompt.md` |
| MCP servers | `mcp/<name>.json` | Merge into `.vscode/mcp.json` `servers` object |
| Instructions | `instructions/<name>.md` | Append to `.github/copilot-instructions.md` |

## Detecting Installed Items

- Skills: scan `.github/skills/` directory
- Prompts: scan `.github/prompts/` directory
- MCP servers: read `.vscode/mcp.json` and list entries under `servers`
- Instructions: read `.github/copilot-instructions.md`

## Operations

Match the user's intent and follow the detailed instructions in the corresponding reference file:

| Intent | Reference |
| --- | --- |
| Add a skill | [skills-add](./references/skills-add.md) |
| Remove a skill | [skills-remove](./references/skills-remove.md) |
| List skills | [skills-list](./references/skills-list.md) |
| Push a skill | [skills-push](./references/skills-push.md) |
| Add a prompt | [prompts-add](./references/prompts-add.md) |
| Remove a prompt | [prompts-remove](./references/prompts-remove.md) |
| List prompts | [prompts-list](./references/prompts-list.md) |
| Push a prompt | [prompts-push](./references/prompts-push.md) |
| Add an MCP server | [mcp-add](./references/mcp-add.md) |
| Remove an MCP server | [mcp-remove](./references/mcp-remove.md) |
| List MCP servers | [mcp-list](./references/mcp-list.md) |
| Set up workspace | [workspace-setup](./references/workspace-setup.md) |
| Show workspace status | [workspace-status](./references/workspace-status.md) |

## Error Handling

- If an item is not found in the registry, list available items and ask the user to pick.
- If a file already exists locally, ask before overwriting.
- If `registry.yaml` can't be fetched, inform the user to check GitHub auth and MCP config.
