---
"3xpr": patch
---

Export `ExpressionsBuilder`: an application can build its own `Expressions` instance (with its own functions) instead of
sharing the `expressions` singleton. λORM gives each `Orm` one, so that the `orm.*` functions of one don't replace
another's.
