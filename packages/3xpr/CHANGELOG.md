# Changelog

## 5.6.0

### Minor Changes

- d654cc5: The functions the queries of JPA need (as in expr3 of lambdaorm-rust): `hourOfTime`, `minuteOfTime` and
  `secondOfTime` (the parts of a time of the day); `week` is the ISO-8601 week, also in `extract('week', …)` (before, it
  counted from the 1st of January: 2021-01-01 was 1, now 53 of 2020); `trim`, `ltrim` and `rtrim` take the characters to
  remove as an optional second argument; `positionOf(sub, value, start?)` (the LOCATE of SQL, from 1); `when(condition,
then, otherwise)`; `exists`, `all`, `some` and `lock` (of lambdaorm queries, here over a list); `like` takes an optional
  escape argument.

## 5.5.0

### Minor Changes

- 9ee2218: Remove what was added to the model (docs/pending/REMOVE_ELEMENTS.md): `removeFunction`, `removeFunctionAlias`,
  `removeOperator(name, operands?)`, `removeOperatorAlias`, `removeEnum`, `removeConstant` and `removeFormat` (`false` when
  it isn't there; it can be added again). The model has a `version` that changes with every add and remove, and the
  cache of compiled expressions has it in its key: an expression compiled before a change compiles again. Fixed:
  `expressions.addOperator` passed its signature and its function in the wrong order.

## 5.4.0

### Minor Changes

- 4f7d5ef: Masks for the data of a person: `maskLeft(value, n)`, `maskRight(value, n)`, `maskEmail(value)` and `hash(value, key?)`
  (SHA-256 in hexadecimal, or HMAC-SHA256 with a key). `mask(value)` has a new rule, the one lambdaorm translates to
  each database engine: a quarter of each side visible (3 at most), the rest `*`, and a value of less than 4 characters
  is all `*` (before, `jlopez@email.com` was `jlo*****com` and a short value could be all visible). All of them answer
  `null` for `null`.

## 5.3.1

### Patch Changes

- bbf6180: An empty list literal (`[]`, also inside an object or as an argument) parses — it failed with "Operand undefined".
  The chain goes on after an index: `f(x)[0].name`, `list.filter(…)[0].field`, `a[1][0].x` (it answered null).

## 5.3.0

### Minor Changes

- df96ce5: Eval options `maxIterations` (loop iterations of the whole evaluation; past it the evaluation fails) and `signal`
  (`{ aborted }`, e.g. an AbortController's signal: the next loop iteration fails). `evalAsync` yields to the event loop
  every 1000 iterations, so a caller's timeout can fire and abort a `while (true) {}`.

## 5.2.0

### Minor Changes

- 5421e73: Export `ExpressionsBuilder`: an application can build its own `Expressions` instance (with its own functions) instead of
  sharing the `expressions` singleton. λORM gives each `Orm` one, so that the `orm.*` functions of one don't replace
  another's.

## 5.1.1

### Patch Changes

- 6aee2ea: The empty string literal `""` (or `''`) is an empty string. The parser took its opening quote as an escape of the
  closing one, so `""` evaluated to `"` and swallowed the rest of the expression (`x == ""` was always false). Doubled
  quotes inside a string (`"a""b"`) keep their previous meaning.

## 5.1.0

### Minor Changes

- f3cfa0f: `evalAsync` can now run expressions with side effects (scripts that call async functions):

  - The statements of a block run one after the other (they ran concurrently with `Promise.all`): each statement sees
    the variables set by the previous ones, the block returns its last value (it returned an array), and an error stops
    it — the next statements no longer run after the promise rejected.
  - Async calls are awaited everywhere: as arguments of another function, in properties (`f().id`), in object and list
    literals (also inside an assignment), in `else if` conditions, and when the function has no async arguments.
  - An async function is never run while the expression is being built: with constant arguments it used to run once at
    build time and its promise was cached as a constant.
  - `throw`, `try`/`catch`, `return`, `break` and `continue` are implemented (`eval` and `evalAsync`). `break` inside a
    `switch` ends it, and `case 1:` (an unquoted number) is compared as a number — both failed before.
  - `now()`, `today()`, `curTime()`, `unixTimestamp()` and `age()` are no longer folded into constants (they returned the
    same value on every evaluation).
  - New `options` argument on `eval`, `evalAsync` and `execute`: `{ env: false }` refuses `$VAR` and keeps templates
    from reading `process.env`, for expressions written by untrusted clients.
  - Parser: `{}` (empty object), `else if (` with a space, `return value` / `return`, and a statement ending in a block
    (`if`, `for`, `while`, …) followed by more statements inside a block.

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

### Minor Changes

- 824c145: test

### Patch Changes

- Updated dependencies [560d3a1]
- Updated dependencies [824c145]
  - typ3s@5.0.0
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
  - @data7expressions/typ3s@5.0.0

## 4.1.0

### Minor Changes

- 979d24a: desploy test

### Patch Changes

- Updated dependencies [979d24a]
  - typ3s@4.1.0
  - h3lp@4.1.0

## 4.0.0

### Major Changes

- 13d22dd: test

### Minor Changes

- 13d22dd: test

### Patch Changes

- Updated dependencies [13d22dd]
- Updated dependencies [13d22dd]
  - typ3s@4.0.0
  - h3lp@4.0.0

## 3.1.0

### Minor Changes

- 2a522e5: changeset test

### Patch Changes

- Updated dependencies [2a522e5]
  - typ3s@3.1.0
  - h3lp@3.1.0

## 1.15.34

### Patch Changes

- bc54542: ci test
- Updated dependencies [bc54542]
  - typ3s@1.1.5
  - h3lp@1.16.5

All notable changes to this project will be documented in this file.

## Versions

### [1.15.33](https://github.com/data7expressions/data7expressions/compare/v1.0.19...v1.15.33) (2026-07-01)

### [1.15.32](https://github.com/data7expressions/data7expressions/compare/v1.0.18...v1.15.32) (2026-06-16)

### [1.15.30](https://github.com/data7expressions/data7expressions/compare/v1.0.16...v1.15.30) (2026-06-16)

### [1.15.29](https://github.com/data7expressions/data7expressions/compare/v1.0.15...v1.15.29) (2026-06-16)
