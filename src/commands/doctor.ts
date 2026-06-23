import path from 'path';
import { access } from 'fs/promises';
import chalk from 'chalk';
import { loadConfig, loadInstalled } from '../lib/config.js';
import { fetchCatalogIndex } from '../lib/github.js';
import { semverGt } from '../lib/search.js';

async function fileExists(p: string): Promise<boolean> {
  try { await access(p); return true; } catch { return false; }
}

export async function runDoctor(): Promise<void> {
  console.log(chalk.bold('\n🩺 awc doctor\n'));

  let issues = 0;

  // 1. Config
  let config;
  try {
    config = await loadConfig();
    console.log(chalk.green('✔') + ` Config OK (catalog: ${config.catalogRepo}, target: ${config.defaultTarget})`);
  } catch (e: unknown) {
    console.log(chalk.red('✖') + ` ${(e as Error).message}`);
    console.log(chalk.bold('\n❗ Fix: run `awc init --catalog <owner/repo> --target <target>`\n'));
    process.exit(1);
  }

  // 2. Installed record
  const record = await loadInstalled();
  console.log(chalk.green('✔') + ` Installed record OK (${record.resources.length} resources)`);

  if (record.resources.length === 0) {
    console.log(chalk.dim('\n  Nothing installed yet — run `awc install <name>`\n'));
    return;
  }

  // 3. Fetch catalog for version comparison
  console.log(chalk.dim(`\n  Fetching catalog from ${config.catalogRepo}...\n`));
  const index = await fetchCatalogIndex(config.catalogRepo);

  // 4. Check each resource
  for (const r of record.resources) {
    const absPath = path.join(process.cwd(), r.installedPath);
    const exists = await fileExists(absPath);
    const catalogEntry = index.find(e => e.name === r.name && e.type === r.type);
    const stale = catalogEntry && semverGt(catalogEntry.version, r.version);

    if (!exists) {
      console.log(chalk.red('✖') + ` ${r.name} (${r.type}): file missing at ${r.installedPath}`);
      console.log(chalk.dim(`    Fix: awc install ${r.name} --type ${r.type} --force`));
      issues++;
    } else if (stale) {
      console.log(chalk.yellow('⚠') + ` ${r.name} (${r.type}): v${r.version} installed, v${catalogEntry!.version} available`);
      console.log(chalk.dim(`    Fix: awc update --resource ${r.name}`));
      issues++;
    } else {
      console.log(chalk.green('✔') + ` ${r.name} (${r.type}) v${r.version} — OK`);
    }
  }

  if (issues === 0) {
    console.log(chalk.bold(chalk.green('\n✅ Everything looks healthy!\n')));
  } else {
    console.log(chalk.bold(chalk.red(`\n❗ ${issues} issue(s) found. See suggestions above.\n`)));
    process.exit(1);
  }
}
