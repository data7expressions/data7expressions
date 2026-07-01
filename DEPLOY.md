# Deploy Guide

## Prerequisites

**GitHub secret** — add `NPM_TOKEN` in the repository:
`Settings → Secrets and variables → Actions → New repository secret`

**GitHub CLI** — required to run the release script:

```bash
# Install
brew install gh          # macOS
sudo apt install gh      # Ubuntu

# Authenticate
gh auth login
```

## Release (automated)

```bash
# Release all packages in dependency order
./scripts/release.sh

# Release specific packages only
./scripts/release.sh h3lp typ3s
```

The script runs each package sequentially:

1. `grunt publish` — build, test, bump version, push `release/<name>-<version>` branch
2. Opens a PR from the release branch → `main` and merges it
3. Waits for the GitHub Actions publish workflow to complete
4. Moves to the next package

> Must be run from the `develop` branch.

## Dependency order

The script respects this order automatically:

```
h3lp
├── typ3s
│   ├── 3xpr
│   └── json-light
└── config-extends
```

When releasing specific packages, pass them in dependency order.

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

## Manual release (single package)

If you need to release one package without the script:

```bash
cd packages/<name>
npm run publish
# → pushes release/<name>-<version> to GitHub
```

Then open a PR from `release/<name>-<version>` → `main` on GitHub and merge it.

## workspace:* resolution

During `grunt dist`, workspace dependencies like `"h3lp": "workspace:*"` are resolved to the current installed version (e.g. `"h3lp": "^1.16.2"`) in `dist/package.json`. No manual edits needed.
