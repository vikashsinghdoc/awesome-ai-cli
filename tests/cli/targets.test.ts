import { describe, it, expect } from 'vitest';
import { resolveTargetPath } from '../../src/lib/targets.js';

describe('resolveTargetPath', () => {
  describe('copilot', () => {
    it('skill', () => expect(resolveTargetPath('python', 'skill', 'copilot')).toBe('.github/skills/python.skill.md'));
    it('instruction', () => expect(resolveTargetPath('typescript', 'instruction', 'copilot')).toBe('.github/instructions/typescript.instruction.md'));
    it('agent', () => expect(resolveTargetPath('code-reviewer', 'agent', 'copilot')).toBe('.github/agents/code-reviewer.agent.md'));
    it('prompt', () => expect(resolveTargetPath('pr-summary', 'prompt', 'copilot')).toBe('.github/prompts/pr-summary.prompt.md'));
  });

  describe('claude', () => {
    it('skill', () => expect(resolveTargetPath('python', 'skill', 'claude')).toBe('.claude/skills/python/SKILL.md'));
    it('instruction', () => expect(resolveTargetPath('typescript', 'instruction', 'claude')).toBe('.claude/instructions/typescript/INSTRUCTIONS.md'));
    it('agent', () => expect(resolveTargetPath('code-reviewer', 'agent', 'claude')).toBe('.claude/agents/code-reviewer/AGENT.md'));
  });

  describe('amp', () => {
    it('skill', () => expect(resolveTargetPath('python', 'skill', 'amp')).toBe('.agents/skills/python/SKILL.md'));
    it('agent', () => expect(resolveTargetPath('code-reviewer', 'agent', 'amp')).toBe('.agents/code-reviewer/AGENT.md'));
  });
});
