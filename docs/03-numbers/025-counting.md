---
title: "Counting"
description: "Combinatorics as counting over finite Sets and Tuples: Cardinality, Scoring and Multiset, Permutation, Factorial, Arrangement, Combination, and the compositions and partitions of a Number."
keywords: [numbers, counting, combinatorics]
---

Combinatorics is the counting over finite `Sets` and `Tuples`: every classical count is the `Cardinality` of a constructed `Set` of `Tuples` or `Masks`, so it is layered on arithmetic, not beside it. Its variations, ordered or not and with repetition or not, are four toggles on one `Tuple` `{i < k} ⇒ Interval[n]`, the twelvefold way:

- is it `Injective`? (no repetition)
- is it `Surjective`? (every target hit)
- is the source quotiented by permutation? (order ignored)
- is the target quotiented by permutation? (labels ignored)

Cardinality
: the `Number` of `Elements` of a finite `Set`: the length of a `Tuple` that lists each of them once.

```aton
"Cardinality" := <S> ι[{ N ➔ (N ∈ Numerals ; ![Tuple[N][S] ∩ Injective ∩ Surjective[S] == Z])[N] }]
```

*NOTE*: written `|S|`. Every such `Tuple` has the same length, so `ι` finds one `Number`; no `Tuple` lists an infinite `Set`.

---

Permutation
: any bijective `Tuple` from `Interval[n]` onto itself.

```aton
"π" :: <n> π: Interval[n] ⇒ Interval[n] ; π ∈ Injective ; π ∈ Surjective[Interval[n]]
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

---

Factorial
: the count of `Permutation` of `Interval[n]`.

```aton
"n!" := |({i < n} ⇒ Interval[n]) ∩ Injective|
```

*NOTE*: recurrence: `0! := 1`, `(n + 1)! := (n + 1) × n!`.

---

Arrangement
: an `Injective` `Tuple` `{i < k} ⇒ Interval[n]` (order matters).

```aton
"A" := <n, k> Πi ∈ Interval[k]: n − i
```

*NOTE*: the falling factorial, n! / (n − k)!. Without `Injective` the count is an `Exponent`: `|{i < k} ⇒ Interval[n]|` is `n ↑ k`.

---

Combination
: a `Mask` over `Interval[n]` that picks `k` places: an `Arrangement` with its order dropped.

```aton
"C" := <n, k> A[n][k] / A[k][k]

"BinomialCoefficient" := ∀n, k ∈ Numerals: C[n][k] = |{ S ➔ (S ⊆ Interval[n] ; |S| IS k)[S] }|

"BinomialSum" := { S ➔ |PowerSet[S]| = 2 ↑ |S| = Σk ∈ Interval[|S| + 1]: C[|S|][k] }
```

*NOTE*: `A[k][k]` is k!, so `C[n][k]` is n! / (k! × (n − k)!): the count of `Subs` of size `k` of `Interval[n]`. Summed over every `k`, it counts the `PowerSet` of a finite `Set`.

*NOTE*: Pascal's identity `C[n][k] = C[n − 1][k − 1] + C[n − 1][k]` splits the `Subs` of size `k` by whether they hold a chosen `Element`: a `Cluster` of the `PowerSet` indexed by membership.

*NOTE*: equalities between counts (`C[n][k] = C[n][n − k]`, the binomial theorem) are best shown by a bijective `Tuple` between the two `Sets` counted, inside the framework rather than by algebra.

*REF*: (combinatorics) binomial coefficient.

---

Composition-of-Number
: a `Tuple` of positive `Number` summing to `n`.

```aton
"Composition-of-Number" :: <n, k> Composition-of-Number: {i < k} ⇒ Numerals ∖ @[0] ; (Σi ∈ Interval[k]: Composition-of-Number[i]) == n
```

*NOTE*: an ordered partition of `n`. Distinct from [Composition](../01-aton/020-compose.md#composition) of `Atons`.

---

Partition-of-Number
: any `Multiset` of positive `Number` summing to `n`.

```aton
"Partition" :: <n> Partition ∈ Multiset[Numerals ∖ @[0]] ; (Σk ∈ DOM[Partition]: k × Partition[k]) = n
```

*NOTE*: an unordered partition of `n`.
