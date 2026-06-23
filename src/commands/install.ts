import { mkdir, writeFile, access } from 'fs/promises';
import path from 'path';
import chalk from 'chalk';
import { loadConfig, recordInstall } from '../lib/config.js';
import { fetchCatalogIndex, fetchResourceFile } from '../lib/github.js';
import { filterEntries } from '../lib/search.js';
import { resolveTargetPath, detectTarget, promptForTarget } from '../lib/targets.js';
import type { ResourceType, AssistantTarget } from '../lib/types.js';

async function fileExists(p: string): Promise<boolean> {
  try { await access(p); return true; } catch { return false; }
}

export async function runInstall(
  resourceName: string,
  opts: { type?: ResourceType; target?: AssistantTarget; version?: string; force?: boolean }
): Promise<void> {
  const config = await loadConfig();
  const target = opts.target ?? config.defaultTarget ?? await detectTarget() ?? await promptForTarget();

  console.log(chalk.dim(`\nFetching catalog from ${config.catalogRepo}...`));
  const index = await fetchCatalogIndex(config.catalogRepo);

  // Find resource
  let candidates = filterEntries(index, { query: undefined, type: opts.type });
  candidates = candidates.filter(e => e.name === resourceName);
  if (opts.version) candidates = candidates.filter(e => e.version === opts.version);

  if (candidates.length === 0) {
    console.error(chalk.red(`\n✖ Resource "${resourceName}" not found in catalog.`));
    console.error(chalk.dim(`  Run \`awc search ${resourceName}\` to check available resources.\n`));
    process.exit(1);
  }

  if (candidates.length > 1) {
    console.error(chalk.yellow(`\n⚠ Multiple resources match "${resourceName}":`));
    for (const c of candidates) console.error(`  ${c.type}: ${c.name}`);
    console.error(chalk.dim('  Use --type to narrow the selection.\n'));
    process.exit(1);
  }

  const entry = candidates[0];

  // Check target support
  if (entry.targets && !entry.targets.includes(target)) {
    console.error(chalk.red(`\n✖ "${resourceName}" does not support target "${target}".`));
    console.error(chalk.dim(`  Supported targets: ${entry.targets.join(', ')}\n`));
    process.exit(1);
  }

  console.log(chalk.bold(`\n📥 Installing ${entry.type} "${entry.name}" v${entry.version} → ${target}\n`));

  // Fetch content from GitHub
  console.log(chalk.dim(`  Fetching from GitHub...`));
  const content = await fetchResourceFile(config.catalogRepo, entry.path);

  // Write to target path
  const destRelative = resolveTargetPath(entry.name, entry.type, target);
  const destAbsolute = path.join(process.cwd(), destRelative);

  if (!opts.force && await fileExists(destAbsolute)) {
    console.log(chalk.yellow('⊘') + ` ${destRelative} already exists (use --force to overwrite)`);
  } else {
    await mkdir(path.dirname(destAbsolute), { recursive: true });
    await writeFile(destAbsolute, content, 'utf-8');
    console.log(chalk.green('✔') + ` Written to ${destRelative}`);
  }

  // Record install
  await recordInstall({
    name: entry.name,
    type: entry.type,
    version: entry.version,
    target,
    installedPath: destRelative,
  });

  console.log(chalk.green('\n✅ Done!\n'));
}
