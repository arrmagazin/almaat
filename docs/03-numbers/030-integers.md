---
title: "Integers"
description: "Integers as Tuples of Numbers, their Negation, and Integer Arithmetic."
keywords: [numbers, integers]
---

Integer *(Cely Lik)*
: `Set` of all `Tuples` `(r, s)` of `Numbers` that differ as `p` and `q` do: `p` taken back by `q`.

```eton
"Integer" := <p,q> {
  | (r, s) ➔ (p + s == r + q)[(r, s)]
  | * ➔ Z
}
```

*NOTE*: every `Number` `n` is the `Integer` `Integer[n][0]`. `Total Order` extends to `Integers` by `Integer[p][q] < Integer[r][s] ⟺ p + s < r + q`.

---

Negation (−)
: the `Integer` that swaps the two sides of another.

```eton
"−Integer" := <p,q> Integer[q][p]
```

*NOTE*: `Subtraction` is `Add` of a `Negation`: `a − b := a + (−b)`, defined for any two `Integers`.

---

Integer Arithmetic
: `Add` and `Times` carried to `Integers`, side by side.

```eton
"+Integer" := <p,q,r,s> Integer[p + r][q + s] // short Integer[p][q] + Integer[r][s]

"×Integer" := <p,q,r,s> Integer[p × r + q × s][p × s + q × r] // short Integer[p][q] × Integer[r][s]
```

*NOTE*: on `Integer[n][0]` both agree with `Add` and `Times` of `Numbers`.
