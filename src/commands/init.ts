import { mkdir, writeFile, access } from 'fs/promises';
import path from 'path';
import chalk from 'chalk';
import { saveConfig } from '../lib/config.js';
import { BOOTSTRAP_CONTENT } from '../lib/targets.js';
import type { AssistantTarget } from '../lib/types.js';

async function fileExists(p: string): Promise<boolean> {
  try { await access(p); return true; } catch { return false; }
}

async function writeIfMissing(filePath: string, content: string, force: boolean): Promise<'written' | 'skipped'> {
  if (!force && await fileExists(filePath)) return 'skipped';
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, content, 'utf-8');
  return 'written';
}

export interface InitOptions {
  catalog: string;
  target: AssistantTarget;
  force?: boolean;
}

export async function runInit(options: InitOptions): Promise<void> {
  const { catalog, target, force = false } = options;

  // Validate catalog format
  if (!catalog.includes('/')) {
    console.error(chalk.red(`\n✖ Invalid catalog format "${catalog}". Expected "owner/repo" e.g. "vikashsinghdoc/awesome-ai-catalog"\n`));
    process.exit(1);
  }

  console.log(chalk.bold('\n🚀 Initialising awesome-ai\n'));
  console.log(`  Catalog : ${chalk.cyan(catalog)}`);
  console.log(`  Target  : ${chalk.cyan(target)}\n`);

  // Save config
  await saveConfig({ catalogRepo: catalog, defaultTarget: target });
  console.log(chalk.green('✔') + ' .ai-catalog/config.json written');

  // Write bootstrap file
  const bootstrap = BOOTSTRAP_CONTENT[target];
  const result = await writeIfMissing(bootstrap.file, bootstrap.content, force);
  if (result === 'skipped') {
    console.log(chalk.yellow('⊘') + ` ${bootstrap.file} already exists (use --force to overwrite)`);
  } else {
    console.log(chalk.green('✔') + ` ${bootstrap.file} created`);
  }

  console.log(chalk.bold('\n✅ Done! Next steps:\n'));
  console.log(`  ${chalk.cyan('awc search <query>')}    find resources in the catalog`);
  console.log(`  ${chalk.cyan('awc list')}              browse all available resources`);
  console.log(`  ${chalk.cyan('awc install <name>')}    install a resource into this project\n`);
}
