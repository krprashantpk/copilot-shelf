# Skills: Add

Add a skill from the registry to the local workspace.

## Steps

1. The user provides a skill name (e.g., "debugging").
2. Check if `.github/skills/<name>.instructions.md` already exists locally.
   - If it exists, inform the user and ask if they want to overwrite.
3. Fetch the registry index from GitHub:
   - Repository: `krprashantpk/copilot-shelf`
   - File: `registry.yaml`
   - Use the GitHub MCP tool `get_file_contents` to read it.
4. Find the skill entry in `registry.yaml` matching the requested name under the `skills:` section.
5. Determine the source repo:
   - If the entry has a `repo` field → fetch from that external repo.
   - If no `repo` field → fetch from `krprashantpk/copilot-shelf` itself.
6. Fetch the skill file from GitHub:
   - Repository: determined in step 5.
   - Path: the `path` value from the registry entry.
   - Use `get_file_contents` to read the file content.
7. Create the file in the local workspace:
   - Target: `.github/skills/<name>.instructions.md`
8. Confirm to the user what was added and where.

## If skill name not found

List all available skills from `registry.yaml` with their descriptions and ask the user to pick one.
