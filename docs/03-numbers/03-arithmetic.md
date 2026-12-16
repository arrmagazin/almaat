---
title: "Integers and Rationals"
description: "Integers as Tuples of Numbers, Ratios of Integers and the Rationals, each with its arithmetic, and the Complexes built on them."
keywords: [numbers, integers, rationals, complex]
---
## Integers

Integer *(Cely Lik)*
: `Set` of all `Tuples` `(r, s)` of `Numbers` that differ as `p` and `q` do: `p` taken back by `q`.

> `"Integer" := <p,q> { (r, s) | * -> (p + s == r + q)[(r, s)] | Z }`

*NOTE*: every `Number` `n` is the `Integer` `Integer[n][0]`. `Total Order` extends to `Integers` by `Integer[p][q] < Integer[r][s] ⟺ p + s < r + q`.

---

Negation (−)
: the `Integer` that swaps the two sides of another.

> `"−Integer" := <p,q> Integer[q][p]`

*NOTE*: `Subtraction` is `Add` of a `Negation`: `a − b := a + (−b)`, defined for any two `Integers`.

---

Integer Arithmetic
: `Add` and `Times` carried to `Integers`, side by side.

> `Integer[p][q] + Integer[r][s] := Integer[p + r][q + s]`
>
> `Integer[p][q] × Integer[r][s] := Integer[p × r + q × s][p × s + q × r]`

*NOTE*: on `Integer[n][0]` both agree with `Add` and `Times` of `Numbers`.

## Rational Numbers

Ratio
: `Tuple` of two `Integers`, the second not `0`.

> `"/" := <p,q> (![q == 0])[(p, q)]` — short `p / q`

---

Proportion
: `Equivalence` of `Ratios` by cross-multiplication.

> `"≃" := { (p, q) | * -> { (r, s) | * -> p × s == r × q | Z } | Z }` — short `(p, q) ≃ (r, s)`

---

Rational
: `Set` of all `Proportion`-equivalent `Ratios`.

> `"Rational" := <p,q> DOM[≃[(p, q)]]`

*DEF*: the `Set` of all `Rationals` *called* **`ℚ`**.

*NOTE*: every `Integer` `n` is the `Rational` `Rational[n][1]`. `Total Order` extends to `Rationals` by `p / q < r / s ⟺ p × s < r × q`, for `q` and `s` above `0`: a `Ratio` with a negative second is first read as `(−p) / (−q)`.

---

Rational Arithmetic
: `Add`, `Times` and their reversals carried to `Rationals`.

> `p / q + r / s := (p × s + r × q) / (q × s)`
>
> `(p / q) × (r / s) := (p × r) / (q × s)`
>
> `(p / q) / (r / s) := (![r == 0])[(p × s) / (q × r)]`

*NOTE*: `Proportion`-equivalent `Ratios` give `Proportion`-equivalent results, so each formula is one on `Rationals`. `Negation` is `−(p / q) := (−p) / q`, and `Subtraction` follows as on `Integers`.

## Complex numbers

Complex
: `Tuple` of two `Rationals`: a real part and an imaginary part.

> `"Complex" := <a,b> (a, b)` — short `a + b × Im`

*DEF*: the first `Element` `z[0]` of a `Complex` *called* **`Real`**, and its second `z[1]` **`Image`**.

*DEF*: the `Set` of all `Complexes` *called* **`ℚ(i)`**.

*NOTE*: every `Rational` `r` is the `Complex` `(r, 0)`. Over `ℚ` these are the *Gaussian rationals*; the classical `ℂ` takes the same formulas over the real numbers, which this book does not build.

---

Imaginary Unit
: the (`Complex` =: **`Im`**) whose square is `−1`.

> `"Im" := (0, 1)`

*NOTE*: `Im × Im == (−1, 0)`, by `Complex Arithmetic` below. No `Rational` squares to a negative, so `Im` lies outside `ℚ`.

---

Conjugate
: `Complex` with its `Image` negated.

> `"Conjugate" := { (a, b) | * -> (a, −b) | Z }`

*NOTE*: `(a, b) × Conjugate[(a, b)] == (a × a + b × b, 0)`: a `Rational` not below `0`, and `0` only for `(0, 0)`.

---

Complex Arithmetic
: `Rational Arithmetic` carried to `Complexes` part by part, with `Im × Im` read as `−1`.

> `(a, b) + (c, d) := (a + c, b + d)`
>
> `(a, b) × (c, d) := (a × c − b × d, a × d + b × c)`
>
> `(a, b) / (c, d) := (![c × c + d × d == 0])[((a × c + b × d) / (c × c + d × d), (b × c − a × d) / (c × c + d × d))]`

*NOTE*: `/` multiplies by the `Conjugate` of the divisor, then divides both parts by the `Rational` `c × c + d × d`, the first part of `(c, d) × Conjugate[(c, d)]`. On `Complexes` `(r, 0)` all three agree with `Rational Arithmetic`, and `+` and `×` keep their laws: both associative and commutative, `×` distributing over `+`.
