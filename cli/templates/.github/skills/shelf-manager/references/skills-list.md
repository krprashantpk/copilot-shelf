# Skills: List

Show available skills from the registry and which are installed locally.

## Steps

1. Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.
2. Parse the `skills:` section to get all available skills with their descriptions and tags.
3. Scan the local `.github/skills/` directory to find installed skill files.
4. Present a table to the user:

| Skill | Description | Status |
| --- | --- | --- |
| debugging | Debugging strategies and systematic troubleshooting | ✅ Installed |
| testing | Testing patterns, best practices | ❌ Not installed |
| ... | ... | ... |

5. If the user wants to add any, follow the [skills-add](./skills-add.md) procedure.
