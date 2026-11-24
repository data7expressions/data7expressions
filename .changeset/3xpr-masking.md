---
"3xpr": minor
---

Masks for the data of a person: `maskLeft(value, n)`, `maskRight(value, n)`, `maskEmail(value)` and `hash(value, key?)`
(SHA-256 in hexadecimal, or HMAC-SHA256 with a key). `mask(value)` has a new rule, the one lambdaorm translates to
each database engine: a quarter of each side visible (3 at most), the rest `*`, and a value of less than 4 characters
is all `*` (before, `jlopez@email.com` was `jlo*****com` and a short value could be all visible). All of them answer
`null` for `null`.
