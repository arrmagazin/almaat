---
title: "Sequences"
description: "Ranges of Numbers, the Tuples over them, their Slices, and Matrices."
keywords: [math, sequences]
---
## Ranges

Interval *(Dlina)*
: `Set` of all `Numbers` less than `N`.

> `Interval <N> { n -> (n < N)[n] }`

---

Ray *(Promenj)*
: `Set` of all `Numbers` not less than `N`.

> `Ray <N> { n -> (n ≥ N)[n] }`

---

Range *(Adrezok)*
: `Set` of all `Numbers` strictly greater than `N` and at most `M`, with `N < M`.

> `Range <N, M> { n -> (N < n ≤ M)[n] }`

## Tuples

Tuple *(Radok)*
: `Aton` over `Interval`.

> `Tuple <N> :: DOM[Tuple] == Interval[N]`

*NOTE*: `(i < n) ⇒ S` is the `Set` of `Tuples` of length `n` over `S`: `{ T -> (T ∈ Tuple[n] ∧ COD[T] ⊆ S)[T] }`. The condition `(i < n)` stands for the `Set` it holds, `Interval[n]`.

---

Cardinality *(Mahutnasc\*)*
: the length `n` of an `Injective` `Tuple` whose `Codomain` is the `Set`.

> `|S| := n :: S ∈ COD[{ T -> COD[T] }.(Tuple[n] ∩ Injective)]`

*NOTE*: every `Injective` `Tuple` onto one `Set` has the same length, so `n` is unique. A `Set` that is the `Codomain` of none is infinite and has no `Cardinality` here.

---

Concatenation *(Zluqenne\*)*
: `Tuple` that runs through one `Tuple`, then through another.

> `⧺ <a,b> { i -> { U | Z -> a[i] | b[i − |DOM[a]|] }[i < |DOM[a]|] }` — short `a ⧺ b`

*NOTE*: `⧺` is associative, and `Puston`, the `Tuple` of length `0`, is its `Identity`.

---

Queue *(Qerga)*
: `Aton` over `Ray`.

> `Queue <N> :: DOM[Queue] == Ray[N]`

---

Scoring *(Padlik\*)*
: `Aton` into `Numerals`.

> `Scoring :: COD[Scoring] ⊆ Numerals`

---

Vector *(Vektar\*)*
: `Scoring` `Tuple`.

> `Vector <N> := (i < N) ⇒ Numerals`

## Slice

Mask *(Maska)*
: `Injective` `Tuple` of length `n` into an `Interval` of length `m ≥ n`.

> `Mask <n, m> :: Mask: (i < n) ⇒ Interval[m], Mask ∈ Injective, m ≥ n`

---

Slice *(Zrez)*
: `Composition` of a `Mask` with a `Tuple`.

> `Slice <M,T> := T.M`

## Matrices

Matrix (2D-array) *(Mantra)*
: a `Tuple` of `Tuples`.

> `Matrix <n> :: { i -> Matrix ∈ Tuple[n], i ∈ Interval[n] ⟹ Matrix[i] ∈ Tuple[|DOM[Matrix[i]]|] }`

---

Flat *(Sklejka)*
: a `Tuple` built from a `Matrix` by joining its rows end to end.

> `⊕ <M> := M[0] ⧺ M[1] ⧺ … ⧺ M[n − 1], M ∈ Matrix[n]`
