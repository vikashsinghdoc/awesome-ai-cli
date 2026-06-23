import type { ResourceType, AssistantTarget } from './types.js';

export function resolveTargetPath(
  name: string,
  type: ResourceType,
  target: AssistantTarget
): string {
  switch (target) {
    case 'copilot': return resolveCopilot(name, type);
    case 'claude':  return resolveClaude(name, type);
    case 'amp':     return resolveAmp(name, type);
  }
}

function resolveCopilot(name: string, type: ResourceType): string {
  const map: Record<ResourceType, string> = {
    skill:       `.github/skills/${name}/SKILL.md`,
    instruction: `.github/instructions/${name}/INSTRUCTIONS.md`,
    agent:       `.github/agents/${name}/AGENT.md`,
    prompt:      `.github/prompts/${name}/PROMPT.md`,
    tool:        `.github/tools/${name}/TOOL.md`,
  };
  return map[type];
}

function resolveClaude(name: string, type: ResourceType): string {
  const map: Record<ResourceType, string> = {
    skill:       `.claude/skills/${name}/SKILL.md`,
    agent:       `.claude/agents/${name}/AGENT.md`,
    instruction: `.claude/instructions/${name}/INSTRUCTIONS.md`,
    prompt:      `.claude/prompts/${name}/PROMPT.md`,
    tool:        `.claude/tools/${name}/TOOL.md`,
  };
  return map[type];
}

function resolveAmp(name: string, type: ResourceType): string {
  const map: Record<ResourceType, string> = {
    skill:       `.amp/skills/${name}/SKILL.md`,
    agent:       `.amp/agents/${name}/AGENT.md`,
    instruction: `.amp/instructions/${name}/INSTRUCTIONS.md`,
    prompt:      `.amp/prompts/${name}/PROMPT.md`,
    tool:        `.amp/tools/${name}/TOOL.md`,
  };
  return map[type];
}

export const BOOTSTRAP_CONTENT: Record<AssistantTarget, { file: string; content: string }> = {
  copilot: {
    file: '.github/copilot-instructions.md',
    content: `# Copilot Instructions\n\nThis repo uses the awesome-ai catalog.\nSkills: \`.github/copilot/skills/\` | Instructions: \`.github/copilot/instructions/\` | Agents: \`.github/copilot/agents/\`\n\nRun \`awc list --installed\` to see what's installed.\n`,
  },
  claude: {
    file: 'CLAUDE.md',
    content: `# Claude Instructions\n\nThis repo uses the awesome-ai catalog.\nSkills: \`.claude/skills/\` | Instructions: \`.claude/instructions/\` | Agents: \`.claude/agents/\`\n\nRun \`awc list --installed\` to see what's installed.\n`,
  },
  amp: {
    file: 'AGENTS.md',
    content: `# Agents\n\nThis repo uses the awesome-ai catalog.\nSkills: \`.agents/skills/\` | Agents: \`.agents/\`\n\nRun \`awc list --installed\` to see what's installed.\n`,
  },
};

export async function promptForTarget(): Promise<AssistantTarget> {
  const readline = await import('node:readline/promises');
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question('No AI target detected. Choose target:\n1) Claude\n2) GitHub Copilot\n3) Amp\n4) All (Claude default)\nSelection: ');
  rl.close();
  if (answer.trim() === '2') return 'copilot';
  if (answer.trim() === '3') return 'amp';
  return 'claude';
}

export async function detectTarget(): Promise<AssistantTarget | null> {
  const fs = await import('fs');
  if (fs.existsSync('.claude')) return 'claude';
  if (fs.existsSync('.github')) return 'copilot';
  if (fs.existsSync('.amp')) return 'amp';
  return null;
}
