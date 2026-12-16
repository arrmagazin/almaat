---
title: "Sequences"
description: "Ranges of Numbers, the Tuples over them, their Slices, Matrices, and the counts of combinatorics over them."
keywords: [numbers, sequences]
---

## Ranges

Interval *(Dlina)*
: `Set` of all `Numbers` less than `N`.

> `"Interval" := <N> { i -> (i < N)[i] }` — short `{i < N}`

---

Ray *(Promenj)*
: `Set` of all `Numbers` not less than `N`.

> `"Ray" := <N> { i -> (i ≥ N)[i] }` — short `{i ≥ N}`

---

Range *(Adrezok)*
: `Set` of all `Numbers` strictly greater than `N` and at most `M`, with `N < M`.

> `"Range" := <N, M> { i -> (N < i ≤ M)[i] }` — short `{N < i ≤ M}`

## Tuple and Queue

Tuple *(Radok)*
: any `Aton` over `Interval`.

> `"Tuple" :: <N, S> DOM[Tuple] == Interval[N] ; COD[Tuple] ⊆ S` — short `{i < N} ⇒ S`

*REF*: Church pair `λf. f a b` (λ-calculus): an index pattern picks the part, where λ passes a selector.

---

List
: any `Tuple` over a given `Set`, of any length.

> `"List" :: <S> List ∈ Tuple[|DOM[List]|][S]`

*NOTE*: a `Tuple` is already indexed access, and `X` adds only homogeneity of the `Codomain`. As the `Domain` is an `Interval`, an index locates its `Element` without traversal: the carrier of sorting and searching.

*REF*: **`Array`** (computing), a `List` over a `Set` `X`.

---

Vector
: `Scoring` `Tuple`.

> `"Vector" := <N> {i < N} ⇒ Numerals`

---

Cardinality
: the `Number` of `Elements` of a finite `Set`: the length of a `Tuple` that lists each of them once.

> `"Cardinality" := <S> ι[{ N -> (N ∈ Numerals ; ![Tuple[N][S] ∩ Injective ∩ Surjective[S] == Z])[N] }]`

*NOTE*: written `|S|`. Every such `Tuple` has the same length, so `ι` finds one `Number`; no `Tuple` lists an infinite `Set`.

---

Queue *(Qerga)*
: any `Aton` over `Ray`.

> `"Queue" :: <N, S> DOM[Queue] == Ray[N] ; COD[Queue] ⊆ S` — short `{i ≥ N} ⇒ S`

## Slice

Mask
: any `Predicate` over `{i < N}`: `Proston` at the places it picks, `Puston` at the rest.

> `"Mask" :: <N> Mask ∈ Predicate ; DOM[Mask] ⊆ Interval[N]`

---

Rank
: any `Tuple` that lists a `Set` of `Numbers` in ascending order.

> `"Rank" :: <D> Rank: {i < |D|} ⇒ D ; { (i, j) | * -> i < j < |D| ⟹ Rank[i] < Rank[j] | U }`

---

Slice *(Zrez)*
: `Tuple` of the entries of a `Tuple` at the places a `Mask` picks, in order.

> `"Slice" := <M,T> T.ι[Rank[DOM[M]]]`

*NOTE*: the `Slice` closes the gaps: its places run from `0` up to the count of picked places, so it is a `Tuple` again.

---

Tuple Space
: `Set` of `Tuples` shared between participants and read by `Mask` rather than by `Key`.

> `"read" := <S,Mask,pattern> { t -> (t ∈ S ∧ Slice[Mask][t] IS pattern)[t] }`

*NOTE*: the `Mask` leaves positions free, so one read matches a whole `Cluster` of `Tuples` — addressing by shape, not by identity. This lets participants coordinate without naming each other, the basis of distributed coordination.

---

Concatenation *(Zluqenne)*
: `Tuple` that runs through one `Tuple`, then through another.

> `"⧺" := <a,b> { i -> { U | * -> a[i] | b[i − |DOM[a]|] }[i < |DOM[a]|] }` — short `a ⧺ b`

*NOTE*: `⧺` is associative, and `Puston`, the `Tuple` of length `0`, is its `Identity`.

## Matrices

Matrix (2D-array) *(Mantra)*
: any `Tuple` of `Tuples`.

> `"Matrix" := <n> {i < n} ⇒ List[U]`

---

Flat *(Sklejka)*
: a `Tuple` built from a `Matrix` by joining its rows end to end.

> `"⊕" := { Z | m -> Z | ⊕[m.Interval[|DOM[m]| − 1]] ⧺ m[|DOM[m]| − 1] }`

*NOTE*: the rows before the last are flattened first, so `⊕[M]` is `M[0] ⧺ M[1] ⧺ … ⧺ M[|DOM[M]| − 1]`; the empty `Matrix` `Puston` gives the empty `Tuple`.

## Currying

Currying
: `Aton` that turns an `Aton` over `Interval[2]` into one that responds to `x` with another `Aton` awaiting `y`.

> `"curry" := <A> { x -> { y -> A[(x, y)] } }`

*NOTE*: both forms give the same `Spond`: `curry[A][x][y] IS A[(x, y)]`. `Currying` unfolds any arity into a chain of single-`Arg` `Atons`.

*NOTE*: a family is curried already, so `A[C]` fixes its first parameter to `C`; an `Aton` over `Tuples` takes `curry[A]` first.

## Counting

Combinatorics is the counting over finite `Sets` and `Tuples`: every classical count is the `Cardinality` of a constructed `Set` of `Tuples` or `Masks`, so it is layered on arithmetic, not beside it. Its variations, ordered or not and with repetition or not, are four toggles on one `Tuple` `{i < k} ⇒ Interval[n]`, the twelvefold way:

- is it `Injective`? (no repetition)
- is it `Surjective`? (every target hit)
- is the source quotiented by permutation? (order ignored)
- is the target quotiented by permutation? (labels ignored)

Permutation
: any bijective `Tuple` from `Interval[n]` onto itself.

> `"π" :: <n> π: Interval[n] ⇒ Interval[n] ; π ∈ Injective ; π ∈ Surjective[Interval[n]]`

---

Factorial
: the count of `Permutation` of `Interval[n]`.

> `"n!" := |({i < n} ⇒ Interval[n]) ∩ Injective|`

*NOTE*: recurrence: `0! := 1`, `(n + 1)! := (n + 1) × n!`.

---

Arrangement
: an `Injective` `Tuple` `{i < k} ⇒ Interval[n]` (order matters).

> `"A" := <n, k> Πi ∈ Interval[k]: n − i`

*NOTE*: the falling factorial, n! / (n − k)!. Without `Injective` the count is an `Exponent`: `|{i < k} ⇒ Interval[n]|` is `n ↑ k`.

---

Combination
: a `Mask` over `Interval[n]` that picks `k` places: an `Arrangement` with its order dropped.

> `"C" := <n, k> A[n][k] / A[k][k]`
>
> `{ (n, k) | * -> C[n][k] = |{ S -> (S ⊆ Interval[n] ∧ |S| IS k)[S] }| | U }`
>
> `{ S -> |2^S| = 2 ↑ |S| = Σk ∈ Interval[|S| + 1]: C[|S|][k] }`

*NOTE*: `A[k][k]` is k!, so `C[n][k]` is n! / (k! × (n − k)!): the count of `Subs` of size `k` of `Interval[n]`. Summed over every `k`, it counts the `PowerSet` of a finite `Set`.

*NOTE*: Pascal's identity `C[n][k] = C[n − 1][k − 1] + C[n − 1][k]` splits the `Subs` of size `k` by whether they hold a chosen `Element`: a `Cluster` of the `PowerSet` indexed by membership.

*NOTE*: equalities between counts (`C[n][k] = C[n][n − k]`, the binomial theorem) are best shown by a bijective `Tuple` between the two `Sets` counted, inside the framework rather than by algebra.

*REF*: binomial coefficient (combinatorics).

---

Composition-of-Number
: a `Tuple` of positive `Number` summing to `n`.

> `"Composition-of-Number" :: <n, k> Composition-of-Number: {i < k} ⇒ Numerals ∖ @[0] ; (Σi ∈ Interval[k]: Composition-of-Number[i]) == n`

*NOTE*: an ordered partition of `n`. Distinct from [Composition](../01-aton/020-composition.md#composition) of `Atons`.

---

Partition-of-Number
: any `Multiset` of positive `Number` summing to `n`.

> `"Partition" :: <n> { j -> Partition ∈ Multiset[Numerals] ; (Σk ∈ DOM[Partition]: k × Partition[k]) = n ; j ∈ DOM[Partition] ⟹ j > 0 }`

*NOTE*: an unordered partition of `n`.
