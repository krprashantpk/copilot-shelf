# Prompts: Remove

Remove an installed prompt from the local workspace.

## Steps

1. The user provides a prompt name (e.g., "code-review").
2. Check if `.github/prompts/<name>.prompt.md` exists locally.
   - If it doesn't exist, inform the user that the prompt is not installed.
3. Delete the file `.github/prompts/<name>.prompt.md`.
4. Confirm to the user what was removed.
