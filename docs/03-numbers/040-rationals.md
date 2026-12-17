---
title: "Rational Numbers"
description: "Ratios of Integers, their Proportion, the Rationals, and Rational Arithmetic."
keywords: [numbers, rationals]
---

Ratio
: `Tuple` of two `Integers`, the second not `0`.

```aton
"/" := <p,q> (![q == 0])[(p, q)] // short p / q
```

---

Proportion
: `Equivalence` of `Ratios` by cross-multiplication.

```aton
"≃" := { // short (p, q) ≃ (r, s)
  (p, q) | * -> {
    (r, s) | * -> p × s == r × q | Z
  } | Z
}
```

---

Rational
: `Set` of all `Proportion`-equivalent `Ratios`.

```aton
"Rational" := <p,q> DOM[≃[(p, q)]]
```

*DEF*: the `Set` of all `Rationals` *called* **`ℚ`**.

*NOTE*: every `Integer` `n` is the `Rational` `Rational[n][1]`. `Total Order` extends to `Rationals` by `p / q < r / s ⟺ p × s < r × q`, for `q` and `s` above `0`: a `Ratio` with a negative second is first read as `(−p) / (−q)`.

---

Rational Arithmetic
: `Add`, `Times` and their reversals carried to `Rationals`.

```aton
"+Rational" := <p,q,r,s> (p × s + r × q) / (q × s) // short p / q + r / s

"×Rational" := <p,q,r,s> (p × r) / (q × s) // short (p / q) × (r / s)

"/Rational" := <p,q,r,s> (![r == 0])[(p × s) / (q × r)] // short (p / q) / (r / s)
```

*NOTE*: `Proportion`-equivalent `Ratios` give `Proportion`-equivalent results, so each formula is one on `Rationals`. `Negation` is `−(p / q) := (−p) / q`, and `Subtraction` follows as on `Integers`.
