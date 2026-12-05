Pin important context to CLAUDE.md so it is always loaded in every session.

## Two Modes

### Mode 1: With Arguments
If $ARGUMENTS is provided, pin that specific context:

1. Read CLAUDE.md
2. Find or create the `## Pinned Context` section (after SESSION STARTUP PROTOCOL)
3. Add the entry with date tag:
   ```
   - <!-- pinned: YYYY-MM-DD --> {user's context}
   ```
4. Tell the user what was pinned

### Mode 2: Without Arguments (Session Review)
If no arguments provided, review the session for pin-worthy context:

1. Review the current session conversation
2. Identify context worth pinning. Good candidates:
   - Critical gotchas ("X doesn't work with Y because...")
   - Active constraints ("Don't use Z until version N")
   - Non-obvious patterns ("Always do A before B in this codebase")
   - Architectural decisions that affect daily work
3. Bad candidates (don't pin these):
   - Routine context easily found in code
   - Temporary task state (use TodoWrite)
   - Things already documented elsewhere
4. Show candidates to user for approval
5. Pin approved items

### Auto-Prune

On every invocation (either mode), scan existing pinned entries:
- Entries older than 30 days: ask user if still relevant
- If user says no (or doesn't respond), remove them
- This prevents the Pinned Context section from growing unbounded

### Target Section Format

```markdown
## Pinned Context

<!-- This section is managed by /pin-memory. Do not edit manually. -->
- <!-- pinned: 2026-04-07 --> Drizzle `returning()` broken with NeonDB serverless — use separate SELECT after INSERT
- <!-- pinned: 2026-04-05 --> Auth webhook fires before Clerk session is fully hydrated — add 500ms delay in middleware
```
