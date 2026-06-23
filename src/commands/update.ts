import chalk from 'chalk';
import { loadConfig, loadInstalled } from '../lib/config.js';
import { fetchCatalogIndex } from '../lib/github.js';
import { semverGt } from '../lib/search.js';
import { runInstall } from './install.js';

export async function runUpdate(opts: { resource?: string }): Promise<void> {
  const config = await loadConfig();
  const record = await loadInstalled();

  let resources = record.resources;
  if (opts.resource) {
    resources = resources.filter(r => r.name === opts.resource);
    if (resources.length === 0) {
      console.error(chalk.red(`\n✖ "${opts.resource}" is not installed.\n`));
      process.exit(1);
    }
  }

  if (resources.length === 0) {
    console.log(chalk.yellow('\nNo resources installed. Run `awc install <name>` first.\n'));
    return;
  }

  console.log(chalk.dim(`\nFetching catalog from ${config.catalogRepo}...`));
  const index = await fetchCatalogIndex(config.catalogRepo);

  console.log(chalk.bold('\n🔄 Checking for updates...\n'));

  let updatedCount = 0;
  let pinnedCount = 0;
  let upToDateCount = 0;

  for (const installed of resources) {
    if (installed.pinned) {
      console.log(chalk.dim(`  ⊘ ${installed.name} v${installed.version} [pinned — skipping]`));
      pinnedCount++;
      continue;
    }

    const catalogEntry = index.find(e => e.name === installed.name && e.type === installed.type);

    if (!catalogEntry) {
      console.log(chalk.yellow(`  ⚠ ${installed.name} — not found in catalog (may have been renamed or removed)`));
      continue;
    }

    if (semverGt(catalogEntry.version, installed.version)) {
      console.log(
        chalk.cyan(`  ↑ ${installed.name}`) +
        ` ${chalk.dim(installed.version)} → ${chalk.green(catalogEntry.version)}`
      );
      await runInstall(installed.name, { type: installed.type, target: installed.target, force: true });
      updatedCount++;
    } else {
      console.log(chalk.green(`  ✔ ${installed.name} v${installed.version} is up to date`));
      upToDateCount++;
    }
  }

  console.log(chalk.bold(`\n✅ Done — ${updatedCount} updated, ${upToDateCount} up to date, ${pinnedCount} pinned.\n`));
}
