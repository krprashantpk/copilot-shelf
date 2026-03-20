# Prompts: List

Show available prompts from the registry and which are installed locally.

## Steps

1. Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.
2. Parse the `prompts:` section to get all available prompts with their descriptions and tags.
3. Scan the local `.github/prompts/` directory to find installed prompt files.
4. Present a table to the user:

| Prompt | Description | Status |
| --- | --- | --- |
| code-review | Structured code review checklist | ✅ Installed |
| refactor | Guided refactoring workflow | ❌ Not installed |
| ... | ... | ... |

5. If the user wants to add any, follow the [prompts-add](./prompts-add.md) procedure.
