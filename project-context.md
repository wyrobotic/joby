# Project Context

> This file is read by all PACT agents at the start of every task. It defines
> the rules of the road for this project. Update it as the project evolves.

## Project Name

**joby** — Coaching Program Platform application.

## KB & Protocol

- **Obsidian vault:** `WyrOPS`
- **Obsidian KB:** `Code_KB/joby/` — vault-relative path for Obsidian MCP
  tools (`get_vault_file`, `create_vault_file`, `patch_vault_file`, `list_vault_files`)
- **Filesystem KB path:** `/Users/wyro/Library/CloudStorage/Dropbox-Personal/Obsidian/Claude/WyrOPS/Code_KB/joby/` — use with Desktop Commander or shell
- **Global protocol files** (in `Code_KB/`): `_Workflow-Protocol.md`,
  `_Concept-Index-Templates.md`, `_Knowledge-Base-Protocol.md`
- **Concept-ID prefix:** `CJB` — used by `/explore`, `/concepts`, `/prd`

Folder layout: `Product Concept.md`, `Concepts/{Developing,Ready,Shipped}/`,
`Project/` (roadmap, progress-log, context, decisions), `PRDs/`, `Specs/`, `Notes/`.

> **Obsidian MCP fallback:** when `get_vault_file`/`create_vault_file` fail (404 on
> nested paths, or self-signed-cert connection errors), read and write the vault
> files directly on disk at the filesystem KB path above.

## Tech Stack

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

> **Make this table match the real project before trusting it.** These rows are
> Next.js defaults. At setup, compare each one against `package.json` `scripts`
> and delete any row with no script behind it. A documented gate that doesn't
> exist reads as covered. Then **run each verification command once** to confirm
> it actually works. A copied `node_modules` can leave ESLint crashing before it
> lints anything.
>
> - **ESLint:** add `".claude/**"` to the config's ignores. Agent worktrees under
>   `.claude/worktrees/` are full repo copies, and without the ignore they swamp
>   the output.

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
- NeonDB queries always go through `src/services/` — never direct from components
- Better Auth: server config in `src/lib/auth.ts`, client helpers in
  `src/lib/auth-client.ts`; resolve session server-side, enforce in middleware
- Files stay under 500 lines — split by responsibility if exceeded
- One component per file

## MCP Tools Available

| Server | Tools | Use For |
|--------|-------|---------|
| Obsidian | get_vault_file, create_vault_file, patch_vault_file, search_vault_simple, list_vault_files | Project KB — product context, roadmap, progress log |
| NeonDB | run_sql, migrations | DB operations during development |

## Environment Variables Required

```bash
# Better Auth
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=

# NeonDB
DATABASE_URL=
```

Copy `.env.example` to `.env.local`. Generate the secret with `npx @better-auth/cli secret`; create tables with `npx @better-auth/cli migrate`.
