# Prompts: Push

Push a local prompt to the registry repo.

## Determine Mode

Detect from the user's input:
- **Upload**: the user provides just a prompt name → upload the local file to the registry.
- **Reference**: the user mentions an external repo → add a pointer, don't upload.

## Mode: Upload (default)

1. Read the local prompt file: `.github/prompts/<name>.prompt.md`
   - If it doesn't exist, inform the user.
2. Push the file to `krprashantpk/copilot-shelf`:
   - Target path: `prompts/<name>.prompt.md`
   - Use GitHub MCP `create_or_update_file`.
3. Fetch current `registry.yaml` from the registry repo.
4. Add a new entry under `prompts:` with:
   - `path`: `prompts/<name>.prompt.md`
   - `description`: ask the user for a short description
   - `tags`: ask the user for relevant tags
5. Push the updated `registry.yaml` back using `create_or_update_file`.
6. Confirm to the user.

## Mode: Reference

1. The user mentioned an external repo.
2. Ask the user for the file path in that repo if not provided.
3. Verify the file exists in the external repo using `get_file_contents`.
4. Fetch current `registry.yaml` from the registry repo.
5. Add entry under `prompts:` with `repo`, `path`, `description`, `tags`.
6. Push updated `registry.yaml` using `create_or_update_file`.
7. Confirm. No file uploaded — only reference added.
