---
title: "Rational Numbers"
description: "Ratios of Integers, their Proportion, and the Rationals with their arithmetic."
keywords: [math, rationals]
---
Ratio
: `Tuple` of two `Integers`, the second not `0`.

> `Ratio <p,q> := (p, q), ![q IS 0]` — short `p / q`

---

Proportion
: `Equivalence` of `Ratios` by cross-multiplication.

> `≃ <r,s> { (p, q) | * -> p · s IS r · q | Z }` — short `(p, q) ≃ (r, s)`

---

Rational
: `Set` of all `Proportion`-equivalent `Ratios`.

> `Rational <p,q> { (r, s) -> (p · s IS r · q)[(r, s)] }`

**DEF**: the `Set` of all `Rationals` *called* **`ℚ`**.

*NOTE*: every `Integer` `n` is the `Rational` `Rational[n][1]`. `Total Order` extends to `Rationals` by `p / q < r / s ⟺ p · s < r · q`, for `q` and `s` above `0`: a `Ratio` with a negative second is first read as `(−p) / (−q)`.

---

Rational Arithmetic
: `Add`, `Times` and their reversals carried to `Rationals`.

> `p / q + r / s := (p · s + r · q) / (q · s)`
>
> `(p / q) · (r / s) := (p · r) / (q · s)`
>
> `(p / q) / (r / s) := (p · s) / (q · r), ![r IS 0]`

*NOTE*: `Proportion`-equivalent `Ratios` give `Proportion`-equivalent results, so each formula is one on `Rationals`. `Negation` is `−(p / q) := (−p) / q`, and `Subtraction` follows as on `Integers`.
