---
"3xpr": minor
---

`removeFunction(name)` removes a function added with `addFunction` and its aliases (`false` when it isn't there): an
expression that calls it fails when it runs, and the function can be added again. For an application that reloads its
own functions (λORM's functions of the projects).
