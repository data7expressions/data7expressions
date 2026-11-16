# Changelog

## 5.0.1

### Patch Changes

- 22854ec: Dependency updates: `js-yaml` 5 (config-extends, jexp), `glob` 13 (jemv, dev), `@typescript-eslint` 8.72, `@types/node`
  26, `typescript` 5.9 where it was pinned to 5.3/5.4, `@changesets/cli` 2.31.1.

  - jexp: `require('jexp')` crashed (3xpr looped forever on its function signatures without parameters); the functions
    now have full signatures. A YAML source without any document (empty or only comments) answers "can not parse
    content" again (js-yaml 5 throws on it), and `.yml` sources are accepted (the extension was compared without the dot).
  - 3xpr: `addFunction`/`addOperator` with a malformed signature fails with a clear error instead of looping forever.
  - jemv: `contains` is typed `Schema | boolean` (was the `Boolean` wrapper type).
  - config-extends: same output with js-yaml 5 (checked on lambdaorm's dialect configs).

## 5.0.0

### Major Changes

- 560d3a1: update version

### Patch Changes

- Updated dependencies [560d3a1]
- Updated dependencies [824c145]
  - schema-manager@5.0.0
  - h3lp@5.0.0

## 5.0.0

### Major Changes

- 1b07b2e: Publish under the `@data7expressions/` npm scope instead of unscoped
  package names. Update your dependency and imports accordingly, e.g.
  `h3lp` -> `@data7expressions/h3lp`. The old unscoped packages remain
  on npm but no longer receive updates.

### Patch Changes

- Updated dependencies [1b07b2e]
  - @data7expressions/h3lp@5.0.0
  - @data7expressions/schema-manager@5.0.0

## 4.1.0

### Minor Changes

- 979d24a: desploy test

### Patch Changes

- Updated dependencies [979d24a]
  - schema-manager@4.1.0
  - h3lp@4.1.0

## 4.0.0

### Major Changes

- 13d22dd: test

### Minor Changes

- 13d22dd: test

### Patch Changes

- Updated dependencies [13d22dd]
- Updated dependencies [13d22dd]
  - schema-manager@4.0.0
  - h3lp@4.0.0

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.2.3](https://github.com/data7expressions/jemv/compare/v0.2.2...v0.2.3) (2024-06-08)

### [0.2.2](https://github.com/data7expressions/jemv/compare/v0.2.1...v0.2.2) (2024-02-16)

### 0.2.1 (2024-01-30)
