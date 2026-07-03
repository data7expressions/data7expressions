# Deploy Guide

## Prerequisites

Two GitHub repository secrets must be configured (`Settings → Secrets and variables → Actions → New repository secret`):

- `NPM_TOKEN` — an npm access token with publish rights, used by `scripts/publish.mjs` to `npm publish` each package. Must be type **Automation** (or a granular token with **Read and write** access to the `@data7expressions` scope) and belong to an npm account/org that owns that scope.
- `CHANGESET_TOKEN` — a Personal Access Token (not the default `GITHUB_TOKEN`) with `repo` write access. The default `GITHUB_TOKEN` can't trigger a new workflow run when it pushes the "Version Packages" commit/PR, so Changesets needs a real PAT to check out the repo and push.

Both must be **repository secrets**, not organization secrets — on the GitHub Free plan, org-level secrets only extend to public repositories, so a private repo needs its own copy of each token even if the org already has one.

## Developer workflow

When you finish a feature or fix that changes code inside a package (`packages/*/src`), before opening your PR:

```bash
pnpm changeset
```

This opens an interactive prompt asking:

1. Which packages changed?
2. What type of bump — `patch` / `minor` / `major`?
3. A one-line description of the change

Commit the generated `.changeset/*.md` file along with your code, and open your PR against `develop` as usual.

If your change doesn't touch any package's source (CI, docs, tooling), skip this — no changeset means no version bump and no publish for that change.

## Promoting to production

This repo follows Git Flow: `main`/`develop` are both protected (branchlint blocks direct pushes), so getting a release out always goes through a **`develop` → `main` Pull Request** opened and merged manually on GitHub. There's no per-package `release/*` branch dance anymore — one PR promotes everything accumulated on `develop` (code + any pending `.changeset/*.md` files) to `main`.

## How releases happen (automated)

The `Release` workflow (`.github/workflows/changesets.yaml`) runs on every push to `main` and behaves differently depending on whether there are pending changesets at that point:

**1. Merging `develop` → `main` with pending changesets**
The workflow finds the `.changeset/*.md` files and creates (or updates) a PR titled **"chore: version packages"** from a `changeset-release/main` branch. That PR bumps every affected `package.json` + `CHANGELOG.md` and deletes the consumed changeset files — nothing is published yet.

**2. Merging that "chore: version packages" PR**
This is a second push to `main`. This time there are no pending changesets, so the workflow runs `pnpm run release` → `scripts/publish.mjs`, which for each of the 8 publishable packages (in dependency order):

- Skips it if that exact `name@version` is already on npm (`npm view` check)
- Otherwise runs `npm run dist` (compiles, lints, tests, packages `dist/`) and `npm publish --access public` from `dist/`

Right after that, the workflow merges `main` back into `develop` and pushes it — this step only runs for this specific merge (checked via the triggering commit message), not on every push to `main`. Without it, `develop` would keep the pre-bump version numbers while `main` has the real ones, and the next `develop` → `main` promotion would hit a version conflict on every affected `package.json` (this happened twice before the sync step existed).

So **every real release takes two merged PRs on `main`**: the version-bump PR, then whatever merge triggered it originally already put the code there — you just need to also merge the bot's version PR for the publish step to fire. `develop` catches up automatically after that.

## Dependency order

Changesets handles this automatically. For reference:

```text
h3lp
├── typ3s
│   ├── 3xpr
│   │   └── jexp (also depends on h3lp + jemv directly)
│   └── json-light
├── config-extends
└── schema-manager
    └── jemv
        └── jexp
```

When `h3lp` has a changeset, Changesets automatically adds a `patch` bump to all packages that depend on it (`updateInternalDependencies: "patch"` in `.changeset/config.json`).

`expressions-test-suite` is `private: true` and never published — Changesets still versions it as a dependent of `h3lp`/`3xpr`, but `scripts/publish.mjs` doesn't include it in its package list, so it's silently skipped at publish time.

## Workflows

| Workflow          | Trigger                          | Action                              |
| :---------------- | :------------------------------- | :---------------------------------- |
| `changesets.yaml` | Push to `main`                   | Create version PR or publish to npm |
| `unit-test.yml`   | Push or PR to `develop` / `main` | Build + run all tests               |

## workspace:* resolution

During `npm run dist` (`scripts/dist.mjs`), workspace dependencies like `"@data7expressions/h3lp": "workspace:*"` are resolved to the current installed sibling version (e.g. `"@data7expressions/h3lp": "^4.1.0"`) in `dist/package.json`. No manual edits needed.

All 8 publishable packages are scoped as `@data7expressions/<name>` (folder names under `packages/` stay unscoped, e.g. `packages/h3lp`). `scripts/dist.mjs` strips the scope to find the sibling folder when resolving `workspace:*` deps.

## Troubleshooting

Issues actually hit while setting this pipeline up, in case they resurface:

- **`Error: Input required and not supplied: token`** on the `actions/checkout` step → `CHANGESET_TOKEN` isn't set (or is empty) as a repo secret.
- **`Error: Multiple versions of pnpm specified`** from `pnpm/action-setup` → don't pass a `version:` input to that action when `package.json` already has a `packageManager` field; pick one source of truth (this repo uses `packageManager`).
- **`tsc -b` fails only in CI** with `TS7016: Could not find a declaration file for module 'typ3s'` (or similar) even though it builds fine locally → a stale `tsconfig.tsbuildinfo` got committed. TypeScript's incremental build cache embeds absolute paths and isn't portable across machines. These files must never be committed (`*.tsbuildinfo` is in `.gitignore`) — if one sneaks back in, `git rm --cached` it.
- **`npm error ... Cannot implicitly apply the "latest" tag because previously published version X is higher than the new version Y`** during `npm publish` → this package already has a version `X` on npm higher than what you're trying to publish (commonly from before a repo-split → monorepo migration). Bump the local version above `X`, or publish explicitly with `--tag` if you actually want a non-latest release.
- **`npm error code E404 ... could not be found or you do not have permission to access it`** during `npm publish` → `NPM_TOKEN` isn't authenticating. Check it's set as a **repository** secret (not a stale org-level one, which stops working the moment a repo goes private), that it hasn't expired, and that it belongs to an npm account that's a maintainer of the package.
- **"Node.js 20 is deprecated" warning** on `actions/checkout`, `actions/setup-node`, `pnpm/action-setup` → bump those to their current major versions (Node 24-native runtime); this is unrelated to this repo's own `node-version` setting in `actions/setup-node`.
- **"Sync version bump back into develop" step fails to push** → `branchlint` (`.husky/pre-push`) is a *local* git hook, it doesn't block pushes from CI. If this step fails, it's because an actual GitHub branch protection rule on `develop` is blocking pushes — either exempt the token/bot from it, or switch this step to open a PR instead of pushing directly.
