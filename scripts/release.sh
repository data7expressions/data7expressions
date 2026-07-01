#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPO="data7expressions/data7expressions"
BASE="main"
WORKFLOW_TIMEOUT=120  # seconds to wait for a workflow run to register

# Dependency-ordered list — do not reorder
ALL_PACKAGES=("h3lp" "typ3s" "3xpr" "json-light" "config-extends")
PACKAGES=("${@:-${ALL_PACKAGES[@]}}")

check_deps() {
  command -v gh >/dev/null 2>&1 \
    || { echo "Error: gh CLI not installed — https://cli.github.com"; exit 1; }
  gh auth status >/dev/null 2>&1 \
    || { echo "Error: gh not authenticated — run: gh auth login"; exit 1; }
  local branch
  branch=$(git -C "$REPO_ROOT" branch --show-current)
  [[ "$branch" == "develop" ]] \
    || { echo "Error: must be on develop branch (current: $branch)"; exit 1; }
}

wait_for_workflow() {
  local pkg=$1
  local workflow="${pkg}-publish.yaml"
  local run_id=""
  local elapsed=0

  echo "  → Waiting for workflow run to register..."
  while [[ -z "$run_id" || "$run_id" == "null" ]]; do
    sleep 10
    elapsed=$((elapsed + 10))
    run_id=$(gh run list \
      --repo "$REPO" \
      --workflow="$workflow" \
      --limit 1 \
      --json databaseId \
      --jq '.[0].databaseId' 2>/dev/null || echo "")
    [[ $elapsed -gt $WORKFLOW_TIMEOUT ]] \
      && { echo "  Error: timed out waiting for $workflow to start"; exit 1; }
  done

  echo "  → Watching run #$run_id (Ctrl+C to detach without cancelling)"
  gh run watch "$run_id" --repo "$REPO" --exit-status
}

publish_package() {
  local pkg=$1
  echo ""
  echo "=============================="
  echo "  $pkg"
  echo "=============================="

  echo "  → grunt publish (build · test · version bump · push branch)"
  (cd "$REPO_ROOT/packages/$pkg" && npm run publish)

  local version
  version=$(node -e "console.log(require('$REPO_ROOT/packages/$pkg/package.json').version)")
  local branch="release/$pkg-$version"

  echo "  → Creating PR: $branch → $BASE"
  gh pr create \
    --repo "$REPO" \
    --base "$BASE" \
    --head "$branch" \
    --title "chore(release): $pkg@$version" \
    --body ""

  echo "  → Merging PR"
  gh pr merge "$branch" --repo "$REPO" --merge

  wait_for_workflow "$pkg"

  echo "  ✓ $pkg@$version published to npm"
}

check_deps

echo "Packages to release: ${PACKAGES[*]}"

for pkg in "${PACKAGES[@]}"; do
  publish_package "$pkg"
done

echo ""
echo "All packages published."
