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

## 4.1.0

### Minor Changes

- 979d24a: desploy test

### Patch Changes

- Updated dependencies [979d24a]
  - h3lp@4.1.0

## 4.0.0

### Major Changes

- 13d22dd: test

### Minor Changes

- 13d22dd: test

### Patch Changes

- Updated dependencies [13d22dd]
- Updated dependencies [13d22dd]
  - h3lp@4.0.0

## 3.1.0

### Minor Changes

- 2a522e5: changeset test

### Patch Changes

- Updated dependencies [2a522e5]
  - h3lp@3.1.0

## 2.0.22

### Patch Changes

- bc54542: ci test
- Updated dependencies [bc54542]
  - h3lp@1.16.5

All notable changes to this project will be documented in this file.

## Versions

### [2.0.21](https://github.com/data7expressions/config-extends/compare/v1.16.4...v2.0.21) (2026-07-01)

### [2.0.20](https://github.com/data7expressions/config-extends/compare/v1.16.3...v2.0.20) (2026-07-01)

### [2.0.19](https://github.com/data7expressions/config-extends/compare/v1.16.2...v2.0.19) (2026-06-16)

### [2.0.17](https://github.com/data7expressions/config-extends/compare/v1.16.0...v2.0.17) (2026-06-16)

### [2.0.16](https://github.com/data7expressions/config-extends/compare/v1.15.2...v2.0.16) (2026-06-16)

### [2.0.15](https://github.com/data7expressions/config-extends/compare/v1.15.1...v2.0.15) (2026-06-16)
