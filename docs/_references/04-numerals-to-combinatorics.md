---
title: "Correspondence to Combinatorics"
description: "Counting over finite Sets and Tuples: every classical count reduced to the Cardinality of a constructed Set."
keywords: [appendices, combinatorics, cardinality, permutation]
---
Combinatorics is the *counting* discipline over finite `Set` and `Tuple`. Every classical count reduces to a `Cardinality` of a constructed `Set` of `Tuple` or `Mask`. No new primitive is introduced — all variations (ordered/unordered, with/without repetition) are expressed by adjusting injectivity, surjectivity, and quotient-by-permutation of a `Tuple` `{i < k} ⇒ Interval[n]`.

`Cardinality` `|S|` and `Tuple` are defined in [Sequences](../03-numbers/02-sequences.md#tuple-and-queue): a `Tuple` over `Interval[n]` is an ordered selection of `n` `Elements`.

---

Permutation
: any bijective `Tuple` from `Interval[n]` onto itself.

> `"π" :: <n> π: Interval[n] ⇒ Interval[n] ; π ∈ Injective ; π ∈ Surjective[Interval[n]]`

---

Factorial
: the count of `Permutation` of `Interval[n]`.

> `"n!" := |({i < n} ⇒ Interval[n]) ∩ Injective|`

*NOTE*: Recurrence: `0! := 1`, `succ[n]! := succ[n] × n!`.

---

Arrangement
: an `Injective` `Tuple` `{i < k} ⇒ Interval[n]` (order matters).

> `"A" := <n, k> Πi ∈ Interval[k]: n − i`

*NOTE*: the falling factorial, n! / (n − k)!.

---

Combination
: a `Mask` over `Interval[n]` that picks `k` places: an `Arrangement` with its order dropped.

> `"C" := <n, k> A[n][k] / A[k][k]`

*NOTE*: `A[k][k]` is k!, so `C[n][k]` is n! / (k! × (n − k)!).

---

Binomial Coefficient
: the count of `Sub` of size `k` of `Interval[n]`.

> `{ (n, k) | * -> C[n][k] = |{ S -> (S ⊆ Interval[n] ∧ |S| IS k)[S] }| | U }`

---

Power-Count
: the `Cardinality` of the `PowerSet` of a finite `Set` (see [Collections](../02-sets/02-collections.md)).

> `{ S -> |2^S| = 2^|S| = Σk ∈ Interval[|S| + 1]: C[|S|][k] }`

---

Multiset
: any `Scoring` `Aton` over a `Set`: it counts the occurrences of each `Element`.

> `"Multiset" :: <S> Multiset: S ⇒ Number`

*NOTE*: generalizes `Set` by allowing multiplicity.

---

Composition-of-Number
: a `Tuple` of positive `Number` summing to `n`.

> `"Composition-of-Number" :: <n, k> Composition-of-Number: {i < k} ⇒ Numerals ∖ @[0] ; (Σi ∈ Interval[k]: Composition-of-Number[i]) == n`

*NOTE*: an ordered partition of `n`. Distinct from `Composition` of [Graphs](../04-structures/01-graphs.md).

---

Partition-of-Number
: any `Multiset` of positive `Number` summing to `n`.

> `"Partition" :: <n> { j -> Partition ∈ Multiset[Numerals] ; (Σk ∈ DOM[Partition]: k × Partition[k]) = n ; j ∈ DOM[Partition] ⟹ j > 0 }`

*NOTE*: an unordered partition of `n`.

**Properties:**

- **Every combinatorial count is an arithmetic `Cardinality`** — so combinatorics is layered *on top of* the arithmetic correspondence above, not parallel to it.
- **The `Tuple` `{i < k} ⇒ Interval[n]` is the central primitive.** The twelvefold way of classical combinatorics corresponds exactly to four binary toggles on it:
  - is it *injective*? (no repetition)
  - is it *surjective*? (every target hit)
  - is the source *quotiented by permutation*? (order ignored)
  - is the target *quotiented by permutation*? (labels ignored)
- **Pascal's identity** `C[n][k] = C[n − 1][k − 1] + C[n − 1][k]` corresponds to partitioning the `Sub` of size `k` by whether they contain a chosen `Element` — i.e., a `Cluster` (see [Collections](../02-sets/02-collections.md)) of the `PowerSet` indexed by membership.
- **Bijective proof.** Equalities between counts (`C[n][k] = C[n][n − k]`, the binomial theorem) are most naturally expressed as bijective `Tuple` between the two `Set` being counted — staying inside the framework rather than appealing to algebraic manipulation.

*SEE ALSO*:

- [Combinatorics (Wikipedia)](https://en.wikipedia.org/wiki/Combinatorics) — overview of the discipline.
- [Twelvefold way (Wikipedia)](https://en.wikipedia.org/wiki/Twelvefold_way) — the four-toggle classification mentioned above.
- [Binomial coefficient (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_coefficient) — Pascal's identity and the binomial theorem.
- [Multiset (Wikipedia)](https://en.wikipedia.org/wiki/Multiset) — formal basis for a `Scoring` over a `Set`.
- [Integer partition (Wikipedia)](https://en.wikipedia.org/wiki/Partition_(number_theory)) — partitions of `n` as `Multiset`.
