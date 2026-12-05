Start the PREPARE phase of the PACT framework.

## PRD Naming Convention

PRDs from Claude Desktop follow this naming convention:
`PRD_YYMMDD_N_Short-Descriptor.md`

Examples:
- `PRD_260316_1_Brand-Voice-Fixes.md`
- `PRD_260316_2_Content-Formats.md`

Completed PRDs are archived to `_bmad-output/planning-artifacts/_complete/`.

## Step 1: Find the PRD

Check for a PRD in this order:
1. A specific file passed as $ARGUMENTS — e.g. `/prepare PRD_260316_1_Brand-Voice-Fixes.md`
   - Look for this file in `_bmad-output/planning-artifacts/`
2. If no argument — list all files in `_bmad-output/planning-artifacts/` (excluding `_complete/`)
   and ask: "Which PRD do you want to prepare? Here's what's queued:"
3. If folder is empty — tell the user:
   > "No PRDs found. You have two options:
   > - If the feature is well-defined, point me to a file or describe it and I'll treat it as a PRD
   > - If the feature is still fuzzy (assumptions unclear, options still open, scope not locked), use `/explore {concept-name}` first to develop the concept with codebase context, then `/prd {concept-name}` to draft the PRD"

Do NOT ask the user to paste content. Read the file directly.

## Step 2: Read supporting context

Before producing any output, read:
- `project-context.md` — stack, structure, critical decisions
- `codebase-context.md` — current codebase state
- Latest file in `docs/sessions/` — last session summary

Search pact-memory for relevant prior decisions on this feature area.

## Step 3: Spawn @pact-preparer

Delegate to @pact-preparer with:
- Input: the PRD file path (agent reads it directly — no pasting)
- Read: existing patterns in codebase relevant to this feature
- Output: `docs/preparation/{FEATURE_NAME}.md`
- Scope: requirements, patterns, edge cases, dependencies — NO implementation code

@pact-preparer must NOT re-ask questions already answered in the PRD.

## Step 4: Quality gate

Before advancing to /architect, confirm:
- [ ] Requirements documented in `docs/preparation/{FEATURE_NAME}.md`
- [ ] Existing patterns identified
- [ ] Edge cases captured
- [ ] Dependencies mapped
- [ ] Schema implications noted

## Step 5: Confirm and hand off

Tell the user what was found and what docs/preparation contains.
Remind the user: after /code completes and tests pass, run `/complete` to archive this PRD.
Next step: run `/architect`
