---
title: "Numerals"
description: "Numbers built from Plus, the Scoring Atons that respond with them, their Power and order, and Add and Times."
keywords: [math, numerals]
---
## Natural Numbers

Plus
: an `Injective` `Aton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

> `"Plus" :: Plus ∈ Injective ; COD[Plus] ⊆ DOM[Plus] ; ![DOM[Plus] ⊆ COD[Plus]]`

*NOTE*: `{ S -> @[S] }` is one such `Aton`: `@[a] IS @[b]` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

---

Induction
: the least `Set` that holds `Proston` and, with each of its `Elements`, that `Element` composed with `A`.

> `"Induction" :: <A> { x -> U ∈ Induction[A] ; x ∈ Induction[A] ⟹ A.x ∈ Induction[A] }`

*NOTE*: *least*: a `Sub` of every `Set` with both properties. Its `Elements` are `U`, `A`, `A.A`, `A.A.A`, and so on.

---

Numerals *(Liqby)*
: `Induction` of `Plus`.

> `"Numerals" := Induction[Plus]`

*NOTE*: no two `Elements` of `Numerals` are the same. Take an `Arg` `s` outside `COD[Plus]`: if two chains of `Plus` of different lengths gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Plus`. So the choice of `Plus` changes nothing below: every definition reads only these chains.

---

Number *(Lik)*
: `Element` of `Numerals`.

> `"Number" :: Number ∈ Numerals`

---

Scoring
: `Aton` whose `Sponds` are `Numbers`.

> `"Scoring" :: COD[Scoring] ⊆ Numerals`

*NOTE*: a `Scoring` `Tuple` is a `Vector`; a `Scoring` `Aton` over a `Set` counts its `Elements`, as a multiset does.

## Numeric arithmetic

Power
: `Composition` of an `Aton` with itself as many times as a `Number` counts.

> `A^U = U, A^(Plus.n) = A.A^n`

*NOTE*: so `Plus^n IS n`: the `Number` `n` is `Plus` composed `n` times, `0` is `U` and `1` is `Plus`.

---

Add
: `Composition` of two `Numbers`, as `Powers` of `Plus`.

> `"+" := <n,m> Plus^n.Plus^m` // infix `n + m`

---

Times
: `Power` of a `Number` by another.

> `"×" := <n,m> (Plus^n)^m` // infix `n × m`

---

LessThan
: a `Number` that reaches another by `Composition` with a `Number` other than `Proston`.

> `a < b ⟺ b ∈ COD[{ c -> a.c }.(Numerals ∖ @[U])]`

*NOTE*: `a > b` is `b < a`; `a ≤ b` is `a < b ∨ a IS b`; `a ≥ b` is `b ≤ a`.

*DEF*: property of `Numbers` that for any `a, b` exactly one of `a < b`, `a IS b`, `a > b` holds, *called* **`Total Order`** *(Powny Lad)*.

## Sources

- [Dedekind-infinite set (Wikipedia)](https://en.wikipedia.org/wiki/Dedekind-infinite_set) — the property that defines `Plus`.
