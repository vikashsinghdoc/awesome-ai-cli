import { readFile, writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { existsSync } from 'fs';
import type { CatalogConfig, InstalledRecord, InstalledResource } from './types.js';

const CONFIG_DIR = '.ai-catalog';
const CONFIG_FILE = 'config.json';
const INSTALLED_FILE = 'installed.json';

function configDir(cwd = process.cwd()): string {
  return path.join(cwd, CONFIG_DIR);
}

export function isInitialised(cwd = process.cwd()): boolean {
  return existsSync(path.join(configDir(cwd), CONFIG_FILE));
}

export async function ensureConfigDir(cwd = process.cwd()): Promise<void> {
  await mkdir(configDir(cwd), { recursive: true });
}

export async function loadConfig(cwd = process.cwd()): Promise<CatalogConfig> {
  const configPath = path.join(configDir(cwd), CONFIG_FILE);
  if (!existsSync(configPath)) {
    throw new Error(
      'This repo is not initialised. Run `awc init --catalog <owner/repo> --target <target>` first.'
    );
  }
  return JSON.parse(await readFile(configPath, 'utf-8')) as CatalogConfig;
}

export async function saveConfig(config: CatalogConfig, cwd = process.cwd()): Promise<void> {
  await ensureConfigDir(cwd);
  const configPath = path.join(configDir(cwd), CONFIG_FILE);
  await writeFile(configPath, JSON.stringify(config, null, 2) + '\n', 'utf-8');
}

export async function loadInstalled(cwd = process.cwd()): Promise<InstalledRecord> {
  const installedPath = path.join(configDir(cwd), INSTALLED_FILE);
  if (!existsSync(installedPath)) return { resources: [] };
  return JSON.parse(await readFile(installedPath, 'utf-8')) as InstalledRecord;
}

export async function saveInstalled(record: InstalledRecord, cwd = process.cwd()): Promise<void> {
  await ensureConfigDir(cwd);
  const installedPath = path.join(configDir(cwd), INSTALLED_FILE);
  await writeFile(installedPath, JSON.stringify(record, null, 2) + '\n', 'utf-8');
}

export async function recordInstall(
  resource: Omit<InstalledResource, 'installedAt'>,
  cwd = process.cwd()
): Promise<void> {
  const record = await loadInstalled(cwd);
  const idx = record.resources.findIndex(
    r => r.name === resource.name && r.type === resource.type && r.target === resource.target
  );
  const entry: InstalledResource = { ...resource, installedAt: new Date().toISOString() };
  if (idx >= 0) {
    record.resources[idx] = entry;
  } else {
    record.resources.push(entry);
  }
  await saveInstalled(record, cwd);
}
