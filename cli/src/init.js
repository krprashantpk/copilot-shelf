import { existsSync, mkdirSync, cpSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const TEMPLATES_DIR = resolve(__dirname, '..', 'templates');

export function init({ force = false, dryRun = false } = {}) {
  const targetDir = process.cwd();
  const filesToCopy = collectFiles(TEMPLATES_DIR);

  console.log(`\n📦 copilot-shelf init\n`);

  if (dryRun) {
    console.log('Dry run — no files will be written.\n');
  }

  let created = 0;
  let skipped = 0;

  for (const relativePath of filesToCopy) {
    const targetPath = join(targetDir, relativePath);
    const exists = existsSync(targetPath);

    if (exists && !force) {
      console.log(`  ⏭  ${relativePath} (exists, use --force to overwrite)`);
      skipped++;
      continue;
    }

    if (dryRun) {
      console.log(`  📄 ${relativePath} (would create)`);
      created++;
      continue;
    }

    const targetDirPath = dirname(targetPath);
    mkdirSync(targetDirPath, { recursive: true });

    const sourcePath = join(TEMPLATES_DIR, relativePath);
    cpSync(sourcePath, targetPath);
    console.log(`  ✅ ${relativePath}`);
    created++;
  }

  console.log(`\n${dryRun ? 'Would create' : 'Created'}: ${created} files`);
  if (skipped > 0) {
    console.log(`Skipped: ${skipped} files (already exist)`);
  }

  if (!dryRun) {
    console.log(`\n🚀 Done! Open VS Code and tell Copilot:`);
    console.log(`   "setup my workspace for node"`);
    console.log(`   "list available skills"`);
    console.log(`   "add the debugging skill"\n`);
  }
}

function collectFiles(dir, base = '') {
  const entries = readdirSync(dir);
  const files = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const relativePath = base ? join(base, entry) : entry;

    if (statSync(fullPath).isDirectory()) {
      files.push(...collectFiles(fullPath, relativePath));
    } else {
      files.push(relativePath);
    }
  }

  return files;
}
