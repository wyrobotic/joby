---
name: prd-workflow
description: PRD naming convention and full workflow protocol for all projects. Use when writing a PRD at the end of a design session, or when asked about the PRD process, naming convention, or how to hand off work to Claude Code.
---

# PRD Workflow Protocol

Governs how design decisions get written up as PRDs and handed to Claude Code for implementation. Applies to all projects. Full protocol reference: `Claude KB/_Workflow-Protocol.md` in Obsidian.

---

## The Three Tools (and their jobs)

| Tool | Job | Nothing Else |
|---|---|---|
| **Obsidian** | Knowledge base — specs, context, epics, decisions, backlog | PRD backup only, not primary |
| **Desktop Commander** | Write PRDs to codebase, read source files | Not for knowledge storage |
| **Linear** | One issue per Epic, status only | No phase issues, no specs |

**Cognee is retired.** Do not use it.

---

## PRD Naming Convention

```
PRD_YYMMDD_N_Short-Descriptor.md
```

| Part | Meaning | Example |
|---|---|---|
| `YYMMDD` | Date written | `260321` = March 21 2026 |
| `N` | Sequence that day | `1`, `2`, `3`... restarts each day |
| `Short-Descriptor` | Kebab-case description | `Persona-Buyer-Journey-Redesign` |

---

## Where PRDs Live

**Primary (always write here first):**
```
[project]/_bmad-output/planning-artifacts/PRD_*.md
```

**Archive when complete:**
```
[project]/_bmad-output/planning-artifacts/_complete/PRD_*.md
```

**Backup copy (after primary is written):**
```
Claude KB/[Project]/PRDs/PRD_*.md  ← Obsidian
```

---

## The Full Build Workflow

```
1. Idea → backlog.md in Obsidian
2. Ready to build:
   → Create Epics/EPIC_NNN_Title.md in Obsidian
   → Create one Linear issue (status tracking only)
   → Write PRD to _bmad-output/planning-artifacts/ via Desktop Commander
   → Save backup copy to Claude KB/[Project]/PRDs/ in Obsidian
   → Add PRD to context.md queue

3. Hand to Claude Code:
   "Read [PRD path], run /prepare, update [Epic file] PACT checklist as you go"

4. Claude Code executes PACT phases:
   → Ticks phases in Epic file
   → Updates Linear to In Progress
   → Updates Linear to Done when TEST passes

5. Session end:
   → Update context.md
   → Append to decisions.md if anything locked
   → Update Linear status if changed
```

---

## Writing PRDs

Use Desktop Commander `write_file`, chunked in ≤30 line pieces.

PRD minimum structure:
- Overview (what and why)
- Background & rationale
- Detailed changes (UI, data model, API, AI)
- Out of scope
- Acceptance criteria (checklist — this is Claude Code's definition of done)

After writing primary to codebase, tell Peter:
*"PRD written at [path] — ready for `/prepare` in Claude Code."*

Then save backup to Obsidian `Claude KB/[Project]/PRDs/`.

---

## Session End Checklist

- [ ] PRD written to `_bmad-output/planning-artifacts/`
- [ ] Backup saved to Obsidian `Claude KB/[Project]/PRDs/`
- [ ] Epic file created in Obsidian `Claude KB/[Project]/Epics/`
- [ ] Linear issue created with Epic ID in Epic frontmatter
- [ ] `context.md` updated with new PRD in queue
- [ ] `decisions.md` updated if anything was locked this session
