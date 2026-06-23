import type { CatalogEntry, ResourceType, AssistantTarget } from './types.js';

export interface SearchOptions {
  query?: string;
  type?: ResourceType;
  target?: AssistantTarget;
}

export function filterEntries(entries: CatalogEntry[], opts: SearchOptions): CatalogEntry[] {
  let results = [...entries];

  if (opts.type) {
    results = results.filter(e => e.type === opts.type);
  }

  if (opts.target) {
    results = results.filter(e => !e.targets || e.targets.includes(opts.target!));
  }

  if (opts.query) {
    const q = opts.query.toLowerCase();
    results = results.filter(e =>
      e.name.includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.tags.some(t => t.includes(q))
    );
  }

  return results;
}

export function semverGt(a: string, b: string): boolean {
  const parse = (v: string) => v.split('.').map(Number);
  const [aMaj, aMin, aPatch] = parse(a);
  const [bMaj, bMin, bPatch] = parse(b);
  if (aMaj !== bMaj) return aMaj > bMaj;
  if (aMin !== bMin) return aMin > bMin;
  return aPatch > bPatch;
}
