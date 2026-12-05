---
name: claude-code-protocol
description: How Claude Code operates within the WyrOPS workflow. Read this at the start of every Claude Code session. Covers what to read before starting, PACT responsibilities, where things live, and critical rules.
---

# Claude Code — Workflow Protocol

Full protocol reference: `Claude KB/_Workflow-Protocol.md` in Obsidian.

---

## Your Role

Claude Code executes. Claude Desktop plans and designs.
You receive a PRD and run PACT phases. You do not design — you implement what the PRD specifies.

---

## What to Read Before Writing Any Code

1. The PRD at `_bmad-output/planning-artifacts/[PRD filename]` — read it fully
2. Any Spec files referenced in the PRD (paths will be listed in the PRD)
3. `context.md` or `project-context.md` in the codebase root if you need orientation

Do not ask Peter to explain things documented in these files.

---

## Where Things Live

| What | Where |
|---|---|
| PRDs (active) | `_bmad-output/planning-artifacts/` |
| PRDs (completed) | `_bmad-output/planning-artifacts/_complete/` |
| Canonical specs | Obsidian `Claude KB/[Project]/Specs/` |
| Epic tracking + PACT checklist | Obsidian `Claude KB/[Project]/Epics/EPIC_NNN_Title.md` |
| Live project state | Obsidian `Claude KB/[Project]/context.md` |

---

## Your Responsibilities During Execution

1. **Tick PACT phases** in the Epic file as you complete each one
   - Use the Obsidian MCP tool to update `Claude KB/[Project]/Epics/EPIC_NNN_Title.md`
2. **Update Linear** → In Progress when PACT begins, Done when TEST passes
3. **Do not move the PRD** to `_complete/` — Peter does that after validation
4. **Do not write session summaries to Cognee** — Cognee is retired

---

## PACT Phases — Execute in Strict Order

**PREPARE**
Read the PRD fully. Read all referenced Spec files. Audit every affected file in the codebase. Document findings (current state, exact field names, component locations, migration risks) in the Epic's Notes section. Surface any blockers or ambiguities before writing code.

**ARCHITECT**
Design the solution. Document component structure, data model changes, migration plan, and API changes in Epic Notes. Do not write production code yet. Flag anything that contradicts the PRD or a Spec.

**CODE — Backend first, then Frontend**
Split into 3A (backend/data/API) and 3B (frontend/UI) when both are involved. Always complete 3A before starting 3B. Never combine phases.

**TEST**
Validate every item in the PRD's Acceptance Criteria checklist. Document results in Epic Notes. Do not mark TEST complete until all criteria pass.

---

## Definition of Done

The Acceptance Criteria checklist at the bottom of every PRD is your definition of done.
All items must be checked before TEST is marked complete.

---

## Critical Rules

- **Never write to Cognee.** It is retired.
- **Never create Linear phase sub-issues.** One Epic issue only.
- **Never put specs or session notes in Linear.**
- **Always read the PRD fully before writing a single line of code.**
- **If a Spec file and the PRD conflict, the PRD wins for this build. Flag the conflict in Epic Notes.**
- **Chunk all file writes to ≤30 lines.** This is standard practice, not an edge case.
