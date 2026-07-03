# Developer Guide

## Overview

`data7expressions` is a **pnpm monorepo** of TypeScript libraries. Development follows Git Flow with conventional commits. All packages share the same npm scripts (`build`, `lint`, `test`, `dist`, `doc`) and a shared `scripts/dist.mjs` step that packages build output into `dist/`, plus TypeScript project references for correct dependency ordering.

## Packages

All packages below (except `expressions-test-suite`, private) publish to npm under the `@data7expressions/` scope, e.g. `@data7expressions/h3lp`. Folder names and commands stay unscoped.

| Package                  | Description                                       | Depends on               |
| :----------------------- | :------------------------------------------------ | :----------------------- |
| `h3lp`                   | Utility helpers (string, object, array, fs, http) | —                        |
| `typ3s`                  | Type system primitives                            | `h3lp`                   |
| `3xpr`                   | Expression parser and evaluator                   | `h3lp`, `typ3s`          |
| `config-extends`         | YAML/JSON config loader with `$extends` support   | `h3lp`                   |
| `json-light`             | Lightweight JSON/YAML serializer                  | `typ3s`                  |
| `schema-manager`         | Loads/resolves JSON Schema documents              | `h3lp`                   |
| `jemv`                   | JSON Schema validator                             | `h3lp`, `schema-manager` |
| `jexp`                   | CLI for `3xpr` expressions                        | `h3lp`, `3xpr`, `jemv`   |
| `expressions-test-suite` | Test case builders for `3xpr` (private)           | `h3lp`, `3xpr`           |

## Setup

```bash
# Install pnpm globally if needed
npm install -g pnpm

# Install all dependencies
pnpm install

# Install global tooling
npm install -g @commitlint/cli @commitlint/config-conventional branchlint
```

## Commands

### From root (all packages)

```bash
pnpm build          # compile all packages in dependency order (tsc -b)
pnpm test           # run tests across all packages (sequential)
pnpm dist           # build + package each package into dist/
```

Releasing to npm is fully automated via Changesets — see [DEPLOY.md](./DEPLOY.md). There is no manual publish command.

### From a specific package

```bash
cd packages/3xpr

npm run build       # tsc compile
npm run test        # jest
npm run lint        # eslint src
npm run dist        # build + package into dist/ (scripts/dist.mjs)
```

### Run a single test file

```bash
cd packages/3xpr
npx jest --config ../../jest-unit-config.json --rootDir . src/dev/__tests__/array.test.ts
```

## Git Flow

Branches follow the prefixes: `feature/`, `bugfix/`, `hotfix/`, `release/`, `support/`.  
Direct pushes to `main` and `develop` are blocked by branchlint.

### Starting a feature

```bash
git checkout develop
git checkout -b feature/<name>

# work, commit...

git push -u origin feature/<name>
# open a Pull Request to develop on GitHub
```

### Starting a bugfix

```bash
git checkout develop
git checkout -b bugfix/<name>
git push -u origin bugfix/<name>
# open a Pull Request to develop on GitHub
```

### Hotfix (production bug)

```bash
git checkout main
git checkout -b hotfix/<name>
git push -u origin hotfix/<name>
# open a Pull Request to main AND develop on GitHub
```

## Commit Conventions

Commits must follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) with a **ticket number** in the body.

**Format:**

```sh
<type>: <short description>   ← max 72 chars

#<ticket-number>
```

**Allowed types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`, `revert`

**Example:**

```sh
feat: add ternary operator support

#235
```

The hook (`commitlint`) validates format on every commit. The ticket number is required.

## TypeScript

All packages use TypeScript project references (`composite: true`). Running `tsc -b` from root compiles all packages in the correct dependency order.

Each package's `tsconfig.json` sets `rootDir: "./src"` so compiled output lands in `build/lib/` (exception: `h3lp` and `3xpr` output to `build/src/lib/` due to their tsconfig structure).

## Test Organization

- `src/dev/__tests__/*.test.ts` — handwritten tests
- `src/dev/__tests__/auto/*.test.ts` — generated tests (defined by `expressions-test-suite`)

When adding or modifying expression functions in `3xpr`, update the corresponding builder in `expressions-test-suite/src/builders/` first, then update the matching `auto/` test file.

## References

- [Gitflow Workflow](https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [TypeScript Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
