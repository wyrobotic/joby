Convert a mature concept into a PRD draft.

Read `.claude/skills/concept-workspace.md` for the concept workspace protocol.

## Step 1: Identify the concept

If $ARGUMENTS is provided, use that as the concept slug.
Otherwise, list concepts with `ready-for-prd` status and ask the user which to convert.

## Step 2: Validate maturity

Read the concept doc from `Ready/{slug}.md` in the project's Concepts folder.

If the doc is NOT found in `Ready/`, check `Developing/{slug}.md`:
- If found in `Developing/` → **Block the conversion**. Tell the user the
  concept is still in Developing and is not ready for PRD. Show the current
  maturity scores and suggest running `/explore {slug}` to advance them.
- If not found anywhere → tell the user no concept doc exists for that slug.

If found in `Ready/`, check the maturity score. If ANY of problem / solution / scope is NOT `clear`:
- **Block the conversion**
- Tell the user which dimensions are still fuzzy or defined
- Suggest running `/explore {slug}` to advance them first
- Do NOT proceed

## Step 3: Draft the PRD

Only proceed if all three maturity dimensions are `clear`.

Read the concept doc and draft a PRD that inherits from it:

| Concept section | PRD section |
|-----------------|-------------|
| Problem | Overview + Background & Rationale |
| User + Success outcome | User Goals |
| Locked decisions | In Scope / Acceptance Criteria |
| Rejected options | Out of Scope |
| Assumptions (evidence) | Background & Rationale |
| Assumptions (speculation) | Open Questions |
| Open questions | Open Questions |
| Related code | Implementation Notes |

Follow the PRD structure from the Obsidian Workflow Protocol:

```markdown
## Overview
## Background & Rationale
## Scope
### In Scope
### Out of Scope
## User Goals
## Key Actions
## Data Model Changes
## API Routes
## Acceptance Criteria
## Open Questions
## Implementation Notes
```

**PRD RULES (from Workflow Protocol):**
- NO visual design details (colors, Tailwind classes, pixel values, spacing)
- NO UI implementation micro-details (hover states, animation timing)
- Acceptance criteria written as BEHAVIORAL outcomes, not visual ones
- "The user can..." not "The component renders..."

**Data Model and API Routes**: If the concept doc has related code references,
use them to propose concrete schema changes and API routes. If the concept
didn't go deep enough on these, mark them as "To be refined during `/architect`"
rather than guessing.

## Step 4: Determine the filename

PRD filename format (from existing convention):
```
PRD_YYMMDD_{N}_{FeatureName}.md
```

Where:
- `YYMMDD` is today's date
- `N` is the sequence number for today (start at 1, increment if others exist)
- `FeatureName` is PascalCase

Check `_bmad-output/planning-artifacts/` for existing PRDs from today to determine N.

## Step 5: Show the draft for approval

Display the full PRD draft to the user for review. Do NOT write it yet.
Ask for approval, edits, or changes.

## Step 6: Write the PRD

After approval, write to `_bmad-output/planning-artifacts/{filename}.md`.

## Step 7: Update the concept doc

Update the concept doc in Obsidian:
- Change status from `ready-for-prd` to `shipped` (PRD drafted, execution pending)
- Add a "Decisions locked" entry: "YYYY-MM-DD: PRD drafted at _bmad-output/planning-artifacts/{filename}.md"
- Update `last_touched`

## Step 8: Report and suggest next step

Tell the user:
- PRD saved to `{path}`
- Concept doc status updated to `shipped`
- Next step: Run `/design` to start the design gate (if UI-touching) or `/prepare` directly (if backend-only)

## Rules

- **Never skip maturity check** — fuzzy concepts produce bad PRDs
- **Never invent decisions** — only use what's locked in the concept doc
- **Never include design details** — same rule as manual PRDs
- **Always show for approval** before writing
- **Update concept doc** after PRD is written (closes the loop)
