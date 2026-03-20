# Workspace: Status

Report the current workspace configuration — what's installed vs. what's available.

## Steps

1. **Scan local workspace:**
   - Skills: list files in `.github/skills/` (exclude `shelf-manager/`)
   - Prompts: list files in `.github/prompts/`
   - MCP servers: read `.vscode/mcp.json` and list keys under `servers`
   - Instructions: check if `.github/copilot-instructions.md` exists

2. **Fetch registry:**
   - Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.

3. **Compare and present:**

   For each category (skills, prompts, mcp), show:

   **Skills:**
   | Skill | Status |
   | --- | --- |
   | debugging | ✅ Installed |
   | testing | ❌ Available |
   | api-design | ❌ Available |

   **Prompts:**
   | Prompt | Status |
   | --- | --- |
   | code-review | ✅ Installed |
   | refactor | ❌ Available |

   **MCP Servers:**
   | Server | Status |
   | --- | --- |
   | github | ✅ Configured |
   | azure | ❌ Available |

   **Instructions:**
   - copilot-instructions.md: ✅ Exists / ❌ Not found

4. If the user wants to add anything, suggest the relevant add commands.
