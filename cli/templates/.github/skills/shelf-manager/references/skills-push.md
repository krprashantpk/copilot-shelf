# Skills: Push

Push a local skill to the registry repo.

## Determine Mode

Detect from the user's input:
- **Upload**: the user provides just a skill name → upload the local file to the registry.
- **Reference**: the user mentions an external repo → add a pointer, don't upload.

## Mode: Upload (default)

1. Read the local skill file: `.github/skills/<name>.instructions.md`
   - If it doesn't exist, inform the user.
2. Push the file to `krprashantpk/copilot-shelf`:
   - Target path: `skills/<name>.instructions.md`
   - Use GitHub MCP `create_or_update_file`.
3. Fetch current `registry.yaml` from the registry repo.
4. Add a new entry under `skills:` with:
   - `path`: `skills/<name>.instructions.md`
   - `description`: ask the user for a short description
   - `tags`: ask the user for relevant tags
5. Push the updated `registry.yaml` back using `create_or_update_file`.
6. Confirm to the user.

## Mode: Reference

1. The user mentioned an external repo (e.g., "from someorg/copilot-k8s-skills").
2. Ask the user for the file path in that repo if not provided.
3. Verify the file exists in the external repo using `get_file_contents`.
4. Fetch current `registry.yaml` from the registry repo.
5. Add a new entry under `skills:` with:
   - `repo`: the external repo (e.g., `someorg/copilot-k8s-skills`)
   - `path`: the file path in the external repo
   - `description`: ask the user for a short description
   - `tags`: ask the user for relevant tags
6. Push the updated `registry.yaml` back using `create_or_update_file`.
7. Confirm to the user. No file is uploaded — only the reference is added.
