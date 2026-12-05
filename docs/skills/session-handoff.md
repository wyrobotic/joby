---
name: session-handoff
description: Session continuity for platform development. Use when a conversation thread gets too long and needs to continue in a new thread. Commit current context to Obsidian so it can be retrieved and the conversation picks up without losing state. Trigger phrases: "this is getting long", "let's start a new thread", "commit context", "handoff", "save context", "continue in new thread".
---

# Session Handoff Skill

When a conversation thread is getting too long, commit the current context to Obsidian so it can be retrieved in a new conversation and work continues seamlessly.

---

## The Core Problem This Skill Solves

Summaries lose precision. When exact decisions, data model fields, business rules, or strategic specifications have been defined in a conversation, paraphrasing them causes continuity failures. The next thread gets a shadow of the real decision and work drifts.

**The rule: precise things are committed precisely. Verbatim if necessary.**

---

## When to Use

- Conversation thread is getting long and context is at risk
- User says "let's start a new thread", "commit context", "handoff", "this is getting long"
- At a natural stopping point mid-session where work will continue

---

## What to Commit

### Two Types of Content — Different Treatment

**Type 1 — Precise Decisions and Specifications**
These must be committed with full detail, not summarized. This includes:
- Data model fields, column names, types, constraints
- Business rules and enforcement logic
- UI/UX design decisions (exact tab names, navigation behavior, component layout)
- Naming conventions and terminology decisions
- Workflow rules and state machine logic
- Any decision that was explicitly "locked"

**Commit these verbatim or with full structural detail.** Do not compress them.

**Type 2 — Context and Progress**
These can be summarized:
- What area of the product we were working on
- The general direction of the conversation
- What was completed vs what is still in progress
- What the next action is

---

## Where to Commit

Write to the project's Obsidian KB folder. Read `project-context.md` for the
Obsidian KB path (under `KB & Protocol`). Save the handoff to:

`{KB path}/Project/session-handoff-YYMMDD.md`

Use the Obsidian MCP tool `create_vault_file` to write the file.

---

## Handoff Format

```
# Context Handoff — [DATE]

## In Progress
[What we are currently working on — specific feature or design area]

## Precise Decisions Locked This Thread
[DO NOT SUMMARIZE THESE — include full detail]

### [Decision Area 1 — e.g. "Content Format Object Model"]
[Full verbatim detail of the decision, including any field names, rules,
constraints, terminology, or specifications that were agreed upon]

### [Decision Area 2 — e.g. "Brand Voice Rename"]
[Full verbatim detail...]

## Design Specifications (if any)
[Any UI/UX specs, data models, or workflow designs produced this thread —
include full detail, not summaries]

## Where We Stopped
[Exact stopping point — the last thing completed or discussed]

## What Was NOT Finished
[Anything that was being worked through but not concluded]

## Next Action
[The specific first thing to do in the new thread — precise, not vague]

## PRD Queue
[List any PRDs currently in _bmad-output/planning-artifacts/ waiting for Claude Code]
```

---

## What Good Looks Like

**Bad (too vague — loses precision):**
> "Decided to rename channel assignments to content formats throughout the system"

**Good (preserves precision):**
> "### channelAssignments → contentFormats Rename
> Full rename throughout: DB column `channel_assignments` → `content_formats` on `brand_voices` table, schema field, TypeScript types, service layer, API routes, components, and all test files.
> UI label changes: 'Channel Assignments' → 'Formats' on Profile tab.
> `primaryChannel` on personas is NOT renamed — different concept, leave untouched."

---

## After Saving

Tell the user exactly what to reference in the new thread:

> "New thread started. Read the session handoff at `{KB path}/Project/session-handoff-YYMMDD.md` in Obsidian, then continue with [next action]."

---

## In the New Thread

When the user starts a new thread and references a handoff:
1. Read the handoff file from Obsidian using `get_vault_file`
2. Read the full handoff entry — do not skim
3. Restate the precise decisions that were locked so the user can confirm continuity
4. Continue from exactly where the previous thread left off
