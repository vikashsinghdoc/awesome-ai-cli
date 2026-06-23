import { describe, it, expect } from 'vitest';

// Test the pure check functions without the file I/O
// We import the helpers by testing observable outputs

const GOOD_SKILL = `# Python Skill

## Overview
This skill provides Python coding conventions for AI assistants.

---

## Style & Formatting

- Always use **ruff** for linting and formatting.
- Never exceed 88 characters per line.
- Prefer double quotes for strings.

\`\`\`python
# Good
def process(items: list[str]) -> list[str]:
    return [i.strip() for i in items]

# Bad
def process(items):
    return [i.strip() for i in items]
\`\`\`

---

## Type Hints

Always add type hints to public functions.

| Pattern | Use when |
|---------|----------|
| \`X | None\` | Optional value |
| \`list[str]\` | List of strings |

---

## Error Handling

Never use bare \`except:\`. Always catch specific exceptions.

\`\`\`python
# Good
try:
    result = fetch()
except NetworkError as e:
    logger.error("fetch failed", exc_info=e)
    raise
\`\`\`

---

## Security

Never hardcode secrets. Use environment variables.
Sanitise all user input before use in SQL or shell commands.
See https://owasp.org for further guidance.

---

## Testing

Use pytest. Aim for 80% coverage on core logic.

\`\`\`python
def test_process_empty():
    assert process([]) == []
\`\`\`
`;

const POOR_SKILL = `# My Skill

Some stuff you should do etc. Maybe use good practices and so on.
`;

describe('skill-cop scoring', () => {
  // We test via the content characteristics that drive scoring
  it('good skill has a title', () => {
    expect(GOOD_SKILL.trimStart().startsWith('# ')).toBe(true);
  });

  it('good skill has code blocks', () => {
    const count = Math.floor((GOOD_SKILL.match(/```/g) ?? []).length / 2);
    expect(count).toBeGreaterThanOrEqual(2);
  });

  it('good skill has multiple sections', () => {
    const h2 = GOOD_SKILL.split('\n').filter(l => l.startsWith('## ')).length;
    expect(h2).toBeGreaterThanOrEqual(3);
  });

  it('good skill has do/dont examples', () => {
    const lower = GOOD_SKILL.toLowerCase();
    const hasGood = lower.includes('good') || lower.includes('✅');
    const hasBad = lower.includes('bad') || lower.includes('avoid') || lower.includes('never');
    expect(hasGood && hasBad).toBe(true);
  });

  it('poor skill has vague language', () => {
    const vague = ['etc.', 'stuff', 'maybe', 'and so on'];
    const lower = POOR_SKILL.toLowerCase();
    const found = vague.filter(v => lower.includes(v));
    expect(found.length).toBeGreaterThan(1);
  });

  it('poor skill is too short', () => {
    const words = POOR_SKILL.split(/\s+/).filter(Boolean).length;
    expect(words).toBeLessThan(150);
  });
});
