End the current work session cleanly.

## Step 1: Summarise what happened

Review the session and produce a summary covering:
- Features or fixes completed this session
- Key decisions made and their rationale
- Blockers or unresolved issues
- Which agents were spawned and their outputs
- Anything NOT captured in task descriptions

Save to: `docs/sessions/YYYY-MM-DD-{short-description}.md`

## Step 2: Update codebase-context.md

If significant architectural changes were made, update the relevant sections
of codebase-context.md to reflect the current state.

## Step 3: Update progress log

Read `.claude/skills/progress-log.md` and follow the protocol to update the
Obsidian progress log. Show the entry to the user for approval before writing.
This is the non-technical summary used to orient new Claude Desktop conversations.

## Step 3.5: Cross-project signal check

Read `.claude/skills/cross-project-signal.md` and follow the protocol. Apply
the rubric rigorously — **most sessions log nothing**, and that is correct.
Only log observations that are cross-cutting, recurring, or a net-new
reusable pattern. Show any proposed entry to the user for approval before
writing to `shared-skills/IMPROVEMENTS.md`.

## Step 4: Commit to pact-memory

Read `.claude/skills/pact-memory.md` and save anything from this session:
- Architecture decisions
- Debugging breakthroughs or non-obvious root causes
- Patterns discovered or established
- Lessons learned

## Step 5: Linear housekeeping

Ask if any Linear issues should be updated or closed.

## Step 6: Confirm handoff

Tell the user: what was saved, what is still in progress,
and the suggested first step for the next session.
