# copilot-shelf

Your personal shelf of Copilot skills, prompts, MCP configs, and instructions — managed through natural language in VS Code.

## What is this?

A GitHub repo that stores your curated Copilot workspace templates. A thin CLI bootstraps a **shelf-manager skill** into any project. Then you just talk to Copilot:

- *"add the debugging skill"*
- *"list available prompts"*
- *"add the azure mcp server"*
- *"push my-custom-skill to registry"*

Copilot reads the skill, fetches templates from this repo via GitHub MCP, and places them in the right locations.

## Quick Start

```bash
# In your new project directory:
npx copilot-shelf init
```

This creates:
- `.github/skills/shelf-manager/` — the workspace manager skill + reference files
- `.vscode/mcp.json` — empty servers config (GitHub MCP is built-in)

Then open VS Code and tell Copilot what you need.

## What's on the Shelf

The shelf starts empty. You populate it by pushing your own skills, prompts, MCP configs, and instructions:

- *"push my-custom-skill to registry"*
- *"push code-review prompt to registry"*

Two MCP server configs are included out of the box:

| MCP Server | Description |
| --- | --- |
| azure | Azure MCP server (resources, deployments, monitoring) |
| docs | Microsoft Docs MCP server (documentation search) |

Use `registry.yaml` to see everything available. Use "list available skills/prompts/mcp" to browse.

## Prerequisites

- **VS Code** with GitHub Copilot (GitHub MCP is built-in)
- **GitHub authentication** in VS Code (for the built-in GitHub MCP to access this repo)

## How It Works

1. `npx copilot-shelf init` drops the shelf-manager skill into your project
2. You tell Copilot what you want (e.g., "add the debugging skill")
3. Copilot loads the shelf-manager skill, reads the instructions
4. It fetches the template from this GitHub repo via MCP
5. It places the file in the correct location in your workspace

## Repo Structure

```
copilot-shelf/
├── registry.yaml         # Index of all available templates
├── mcp/                  # MCP server config templates
├── cli/                  # CLI tool (npx copilot-shelf init)
└── README.md
```

As you add content, new directories appear: `skills/`, `prompts/`, `instructions/`.

## License

MIT
