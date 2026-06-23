# awesome-ai-cli

> The CLI for the awesome-ai catalog. Install reusable AI skills, agents, prompts, and instructions into any project.

---

## Install

```bash
# Clone and link globally (no npm publish needed)
git clone https://github.com/vikashsinghdoc/awesome-ai-cli
cd awesome-ai-cli
npm install
npm run build
npm link

# awc is now available globally
awc --version
```

---

## Quick Start

```bash
# In any project — point at your catalog repo
awc init --catalog vikashsinghdoc/awesome-ai-catalog --target claude

# Find resources
awc search python
awc list

# Install a resource
awc install python
awc install code-reviewer

# Keep up to date
awc update

# Check your setup
awc doctor
```

---

## Commands

### `awc init`
Initialise a project and point it at a catalog repo on GitHub.

```bash
awc init --catalog vikashsinghdoc/awesome-ai-catalog --target claude
awc init --catalog vikashsinghdoc/awesome-ai-catalog --target copilot
awc init --catalog vikashsinghdoc/awesome-ai-catalog --target amp
```

Creates `.ai-catalog/config.json` and a bootstrap assistant file (`CLAUDE.md`, `.github/copilot-instructions.md`, or `AGENTS.md`).

---

### `awc search <query>`
Search the catalog by name, tag, or description.

```bash
awc search python
awc search "code review"
awc search testing --type skill
awc search jira --target claude
```

---

### `awc list`
Browse all catalog resources or see what's installed.

```bash
awc list
awc list --type skill
awc list --type agent
awc list --installed
```

---

### `awc install <name>`
Install a resource from GitHub into the current project.

```bash
awc install python
awc install jira --target copilot
awc install code-reviewer --type agent
awc install typescript --version 1.0.0
```

Files are written to the correct path for your target:
- **claude** → `.claude/skills/python/SKILL.md`
- **copilot** → `.github/skills/python.skill.md`
- **amp** → `.agents/skills/python/SKILL.md`

---

### `awc update`
Refresh installed resources to the latest versions.

```bash
awc update
awc update --resource python
```

Pinned resources (marked `"pinned": true` in `.ai-catalog/installed.json`) are skipped.

---

### `awc doctor`
Validate your local setup.

```bash
awc doctor
```

Reports missing files, outdated versions, and config issues.

---

### `awc skill-cop <file>`
Check the quality of a skill file and get a score out of 100.

```bash
# Check a skill you're writing
awc skill-cop ./my-skill/SKILL.md

# Check any markdown file
awc skill-cop catalogue/skills/python/SKILL.md
```

Returns a score, grade (A–F), per-category breakdown, and specific suggestions to improve.

Exits with code 1 if the grade is D or F — useful in CI.

---

## How it fetches resources

All catalog data is fetched directly from GitHub raw URLs at runtime:

```
https://raw.githubusercontent.com/<owner>/<repo>/main/catalog-index.json
https://raw.githubusercontent.com/<owner>/<repo>/main/catalogue/skills/python/SKILL.md
```

No local copy of the catalog is needed.

---

## Development

```bash
npm install
npm run build   # compile TypeScript
npm test        # run tests
npm link        # make awc available globally
```

---

## License

MIT
