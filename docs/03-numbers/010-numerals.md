---
title: "Numerals"
description: "Numbers built from Next, the Scoring Atons that respond with them, their Iterates and order, and Add, Times, Subtraction and Divisibility."
keywords: [numbers, numerals]
---

## Natural Numbers

Next
: any `Injective` `Aton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

```aton
"Next" :: Next ∈ Injective ; COD[Next] ⊆ DOM[Next] ; ![DOM[Next] ⊆ COD[Next]]
```

*NOTE*: `@` is one such `Aton`: `@[a] IS @[b]` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

*DEF*: `Next.n` *called* the **`Successor`** of `n`; the `Inverse` of `Next`, which takes every `Number` but `0` one step back, *called* the **`Predecessor`**.

*REF*: (Peano arithmetic) successor function.

---

Induction
: any `Set` that contains `Proston` and is closed under `Composition` with `A`.

```aton
"Induction" :: <A> U ∈ Induction ; Closed[.[A]][Induction]
```

*REF*: (set theory) inductive set.

---

Numerals *(Liqby)*
: the least `Induction` of `Next`: the `Intersection` of them all.

```aton
"Numerals" := Closure[.[Next]][{U}]
```

*REF*: (set theory) closure of zero under the successor function; (Peano arithmetic) natural numbers.

*NOTE*: it is a `Sub` of every `Induction` of `Next`. Its `Elements` are `U`, `Next`, `Next.Next`, `Next.Next.Next`, and so on.

*NOTE*: no two `Elements` of `Numerals` are the same. Take an `Arg` `s` outside `COD[Next]`: if two chains of `Next` of different lengths gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Next`. So the choice of `Next` changes nothing below: every definition reads only these chains.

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

Arithmetic is not a new primitive: it is recovered from `Next`, `Iterate` and `Composition`.

Iterate
: `Composition` of an `Aton` with itself as many times as a `Number` counts.

```aton
"Iterate" :: ∀A ∈ U: A^U IS U ; ∀n ∈ Numerals: A^(Next.n) IS A.A^n // short A^n
```

*NOTE*: so `Next^n IS n`: the `Number` `n` is `Next` composed `n` times, `0` is `U` and `1` is `Next`.

*REF*: (mathematics) iterated function: the n-th iterate of f.

---

Add
: `Composition` of two `Numbers`, as `Iterates` of `Next`.

```aton
"+" := <n,m> Next^n.Next^m // infix n + m
```

*NOTE*: `Add` is associative, as `Composition` is, and commutative: `Iterates` of one `Aton` commute, so `Next^n.Next^m` and `Next^m.Next^n` are the same chain of `Next`.

---

Times
: `Iterate` of a `Number` by another.

```aton
"×" := <n,m> (Next^n)^m // infix n × m
```

*NOTE*: `Times` is associative, as an `Iterate` of an `Iterate` is one `Iterate`, and commutative, as `(Next^n)^m` and `(Next^m)^n` read one grid of `Next` by rows and by columns. It distributes over `Add`, as an `Iterate` by a sum splits into a `Composition`: `A^(m + k) == A^m.A^k`, with `A` as `Next^n`.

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

*NOTE*: the order is no extra relation: `Composition` alone states it, and it is total because no two `Iterates` of `Next` are the same.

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
