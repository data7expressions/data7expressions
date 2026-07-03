#!/usr/bin/env node
/**
 * Builds a package's dist/ directory: compile, lint, test, copy the
 * build output + metadata files, and write a publish-ready package.json
 * (workspace:* deps resolved to real semver, devDependencies stripped).
 *
 * Run from the package directory (invoked as each package's "dist" script).
 */
import { execSync } from 'child_process'
import { existsSync, mkdirSync, rmSync, cpSync, readFileSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'

const pkgDir = process.cwd()
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))

function run(cmd) {
  execSync(cmd, { cwd: pkgDir, stdio: 'inherit' })
}

// 1. Clean
rmSync(join(pkgDir, 'build'), { recursive: true, force: true })
rmSync(join(pkgDir, 'dist'), { recursive: true, force: true })
rmSync(join(pkgDir, 'tsconfig.tsbuildinfo'), { force: true })

// 2. Compile, lint, test
// "-b" (project references build mode) transitively builds this package's
// dependencies (h3lp, etc.) too. Plain "tsc" only resolves whatever build/
// output already happens to be on disk, which breaks in CI/fresh checkouts
// whenever a dependency's own dist step was skipped (e.g. because
// scripts/publish.mjs found it already published and never rebuilt it).
run('npx tsc -b')
run('npx eslint src')
run(`npx jest --config ${join(pkgDir, '..', '..', 'jest-unit-config.json')} --rootDir .`)

// 3. Copy build output into dist/
// "main" points at the compiled entry point (e.g. "./build/lib/index.js" or
// "./build/src/lib/index.js"); copy that same subfolder of build/ into dist/.
mkdirSync(join(pkgDir, 'dist'), { recursive: true })
const buildMatch = /^\.\/build\/(.+)\/[^/]+$/.exec(pkg.main || '')
const buildSubdir = buildMatch ? join(pkgDir, 'build', buildMatch[1]) : join(pkgDir, 'build')
cpSync(buildSubdir, join(pkgDir, 'dist'), { recursive: true })

// 4. Copy metadata files
for (const file of ['README.md', 'CHANGELOG.md', 'LICENSE']) {
  const src = join(pkgDir, file)
  if (existsSync(src)) cpSync(src, join(pkgDir, 'dist', file))
}
cpSync(join(pkgDir, '..', '..', 'jest-unit-config.json'), join(pkgDir, 'dist', 'jest-unit-config.json'))

// 5. Write dist/package.json: resolve workspace:* deps, strip dev-only fields
if (pkg.dependencies) {
  for (const dep of Object.keys(pkg.dependencies)) {
    if (pkg.dependencies[dep].startsWith('workspace:')) {
      // Workspace dependency names may be scoped (e.g. "@data7expressions/h3lp"),
      // but the folder under packages/ is always the unscoped name (e.g. "h3lp").
      const depDirName = dep.includes('/') ? dep.split('/')[1] : dep
      const depPkgPath = join(pkgDir, '..', depDirName, 'package.json')
      if (existsSync(depPkgPath)) {
        const depPkg = JSON.parse(readFileSync(depPkgPath, 'utf8'))
        pkg.dependencies[dep] = `^${depPkg.version}`
      } else {
        throw new Error(`Cannot resolve workspace dependency: ${dep}`)
      }
    }
  }
}
delete pkg.devDependencies
delete pkg.private
pkg.scripts = { test: 'npx jest --config jest-unit-config.json' }
pkg.main = 'index.js'
pkg.types = 'index.d.ts'
writeFileSync(join(pkgDir, 'dist', 'package.json'), JSON.stringify(pkg, null, 2), 'utf8')
