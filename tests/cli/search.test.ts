import { describe, it, expect } from 'vitest';
import { filterEntries } from '../../src/lib/search.js';
import type { CatalogEntry } from '../../src/lib/types.js';

const FIXTURES: CatalogEntry[] = [
  { name: 'python', type: 'skill', version: '1.0.0', description: 'Python coding conventions.', tags: ['python', 'lint'], targets: ['copilot', 'claude', 'amp'], license: 'MIT', path: 'catalogue/skills/python/SKILL.md' },
  { name: 'jira', type: 'skill', version: '1.0.0', description: 'Jira issue management.', tags: ['jira', 'agile'], targets: ['copilot', 'claude'], license: 'MIT', path: 'catalogue/skills/jira/SKILL.md' },
  { name: 'code-reviewer', type: 'agent', version: '1.0.0', description: 'Structured code reviews.', tags: ['code-review', 'quality'], targets: ['copilot', 'claude', 'amp'], license: 'MIT', path: 'catalogue/agents/code-reviewer/AGENT.md' },
];

describe('filterEntries', () => {
  it('returns all with no filters', () => expect(filterEntries(FIXTURES, {})).toHaveLength(3));
  it('filters by name query', () => expect(filterEntries(FIXTURES, { query: 'python' })).toHaveLength(1));
  it('filters by tag query', () => expect(filterEntries(FIXTURES, { query: 'agile' })[0].name).toBe('jira'));
  it('filters by type', () => expect(filterEntries(FIXTURES, { type: 'agent' })).toHaveLength(1));
  it('filters by target amp', () => expect(filterEntries(FIXTURES, { target: 'amp' })).toHaveLength(2));
  it('returns empty for no match', () => expect(filterEntries(FIXTURES, { query: 'zzzz' })).toHaveLength(0));
});
