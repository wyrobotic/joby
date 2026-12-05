# Planning Artifacts

This folder receives PRD exports from Claude Desktop planning sessions.

## PRD Naming Convention

All PRDs follow this naming format:
`PRD_YYMMDD_N_Short-Descriptor.md`

- `YYMMDD` — date written (e.g. 260316 = March 16, 2026)
- `N` — sequence number for that day (1, 2, 3...)
- `Short-Descriptor` — brief kebab-case description

Examples:
- `PRD_260316_1_Brand-Voice-Fixes.md`
- `PRD_260316_2_Content-Formats.md`
- `PRD_260317_1_Segment-Configurator.md`

## Workflow

1. Finish a planning conversation in Claude Desktop
2. Claude Desktop writes a PRD to this folder using the naming convention above
3. Open Claude Code and run `/prepare PRD_YYMMDD_N_Short-Descriptor.md`
4. Claude Code runs `/architect` then `/code`
5. After tests pass, run `/complete` to archive the PRD

## Folder Structure

```
planning-artifacts/
  PRD_260316_1_Brand-Voice-Fixes.md    ← queued, ready to run
  PRD_260316_2_Content-Formats.md      ← queued, next in line
  _complete/
    PRD_260315_1_Campaign-Recipe.md    ← done, archived
```

## After /complete runs

The PRD is moved to `_complete/` — preserved for reference but out of the active queue.
The queue is whatever remains in this folder (excluding `_complete/`).
