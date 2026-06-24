# awesome-ai-cli

> The CLI for the awesome-ai catalog. Install and manage reusable AI skills, agents, prompts, and instructions for AI coding assistants.

---

## Overview

`awc` is a package manager for AI resources.

It allows developers to:

- Discover reusable AI skills, agents, prompts, and instructions
- Install AI resources into projects
- Manage resources from a GitHub-based catalog
- Validate AI skills using the Skill Architect framework
- Update installed resources as the catalog evolves

Supported AI targets:

- Claude
- GitHub Copilot
- Amp

---

# Installation

## Install from GitHub

Clone the CLI repository:

```bash
git clone https://github.com/vikashsinghdoc/awesome-ai-cli.git

cd awesome-ai-cli
```

Install dependencies:

```bash
npm install
```

Build the CLI:

```bash
npm run build
```

Install globally:

```bash
npm link
```

Verify installation:

```bash
awc --version
```

The `awc` command is now available globally.

---

# Quick Start

## 1. Initialise a project

Inside any project, connect the project to the AI resource catalog:

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target claude
```

Supported targets:

```text
claude
copilot
amp
```

Examples:

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target claude
```

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target copilot
```

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target amp
```

This creates:

```
.ai-catalog/
└── config.json
```

and a target-specific assistant configuration file.

Claude:

```
CLAUDE.md
```

GitHub Copilot:

```
.github/copilot-instructions.md
```

Amp:

```
AGENTS.md
```

---

# Browse Resources

## Search

Search resources by name, tags, or description:

```bash
awc search python
```

Examples:

```bash
awc search "code review"

awc search testing --type skill

awc search jira --target claude
```

---

## List Resources

View all available resources:

```bash
awc list
```

Filter by resource type:

```bash
awc list --type skill

awc list --type agent

awc list --type prompt
```

Show installed resources:

```bash
awc list --installed
```

---

# Install Resources

Install any resource from the catalog:

```bash
awc install python
```

Examples:

```bash
awc install skill-architect

awc install jira

awc install code-reviewer
```

Install with additional options:

```bash
awc install jira --target copilot
```

```bash
awc install code-reviewer --type agent
```

```bash
awc install typescript --version 1.0.0
```

---

# Installation Locations

Resources are installed based on the selected AI target.

## Claude

```
.claude/
└── skills/
    └── python/
        └── SKILL.md
```

---

## GitHub Copilot

```
.github/
└── skills/
    └── python.skill.md
```

---

## Amp

```
.agents/
└── skills/
    └── python/
        └── SKILL.md
```

---

# Update Resources

Refresh installed resources:

```bash
awc update
```

Update a specific resource:

```bash
awc update --resource python
```

Resources marked as pinned:

```json
{
  "pinned": true
}
```

are skipped during updates.

---

# Skill Quality Checking

`awc skill-cop` evaluates AI skills using the Skill Architect scoring framework.

Check a skill:

```bash
awc skill-cop ./my-skill/SKILL.md
```

Example:

```bash
awc skill-cop resources/skills/python/SKILL.md
```

The output includes:

- Overall score
- Grade (A-F)
- Category breakdown
- Strengths
- Issues
- Improvement recommendations

The command exits with code `1` for low-quality skills, making it suitable for CI pipelines.

Example:

```bash
awc skill-cop ./SKILL.md
```

---

# Validate Setup

Run:

```bash
awc doctor
```

The doctor command checks:

- CLI installation
- Catalog connection
- Project configuration
- Installed resources
- Version mismatches
- Missing files

---

# How Catalog Fetching Works

The CLI does not clone or store the catalog locally.

Resources are fetched directly from GitHub.

Catalog index:

```
https://raw.githubusercontent.com/<owner>/<repo>/main/catalog-index.json
```

Example:

```
https://raw.githubusercontent.com/vikashsinghdoc/awesome-ai/main/catalog-index.json
```

Resources are resolved using paths defined inside:

```
catalog-index.json
```

Example:

```json
{
  "name": "skill-architect",
  "type": "skill",
  "path": "resources/skills/skill-architect/SKILL.md"
}
```

---

# Using Your Own Catalog

You can create your own AI resource catalog.

Recommended structure:

```
awesome-ai
│
├── catalog-index.json
│
└── resources
    │
    ├── skills
    │   └── my-skill
    │       └── SKILL.md
    │
    ├── agents
    │   └── my-agent
    │       └── AGENT.md
    │
    ├── prompts
    │   └── my-prompt
    │       └── PROMPT.md
    │
    └── instructions
        └── my-rules
            └── INSTRUCTIONS.md
```

Then users can connect:

```bash
awc init \
--catalog <github-user>/<catalog-repository> \
--target claude
```

Example:

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target copilot
```

---

# Complete New User Flow

A new user can install everything with:

```bash
git clone https://github.com/vikashsinghdoc/awesome-ai-cli.git

cd awesome-ai-cli

npm install

npm run build

npm link
```

Inside their project:

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target copilot
```

Browse:

```bash
awc list
```

Install:

```bash
awc install skill-architect
```

---

# Development

Clone:

```bash
git clone https://github.com/vikashsinghdoc/awesome-ai-cli.git

cd awesome-ai-cli
```

Install dependencies:

```bash
npm install
```

Build:

```bash
npm run build
```

Run tests:

```bash
npm test
```

Link locally:

```bash
npm link
```

Run:

```bash
awc --help
```

---

# Troubleshooting

## Catalog not found

Verify:

```bash
awc init \
--catalog vikashsinghdoc/awesome-ai \
--target claude
```

Check that:

- Repository exists
- Repository is public
- `catalog-index.json` exists at the root
- Default branch is `main`

---

## Resource not found

List available resources:

```bash
awc list
```

Ensure the resource exists in:

```
catalog-index.json
```

---

## Remove CLI installation

Remove the global CLI:

```bash
npm uninstall -g awesome-ai
```

or:

```bash
npm unlink -g awesome-ai
```

---

# License

MIT
