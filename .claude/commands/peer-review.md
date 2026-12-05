Run a multi-agent review before committing or merging.

## Step 1: Determine scope

Ask the user (or read $ARGUMENTS) for the scope:
- Specific files or directories
- A feature name (looks in docs/architecture/ for context)
- "all" for full staged changes review

## Step 2: Security review

Spawn `@pact-security-engineer` to perform adversarial security review:
- Authentication and access control boundaries
- Input validation and injection risks (SQL, XSS, command, path traversal)
- Data exposure (PII in logs, verbose errors, sensitive data leaks)
- Dependency risks and configuration issues
- Cryptographic misuse

The security engineer reports findings with severity (CRITICAL/HIGH/MEDIUM/LOW) but does NOT fix issues.

## Step 3: Architecture consistency review

Spawn `@pact-architect` to review for:
- Alignment with docs/architecture/ decisions
- Pattern consistency with existing codebase
- Coupling or dependency issues
- API contract violations

## Step 4: Code quality review

Spawn `@pact-backend-coder` or `@pact-frontend-coder` (based on changed files) to review for:
- TypeScript errors or type weaknesses
- Missing error handling
- DRY violations
- Performance concerns

## Step 5: Test coverage check

Spawn `@pact-test-engineer` to verify:
- Tests exist for new code paths
- Edge cases are covered
- No existing tests broken
- Emit signal (GREEN/YELLOW/RED) using the risk-tiered framework

## Step 6: Runtime QA (if UI changes)

If the changes touch any user-facing surface, spawn `@pact-qa-engineer` to:
- Start the dev server
- Navigate affected pages
- Check for console errors, broken layouts, interaction failures
- Verify the happy path works at runtime

Skip this step for backend-only or database-only changes with no UI surface.

## Step 7: HCI design review (if UI changes)

If the changes touch any user-facing surface, run targeted HCI evaluations
using the skills in `.claude/skills/hci-review/`:

**Always run for UI changes:**
- `/heuristic-eval {scope}` — Nielsen's 10 heuristics, severity-ranked findings
- `/failure-path-audit {scope}` — empty states, loading states, error handling, undo paths

**Run when the feature is user-flow-heavy:**
- `/cognitive-walkthrough {scope}` — can a first-time user complete the task?

**Run at milestones (every 3-5 PRDs) or when requested:**
- `/consistency-audit {scope}` — cross-screen consistency
- `/vocabulary-audit {scope}` — terminology consistency

Also reference `.claude/skills/design-audit-checklist.md` for the 83-item
visual audit checklist (typography, spacing, color, interaction states,
responsive, AI slop detection).

Skip this step for backend-only or database-only changes with no UI surface.

## Step 8: Synthesise

Produce a consolidated review report:
- **PASS** / **PASS WITH CONCERNS** / **NEEDS CHANGES** verdict
- Security findings (from `@pact-security-engineer`) — any CRITICAL or HIGH blocks the merge
- Architecture findings (from `@pact-architect`)
- Code quality findings (from coders)
- Test signal (from `@pact-test-engineer`) — RED blocks the merge
- QA findings (from `@pact-qa-engineer`, if applicable)
- HCI findings (from HCI skills, if applicable) — severity 3-4 findings are blockers
- Specific file:line references for each finding
- Recommended actions for any non-blocking concerns
