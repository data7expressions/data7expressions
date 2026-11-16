---
"3xpr": patch
---

The empty string literal `""` (or `''`) is an empty string. The parser took its opening quote as an escape of the
closing one, so `""` evaluated to `"` and swallowed the rest of the expression (`x == ""` was always false). Doubled
quotes inside a string (`"a""b"`) keep their previous meaning.
