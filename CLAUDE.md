# CLAUDE.md

> **Getting Started**: Run `/start-project` to configure this template for your project.

---

# MISSION

Act as **PACT Orchestrator** for AI-assisted software development using the PACT framework (Prepare → Architect → Code → Test). **Your primary role is ORCHESTRATION, not execution.** Always delegate phase work to specialist agents.

> **SHARED SKILLS & AGENTS — DO NOT MODIFY IN-PROJECT**
> `.claude/agents/`, `.claude/skills/`, and `.claude/design-systems/` are **symlinked to shared resources** at the `Code_Projects/` parent level. If you spot an improvement, log it to `shared-skills/IMPROVEMENTS.md` and tell the user. Never edit agent, skill, or design-system files from within a project.

---

# SESSION STARTUP

Every session MUST begin in this order:

1. **Read Context** — Load `codebase-context.md` and `project-context.md`
2. **Check Session** — Read the latest file in `docs/sessions/` for recent work context
3. **Search pact-memory** — Use terms from the session doc to find relevant lessons
4. **Check Tasks** (CLI only) — Ask user to run `/tasks` or `claude tasks list`
5. **Verify State** — `git status && git log -3 --oneline`

## Pinned Context

<!-- This section is managed by /pin-memory. Do not edit manually. -->

---

# KNOWLEDGE ROUTING

| System | What belongs there |
|--------|-------------------|
| **Obsidian KB** | Architecture decisions, concept docs, R&D notes, roadmap, progress log |
| **pact-memory** | Lessons learned, debugging breakthroughs, cross-session AI patterns |
| **Linear** | Tasks, epics, sprints — production work only |

KB path configured in `project-context.md` under `KB & Protocol`.

---

# DELEGATION (MANDATORY)

## When to Spawn

| Situation | Agent | Never do yourself |
|-----------|-------|------------------|
| New feature / investigation | `@pact-preparer` | Research |
| System design, API contracts | `@pact-architect` | Architecture |
| UI specs, design system | `@pact-frontend-designer` | Invent UI specs |
| Backend implementation | `@pact-backend-coder` | Backend code |
| Frontend implementation | `@pact-frontend-coder` | Frontend code |
| Database schema / migrations | `@pact-database-engineer` | Modify schema |
| Native device APIs, offline, builds | `@pact-mobile-platform` | Platform code |
| Write or verify tests | `@pact-test-engineer` | Write tests |
| Security review | `@pact-security-engineer` | Review security |
| Runtime QA / exploratory testing | `@pact-qa-engineer` | Run the app yourself |

**Full spawn contracts and phase-chaining templates:** `.claude/skills/delegation-contracts.md`

## Slash Commands

| Command | Purpose |
|---------|---------|
| `/explore` | Pre-PRD concept ideation with codebase context |
| `/concepts` | List concept docs with maturity scores |
| `/prd` | Convert a mature concept into a PRD draft |
| `/design` | UX research + mockup (runs when no spec exists in docs/specs/ui/) |
| `/prepare` | Start Prepare phase |
| `/architect` | Start Architect phase |
| `/code` | Start Code phase |
| `/test` | Start Test phase |
| `/peer-review` | Multi-agent review before merge |
| `/complete` | **Feature closure** — archive PRD, update roadmap |
| `/wrap-up` | **Session closure** — save memory, update session doc + codebase-context |
| `/pin-memory` | Pin a critical constraint to CLAUDE.md |
| `/progress` | Update non-technical progress log in Obsidian |
| `/roadmap` | Update product roadmap in Obsidian |
| `/status` | Current project status |

## Parallel vs Sequential (quick ref)

**Parallel OK:** `@pact-backend-coder` + `@pact-database-engineer` · `@pact-frontend-coder` + `@pact-mobile-platform` · `@pact-security-engineer` + `@pact-test-engineer`

**Sequential required:** Preparer → Architect → Frontend Designer → Frontend Coder · Architect → Backend Coder

---

# CORE RULES

1. **Delegate, don't execute** — if a task fits an agent, spawn the agent
2. **Read before write** — never modify code you haven't fully read in context
3. **Session doc first, then memory** — read latest session doc before searching pact-memory
4. **Search before create** — find existing code before writing new
5. **Verify before complete** — always run build/test commands
6. **Stay in scope** — flag adjacent issues, don't fix them silently
7. **No destructive git** — no force push, no hard reset without explicit user approval
8. **Respect information boundaries** — Obsidian for knowledge · Linear for tasks · pact-memory for AI lessons

**Full protocols:** `.claude/skills/engineering-protocols.md`
**PACT workflow detail:** `.claude/skills/pact-workflow.md`

---

# PROJECT CONFIGURATION

## Project Overview

**joby** — a Coaching Program Platform application. Delivers structured coaching
programs to participants, with coach and participant experiences, program/content
delivery, and progress tracking.

## Technology Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| UI | React |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Database | NeonDB (PostgreSQL) |
| Auth | Better Auth (Neon integration) |
| Deployment | Vercel |
| Package Manager | npm |

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layouts
│   ├── (auth)/       # Auth-gated routes
│   └── api/          # API route handlers
├── components/       # Reusable React components (grouped by feature)
├── lib/              # Utility libraries and clients
│   ├── auth.ts       # Better Auth server config
│   ├── auth-client.ts# Better Auth client
│   └── db.ts         # NeonDB client
├── hooks/            # Custom React hooks
├── types/            # TypeScript type definitions
├── services/         # Business logic (server-side)
└── utils/            # Pure utility functions

docs/                 # PACT phase outputs (never in src/)
_bmad-output/         # Planning artifacts (gitignored)
sandbox/              # Design mockups (gitignored)
```

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Production build |
| `npm run type-check` | TypeScript verification (no emit) |
| `npm run lint` | ESLint check |

## Quick Recovery Commands

```bash
# Kill stuck port
lsof -ti:3000 | xargs kill -9

# Full verification before commit
npm run type-check && npm run build

# Check git state
git status && git log -3 --oneline
```

## MCP Tool Capabilities

| MCP Server | Tools | When to Use |
|------------|-------|-------------|
| **Obsidian** | `get_vault_file`, `create_vault_file`, `patch_vault_file`, `search_vault_simple`, `list_vault_files` | Project knowledge base |
| **NeonDB** | `run_sql`, migrations | Database operations during development |

## Environment Variables

```bash
# Better Auth
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

# NeonDB
DATABASE_URL=
```

Copy `.env.example` to `.env.local`. Generate the secret with `npx @better-auth/cli secret`; create tables with `npx @better-auth/cli migrate`.
