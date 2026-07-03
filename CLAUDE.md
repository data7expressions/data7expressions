# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`data7expressions` is a **pnpm monorepo** of TypeScript libraries for data handling and expression evaluation. Packages use a clean DDD-style layering (`domain` → `application` → `infrastructure`) and are built with `tsc` and plain npm scripts (see `scripts/dist.mjs` for the shared dist-packaging step).

## Packages

All packages below (except `expressions-test-suite`, which is private) publish to npm under the `@data7expressions/` scope — e.g. `packages/3xpr` publishes as `@data7expressions/3xpr`. Folder names, `cd packages/<name>` commands, and internal prose below stay unscoped for brevity.

| Package | Purpose |
| --- | --- |
| `3xpr` | Expression parser and evaluator — the core library. Parses, builds ASTs (operands), and evaluates string expressions against data. |
| `typ3s` | Type system primitives — defines and infers types for values used in `3xpr`. |
| `h3lp` | Utility helpers (array, string, object, cache, fs, http, validation). Used by other packages. |
| `json-light` | Lightweight JSON/YAML config loader with CLI. |
| `config-extends` | Extends YAML/JSON config files (supports `$extends`). |
| `schema-manager` | Loads and resolves JSON Schema documents (`$ref` resolution, etc.). |
| `jemv` | JSON Schema validator, built on `schema-manager`. |
| `jexp` | CLI to parse and evaluate `3xpr` expressions from the command line; validates input/output with `jemv`. |
| `expressions-test-suite` | Private package of test-case builders (one per expression category) that define the expected inputs/outputs for `3xpr`. The builders are consumed to generate the `auto/` tests in `3xpr`. |

Package dependency order: `h3lp` → `typ3s` → `3xpr` → ... and `h3lp` → `schema-manager` → `jemv` → `jexp` (`jexp` also depends directly on `3xpr` and `h3lp`; `config-extends` and `json-light` are otherwise independent).

## Commands

All commands run from the repo root using `pnpm` (workspace) or `npm run --workspaces`.

```bash
# Install dependencies (uses pnpm workspaces)
pnpm install

# Build all packages in dependency order (TypeScript project references)
tsc -b

# Build all packages via npm scripts
npm run build

# Run all tests
npm run test

# Build and create distribution for all packages
npm run dist

# Per-package (e.g., 3xpr)
cd packages/3xpr
npm run build        # tsc compile
npm run test         # jest
npm run lint         # eslint src
npm run dist         # compile, lint, test, then package build output into dist/ (scripts/dist.mjs)
npm run doc          # typedoc
```

Note: `h3lp` uses Python Fabric for its scripts (`fab build`, `fab test`, etc.) instead of npm scripts directly.

### Running a single test file

```bash
cd packages/3xpr
npx jest --config ../../jest-unit-config.json --rootDir . src/dev/__tests__/array.test.ts
```

The shared `jest-unit-config.json` lives at root. All packages reference it as `../../jest-unit-config.json --rootDir .` so test discovery stays scoped to each package.

### Test organization in `3xpr`

- `src/dev/__tests__/*.test.ts` — handwritten tests
- `src/dev/__tests__/auto/*.test.ts` — generated tests whose cases are defined by the corresponding builder in `expressions-test-suite/src/builders/` (e.g. `DateTimeBuildTest` → `auto/dateTime.test.ts`). When updating or adding expression functions, update the builder in `expressions-test-suite` first, then regenerate/update the matching `auto/` test file.

## Architecture

### `3xpr` internal layers

```sh
src/lib/
  shared/       — cross-cutting interfaces (Parameter, ActionObserver, ExprH3lp helper)
  model/        — operator/function model: domain (ModelService, Library) + application
  operand/      — AST nodes: domain (OperandFacade), application, infrastructure (builder/serializer)
  expression/   — top-level facade: domain (Expressions interface), application (use cases), infrastructure (ExpressionsBuilder, library, converters)
```

The public API is exported from `src/lib/index.ts` and exposes a singleton `expressions` instance plus shorthand functions (`evaluate`, `parameters`, `evalAsync`, `subscribe`).

See `packages/3xpr/CLAUDE.md` for deep detail on the expression pipeline, key data structures (`Operand`, `Context`, `ModelService`), caching strategy, extension points, and the object graph wiring in `ExpressionsBuilder`.

### Pattern across all packages

- `domain/` — pure interfaces and value objects, no dependencies
- `application/` — use cases wiring domain interfaces
- `infrastructure/` — concrete implementations (I/O, serialization, helpers)

## Commit conventions

Commits must follow **Conventional Commits** with an additional rule: a ticket number (e.g. `#235`) is required as a line in the commit body.

Allowed types: `ci`, `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `revert`, `chore`. Header max 72 chars.

Example:
```
feat: add ternary operator support

#235
```

## Branching

Git Flow is used. Branch prefixes: `feature/`, `bugfix/`, `hotfix/`, `release/`, `support/`. Direct pushes to `main`/`develop` are blocked by branchlint.

## Release

Versioning and release are managed via **Changesets**, triggered by the `Release` GitHub workflow (`.github/workflows/changesets.yaml`) on every push to `main`:

- Changesets opens/updates a "chore: version packages" PR that bumps versions per `.changeset/*.md` files.
- Once merged, the workflow runs `pnpm run release`, which invokes `scripts/publish.mjs` — it builds each package with `npm run dist` (in dependency order: `h3lp` → `typ3s` → `3xpr` → `json-light` → `config-extends`) and publishes it from its `dist/` directory, skipping any version already on npm.

`fabfile.py` (`fab version` / `fab release`) is legacy from before the Changesets migration and is no longer wired into `npm`/`pnpm` scripts.
