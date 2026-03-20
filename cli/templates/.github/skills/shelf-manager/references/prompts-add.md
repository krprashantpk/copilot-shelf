# Prompts: Add

Add a prompt from the registry to the local workspace.

## Steps

1. The user provides a prompt name (e.g., "code-review").
2. Check if `.github/prompts/<name>.prompt.md` already exists locally.
   - If it exists, inform the user and ask if they want to overwrite.
3. Fetch `registry.yaml` from `krprashantpk/copilot-shelf` using GitHub MCP `get_file_contents`.
4. Find the prompt entry in `registry.yaml` matching the requested name under the `prompts:` section.
5. Determine the source repo:
   - If the entry has a `repo` field → fetch from that external repo.
   - If no `repo` field → fetch from `krprashantpk/copilot-shelf` itself.
6. Fetch the prompt file from GitHub using `get_file_contents`.
7. Create the file in the local workspace:
   - Target: `.github/prompts/<name>.prompt.md`
8. Confirm to the user what was added and where.

## If prompt name not found

List all available prompts from `registry.yaml` with their descriptions and ask the user to pick one.
