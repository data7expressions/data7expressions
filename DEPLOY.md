# Deploy Guide

## Overview

Publishing is handled per-package via `grunt publish`. The process creates a `release/<pkg>-<version>` branch. Merging that branch to `main` on GitHub triggers a GitHub Actions workflow that publishes the package to npm.

```sh
grunt publish
  ├── grunt dist          (build + lint + test + copy to dist/)
  ├── standard-version    (bump version in package.json + CHANGELOG)
  ├── git checkout -b release/<pkg>-<version>
  └── git push origin release/<pkg>-<version>
       └── [you merge to main on GitHub]
            └── GitHub Actions → npm publish
```

## Quick Reference

| Command            | Where   | What it does                                                        |
| :----------------- | :------ | :------------------------------------------------------------------ |
| `pnpm build`       | root    | Compile all packages in dependency order (`tsc -b`)                 |
| `pnpm test`        | root    | Run tests across all packages (sequential)                          |
| `pnpm run dist`    | root    | Build and package all packages into `dist/`                         |
| `pnpm run publish` | root    | Run `grunt publish` in every package (all release branches at once) |
| `npm run publish`  | package | Build, bump version, create `release/*` branch, push                |
| `npm run dist`     | package | Build and package into `dist/` (no version bump)                    |

## Dependency Order

Packages must be published in dependency order. Publishing a package higher in the graph automatically picks up the current version of its dependencies from the workspace.

```sh
h3lp
 ├── typ3s
 │    ├── 3xpr
 │    └── json-light
 └── config-extends
```

If you change `h3lp`, publish it first. If `3xpr` should also reflect the new `h3lp` version, publish `3xpr` after `h3lp` is live on npm.

## Prerequisites

```bash
npm install -g grunt-cli
```

The `NPM_TOKEN` secret must be set in the GitHub repository settings (`Settings → Secrets → Actions`).

## Publishing a Single Package

```bash
cd packages/<name>
npm run publish
```

This runs `grunt publish` which:

1. Builds and tests the package
2. Bumps the version (`standard-version --no-verify`)
3. Creates branch `release/<name>-<version>`
4. Pushes the branch to GitHub

Then on GitHub, open a Pull Request from `release/<name>-<version>` to `main` and merge it. The corresponding workflow triggers automatically.

## Publishing All Packages

From the repo root:

```bash
pnpm run publish
```

This runs `grunt publish` in every package that has a `publish` script, in workspace dependency order. Each package gets its own `release/*` branch — merge them to `main` in dependency order.

> **Note:** use `pnpm run publish`, not `pnpm publish`. The latter is pnpm's own registry command and will be rejected because the root package is private.

## How `workspace:*` Dependencies Are Resolved

In development, workspace dependencies are declared as `"h3lp": "workspace:*"` in `package.json`. During `grunt dist`, the `create-package` task reads the actual version from each workspace package's `package.json` and writes it to `dist/package.json`:

```sh
"h3lp": "workspace:*"  →  "h3lp": "^1.15.0"
```

This means: when you run `grunt publish` for `3xpr` after having just published `h3lp@1.15.0`, the published `3xpr` will automatically depend on `^1.15.0` without any manual edits.

## Example: Updating h3lp and Releasing 3xpr

**Step 1 — make changes to h3lp, then publish:**

```bash
cd packages/h3lp
# ... make changes, commit ...
npm run publish
# → creates release/h3lp-1.15.0
```

**Step 2 — merge on GitHub:**

Merge `release/h3lp-1.15.0` → `main`.
GitHub Actions publishes `h3lp@1.15.0` to npm.

**Step 3 — publish 3xpr (to adopt the new h3lp):**

```bash
cd packages/3xpr
# ... make changes if needed, commit ...
npm run publish
# → dist/package.json will contain "h3lp": "^1.15.0" automatically
# → creates release/3xpr-x.y.z
```

**Step 4 — merge on GitHub:**

Merge `release/3xpr-x.y.z` → `main`.
GitHub Actions publishes `3xpr@x.y.z` with the updated dependency.

## GitHub Actions Workflows

Each publishable package has a workflow in `.github/workflows/`:

| Workflow                      | Trigger                                      | Action                                     |
| :---------------------------- | :------------------------------------------- | :----------------------------------------- |
| `h3lp-publish.yaml`           | push to `main`, `packages/h3lp/**`           | `npm run dist` → `npm publish`             |
| `typ3s-publish.yaml`          | push to `main`, `packages/typ3s/**`          | `npm run dist` → `npm publish`             |
| `3xpr-publish.yaml`           | push to `main`, `packages/3xpr/**`           | `npm run dist` → obfuscate → `npm publish` |
| `config-extends-publish.yaml` | push to `main`, `packages/config-extends/**` | `npm run dist` → `npm publish`             |
| `json-light-publish.yaml`     | push to `main`, `packages/json-light/**`     | `npm run dist` → `npm publish`             |
| `unit-test.yml`               | push to any branch                           | run tests across all packages              |

> `3xpr` and `typ3s` apply `javascript-obfuscator` before publishing to protect the source.

## Version Strategy

Versions are managed per-package by `standard-version`. Each package has its own `CHANGELOG.md`. The root `package.json` version is not published.

Commit messages drive the version bump:

| Commit type                   | Version bump              |
| :---------------------------- | :------------------------ |
| `fix:`                        | patch (`1.0.0` → `1.0.1`) |
| `feat:`                       | minor (`1.0.0` → `1.1.0`) |
| `feat!:` / `BREAKING CHANGE:` | major (`1.0.0` → `2.0.0`) |
