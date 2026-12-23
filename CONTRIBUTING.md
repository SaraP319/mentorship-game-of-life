# Contributing

## Development setup

Use the Node version in `.nvmrc` and the pnpm version in the `packageManager` field of `package.json` (for example, with `corepack enable`). Then install the dependencies and start the development server:

```sh
pnpm install
pnpm dev
```

`pnpm-workspace.yaml` holds pnpm's supply-chain settings, such as installing only versions published at least one day ago.

## Commands

Run every command from the repository root.

| Task | Command |
| --- | --- |
| Install dependencies | `pnpm install` |
| Start the development server (http://localhost:5173) | `pnpm dev` |
| Build for production into `dist/` (type-checks first) | `pnpm build` |
| Serve the production build | `pnpm preview` |
| Run all tests once | `pnpm test` |
| Run one test file | `pnpm test src/simulation/board.test.ts` |
| Run tests in watch mode | `pnpm vitest` |
| Type-check with the strict compiler settings | `pnpm typecheck` |
| Lint the import boundaries | `pnpm lint` |
| Check formatting | `pnpm format:check` |
| Fix formatting | `pnpm format` |
| Run every pre-commit check | `sh .githooks/pre-commit` |
| Validate decision records | `node .agents/skills/decision-records/scripts/decision-records.mjs validate` |

Tests are named `*.test.ts` and live next to the code in `src/`. They run in Node; a test that needs a simulated DOM starts with `// @vitest-environment jsdom`.

ESLint only checks the import boundaries from [ARCHITECTURE.md](docs/ARCHITECTURE.md): `typescript-eslint` does not support TypeScript 7, so `pnpm typecheck` is what enforces type safety.

## Git hooks

This repository enforces its guardrails (commit message rules, no unresolved decision-record drafts, and passing type-check, lint, format, and tests) through git hooks committed in `.githooks/`. Git does not read hooks from there by default, so after cloning, run once:

```sh
git config core.hooksPath .githooks
```

See the `project-guardrails` skill for details.
