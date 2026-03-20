# Skills: Remove

Remove an installed skill from the local workspace.

## Steps

1. The user provides a skill name (e.g., "debugging").
2. Check if `.github/skills/<name>.instructions.md` exists locally.
   - If it doesn't exist, inform the user that the skill is not installed.
3. Delete the file `.github/skills/<name>.instructions.md`.
4. Confirm to the user what was removed.
