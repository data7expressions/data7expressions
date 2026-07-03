#!/usr/bin/env node
/**
 * Publishes each package from its dist/ directory in dependency order.
 * Only publishes packages whose version is not yet on npm.
 */
import { execSync } from 'child_process'
import { readFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// Dependency-ordered list
const packages = ['h3lp', 'typ3s', '3xpr', 'json-light', 'config-extends', 'schema-manager', 'jemv', 'jexp']

function run(cmd, cwd) {
  execSync(cmd, { cwd, stdio: 'inherit' })
}

function isPublished(name, version) {
  try {
    execSync(`npm view ${name}@${version} version`, { stdio: 'pipe' })
    return true
  } catch {
    return false
  }
}

for (const pkg of packages) {
  const pkgDir = join(root, 'packages', pkg)
  const { name, version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))

  if (isPublished(name, version)) {
    console.log(`✓ ${name}@${version} already on npm — skipping`)
    continue
  }

  console.log(`\n→ Building ${name}@${version}`)
  run('npm run dist', pkgDir)

  console.log(`→ Publishing ${name}@${version} from dist/`)
  run('npm publish --access public', join(pkgDir, 'dist'))

  console.log(`✓ ${name}@${version} published`)
}

console.log('\nDone.')
