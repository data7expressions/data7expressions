# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`data7expressions` is a **pnpm monorepo** of TypeScript libraries for data handling and expression evaluation. Packages use a clean DDD-style layering (`domain` → `application` → `infrastructure`) and are built with `tsc` + `grunt`.

## Packages

| Package | Purpose |
|---|---|
| `3xpr` | Expression parser and evaluator — the core library. Parses, builds ASTs (operands), and evaluates string expressions against data. |
| `typ3s` | Type system primitives — defines and infers types for values used in `3xpr`. |
| `h3lp` | Utility helpers (array, string, object, cache, fs, http, validation). Used by other packages. |
| `json-light` | Lightweight JSON/YAML config loader with CLI. |
| `config-extends` | Extends YAML/JSON config files (supports `$extends`). |

Package dependency order: `h3lp` → `typ3s` → `3xpr` (config-extends and json-light are independent).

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
npm run dist         # grunt dist (builds + packages)
npm run doc          # grunt doc (typedoc)
```

Note: `h3lp` uses Python Fabric for its scripts (`fab build`, `fab test`, etc.) instead of npm scripts directly.

### Running a single test file

```bash
cd packages/3xpr
npx jest --config ../../jest-unit-config.json --rootDir . src/dev/__tests__/array.test.ts
```

The shared `jest-unit-config.json` lives at root. All packages reference it as `../../jest-unit-config.json --rootDir .` so test discovery stays scoped to each package.

## Architecture

### `3xpr` internal layers

```
src/lib/
  shared/       — cross-cutting interfaces (Parameter, ActionObserver, ExprH3lp helper)
  model/        — operator/function model: domain (ModelService, Library) + application
  operand/      — AST nodes: domain (OperandFacade), application, infrastructure (builder/serializer)
  expression/   — top-level facade: domain (Expressions interface), application (use cases), infrastructure (ExpressionsBuilder, library, converters)
```

The public API is exported from `src/lib/index.ts` and exposes a singleton `expressions` instance plus shorthand functions (`evaluate`, `parameters`, `evalAsync`, `subscribe`).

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

Versioning and release are managed via `fab` (fabfile.py / Fabric):
```bash
npm run version   # fab version
npm run release   # fab release
```
