---
"3xpr": patch
---

An empty list literal (`[]`, also inside an object or as an argument) parses — it failed with "Operand undefined".
The chain goes on after an index: `f(x)[0].name`, `list.filter(…)[0].field`, `a[1][0].x` (it answered null).
