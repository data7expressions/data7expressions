---
"3xpr": patch
"jexp": patch
"config-extends": patch
"jemv": patch
---

Dependency updates: `js-yaml` 5 (config-extends, jexp), `glob` 13 (jemv, dev), `@typescript-eslint` 8.72, `@types/node`
26, `typescript` 5.9 where it was pinned to 5.3/5.4, `@changesets/cli` 2.31.1.

- jexp: `require('jexp')` crashed (3xpr looped forever on its function signatures without parameters); the functions
  now have full signatures. A YAML source without any document (empty or only comments) answers "can not parse
  content" again (js-yaml 5 throws on it), and `.yml` sources are accepted (the extension was compared without the dot).
- 3xpr: `addFunction`/`addOperator` with a malformed signature fails with a clear error instead of looping forever.
- jemv: `contains` is typed `Schema | boolean` (was the `Boolean` wrapper type).
- config-extends: same output with js-yaml 5 (checked on lambdaorm's dialect configs).
