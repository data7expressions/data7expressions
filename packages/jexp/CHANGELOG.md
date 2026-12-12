# Changelog

## 5.0.8

### Patch Changes

- Updated dependencies [d654cc5]
  - 3xpr@5.6.0

## 5.0.7

### Patch Changes

- Updated dependencies [9ee2218]
  - 3xpr@5.5.0

## 5.0.6

### Patch Changes

- Updated dependencies [4f7d5ef]
  - 3xpr@5.4.0

## 5.0.5

### Patch Changes

- Updated dependencies [bbf6180]
  - 3xpr@5.3.1

## 5.0.4

### Patch Changes

- Updated dependencies [df96ce5]
  - 3xpr@5.3.0

## 5.0.3

### Patch Changes

- Updated dependencies [5421e73]
  - 3xpr@5.2.0

## 5.0.2

### Patch Changes

- Updated dependencies [6aee2ea]
  - 3xpr@5.1.1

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

- Updated dependencies [f3cfa0f]
- Updated dependencies [22854ec]
  - 3xpr@5.1.0
  - jemv@5.0.1

## 5.0.0

### Major Changes

- 560d3a1: update version

### Patch Changes

- Updated dependencies [560d3a1]
- Updated dependencies [824c145]
  - 3xpr@5.0.0
  - h3lp@5.0.0
  - jemv@5.0.0

## 5.0.0

### Major Changes

- 1b07b2e: Publish under the `@data7expressions/` npm scope instead of unscoped
  package names. Update your dependency and imports accordingly, e.g.
  `h3lp` -> `@data7expressions/h3lp`. The old unscoped packages remain
  on npm but no longer receive updates.

### Patch Changes

- Updated dependencies [1b07b2e]
  - @data7expressions/h3lp@5.0.0
  - @data7expressions/3xpr@5.0.0
  - @data7expressions/jemv@5.0.0

## 4.1.0

### Minor Changes

- 979d24a: desploy test

### Patch Changes

- Updated dependencies [979d24a]
  - 3xpr@4.1.0
  - h3lp@4.1.0
  - jemv@4.1.0

## 4.0.0

### Major Changes

- 13d22dd: test

### Minor Changes

- 13d22dd: test

### Patch Changes

- Updated dependencies [13d22dd]
- Updated dependencies [13d22dd]
  - 3xpr@4.0.0
  - h3lp@4.0.0
  - jemv@4.0.0

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [1.0.5](https://github.com/data7expressions/jexp/compare/v1.0.4...v1.0.5) (2024-06-08)

### [1.0.4](https://github.com/data7expressions/jexp/compare/v1.0.3...v1.0.4) (2024-04-14)

### [1.0.3](https://github.com/data7expressions/jexp/compare/v1.0.2...v1.0.3) (2024-02-16)

### 1.0.2 (2024-01-30)
