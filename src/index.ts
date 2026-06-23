#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { runInit } from './commands/init.js';
import { runSearch } from './commands/search.js';
import { runList } from './commands/list.js';
import { runInstall } from './commands/install.js';
import { runUpdate } from './commands/update.js';
import { runDoctor } from './commands/doctor.js';
import type { AssistantTarget, ResourceType } from './lib/types.js';

const program = new Command();

program
  .name('awc')
  .description('awesome-ai catalog CLI — manage reusable AI resources for any assistant')
  .version('0.1.0');

// ─── init ────────────────────────────────────────────────────────────────────
program
  .command('init')
  .description('Initialise this repo and point it at a catalog')
  .requiredOption('-c, --catalog <owner/repo>', 'GitHub catalog repo e.g. vikashsinghdoc/awesome-ai-catalog')
  .option('-t, --target <target>', 'Assistant target: copilot | claude | amp', 'copilot')
  .option('-f, --force', 'Overwrite existing bootstrap files', false)
  .action(async (opts) => {
    await runInit({ catalog: opts.catalog, target: opts.target as AssistantTarget, force: opts.force });
  });

// ─── search ──────────────────────────────────────────────────────────────────
program
  .command('search <query>')
  .description('Search the catalog by name, tag, or description')
  .option('--type <type>', 'Filter by type: skill | agent | instruction | prompt | tool')
  .option('--target <target>', 'Filter by target: copilot | claude | amp')
  .action(async (query, opts) => {
    await runSearch(query, {
      type: opts.type as ResourceType | undefined,
      target: opts.target as AssistantTarget | undefined,
    });
  });

// ─── list ────────────────────────────────────────────────────────────────────
program
  .command('list')
  .description('List catalog resources')
  .option('--type <type>', 'Filter by type')
  .option('--target <target>', 'Filter by target')
  .option('--installed', 'Show only installed resources in this repo', false)
  .action(async (opts) => {
    await runList({
      type: opts.type as ResourceType | undefined,
      target: opts.target as AssistantTarget | undefined,
      installed: opts.installed,
    });
  });

// ─── install ─────────────────────────────────────────────────────────────────
program
  .command('install <resource>')
  .description('Install a resource from the catalog into this repo')
  .option('--type <type>', 'Resource type (if name is ambiguous)')
  .option('-t, --target <target>', 'Override assistant target')
  .option('--version <version>', 'Install a specific version')
  .option('-f, --force', 'Overwrite existing file', false)
  .action(async (resource, opts) => {
    await runInstall(resource, {
      type: opts.type as ResourceType | undefined,
      target: opts.target as AssistantTarget | undefined,
      version: opts.version,
      force: opts.force,
    });
  });

// ─── update ──────────────────────────────────────────────────────────────────
program
  .command('update')
  .description('Update installed resources to latest catalog versions')
  .option('--resource <name>', 'Update only a specific resource')
  .action(async (opts) => {
    await runUpdate({ resource: opts.resource });
  });

// ─── doctor ──────────────────────────────────────────────────────────────────
program
  .command('doctor')
  .description('Validate local setup and check for issues')
  .action(async () => {
    await runDoctor();
  });

// ─── Error handling ──────────────────────────────────────────────────────────
program.parseAsync(process.argv).catch((err: Error) => {
  console.error(chalk.red('\n✖ Error: ' + err.message + '\n'));
  process.exit(1);
});
