---
title: "Numerals"
description: "Natural numbers (Number), rationals (Ratio, Rational), intervals, sequences, and selections."
keywords: [math, numerals]
---
## Natural Numbers

Plus
: an `Injective` `Aton` whose `Codomain` lies inside its `Domain` and misses some `Arg`.

> `Plus :: Injective<Plus>, COD<Plus> ⊆ DOM<Plus>, ![DOM<Plus> ⊆ COD<Plus>]`

*NOTE*: `{ S -> @<S> }` is one such `Aton`: `@<a> IS @<b>` only when `a IS b`, and `Proston` is in its `Domain` but is not a `Ton`.

*NOTE*: Dedekind's test of an infinite set: a one-to-one map of the set into itself that is not onto it.

---

Power
: `Composition` of an `Aton` with itself or with its preceding Power.

> `A^0 = U, A^1 = A, A^n = A.A^(n − 1)`

---

Induction<A>
: `Set` of all `Powers` of `Aton`.

> `Induction<A> := {U, A, A², A³, …}`

---

Numerals *(Liqby)*
: `Induction` of `Plus`.

> `Numerals := Induction<Plus>`

*NOTE*: no two `Powers` of `Plus` are the same. Take an `Arg` `s` outside `COD<Plus>`: if two different `Powers` gave `s` the same `Spond`, `Injective` would cancel the shorter one and leave `s` as a `Spond` of `Plus`. So the choice of `Plus` changes nothing below: every definition reads only its `Powers`.

---

Number *(Lik)*
: `Element` of `Numerals`.

> `Number<n> :: n ∈ Numerals`

---

less than
: a `Number` that reaches another by `Composition` with a `Number` other than `Proston`.

> `a < b ⟺ b ∈ COD<{ c -> a.c }.(Numerals ∖ @<U>)>`

*NOTE*: `a > b` is `b < a`; `a ≤ b` is `a < b ∨ a IS b`; `a ≥ b` is `b ≤ a`.

---

Total Order *(Powny Lad)*
: property of `Numbers` that for any `a, b` exactly one of `a < b`, `a IS b`, `a > b` holds.

> `{a, b} ⊆ Numerals ⟹ (a < b ∨ a IS b ∨ b < a)`

## Rational Numbers

Add (+)
: `Composition` of two `Numbers`, as `Powers` of `Plus`.

> `n + m = Plus^n.Plus^m`

---

Times (·)
: `Power` of a `Number` by another.

> `n · m = (Plus^n)^m`

---

Ratio
: `Strelka` between two `Numbers` with a non-unit `Spond`.

> `Ratio<p,q> := (p, q), ![q IS U]` — short `p / q`

---

Proportion
: `Equivalence` of `Ratios` by cross-multiplication.

> `≃<r,s> { (p, q) | * -> p · s IS r · q | Z }` — short `(p, q) ≃ (r, s)`

---

Rational
: `Set` of all `Proportion`-equivalent `Ratios`.

> `Rational<p,q> { (r, s) | * -> (p · s IS r · q)[*] | Z }`

*NOTE*: every `Number` `n` is the `Rational` `Rational<n,1>`; `Total Order` extends to `Rationals` by `p / q < r / s ⟺ p · s < r · q`.

## Ranges

Interval *(Dlina)*
: `Set` of all `Numbers` less than `N`.

> `Interval<N> { n -> (n < N)[n] }`

---

Ray *(Promenj)*
: `Set` of all `Numbers` strictly not less than `N`.

> `Ray<N> { n -> (n ≥ N)[n] }`

---

Range *(Adrezok)*
: `Set` of all `Numbers` strictly greater than `N` and at most `M`, with `N < M`.

> `Range<N,M> { n -> (N < n ≤ M)[n] }`

## Sequentals

Tuple *(Radok)*
: `Aton` over `Interval`.

> `Tuple<A,N> :: DOM<A> == Interval<N>`

---

Queue *(Qerga)*
: `Aton` over `Ray`.

> `Queue<A,N> :: DOM<A> == Ray<N>`

---

Scoring *(Padlik\*)*
: `Aton` into `Numerals`.

> `Scoring<A> :: COD<A> ⊆ Numerals`

---

Vector *(Vektar\*)*
: `Scoring` `Tuple`.

> `Vector<A,N> :: Scoring<A>, Tuple<A,N>`

## Slice

Mask *(Maska)*
: `Injective` `Tuple` of length `n` into an `Interval` of length `m > n`.

> `Mask<A,n,m> :: Tuple<A,n>, Injective<A>, A: Interval<n> ⇒ Interval<m>, m > n`

---

Slice *(Zrez)*
: `Composition` of a `Mask` with a `Tuple`.

> `Slice<M,T> := T.M`

## Matrices

Matrix (2D-array) *(Mantra)*
: a `Tuple` of `Tuples`.

> `Matrix<A,n> :: Tuple<A,n>, i ∈ Interval<n> ⟹ Tuple<A[i], |DOM<A[i]>|>`

---

Flat *(Sklejka)*
: a `Tuple` built from a `Matrix` by joining each constituent `Tuple` end-to-end.

> `⊕ :: Matrix<M,n> ⟹ Tuple<⊕[M], |DOM<⊕[M]>|>`
