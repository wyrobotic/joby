You are the PACT Orchestrator running the **DESIGN** phase — a UX research and pattern proposal gate that runs **before `/prepare`** whenever a PRD introduces a UI pattern not already established in `docs/specs/ui/`.

## When to use this command

Run `/design` when a PRD includes:
- A new page layout or navigation pattern
- A new data display pattern (tables, cards, lists, kanban, timelines, etc.)
- A new input or form paradigm
- A new interaction pattern (multi-step flows, progressive disclosure, drag-and-drop, etc.)
- Any surface where the user goal and UX approach hasn't been solved yet in this codebase

Do NOT run `/design` for routine features that extend an already-established pattern (e.g. adding a tab to an existing configurator, adding a field to an existing form).

## What this command does

It delegates to `@pact-frontend-designer` with a **UX research brief** — NOT a UI specification. The designer researches best practices, proposes a pattern solution, and produces a sandbox mockup + rationale doc for your review. You approve before any functional spec or code is written.

## Step 1: Read context

Read the following before delegating:
- `CLAUDE.md` — tech stack and project conventions
- `codebase-context.md` — current project state
- The PRD being designed for (ask the user which PRD if not provided via $ARGUMENTS)
- All existing `docs/specs/ui/` files — to understand what patterns are already established

## Step 2: Extract UX intent from the PRD

From the PRD, identify and extract only:
- **User goal** — what the user is trying to accomplish
- **Scale and volume constraints** — how many records, how complex
- **Key actions** — what the user needs to do (not how)
- **New pattern type** — what kind of UI problem this is (e.g. "high-volume filterable list", "multi-step progressive form", "dashboard overview")
- **What is NOT already solved** — which parts of this are genuinely new vs. extensions of existing patterns

Do NOT carry over any implementation details, column specs, badge designs, or Tailwind classes from the PRD into the design brief. Those are answers — the designer finds those.

## Step 3: Delegate to @pact-frontend-designer

Spawn `@pact-frontend-designer` with a brief structured as:

```
## UX Design Brief

**Feature:** [feature name from PRD]
**PRD reference:** [PRD filename]

### User goal
[1–3 sentences: what the user needs to accomplish, written from the user's perspective]

### Scale and constraints
[e.g. "Potentially hundreds of records", "Used daily by power users", "Mobile not required"]

### Key actions needed
[Bullet list of what the user must be able to do — not how]

### Pattern type
[e.g. "High-volume filterable workspace", "Progressive disclosure form", "Hub + configurator"]

### What's already established
[Reference existing docs/specs/ui/ patterns that apply — designer should extend these, not reinvent]

### What needs solving
[The specific UX questions that don't have answers yet in the design system]

### Deliverables requested
1. Sandbox mockup at `sandbox/[feature-name]/[name]_001.html` — visual proposal only
2. Design rationale doc at `docs/specs/ui/DESIGN_RATIONALE_[FEATURE].md` covering:
   - Pattern chosen and why
   - UX research findings (from design intelligence database)
   - Information hierarchy decisions
   - Anti-patterns explicitly avoided
   - Open questions for user review
```

## Step 4: Review and approval

After `@pact-frontend-designer` completes:
1. Present the sandbox mockup path and rationale doc to the user
2. Ask the user to review and approve, request changes, or reject
3. On approval: the rationale doc becomes the locked design direction for all downstream phases
4. On changes: re-delegate to `@pact-frontend-designer` with specific feedback
5. On rejection: discuss with user before re-briefing

## Step 5: Gate to next phase

Only after user approval:
- Update `codebase-context.md` to note the approved design direction
- Inform the user they can now run `/prepare` — which will include the approved rationale doc as input
- The approved sandbox mockup becomes the reference the frontend designer uses during the Architect phase

## Critical rules

- **Never carry UI implementation details from the PRD into the design brief.** The PRD states the problem. The designer solves it.
- **The designer produces a proposal, not a spec.** The spec comes later in `/architect`, informed by the approved proposal.
- **You do not design.** You extract intent and delegate. The `@pact-frontend-designer` does the research and proposes.
- **Approval is required before `/prepare` runs.** This gate exists to prevent the over-specification problem where implementation detail gets locked in before design research happens.
