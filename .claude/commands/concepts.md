List all concept docs in the project with their state and maturity scores.

Read `.claude/skills/concept-workspace.md` for the concept workspace protocol.

## Step 1: Find the Concepts folder

Read `project-context.md` to get the Obsidian KB path. The Concepts folder
is at `{KB path}/Concepts/` with subfolders `Ready/`, `Developing/`, and `Shipped/`.

## Step 2: Read each subfolder

### Ready (PRD queue)

Read `Ready/_index.md` using `get_vault_file`. This contains the ordered PRD
queue. Also use `list_vault_files` on the `Ready/` directory to find individual
concept docs. For each doc (skip `_index.md`), read frontmatter to extract:
- Name (from the `# Concept: {name}` heading)
- Maturity score (should be all `clear`)
- Last touched date

### Developing

Read `Developing/_index.md` using `get_vault_file`. This contains developing
concepts with maturity scores. Also use `list_vault_files` on the `Developing/`
directory. For each doc (skip `_index.md`), read frontmatter to extract:
- Name (from the `# Concept: {name}` heading)
- Status (exploring / converging / abandoned)
- Maturity score (problem, solution, scope)
- Last touched date
- Created date

### Shipped

Use `list_vault_files` on the `Shipped/` directory. Only count the files —
no need to read details.

## Step 3: Display the results

Show three sections:

```
## Ready for PRD ({count})
Ordered queue from Ready/_index.md:
| # | Concept | Last touched |
|---|---------|--------------|
| 1 | ...     | 2026-04-05   |

## Developing ({count})
| Concept | Status | Problem | Solution | Scope | Last touched |
|---------|--------|---------|----------|-------|--------------|
| ...     | exploring | fuzzy | fuzzy | fuzzy | 2026-04-05   |

## Shipped ({count})
{count} concepts archived.
```

If a section is empty, omit it entirely.

## Step 4: Suggest next actions

Based on what's in flight, suggest:
- **Ready for PRD concepts** → "Run `/prd {name}` to draft the PRD"
- **Stuck concepts** (last touched > 14 days ago, still exploring in Developing/) → "Concept `{name}` has been exploring for {N} days. Review, advance, or abandon?"
- **Nothing active** → "No concepts in flight. Use `/explore {name}` to start a new one."

## Rules

- **Read-only** — this command never modifies concept docs
- **Don't load full concept body** — only frontmatter and headings, to stay concise
- **Sort Developing concepts** by last-touched date descending
- **Preserve Ready queue order** — display in the order from `_index.md`
