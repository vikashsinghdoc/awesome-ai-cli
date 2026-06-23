import chalk from 'chalk';
import { loadConfig, loadInstalled } from '../lib/config.js';
import { fetchCatalogIndex } from '../lib/github.js';
import { filterEntries } from '../lib/search.js';
import type { ResourceType, AssistantTarget } from '../lib/types.js';

export async function runList(opts: {
  type?: ResourceType;
  target?: AssistantTarget;
  installed?: boolean;
}): Promise<void> {
  if (opts.installed) {
    return listInstalled(opts);
  }
  return listCatalog(opts);
}

async function listCatalog(opts: { type?: ResourceType; target?: AssistantTarget }): Promise<void> {
  const config = await loadConfig();
  console.log(chalk.dim(`\nFetching catalog from ${config.catalogRepo}...`));

  const index = await fetchCatalogIndex(config.catalogRepo);
  const entries = filterEntries(index, { type: opts.type, target: opts.target });

  if (entries.length === 0) {
    console.log(chalk.yellow('\nNo resources found with those filters.\n'));
    return;
  }

  // Group by type
  const grouped = entries.reduce<Record<string, typeof entries>>((acc, e) => {
    (acc[e.type] ??= []).push(e);
    return acc;
  }, {});

  console.log(chalk.bold(`\n📦 ${config.catalogRepo} (${entries.length} resources)\n`));

  for (const [type, items] of Object.entries(grouped)) {
    console.log(chalk.bold(chalk.underline(type.toUpperCase() + 'S')));
    for (const item of items) {
      const targets = item.targets ? chalk.dim(` [${item.targets.join('|')}]`) : '';
      console.log(`  ${chalk.cyan(item.name.padEnd(22))} ${chalk.dim('v' + item.version)}${targets}`);
      console.log(`  ${' '.repeat(22)} ${item.description}`);
    }
    console.log();
  }
}

async function listInstalled(opts: { type?: ResourceType; target?: AssistantTarget }): Promise<void> {
  const record = await loadInstalled();
  let resources = record.resources;
  if (opts.type) resources = resources.filter(r => r.type === opts.type);
  if (opts.target) resources = resources.filter(r => r.target === opts.target);

  if (resources.length === 0) {
    console.log(chalk.yellow('\nNo resources installed yet. Run `awc install <name>`.\n'));
    return;
  }

  console.log(chalk.bold(`\n✅ Installed resources (${resources.length})\n`));
  for (const r of resources) {
    const pinned = r.pinned ? chalk.yellow(' [pinned]') : '';
    console.log(`  ${chalk.cyan(r.name)} ${chalk.dim('v' + r.version + ' [' + r.type + '] →')} ${r.installedPath}${pinned}`);
  }
  console.log();
}
