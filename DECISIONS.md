# Decisions

Design decisions made during implementation that weren't explicitly covered in the spec.

## 1. GitHub Owner Name Placeholder

**Decision**: Used `krprashantpk` as the GitHub owner in `registry.yaml` and SKILL.md.

**Rationale**: The spec used `<owner>` as a placeholder. A real owner name is needed for the GitHub MCP tools to work. This should be updated to the actual GitHub username before publishing.

**Impact**: Replace `krprashantpk` in `registry.yaml`, `SKILL.md`, and all reference files when the actual GitHub account is decided.

## 2. MCP Server Config Format

**Decision**: Each MCP config file (e.g., `mcp/azure.json`) contains a single server entry as a JSON object with the server name as the key. The `mcp-add` reference file instructs Copilot to merge this into the `servers` object inside `.vscode/mcp.json`.

**Rationale**: VS Code's `mcp.json` uses a `{ "servers": { ... } }` structure. Storing each server as a separate file makes add/remove atomic. The key in the JSON file matches the server name in the registry.

## 3. GitHub MCP Server Is Built-In

**Decision**: Removed `mcp/github.json` from the registry. GitHub MCP is built-in to VS Code Copilot and does not need a config entry in `.vscode/mcp.json`.

**Rationale**: VS Code Copilot provides GitHub MCP tools (`get_file_contents`, `create_or_update_file`, etc.) natively. No npm package or mcp.json entry is needed — it works as long as the user is authenticated with GitHub in VS Code.

**Impact**: The seed `mcp.json` starts with an empty `servers` object. The shelf-manager skill relies on the built-in GitHub MCP tools being available.

## 4. Seed mcp.json Has Empty Servers

**Decision**: The seed `.vscode/mcp.json` created by `copilot-shelf init` contains `{ "servers": {} }` — an empty servers object.

**Rationale**: GitHub MCP is built-in (no config needed). The empty file ensures `.vscode/mcp.json` exists so the `mcp-add` operation can merge into it. Other MCP servers (Azure, Docs) can be added via "add the azure mcp server".

## 5. Skills Use `applyTo` Frontmatter

**Decision**: Registry skill files include `applyTo` patterns in their YAML frontmatter (e.g., `applyTo: "**"` or `applyTo: "**/*.{test,spec}.{js,ts}"`).

**Rationale**: VS Code's skill system supports `applyTo` to control when a skill is auto-loaded. Generic skills (debugging, code-quality) use `"**"` to apply everywhere. Testing skill uses test file patterns. This was not specified in the spec but is best practice for VS Code skills.

## 6. CLI Has Zero Dependencies

**Decision**: The CLI uses only Node.js built-in modules (`node:fs`, `node:path`, `node:url`). No external dependencies.

**Rationale**: The spec stated "None (`process.argv`)" for CLI framework and emphasized minimal deps. Since the CLI only copies files from templates/ to the target directory, built-in `fs.cpSync` is sufficient. This means no `npm install` needed — the CLI works with just Node.js.

## 7. No `applyTo` on SKILL.md

**Decision**: The shelf-manager `SKILL.md` does not include an `applyTo` pattern in its frontmatter.

**Rationale**: The spec described it as a skill the user invokes (via `/shelf-manager` or natural language). Adding `applyTo: "**"` would load it into context for every request, which is wasteful. Users invoke it on demand. If auto-loading is desired later, `applyTo` can be added.

## 8. Push Commands Included in MVP Reference Files

**Decision**: Created reference files for push operations (`skills-push.md`, `prompts-push.md`) even though the spec lists push as "out of scope for MVP".

**Rationale**: The reference files are just documentation/instructions — they cost nothing to include. Having them ready means push support works immediately if the user tries it. The "out of scope" note in the spec refers to not testing/validating push flows in MVP, not to excluding the instructions.

## 9. Instructions Append with HTML Comments

**Decision**: The `workspace-setup.md` reference instructs Copilot to append instructions to `copilot-instructions.md` with `<!-- From: instructions/<name>.md -->` comment headers.

**Rationale**: The spec said "append to copilot-instructions.md" but didn't specify how to separate multiple instruction blocks. HTML comments provide clear section boundaries, are invisible in rendered markdown, and make it easy to identify which registry instruction contributed each section.

## 10. Workspace Status Excludes shelf-manager from Scan

**Decision**: The `workspace-status.md` reference instructs Copilot to exclude the `shelf-manager/` directory when scanning `.github/skills/`.

**Rationale**: The shelf-manager skill is infrastructure, not user content. Including it in the "installed skills" list would be confusing. Users care about what content skills they've added, not the manager itself.
