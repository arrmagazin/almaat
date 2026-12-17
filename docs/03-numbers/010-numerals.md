---
title: "Numerals"
description: "Numbers built from Plus, the Scoring Atons that respond with them, their Power and order, and Add, Times, Subtraction and Divisibility."
keywords: [numbers, numerals]
---

## Natural Numbers

Plus
: any `Injective` `Aton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

```aton
"Plus" :: Plus ∈ Injective ; COD[Plus] ⊆ DOM[Plus] ; ![DOM[Plus] ⊆ COD[Plus]]
```

*NOTE*: `@` is one such `Aton`: `@[a] IS @[b]` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

*DEF*: `Plus.n` *called* the **`Successor`** of `n`; the `Inverse` of `Plus`, which takes every `Number` but `0` one step back, *called* the **`Predecessor`**.

*REF*: (Peano arithmetic) successor function.

---

Induction
: any `Set` that holds `Proston` and, with each of its `Elements`, that `Element` composed with `A`.

```aton
"Induction" :: <A> U ∈ Induction ; ∀x ∈ Induction: A.x ∈ Induction
```

---

Numerals *(Liqby)*
: the least `Induction` of `Plus`: the `Intersection` of them all.

```aton
"Numerals" := ⋂[Induction[Plus]]
```

*NOTE*: it is a `Sub` of every `Induction` of `Plus`. Its `Elements` are `U`, `Plus`, `Plus.Plus`, `Plus.Plus.Plus`, and so on.

*NOTE*: no two `Elements` of `Numerals` are the same. Take an `Arg` `s` outside `COD[Plus]`: if two chains of `Plus` of different lengths gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Plus`. So the choice of `Plus` changes nothing below: every definition reads only these chains.

---

Number *(Lik)*
: any `Element` of `Numerals`.

```aton
"Number" :: Number ∈ Numerals
```

---

Scoring
: any `Aton` whose `Sponds` are `Numbers`.

```aton
"Scoring" :: COD[Scoring] ⊆ Numerals

"Multiset" :: <S> Multiset: S ⇒ Number
```

*NOTE*: a `Scoring` `Tuple` is a `Vector`; a `Scoring` `Aton` over a `Set` counts its `Elements`, allowing multiplicity.

*REF*: (combinatorics) **`Multiset`**.

## Numeric arithmetic

Arithmetic is not a new primitive: it is recovered from `Plus`, `Power` and `Composition`.

Power
: `Composition` of an `Aton` with itself as many times as a `Number` counts.

```aton
"^" :: ∀A ∈ U: A^U IS U ; ∀n ∈ Numerals: A^(Plus.n) IS A.A^n // infix A^n
```

*NOTE*: so `Plus^n IS n`: the `Number` `n` is `Plus` composed `n` times, `0` is `U` and `1` is `Plus`.

---

Add
: `Composition` of two `Numbers`, as `Powers` of `Plus`.

```aton
"+" := <n,m> Plus^n.Plus^m // infix n + m
```

*NOTE*: `Add` is associative, as `Composition` is, and commutative: `Powers` of one `Aton` commute, so `Plus^n.Plus^m` and `Plus^m.Plus^n` are the same chain of `Plus`.

---

Times
: `Power` of a `Number` by another.

```aton
"×" := <n,m> (Plus^n)^m // infix n × m
```

*NOTE*: `Times` is associative, as a `Power` of a `Power` is one `Power`, and commutative, as `(Plus^n)^m` and `(Plus^m)^n` read one grid of `Plus` by rows and by columns. It distributes over `Add`, as a `Power` by a sum splits into a `Composition`: `A^(m + k) == A^m.A^k`, with `A` as `Plus^n`.

---

Exponent
: `Times` of a `Number` by itself, as many times as another `Number` counts.

```aton
"↑" := <n, k> ((×[n])^k)[1] // infix n ↑ k, and n² is n ↑ 2
```

*NOTE*: `^` composes, so on `Numbers` `n^k` is `n × k`; `↑` multiplies: `2 ↑ 3` is `8`.

---

LessThan
: a `Number` that reaches another by adding a `Number` other than `Proston`.

```aton
"<" := <a, b> b ∈ COD[+[a].(Numerals ∖ @[U])] // infix a < b
```

*NOTE*: `a > b` is `b < a`; `a ≤ b` is `a < b ∨ a IS b`; `a ≥ b` is `b ≤ a`.

*DEF*: property of `Numbers` that for any `a, b` exactly one of `a < b`, `a IS b`, `a > b` holds, *called* **`Total Order`** *(Powny Lad)*.

*NOTE*: the order is no extra relation: `Composition` alone states it, and it is total because no two `Powers` of `Plus` are the same.

---

Subtraction
: the `Number` that `Add` to `a` turns into `b`, defined only when `a ≤ b`.

```aton
"−" := <b, a> +[a]⁻¹[b] // infix b − a
```

*HINT*: `+[a]` adds to `a`, and its `Inverse` takes `b` back to the `Number` added.

*NOTE*: on `Integers` it is always defined, as `Add` of a `Negation` (see [Integers](030-integers.md)).

---

Divisibility
: the relation in which `a` divides `b`: some `Number` `c` makes `b` the `Times` of `a` by `c`.

```aton
"∣" := <a, b> ∃c ∈ Number: b = a × c // infix a ∣ b
```
