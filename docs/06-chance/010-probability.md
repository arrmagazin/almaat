---
title: "Probability"
description: "The SampleSpace and its Events, and the Probability Measure and Distribution over them."
keywords: [chance, probability, random variable]
---
## Sample Space and Events

SampleSpace *(Prastor Vynikaw\*)*
: `Dictionary` whose `Words` are the mutually exclusive outcomes of one trial.

> `SampleSpace ∈ Dictionary[Alphabet[N]]`

*NOTE*: the classical Ω. Discrete here, since a `Dictionary` is a `Set` of `Words`; the continuous case sits outside `01-math`. Like `P` below, it is given, not built: the statement fixes one `Dictionary`, and every term below reads that one.

---

Outcome *(Vynik\*)*
: any `Word` of the `SampleSpace` — what one trial yields.

> `"Outcome" :: Outcome ∈ SampleSpace`

---

Event *(Zjava)*
: any `Sub` of a `SampleSpace`.

> `"Event" :: Event ⊆ SampleSpace`

*NOTE*: an `Event` *occurs* when the `Outcome` belongs to it. The event algebra is the `Set` algebra of [Collections](../02-sets/020-collections.md), with the `SampleSpace` as the enclosing `Set` of every `Complement`.

### Event Algebra

Each `Event` below is a `Set` form of [Collections](../02-sets/020-collections.md), read over the `SampleSpace`.

Elementary Event
: `Ton` of one `Outcome`.

> `"ElementaryEvent" := <ω: SampleSpace> {ω}`

---

Certain Event
: the `SampleSpace` itself, as an `Event`: it always occurs.

> `"CertainEvent" := SampleSpace`

---

Impossible Event
: `Puston`, as an `Event`: it never occurs.

> `"ImpossibleEvent" := Z`

---

Event Intersection
: `Intersection` of two `Events`: it occurs when both occur.

> `"EventIntersection" := <A, B> A ∩ B`

*NOTE*: classically *A and B*.

---

Event Union
: `Union` of two `Events`: it occurs when either occurs.

> `"EventUnion" := <A, B> A ∪ B`

*NOTE*: classically *A or B*.

---

Complementary Event
: `Complement` of an `Event` in the `SampleSpace`: it occurs when that `Event` does not.

> `"ComplementaryEvent" := <A> ∁[SampleSpace][A]`

*NOTE*: classically *not A*.

---

Subevent
: any `Sub` of an `Event`: when it occurs, that `Event` occurs too.

> `"Subevent" :: <B> Subevent ⊆ B`

*NOTE*: classically *A implies B*.

---

Mutually Exclusive
: pair of `Events` with no `Outcome` in common: they never occur together.

> `"MutuallyExclusive" := <A, B> (A ∩ B == Z)[(A, B)]`

---

Exhaustive
: `Set` of `Events` whose `Union` is the `SampleSpace`: one of them always occurs.

> `"Exhaustive" :: ⋃[Exhaustive] == SampleSpace`

*NOTE*: mutually exclusive and exhaustive, the `Events` form the classical *complete group of events*: see `CompleteGroup`.

### Conditional Events

Context *(Ataqenne\*)*
: any `Text[SampleSpace]` of `Outcomes` preceding an `Event`, or `Puston` where there is none.

> `"Context" :: Context ∈ Text[SampleSpace]`

---

Conditional Event *(Umownaja Zjava\*)*
: pair of `Context`, `Event`.

> `"ConditionalEvent" := <c: Context, A: Event> (c, A)`

*NOTE*: read as *the `Event` given the `Context`* — written `A | Context`. It lives on the space of `Texts` one `Word` longer than the `Context`; with `Context = Puston` it is the plain `Event`.

---

CompleteGroup *(Pownaja Grupa Zjaw\*)*
: `Set` of `Conditional Events` with the same `Context`, whose `Events` comprise a `Cluster` of the `SampleSpace`.

> `"CompleteGroup" := <c, K: Cluster[SampleSpace]> COD[{ A -> (c, A) }.K]`

*NOTE*: the classical *complete group of events*, carried at a `Context` — mutually exclusive *and* exhaustive, so exactly one of its `Events` occurs. The finest one is the `Cluster` of `Tons`, one per `Outcome`.

## Measure *(Mera)*

Probability *(Veragodnasc\*)*
: `Set` of the `Rationals` from 0 to 1.

> `"Probability" := { x -> (x ∈ ℚ ; 0 ≤ x ≤ 1)[x] }`

*NOTE*: classical theory takes a real number; `01-math` has only `Rationals`, which suffice for a discrete `SampleSpace`. Irrational values enter only through roots and limits.

---

Probability Measure / P *(Mera Veragodnasci\*)*
: `Aton` *from* the `PowerSet` of the `SampleSpace` *into* `Probability`, under the four [Kolmogorov axioms](010-probability.md#kolmogorov-axioms).

> `P: 2^SampleSpace ⇒ Probability`

*NOTE*: on a discrete `SampleSpace` every `Sub` is measurable, so the `PowerSet` plays the σ-algebra.

### Kolmogorov Axioms

Non-negativity Axiom
: `P` responds to no `Event` with a negative value.

> `{ A -> P[A] ≥ 0 }`

---

Normalization Axiom
: the `Certain Event` has `Probability` 1.

> `P[SampleSpace] == 1`

---

Additivity Axiom
: the `Probability` of the `Event Union` of two `Mutually Exclusive` `Events` is the sum of theirs.

> `{ (A, B) | * -> A ∩ B == Z ⟹ P[A ∪ B] == P[A] + P[B] | U }`

---

Countable Additivity Axiom
: the same sum over the `Events` of any countable `Cluster`.

> `{ K -> K ∈ Cluster[⋃[K]] ⟹ P[⋃[K]] == ΣA ∈ K: P[A] }`

*NOTE*: it does not follow from the `Additivity Axiom` on an infinite `SampleSpace`: the `Geometric Distribution` and the `Poisson Distribution` of [Random Variables](020-randomness.md#named-distributions) need it.

### Derived Rules

These follow from the axioms.

Impossible Event Rule
: the `Impossible Event` has `Probability` 0.

> `P[Z] == 0`

---

Complement Rule
: the `Complementary Event` takes the rest of the `Probability`.

> `{ A -> P[∁[SampleSpace][A]] == 1 − P[A] }`

---

Monotonicity Rule
: a `Subevent` is no more probable than its `Event`.

> `{ (A, B) | * -> A ⊆ B ⟹ P[A] ≤ P[B] | U }`

---

Inclusion–Exclusion Rule
: the `Probability` of an `Event Union` is the sum of the two, less that of their `Event Intersection`.

> `{ (A, B) | * -> P[A ∪ B] == P[A] + P[B] − P[A ∩ B] | U }`

---

Outcome Sum Rule
: the `Probability` of an `Event` is the sum over its `Elementary Events`.

> `{ A -> P[A] == Σω ∈ A: P[{ω}] }`

---

Laplace Rule
: where every `Outcome` is equally likely, the `Probability` of an `Event` is its share of the `SampleSpace`.

> `{ A -> (|COD[{ ω -> P[{ω}] }.SampleSpace]| == 1 ; A ⊆ SampleSpace) ⟹ P[A] == |A| / |SampleSpace| }`

*NOTE*: the condition reads *every `Elementary Event` has the same `Probability`*: one value over all `Outcomes`.

### Probability Space and Distributions

Probability Space *(Shyr Veragodnasci\*)*
: pair of a `SampleSpace` and a `Probability Measure` on it.

> `"ProbabilitySpace" := (SampleSpace, P)`

*NOTE*: the classical `(Ω, F, P)` with `F = 2^Ω`.

---

Normalization *(Narmavanne\*)*
: the `Probability` values over a `Cluster` of the `SampleSpace` sum to 1.

> `{ K -> K ∈ Cluster[SampleSpace] ⟹ (ΣA ∈ K: P[A]) == 1 }`

*NOTE*: the `Additivity Axiom` applied to the `Certain Event`. Holds for every `CompleteGroup`. Not the `Law of Total Probability`, which is a statement about conditioning.

---

Probability Distribution / PD *(Razmerkavanne Veragodnasci\*)*
: any `Aton` that responds with a `Probability` to each `Event` of a `Cluster` of the `SampleSpace`, under `Normalization`.

> `"PD" :: <K: Cluster[SampleSpace]> PD: K ⇒ Probability ; (ΣA ∈ K: PD[A]) == 1`

*NOTE*: the restriction of `P` to one `Cluster` — a *probability mass function*. Over a `CompleteGroup` it is a conditional one (see `Conditional Distribution`). Conversely, a `PD` over the finest `Cluster` (`Tons` of `Outcomes`) determines `P` by summation.

---

Stochastic Vector *(Staxastyqny Vektar\*)*
: any `Tuple` of `Probabilities` whose entries sum to 1.

> `"StochasticVector" :: <n> StochasticVector: {i < n} ⇒ Probability ; (Σi ∈ Interval[n]: StochasticVector[i]) == 1`

*NOTE*: a `PD` over a `Cluster` indexed by an `Interval` — the same `Aton` in `Tuple` form.

---

Stochastic Matrix *(Staxastyqnaja Mantra\*)*
: any square `Matrix` whose every row is a `Stochastic Vector`.

> `"StochasticMatrix" := <n> {i < n} ⇒ StochasticVector[n]`

*NOTE*: one `PD` per row, the row index being the condition — a `Conditional Distribution` in `Matrix` form. A `Stochastic Vector` `π` times a `Stochastic Matrix` `M` is again a `Stochastic Vector`: `{ j -> Σi ∈ Interval[n]: π[i] × M[i][j] }`.

---

Support *(Nosbit\*)*
: `Set` of `Events` of a `Cluster` with non-zero `Probability`.

> `"Support" := <D,K> { A -> (A ∈ K ; D[A] > 0)[A] }`

---

Point Mass / δ *(Kropkavaja Masa\*)*
: `PD` whose `Support` is a `Ton`.

> `"δ" := <a> { A -> (A ⊆ SampleSpace)[{ U | * -> 1 | 0 }[a ∈ A]] }`

*NOTE*: the *degenerate* distribution — certainty about one `Outcome` `a`. Every `Random Variable` under it has `Expected Value` `X[a]` and `Variance` 0.
