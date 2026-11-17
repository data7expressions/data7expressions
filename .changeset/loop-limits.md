---
"3xpr": minor
---

Eval options `maxIterations` (loop iterations of the whole evaluation; past it the evaluation fails) and `signal`
(`{ aborted }`, e.g. an AbortController's signal: the next loop iteration fails). `evalAsync` yields to the event loop
every 1000 iterations, so a caller's timeout can fire and abort a `while (true) {}`.
