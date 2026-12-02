---
"3xpr": minor
---

Remove what was added to the model (docs/pending/REMOVE_ELEMENTS.md): `removeFunction`, `removeFunctionAlias`,
`removeOperator(name, operands?)`, `removeOperatorAlias`, `removeEnum`, `removeConstant` and `removeFormat` (`false` when
it isn't there; it can be added again). The model has a `version` that changes with every add and remove, and the
cache of compiled expressions has it in its key: an expression compiled before a change compiles again. Fixed:
`expressions.addOperator` passed its signature and its function in the wrong order.
