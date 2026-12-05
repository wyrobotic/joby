# Codebase Context

This file serves as the single source of truth for understanding the project. It should be read at the start of each session and updated after significant changes.

---

## Project Summary

**joby** is a Coaching Program Platform application — it delivers structured coaching
programs to participants, with distinct coach and participant experiences, program
and content delivery, and progress tracking. Built on Next.js 15 (App Router) with
NeonDB (PostgreSQL) and Better Auth, deployed to Vercel.

---

## Architecture Overview

Next.js 15 App Router app rendered on Vercel. Uses a mix of Server Components,
Server Actions, and API route handlers. Server-side auth via Better Auth (Neon
integration); data persisted in NeonDB (PostgreSQL) and accessed through a
services layer — never directly from components. Route groups separate auth-gated
areas from public ones; middleware enforces auth.

### Key Components

- **App Router (`src/app/`)** — pages, layouts, route handlers (`api/`), Server Actions
- **Auth (`src/lib/auth.ts`, `auth-client.ts`)** — Better Auth server + client config
- **Database (`src/lib/db.ts`, `src/services/`)** — NeonDB client; all queries via services
- **Components (`src/components/`)** — React components grouped by feature, shadcn/ui primitives
- **Middleware (`src/middleware.ts`)** — route protection for auth-gated areas

### Data Flow

Client/Server Component → Server Action or API route → service layer (`src/services/`)
→ NeonDB. Auth state resolved server-side via Better Auth session, enforced in
middleware and server handlers.

---

## Directory Structure

<!-- Map of important directories and what they contain -->

```
/
├── .claude/
│   ├── agents/       # PACT agent definitions
│   └── commands/     # Slash commands for PACT workflow
├── docs/
│   ├── preparation/  # PREPARE phase outputs
│   ├── architecture/ # ARCHITECT phase outputs
│   ├── testing/      # TEST phase outputs
│   ├── fixes/        # Bug fix documentation
│   ├── sessions/     # Session handoff summaries
│   └── decisions/    # Architectural Decision Records (ADRs)
├── src/              # Source code (project-specific)
└── tests/            # Test files (project-specific)
```

---

## Key Files

<!-- List important files and their purpose -->

| File | Purpose |
|------|---------|
| `CLAUDE.md` | Claude Code instructions and project config |
| `codebase-context.md` | This file - project context and state |
| `project-context.md` | Rules of the road read by all PACT agents |
| `next.config.ts` | Next.js configuration |
| `src/app/layout.tsx` | Root layout |
| `src/middleware.ts` | Auth route protection |
| `src/lib/auth.ts` | Better Auth server config |
| `src/lib/db.ts` | NeonDB client |

---

## External Dependencies

| Service / Library | Purpose |
|-------------------|---------|
| Next.js 15 (App Router) | Framework |
| NeonDB (PostgreSQL) | Database |
| Better Auth | Authentication (Neon integration) |
| Tailwind CSS v4 | Styling |
| shadcn/ui | UI component library |
| Lucide React | Icons |
| Vercel | Deployment / hosting |

---

## Patterns and Conventions

<!-- Document established patterns that should be followed -->

### Naming Conventions

- PascalCase for React components, camelCase for variables/functions
- One component per file; files under 500 lines
- No `any` types — use `unknown` and narrow

### File Organization

- Server Actions in `src/app/actions/`
- NeonDB queries always through `src/services/` — never direct from components
- Better Auth: server config in `src/lib/auth.ts`, client in `src/lib/auth-client.ts`

### Error Handling

- Zod for all external input validation
- Error boundaries on all page-level components

---

## Current State

### Active Development

<!-- What's currently being worked on -->

### Known Issues

<!-- Documented bugs or technical debt -->

### Recent Changes

<!-- Changelog of significant recent updates -->

| Date | Change | Impact |
|------|--------|--------|
| | | |

---

## Important Constraints

<!-- Technical or business constraints to be aware of -->

---

## Navigation Tips

<!-- Helpful hints for finding things in the codebase -->

