#!/usr/bin/env node

import { init } from '../src/init.js';

const args = process.argv.slice(2);
const command = args[0];

if (!command || command === 'init') {
  const force = args.includes('--force');
  const dryRun = args.includes('--dry-run');
  init({ force, dryRun });
} else if (command === '--help' || command === '-h') {
  console.log(`
copilot-shelf — Bootstrap the shelf-manager skill into your project.

Usage:
  copilot-shelf init [options]

Options:
  --force     Overwrite existing files
  --dry-run   Preview what would be created without writing anything
  --help, -h  Show this help message

What it does:
  Copies the shelf-manager skill and a seed mcp.json into your project.
  After init, use Copilot to manage your workspace:
    "add the debugging skill"
    "setup my workspace for node"
    "list available prompts"
`);
} else {
  console.error(`Unknown command: ${command}`);
  console.error('Run "copilot-shelf --help" for usage.');
  process.exit(1);
}
