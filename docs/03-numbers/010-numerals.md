---
title: "Numerals"
description: "Numbers built from Next, their Iterates and order, and Add, Times, Subtraction and Divisibility."
keywords: [numbers, numerals]
---

## Natural Numbers

Next
: any `Injective` `Eton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

```eton
"Next" :: Next ∈ Injective ; COD[Next] ⊆ DOM[Next] ; ![DOM[Next] ⊆ COD[Next]]
```

*NOTE*: `@` is one such `Eton`: `@[a] IS @[b]` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

*DEF*: `Next.n` *called* the **`Successor`** of `n`; the `Inverse` of `Next`, which takes every `Number` but `0` one step back, *called* the **`Predecessor`**.

*REF*: (Peano arithmetic) successor function.

---

Induction
: any `Set` that contains `Proston` and is closed under `Composition` with `A`.

```eton
"Induction" :: <A> U ∈ Induction ; Closed[.[A]][Induction]
```

*REF*: (set theory) inductive set.

---

Numerals *(Liqby)*
: the least `Induction` of `Next`: the `Intersection` of them all.

```eton
"Numerals" := Closure[.[Next]][{U}]
```

*REF*: (set theory) closure of zero under the successor function; (Peano arithmetic) natural numbers.

*NOTE*: it is a `Sub` of every `Induction` of `Next`. Its `Elements` are `U`, `Next`, `Next.Next`, `Next.Next.Next`, and so on.

*NOTE*: no two `Elements` of `Numerals` are the same. Take an `Arg` `s` outside `COD[Next]`: if two chains of `Next` of different lengths gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Next`. So the choice of `Next` changes nothing below: every definition reads only these chains.

---

Number *(Lik)*
: any `Element` of `Numerals`.

```eton
"Number" :: Number ∈ Numerals
```

---

NextCancels
: two `Numbers` with the same `Successor` are the same `Number`.

```eton
"NextCancels" :: ∀m, n ∈ Numerals: Next.m IS Next.n ⟹ m IS n
```

*NOTE*: by `Injective`: `Next` gives two `Args` the same `Spond` only when they are the same `Arg`.

---

NextMissesProston
: no `Successor` is `Proston`.

```eton
"NextMissesProston" :: ∀n ∈ Numerals: ![Next.n IS U]
```

*NOTE*: `Next` misses some `Arg` `s`: `Proston` gives `s` back, but a `Successor` gives only `Sponds` of `Next`.

## Numeric arithmetic

Arithmetic is not a new primitive: it is recovered from `Next`, `Iterate` and `Composition`.

Iterate
: `Composition` of an `Eton` with itself as many times as a `Number` counts.

```eton
"Iterate" :: <A> Iterate[U] IS U ; ∀n ∈ Numerals: Iterate[Next.n] IS A.Iterate[n] // Iterate[A][n], short A^n
```

*NOTE*: so `Next^n IS n` (`NextIterate`): the `Number` `n` is `Next` composed `n` times, `0` is `U` and `1` is `Next`.

*REF*: (mathematics) iterated function: the n-th iterate of f.

---

Add
: `Composition` of two `Numbers`, as `Iterates` of `Next`.

```eton
"+" := <n,m> Next^n.Next^m // infix n + m
```

*NOTE*: `Add` is associative (`AddAssociates`), as `Composition` is, and commutative (`AddCommutes`): `Iterates` of one `Eton` commute, so `Next^n.Next^m` and `Next^m.Next^n` are the same chain of `Next`. It cancels (`AddCancels`), as `Next` does.

---

Times
: `Iterate` of a `Number` by another.

```eton
"×" := <n,m> (Next^n)^m // infix n × m
```

*NOTE*: `Times` is associative (`TimesAssociates`), as an `Iterate` of an `Iterate` is one `Iterate`, and commutative (`TimesCommutes`), as `(Next^n)^m` and `(Next^m)^n` read one grid of `Next` by rows and by columns. It distributes over `Add` (`TimesDistributes`), as an `Iterate` by a sum splits into a `Composition`: `A^(m + k) == A^m.A^k`, with `A` as `Next^n`.

---

Exponent
: `Times` of a `Number` by itself, as many times as another `Number` counts.

```eton
"↑" := <n, k> ((×[n])^k)[1] // infix n ↑ k, and n² is n ↑ 2
```

*NOTE*: `^` composes, so on `Numbers` `n^k` is `n × k`; `↑` multiplies: `2 ↑ 3` is `8`.

---

LessThan
: a `Number` that reaches another by adding a `Number` other than `Proston`.

```eton
"<" := <a, b> b ∈ COD[+[a].(Numerals ∖ @[U])] // infix a < b
```

*NOTE*: `a > b` is `b < a`; `a ≤ b` is `a < b ∨ a IS b`; `a ≥ b` is `b ≤ a`.

*NOTE*: a `Number` other than `Proston` is a `Successor` (`ProstonOrSuccessor`). So `a < b` says that `b IS a + Next.j` for some `Number` `j`.

*DEF*: property of `Numbers` that for any `a, b` exactly one of `a < b`, `a IS b`, `a > b` holds, *called* **`Total Order`** *(Powny Lad)*.

*NOTE*: the order is no extra relation: `Composition` alone states it. It is total (`LessThanTotal`), because no two `Iterates` of `Next` are the same. Two `Numbers` compare (`LessThanCompares`). No `Number` is less than itself (`LessThanStrict`), and `LessThan` goes one way only (`LessThanOneWay`).

*NOTE*: a `Number` is less than its `Successor` (`LessThanSuccessor`), and `LessThan` is transitive (`LessThanChains`). `Add` and `Times` keep the order (`AddKeepsOrder`, `TimesKeepsOrder`).

---

Subtraction
: the `Number` that `Add` to `a` turns into `b`, defined only when `a ≤ b`.

```eton
"−" := <b, a> +[a]⁻¹[b] // infix b − a
```

*HINT*: `+[a]` adds to `a`, and its `Inverse` takes `b` back to the `Number` added.

*NOTE*: on `Integers` it is always defined, as `Add` of a `Negation` (see [Integers](030-integers.md)).

---

Divisibility
: the relation in which `a` divides `b`: some `Number` `c` makes `b` the `Times` of `a` by `c`.

```eton
"∣" := <a, b> ∃c ∈ Number: b = a × c // infix a ∣ b
```
