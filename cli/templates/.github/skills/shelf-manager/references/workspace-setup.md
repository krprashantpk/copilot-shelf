# Workspace: Setup

Set up a full workspace from a preset defined in the registry.

## Steps

1. Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.
2. Parse the `presets:` section to get available presets.
3. If the user specified a preset name (e.g., "node", "python", "azure"), use it.
   If not, present the available presets and ask the user to pick:

| Preset | Description |
| --- | --- |
| node | Full Node.js/TypeScript workspace |
| python | Full Python workspace |
| azure | Azure cloud development |

4. Read the preset's `includes` to get the list of items to install:
   - `skills`: list of skill names
   - `prompts`: list of prompt names
   - `mcp`: list of MCP server names
   - `instructions`: list of instruction names

5. For each **skill** in the list:
   - Follow the [skills-add](./skills-add.md) procedure.

6. For each **prompt** in the list:
   - Follow the [prompts-add](./prompts-add.md) procedure.

7. For each **MCP server** in the list:
   - Follow the [mcp-add](./mcp-add.md) procedure.

8. For each **instruction** in the list:
   - Fetch the instruction file from the registry using `get_file_contents`.
   - Append its content to `.github/copilot-instructions.md` (create the file if it doesn't exist).
   - Add a comment header before each appended section: `<!-- From: instructions/<name>.md -->`

9. Print a summary of everything that was set up.
