## gstack

Use the `/browse` skill from gstack for all web browsing. Never use `mcp__claude-in-chrome__*` tools.

### Available Skills

- `/office-hours` - Office hours
- `/plan-ceo-review` - CEO review planning
- `/plan-eng-review` - Engineering review planning
- `/plan-design-review` - Design review planning
- `/design-consultation` - Design consultation
- `/design-shotgun` - Design shotgun
- `/design-html` - Design HTML
- `/review` - Code review
- `/ship` - Ship code
- `/land-and-deploy` - Land and deploy
- `/canary` - Canary deployment
- `/benchmark` - Benchmarking
- `/browse` - Web browsing
- `/connect-chrome` - Connect Chrome
- `/qa` - QA testing
- `/qa-only` - QA only
- `/design-review` - Design review
- `/setup-browser-cookies` - Setup browser cookies
- `/setup-deploy` - Setup deploy
- `/retro` - Retrospective
- `/investigate` - Investigate issues
- `/document-release` - Document release
- `/codex` - Codex
- `/cso` - CSO
- `/autoplan` - Auto planning
- `/plan-devex-review` - DevEx review planning
- `/devex-review` - DevEx review
- `/careful` - Careful mode
- `/freeze` - Freeze
- `/guard` - Guard
- `/unfreeze` - Unfreeze
- `/gstack-upgrade` - Upgrade gstack
- `/learn` - Learn

## Skill routing

When the user's request matches an available skill, ALWAYS invoke it using the Skill
tool as your FIRST action. Do NOT answer directly, do NOT use other tools first.
The skill has specialized workflows that produce better results than ad-hoc answers.

Key routing rules:
- Product ideas, "is this worth building", brainstorming → invoke office-hours
- Bugs, errors, "why is this broken", 500 errors → invoke investigate
- Ship, deploy, push, create PR → invoke ship
- QA, test the site, find bugs → invoke qa
- Code review, check my diff → invoke review
- Update docs after shipping → invoke document-release
- Weekly retro → invoke retro
- Design system, brand → invoke design-consultation
- Visual audit, design polish → invoke design-review
- Architecture review → invoke plan-eng-review
- Save progress, checkpoint, resume → invoke checkpoint
- Code quality, health check → invoke health

# Project Guidelines

## Principles

1. **DRY** - Don't repeat yourself
2. **KISS** - Keep it simple
3. **YAGNI** - You aren't gonna need it
4. **Verify First** - Tests and types before done

**Critical rules:**
- Never use `any` - use `unknown` with validation
- Never create files unless explicitly required
- Never use Bash for communication - output text directly
- Always run verification before claiming complete
- Use Factory Functions Over Classes.

- **Compartmentalization**: Split large files into focused modules (max ~200 and ~400 lines per file)

Default to using Bun instead of Node.js.

- Use `bun <file>` instead of `node <file>` or `ts-node <file>`
- Use `bun test` instead of `jest` or `vitest`
- Use `bun build <file.html|file.ts|file.css>` instead of `webpack` or `esbuild`
- Use `bun install` instead of `npm install` or `yarn install` or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>` or `yarn run <script>` or `pnpm run <script>`
- Bun automatically loads .env, so don't use dotenv.

## APIs

- `Bun.serve()` supports WebSockets, HTTPS, and routes. Don't use `express`.
- `bun:sqlite` for SQLite. Don't use `better-sqlite3`.
- `Bun.redis` for Redis. Don't use `ioredis`.
- `Bun.sql` for Postgres. Don't use `pg` or `postgres.js`.
- `WebSocket` is built-in. Don't use `ws`.
- Prefer `Bun.file` over `node:fs`'s readFile/writeFile
- Bun.$`ls` instead of execa.

## Testing

Use `bun test` to run tests.

```ts#index.test.ts
import { test, expect } from "bun:test";

test("hello world", () => {
  expect(1).toBe(1);
});
```

## Commands

```bash
# Development
bun install              # Install dependencies
bun run dev              # Start dev servers
bunx turbo run build     # Build all packages

# Verification (run before claiming done)
bun run typecheck        # TypeScript check
bun run lint             # Biome linting
bun test                 # Run tests (if tests exist)
```

## Verification Checklist

Before completing any task:
- [ ] `bun run typecheck` passes
- [ ] `bun run lint` passes
- [ ] `bun test` passes (if tests exist)
- [ ] No unnecessary files created

## UI

Components live in `packages/ui/src/components`. **Always use shadcn components** when one exists for the pattern you need (Dialog, Button, Badge, Table, etc.). Never build custom markup for things shadcn already provides — use the proper sub-components (e.g., `DialogFooter`, `DialogDescription`, not raw `<div>` with flex).

Adding a new shadcn component:
```bash
bunx --bun shadcn@latest add [component] --path packages/ui/src/components
```

Before building any UI element, check if a shadcn component exists:
- Dialogs → `Dialog`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`
- Alerts → `Alert`, `AlertTitle`, `AlertDescription`
- Forms → `Input`, `Select`, `Checkbox`, `Label`
- Feedback → `Toast` (sonner), `Badge`, `Skeleton`
- Layout → `Card`, `Separator`, `Table`, `ScrollArea`
- Navigation → `Tabs`, `DropdownMenu`, `Command`
