import type { CatalogEntry } from './types.js';

const GITHUB_RAW = 'https://raw.githubusercontent.com';

/**
 * Fetch the catalog-index.json from a GitHub repo.
 * repo format: "owner/repo" e.g. "owner/awesome-ai"
 * branch defaults to "main"
 */
export async function fetchCatalogIndex(repo: string, branch = 'main'): Promise<CatalogEntry[]> {
  const url = `${GITHUB_RAW}/${repo}/${branch}/catalog-index.json`;

  let res: Response;
  try {
    res = await fetch(url);
  } catch (e: unknown) {
    throw new Error(
      `Could not reach GitHub. Check your internet connection.\n  URL: ${url}\n  ${(e as Error).message}`
    );
  }

  if (res.status === 404) {
    throw new Error(
      `catalog-index.json not found in repo "${repo}" on branch "${branch}".\n` +
      `Make sure the repo is public and the catalog-index.json exists at the root.`
    );
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch catalog index: HTTP ${res.status} from ${url}`);
  }

  return res.json() as Promise<CatalogEntry[]>;
}

/**
 * Fetch a raw resource file (SKILL.md, AGENT.md etc.) from GitHub.
 * filePath is the path within the repo, e.g. "resources/skills/python/SKILL.md"
 */
export async function fetchResourceFile(
  repo: string,
  filePath: string,
  branch = 'main'
): Promise<string> {
  const url = `${GITHUB_RAW}/${repo}/${branch}/${filePath}`;

  let res: Response;
  try {
    res = await fetch(url);
  } catch (e: unknown) {
    throw new Error(
      `Could not reach GitHub. Check your internet connection.\n  ${(e as Error).message}`
    );
  }

  if (res.status === 404) {
    throw new Error(`Resource file not found on GitHub: ${filePath}`);
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch resource file: HTTP ${res.status} from ${url}`);
  }

  return res.text();
}
