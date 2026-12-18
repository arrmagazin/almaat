---
title: "Measure"
description: "Probability as the Rationals from 0 to 1, the Probability Measure under the Kolmogorov Axioms and the rules derived from them, and the Probability Space with its Distributions."
keywords: [chance, probability, measure]
---

Probability *(Veragodnasc\*)*
: `Set` of the `Rationals` from 0 to 1.

```aton
"Probability" := <x ∈ ℚ> (0 ≤ x ≤ 1)[x]
```

*NOTE*: classical theory takes a real number; `01-math` has only `Rationals`, which suffice for a discrete `SampleSpace`. Irrational values enter only through roots and limits.

---

Probability Measure / P *(Mera Veragodnasci\*)*
: `Aton` *from* the `PowerSet` of the `SampleSpace` *into* `Probability`, under the four [Kolmogorov axioms](012-measure.md#kolmogorov-axioms).

```aton
"P" :: P: PowerSet[SampleSpace] ⇒ Probability ; Non-negativityAxiom[P] ; NormalizationAxiom[P] ; AdditivityAxiom[P] ; CountableAdditivityAxiom[P]
```

*NOTE*: on a discrete `SampleSpace` every `Sub` is measurable, so the `PowerSet` plays the σ-algebra.

## Kolmogorov Axioms

Non-negativity Axiom
: `P` responds to no `Event` with a negative value.

```aton
"Non-negativityAxiom" := <P> ∀A ∈ Event: P[A] ≥ 0
```

---

Normalization Axiom
: the `Certain Event` has `Probability` 1.

```aton
"NormalizationAxiom" := <P> P[SampleSpace] == 1
```

---

Additivity Axiom
: the `Probability` of the `Event Union` of two `Mutually Exclusive` `Events` is the sum of theirs.

```aton
"AdditivityAxiom" := <P> ∀A, B ∈ Event: A ∩ B == Z ⟹ P[A ∪ B] == P[A] + P[B]
```

---

Countable Additivity Axiom
: the same sum over the `Events` of any countable `Cluster`.

```aton
"CountableAdditivityAxiom" := <P> { K ➔ K ∈ Cluster[⋃[K]] ⟹ P[⋃[K]] == ΣA ∈ K: P[A] }
```

*NOTE*: it does not follow from the `Additivity Axiom` on an infinite `SampleSpace`: the `Geometric Distribution` and the `Poisson Distribution` of [Named Distributions](025-distributions.md) need it.

## Derived Rules

These follow from the axioms.

Impossible Event Rule
: the `Impossible Event` has `Probability` 0.

```aton
"ImpossibleEventRule" := P[Z] == 0
```

---

Complement Rule
: the `Complementary Event` takes the rest of the `Probability`.

```aton
"ComplementRule" := ∀A ∈ Event: P[∁[SampleSpace][A]] == 1 − P[A]
```

---

Monotonicity Rule
: a `Subevent` is no more probable than its `Event`.

```aton
"MonotonicityRule" := ∀A, B ∈ Event: A ⊆ B ⟹ P[A] ≤ P[B]
```

---

Inclusion–Exclusion Rule
: the `Probability` of an `Event Union` is the sum of the two, less that of their `Event Intersection`.

```aton
"InclusionExclusionRule" := ∀A, B ∈ Event: P[A ∪ B] == P[A] + P[B] − P[A ∩ B]
```

---

Outcome Sum Rule
: the `Probability` of an `Event` is the sum over its `Elementary Events`.

```aton
"OutcomeSumRule" := ∀A ∈ Event: P[A] == Σω ∈ A: P[{ω}]
```

---

Laplace Rule
: where every `Outcome` is equally likely, the `Probability` of an `Event` is its share of the `SampleSpace`.

```aton
"LaplaceRule" := ∀A ∈ Event: |COD[P.ElementaryEvent.SampleSpace]| == 1 ⟹ P[A] == |A| / |SampleSpace|
```

*NOTE*: the condition reads *every `Elementary Event` has the same `Probability`*: one value over all `Outcomes`.

## Probability Space and Distributions

Probability Space *(Shyr Veragodnasci\*)*
: pair of a `SampleSpace` and a `Probability Measure` on it.

```aton
"ProbabilitySpace" := (SampleSpace, P)
```

*NOTE*: the classical `(Ω, F, P)` with `F = 2^Ω`: Ω there is the `SampleSpace`, not the `Nyamon`.

---

Normalization *(Narmavanne\*)*
: the `Probability` values over a `Cluster` of the `SampleSpace` sum to 1.

```aton
"Normalization" := ∀K ∈ Cluster[SampleSpace]: (ΣA ∈ K: P[A]) == 1
```

*NOTE*: the `Additivity Axiom` applied to the `Certain Event`. Holds for every `CompleteGroup`. Not the `Law of Total Probability`, which is a statement about conditioning.

---

Probability Distribution / PD *(Razmerkavanne Veragodnasci\*)*
: any `Aton` that responds with a `Probability` to each `Event` of a `Cluster` of the `SampleSpace`, under `Normalization`.

```aton
"PD" :: <K> K: Cluster[SampleSpace] ; PD: K ⇒ Probability ; (ΣA ∈ K: PD[A]) == 1
```

*NOTE*: the restriction of `P` to one `Cluster` — a *probability mass function*. Over a `CompleteGroup` it is a conditional one (see `Conditional Distribution`). Conversely, a `PD` over the finest `Cluster` (`Tons` of `Outcomes`) determines `P` by summation.

---

Stochastic Vector *(Staxastyqny Vektar\*)*
: any `Tuple` of `Probabilities` whose entries sum to 1.

```aton
"StochasticVector" :: <n> StochasticVector: {i < n} ⇒ Probability ; (Σi ∈ Interval[n]: StochasticVector[i]) == 1
```

*NOTE*: a `PD` over a `Cluster` indexed by an `Interval` — the same `Aton` in `Tuple` form.

---

Stochastic Matrix *(Staxastyqnaja Mantra\*)*
: any square `Matrix` whose every row is a `Stochastic Vector`.

```aton
"StochasticMatrix" := <n> {i < n} ⇒ StochasticVector[n]
```

*NOTE*: one `PD` per row, the row index being the condition — a `Conditional Distribution` in `Matrix` form. A `Stochastic Vector` `π` times a `Stochastic Matrix` `M` is again a `Stochastic Vector`: `{ j ➔ Σi ∈ Interval[n]: π[i] × M[i][j] }`.

---

Support *(Nosbit\*)*
: `Set` of `Events` of a `Cluster` with non-zero `Probability`.

```aton
"Support" := <D, K, A ∈ K> (D[A] > 0)[A]
```

---

Point Mass / δ *(Kropkavaja Masa\*)*
: `PD` whose `Support` is a `Ton`.

```aton
"δ" := <a, A ⊆ SampleSpace> { U ➔ 1 | * ➔ 0 }[a ∈ A]
```

*NOTE*: the *degenerate* distribution — certainty about one `Outcome` `a`. Every `Random Variable` under it has `Expected Value` `X[a]` and `Variance` 0.
