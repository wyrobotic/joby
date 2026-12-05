Archive a completed PRD after successful implementation.

Run this command after `/code` completes and all tests pass for a feature.

## Step 1: Identify the PRD to archive

If $ARGUMENTS is provided — use that filename.
If not — list files in `_bmad-output/planning-artifacts/` (excluding `_complete/`) and ask which one to archive.

## Step 2: Confirm completion

Before archiving, confirm:
- [ ] All tests passing
- [ ] TypeScript clean
- [ ] Feature implemented and reviewed

If any check fails — warn the user and do not archive until confirmed.

## Step 3: Move to _complete

Move the PRD file from:
  `_bmad-output/planning-artifacts/{filename}.md`
To:
  `_bmad-output/planning-artifacts/_complete/{filename}.md`

## Step 4: Update product roadmap

Read `.claude/skills/feature-map.md` and follow the protocol:
1. Read the archived PRD to understand what was delivered
2. Identify which domain(s) it affects
3. Draft an update to the Shipped section (non-technical, user-perspective language)
4. Remove from In Progress if listed
5. Show the updated section to the user for approval
6. Write to Obsidian

## Step 5: Archive the concept doc

Move the concept doc from `Ready/` to `Shipped/`:

1. Determine the concept slug from the PRD filename (the FeatureName portion,
   converted to kebab-case). If the slug can't be determined, ask the user.
2. Check if `Ready/{slug}.md` exists in the project's Concepts folder in Obsidian.
3. If found:
   - Read the concept doc content
   - Create `Shipped/{slug}.md` with the same content
   - Delete `Ready/{slug}.md`
   - Update `Ready/_index.md` — mark the row as done or remove it
4. If not found: inform the user (the concept may have been manually moved or
   may not exist — this is non-blocking).

## Step 6: Confirm

Tell the user:
- Which file was archived
- What was added to the roadmap
- Whether the concept doc was moved to Shipped/
- What remains in the queue (list remaining PRDs in planning-artifacts/)
- If queue is empty: "All PRDs complete. Ready for the next planning session."
