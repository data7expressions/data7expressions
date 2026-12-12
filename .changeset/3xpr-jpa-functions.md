---
"3xpr": minor
---

The functions the queries of JPA need (as in expr3 of lambdaorm-rust): `hourOfTime`, `minuteOfTime` and
`secondOfTime` (the parts of a time of the day); `week` is the ISO-8601 week, also in `extract('week', …)` (before, it
counted from the 1st of January: 2021-01-01 was 1, now 53 of 2020); `trim`, `ltrim` and `rtrim` take the characters to
remove as an optional second argument; `positionOf(sub, value, start?)` (the LOCATE of SQL, from 1); `when(condition,
then, otherwise)`; `exists`, `all`, `some` and `lock` (of lambdaorm queries, here over a list); `like` takes an optional
escape argument.
