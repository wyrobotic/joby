Run a periodic codebase health audit.

Read `.claude/skills/health-check.md` for the full protocol, then execute
all 7 checks in sequence.

## Step 1: Scope

If $ARGUMENTS is provided (e.g., "src/services" or "components"), limit the
scan to that directory. Otherwise, scan the full source tree (src/, app/,
components/, lib/, services/, hooks/, utils/, types/).

## Step 2: Run the 7 checks

Execute each check from the skill protocol:
1. **File size audit** — flag files over 500 lines
2. **Duplication scan** — find similar patterns across files
3. **Dead code detection** — unused exports, imports, commented blocks, TODOs
4. **Dependency audit** — check package.json for unused packages
5. **Build health** — run `npm run build`, capture warnings
6. **Test health** — run `npm run test`, check coverage gaps
7. **Pattern consistency** — spot naming/structure inconsistencies

## Step 3: Classify findings

Assign severity to each finding:
- **HIGH** — build broken, security issue, data risk
- **MEDIUM** — oversized files, significant duplication, unused deps
- **LOW** — minor naming issues, small dead code

## Step 4: Produce the report

Generate the structured report and save to `docs/health-check-YYYY-MM-DD.md`.

## Step 5: Present priority actions

Show the user:
1. Summary counts (oversized files, duplication, dead code, unused deps)
2. Top 3-5 priority actions ordered by impact
3. Ask which items they want to address now vs. defer

Do NOT start fixing anything without user approval. This is a diagnostic tool.
