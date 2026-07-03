# Deploy Guide

## Prerequisites

`NPM_TOKEN` must be configured as a GitHub repository secret:
`Settings → Secrets and variables → Actions → New repository secret`

## Developer workflow

When you finish a feature or fix, before opening your PR:

```bash
pnpm changeset
```

This opens an interactive prompt asking:
1. Which packages changed?
2. What type of bump — `patch` / `minor` / `major`?
3. A one-line description of the change

Commit the generated `.changeset/*.md` file along with your code.

## How releases happen (automated)

When changesets are merged into `main`, the `Release` workflow runs automatically:

- **If there are pending changesets** → the workflow creates (or updates) a "Version Packages" PR that bumps all affected package versions and updates CHANGELOGs.
- **When that PR is merged** → the workflow builds all packages (`npm run dist`) and publishes the changed ones to npm in dependency order.

No manual branch creation, no manual merging in order, no release scripts.

## Dependency order

Changesets handles this automatically. For reference:

```
h3lp
├── typ3s
│   ├── 3xpr
│   └── json-light
└── config-extends
```

When `h3lp` has a changeset, Changesets automatically adds a `patch` bump to all packages that depend on it.

## Workflows

| Workflow            | Trigger              | Action                                   |
| :------------------ | :------------------- | :--------------------------------------- |
| `changesets.yaml`   | Push to `main`       | Create version PR or publish to npm      |
| `unit-test.yml`     | Push or PR to `develop` / `main` | Run all tests              |

## workspace:* resolution

During `npm run dist`, workspace dependencies like `"h3lp": "workspace:*"` are resolved to the current installed version (e.g. `"h3lp": "^1.16.4"`) in `dist/package.json`. No manual edits needed.
