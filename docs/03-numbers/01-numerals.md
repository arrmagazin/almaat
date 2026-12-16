---
title: "Numerals"
description: "Numbers built from Plus, the Scoring Atons that respond with them, their Power and order, and Add and Times."
keywords: [numbers, numerals]
---
## Natural Numbers

Plus
: any `Injective` `Aton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

> `"Plus" :: Plus ∈ Injective ; COD[Plus] ⊆ DOM[Plus] ; ![DOM[Plus] ⊆ COD[Plus]]`

*NOTE*: `@` is one such `Aton`: `@[a] IS @[b]` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

---

Induction
: any `Set` that holds `Proston` and, with each of its `Elements`, that `Element` composed with `A`.

> `"Induction" :: <A> { x -> U ∈ Induction ; x ∈ Induction ⟹ A.x ∈ Induction }`

---

Numerals *(Liqby)*
: the least `Induction` of `Plus`: the `Intersection` of them all.

> `"Numerals" := ⋂[Induction[Plus]]`

*NOTE*: it is a `Sub` of every `Induction` of `Plus`. Its `Elements` are `U`, `Plus`, `Plus.Plus`, `Plus.Plus.Plus`, and so on.

*NOTE*: no two `Elements` of `Numerals` are the same. Take an `Arg` `s` outside `COD[Plus]`: if two chains of `Plus` of different lengths gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Plus`. So the choice of `Plus` changes nothing below: every definition reads only these chains.

---

Number *(Lik)*
: any `Element` of `Numerals`.

> `"Number" :: Number ∈ Numerals`

---

Scoring
: any `Aton` whose `Sponds` are `Numbers`.

> `"Scoring" :: COD[Scoring] ⊆ Numerals`

*NOTE*: a `Scoring` `Tuple` is a `Vector`; a `Scoring` `Aton` over a `Set` counts its `Elements`, as a multiset does.

## Numeric arithmetic

Power
: `Composition` of an `Aton` with itself as many times as a `Number` counts.

> `A^U := U`
>
> `A^(Plus.n) := A.A^n`

*NOTE*: so `Plus^n IS n`: the `Number` `n` is `Plus` composed `n` times, `0` is `U` and `1` is `Plus`.

---

Add
: `Composition` of two `Numbers`, as `Powers` of `Plus`.

> `"+" := <n,m> Plus^n.Plus^m` — infix `n + m`

---

Times
: `Power` of a `Number` by another.

> `"×" := <n,m> (Plus^n)^m` — infix `n × m`

---

Exponent
: `Times` of a `Number` by itself, as many times as another `Number` counts.

> `"↑" := <n, k> ((×[n])^k)[1]` — infix `n ↑ k`, and `n²` is `n ↑ 2`

*NOTE*: `^` composes, so on `Numbers` `n^k` is `n × k`; `↑` multiplies: `2 ↑ 3` is `8`.

---

LessThan
: a `Number` that reaches another by adding a `Number` other than `Proston`.

> `"<" := <a, b> b ∈ COD[+[a].(Numerals ∖ @[U])]` — infix `a < b`

*NOTE*: `a > b` is `b < a`; `a ≤ b` is `a < b ∨ a IS b`; `a ≥ b` is `b ≤ a`.

*DEF*: property of `Numbers` that for any `a, b` exactly one of `a < b`, `a IS b`, `a > b` holds, *called* **`Total Order`** *(Powny Lad)*.
