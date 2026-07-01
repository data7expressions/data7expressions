# Deploy Guide

## Prerequisites

The `NPM_TOKEN` secret must be configured in the GitHub repository:
`Settings → Secrets and variables → Actions → New repository secret`

## How to publish a package

```bash
cd packages/<name>
npm run publish
```

This runs `grunt publish`, which:

1. Builds, lints, and tests the package
2. Bumps the version in `package.json` and updates `CHANGELOG.md`
3. Creates branch `release/<name>-<version>` and pushes it to GitHub

Then open a Pull Request from `release/<name>-<version>` → `main` and merge it.
GitHub Actions detects the `package.json` change and publishes to npm automatically.

## Dependency order

Publish in this order when multiple packages change:

```sh
h3lp → typ3s → 3xpr
              → json-light
     → config-extends
```

## Workflows

| Workflow                      | Trigger                                                    |
| :---------------------------- | :--------------------------------------------------------- |
| `h3lp-publish.yaml`           | PR merged to `main` touching `h3lp/package.json`           |
| `typ3s-publish.yaml`          | PR merged to `main` touching `typ3s/package.json`          |
| `3xpr-publish.yaml`           | PR merged to `main` touching `3xpr/package.json`           |
| `config-extends-publish.yaml` | PR merged to `main` touching `config-extends/package.json` |
| `json-light-publish.yaml`     | PR merged to `main` touching `json-light/package.json`     |
| `unit-test.yml`               | Push or PR to `develop` or `main`                          |

All publish workflows can also be triggered manually via `workflow_dispatch` in the GitHub Actions UI.

## workspace:* resolution

During `grunt dist`, workspace dependencies like `"h3lp": "workspace:*"` are resolved to the current installed version (e.g. `"h3lp": "^1.16.2"`) in `dist/package.json`. No manual edits needed.
