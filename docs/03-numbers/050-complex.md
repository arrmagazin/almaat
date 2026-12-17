---
title: "Complex Numbers"
description: "Complexes as Tuples of two Rationals, the Imaginary Unit, the Conjugate, and Complex Arithmetic."
keywords: [numbers, complex]
---

Complex
: `Tuple` of two `Rationals`: a real part and an imaginary part.

```aton
"Complex" := <a,b> (a, b) // short a + b × Im
```

*DEF*: the first `Element` `z[0]` of a `Complex` *called* **`Real`**, and its second `z[1]` **`Image`**.

*DEF*: the `Set` of all `Complexes` *called* **`ℚ(i)`**.

*NOTE*: every `Rational` `r` is the `Complex` `(r, 0)`. Over `ℚ` these are the *Gaussian rationals*; the classical `ℂ` takes the same formulas over the real numbers, which this book does not build.

---

Imaginary Unit
: the (`Complex` =: **`Im`**) whose square is `−1`.

```aton
"Im" := (0, 1)
```

*NOTE*: `Im × Im == (−1, 0)`, by `Complex Arithmetic` below. No `Rational` squares to a negative, so `Im` lies outside `ℚ`.

---

Conjugate
: `Complex` with its `Image` negated.

```aton
"Conjugate" := { (a, b) | * -> (a, −b) | Z }
```

*NOTE*: `(a, b) × Conjugate[(a, b)] == (a × a + b × b, 0)`: a `Rational` not below `0`, and `0` only for `(0, 0)`.

---

Complex Arithmetic
: `Rational Arithmetic` carried to `Complexes` part by part, with `Im × Im` read as `−1`.

```aton
"+Complex" := <a,b,c,d> (a + c, b + d) // short (a, b) + (c, d)

"×Complex" := <a,b,c,d> (a × c − b × d, a × d + b × c) // short (a, b) × (c, d)

"/Complex" := <a,b,c,d> (![c × c + d × d == 0])[((a × c + b × d) / (c × c + d × d), (b × c − a × d) / (c × c + d × d))] // short (a, b) / (c, d)
```

*NOTE*: `/` multiplies by the `Conjugate` of the divisor, then divides both parts by the `Rational` `c × c + d × d`, the first part of `(c, d) × Conjugate[(c, d)]`. On `Complexes` `(r, 0)` all three agree with `Rational Arithmetic`, and `+` and `×` keep their laws: both associative and commutative, `×` distributing over `+`.
