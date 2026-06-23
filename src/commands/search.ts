import chalk from 'chalk';
import { loadConfig } from '../lib/config.js';
import { fetchCatalogIndex } from '../lib/github.js';
import { filterEntries } from '../lib/search.js';
import type { ResourceType, AssistantTarget } from '../lib/types.js';

const TYPE_COLOR: Record<string, (s: string) => string> = {
  skill:       (s) => chalk.blue(s),
  agent:       (s) => chalk.magenta(s),
  instruction: (s) => chalk.green(s),
  prompt:      (s) => chalk.yellow(s),
  tool:        (s) => chalk.red(s),
};

export async function runSearch(
  query: string,
  opts: { type?: ResourceType; target?: AssistantTarget }
): Promise<void> {
  const config = await loadConfig();
  console.log(chalk.dim(`\nFetching catalog from ${config.catalogRepo}...`));

  const index = await fetchCatalogIndex(config.catalogRepo);
  const results = filterEntries(index, { query, type: opts.type, target: opts.target });

  if (results.length === 0) {
    console.log(chalk.yellow(`\nNo results for "${query}"\n`));
    return;
  }

  console.log(chalk.bold(`\nFound ${results.length} result(s) for "${query}":\n`));

  for (const entry of results) {
    const colorFn = TYPE_COLOR[entry.type] ?? ((s: string) => s);
    const typeLabel = colorFn(`[${entry.type}]`.padEnd(14));
    const targets = entry.targets ? chalk.dim(` (${entry.targets.join(', ')})`) : '';
    console.log(`  ${typeLabel} ${chalk.bold(entry.name)} ${chalk.dim('v' + entry.version)}${targets}`);
    console.log(`               ${entry.description}`);
    console.log(`               ${chalk.dim('tags: ' + entry.tags.join(', '))}\n`);
  }

  console.log(chalk.dim('Install with: awc install <name>\n'));
}
