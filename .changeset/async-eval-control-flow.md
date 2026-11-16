---
"3xpr": minor
---

`evalAsync` can now run expressions with side effects (scripts that call async functions):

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
