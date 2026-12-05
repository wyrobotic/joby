# Project Context

> This file is read by all PACT agents at the start of every task. It defines
> the rules of the road for this project. Update it as the project evolves.

## Project Name

<!-- Replace with project name -->

## KB & Protocol

The project knowledge base lives in the WyrOPS Obsidian vault, one folder per
project under `Code_KB/`. Replace `{ProjectName}` with the project's KB folder
name (set by `/start-project`).

- **Obsidian vault:** `WyrOPS`
- **Obsidian KB:** `Code_KB/{ProjectName}/` — vault-relative path for Obsidian MCP
  tools (`get_vault_file`, `create_vault_file`, `patch_vault_file`, `list_vault_files`)
- **Filesystem KB path:** `/Users/wyro/Library/CloudStorage/Dropbox-Personal/Obsidian/Claude/WyrOPS/Code_KB/{ProjectName}/` — use with Desktop Commander or shell
- **Global protocol files** (in `Code_KB/`): `_Workflow-Protocol.md`,
  `_Concept-Index-Templates.md`, `_Knowledge-Base-Protocol.md`

Project folder layout:

```
Code_KB/{ProjectName}/
├── Product Concept.md
├── Concepts/
│   ├── Developing/   (_index.md + concept docs)
│   ├── Ready/        (_index.md + concept docs)
│   └── Shipped/
├── Project/          (roadmap.md, progress-log.md, context.md, decisions.md)
├── PRDs/             (backup copies)
├── Specs/
└── Notes/
```

> **Legacy paths:** commands and skills that say `Claude KB/{Project}/` mean this
> `Code_KB/{ProjectName}/` folder. New concept docs are created from
> `Code_KB/_Concept-Template.md` (the canonical concept-doc template, referenced by
> the `concept-workspace` skill and `/explore`). Do not confuse it with
> `_Concept-Index-Templates.md`, which templates the `_index.md` files, not concept docs.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Database | Supabase (PostgreSQL) |
| Auth | Clerk |
| Deployment | Vercel |
| Package Manager | npm |

## Project Structure

```
src/
├── app/              # Next.js App Router pages and layouts
│   ├── (auth)/       # Auth-gated routes
│   ├── (public)/     # Public routes
│   └── api/          # API route handlers
├── components/       # Reusable React components (grouped by feature)
├── lib/              # Utility libraries and clients
│   ├── supabase.ts   # Supabase client
│   └── utils.ts      # Shared utilities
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
| `npm run test` | Run test suite |

> **Make this table match the real project before trusting it.** These rows are
> Next.js defaults. At setup, compare each one against `package.json` `scripts`
> and delete any row with no script behind it. A documented gate that doesn't
> exist reads as covered. Then **run each verification command once** to confirm
> it actually works. A copied `node_modules` can leave ESLint crashing before it
> lints anything.
>
> - **Astro:** there is no `lint` or `type-check` by default. Use `npm run check`
>   → `astro check`. It needs `@astrojs/check` + `typescript` in devDependencies
>   and a `"check": "astro check"` script.
> - **ESLint:** add `".claude/**"` to the config's ignores. Agent worktrees under
>   `.claude/worktrees/` are full repo copies, and without the ignore they swamp
>   the output. In nervio they caused 1,180 of 1,236 errors.

## Quick Recovery

```bash
# Kill stuck port
lsof -ti:3000 | xargs kill -9

# Full verification before commit
npm run type-check && npm run build

# Check git state
git status && git log -3 --oneline
```

## Code Conventions

- No `any` types — use `unknown` and narrow
- Zod for all external input validation
- Server Actions in `src/app/actions/`
- Error boundaries on all page-level components
- Supabase queries always go through `src/services/` — never direct from components
- Clerk `auth()` for server-side auth, `useAuth()` for client-side
- Files stay under 500 lines — split by responsibility if exceeded
- One component per file

## MCP Tools Available

| Server | Tools | Use For |
|--------|-------|---------|
| Obsidian | get_vault_file, create_vault_file, patch_vault_file, search_vault_simple | Project KB — product context, roadmap, progress log |
| Linear | Issue management | Task tracking — create/update issues |
| Supabase | apply_migration, execute_sql | DB operations during development |

## Environment Variables Required

```bash
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```
