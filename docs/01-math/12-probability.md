---
title: "Probability"
description: "The SampleSpace and its Events, the Probability Measure and Distribution over them, and conditioning up to Bayes' Theorem."
keywords: [math, probability, bayes, random variable]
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

*NOTE*: an `Event` *occurs* when the `Outcome` belongs to it. The event algebra is the `Set` algebra of [Collections](04-collections.md), with the `SampleSpace` as the enclosing `Set` of every `Complement`.

### Event Algebra

Each `Event` below is a `Set` form of [Collections](04-collections.md), read over the `SampleSpace`.

Elementary Event
: `Ton` of one `Outcome`.

> `"ElementaryEvent" := <ω> (ω ∈ SampleSpace)[{ω}]`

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

> `"ConditionalEvent" := <c,A> (c ∈ Context ; A ∈ Event)[(c, A)]`

*NOTE*: read as *the `Event` given the `Context`* — written `A | Context`. It lives on the space of `Texts` one `Word` longer than the `Context`; with `Context = Puston` it is the plain `Event`.

---

CompleteGroup *(Pownaja Grupa Zjaw\*)*
: `Set` of `Conditional Events` with the same `Context`, whose `Events` comprise a `Cluster` of the `SampleSpace`.

> `"CompleteGroup" := <c,K> (K ∈ Cluster[SampleSpace])[COD[{ A -> (c, A) }.K]]`

*NOTE*: the classical *complete group of events*, carried at a `Context` — mutually exclusive *and* exhaustive, so exactly one of its `Events` occurs. The finest one is the `Cluster` of `Tons`, one per `Outcome`.

## Measure *(Mera)*

Probability *(Veragodnasc\*)*
: `Set` of the `Rationals` from 0 to 1.

> `"Probability" := { x -> (x ∈ ℚ ; 0 ≤ x ≤ 1)[x] }`

*NOTE*: classical theory takes a real number; `01-math` has only `Rationals`, which suffice for a discrete `SampleSpace`. Irrational values enter only through roots and limits.

---

Probability Measure / P *(Mera Veragodnasci\*)*
: `Aton` *from* the `PowerSet` of the `SampleSpace` *into* `Probability`, under the four [Kolmogorov axioms](12-probability.md#kolmogorov-axioms).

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

*NOTE*: it does not follow from the `Additivity Axiom` on an infinite `SampleSpace`: the `Geometric Distribution` and the `Poisson Distribution` of [Random Variables](13-randomness.md#named-distributions) need it.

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

> `"PD" :: <K> PD: K ⇒ Probability ; K ∈ Cluster[SampleSpace] ; (ΣA ∈ K: PD[A]) == 1`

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

> `"δ" := <a> { A -> (A ⊆ SampleSpace)[{ "U" | * -> 1 | 0 }[a ∈ A]] }`

*NOTE*: the *degenerate* distribution — certainty about one `Outcome` `a`. Every `Random Variable` under it has `Expected Value` `X[a]` and `Variance` 0.

## Conditioning

Conditional Probability *(Umownaja Veragodnasc\*)*
: the `Probability` of an `Event` A given that an `Event` B of non-zero `Probability` occurred.

> `"Pc" := <B> (P[B] > 0)[{ A -> P[A ∩ B] / P[B] }]` — classically `P(A | B)`

*NOTE*: `Pc[B]` is itself a `Probability Measure`, with B as the new certain event. A `Conditional Event` `(c, A)` carries `Pc[c][A]`.

---

Chain Rule / Multiplication Rule *(Pravilo Lancuga\*)*
: the `Probability` of an `Intersection` is the product of successive `Conditional Probabilities`.

> `P[A₁ ∩ A₂ ∩ … ∩ Aₙ] == P[A₁] × Pc[A₁][A₂] × … × Pc[A₁ ∩ … ∩ Aₙ₋₁][Aₙ]`

*NOTE*: the `Probability` of a `Text` is the product of the `Probabilities` of its `Words`, each given its `Context`. This is how a `Conditional Distribution` over single `Outcomes` assigns `Probability` to whole `Texts`.

---

Law of Total Probability / LTP *(Zakon Pownaj Veragodnasci\*)*
: the `Probability` of an `Event` is the sum of its `Conditional Probabilities` over the `Events` of a `Cluster` with non-zero `Probability`, each weighted by the `Probability` of the condition.

> `{ (K, A) | * -> K ∈ Cluster[SampleSpace] ⟹ P[A] == ΣB ∈ Support[P][K]: Pc[B][A] × P[B] | U }`

*NOTE*: the `Cluster` splits A into `Mutually Exclusive` pieces `A ∩ B`; the `Additivity Axiom` sums them, the `Chain Rule` factors each. With `A = SampleSpace` it reduces to `Normalization`.

---

Bayes' Theorem *(Tearema Bajesa\*)*
: reverses a `Conditional Probability`: the `Probability` of a hypothesis A given evidence B, from the `Probability` of B given A.

> `Pc[B][A] == Pc[A][B] × P[A] / P[B]`, with `P[B] == ΣH ∈ Support[P][K]: Pc[H][B] × P[H]` over a `Cluster` `K` of hypotheses

*NOTE*: the roles — `P[A]` the *prior*, `Pc[A][B]` the *likelihood*, `P[B]` the *evidence* (by the `Law of Total Probability`), `Pc[B][A]` the *posterior*. Applied step after step, the posterior of one observation is the prior of the next: this is how a `Probability Distribution` is updated by a `Text` of evidence.

---

Independent Events / Independent *(Nezaleznyja Zjavy\*)*
: `Events` whose joint `Probability` is the product of their `Probabilities`.

> `"Independent" := <A,B> P[A ∩ B] == P[A] × P[B]` — equivalently `Pc[B][A] == P[A]` when `P[B] > 0`

*NOTE*: conditioning on B leaves A unchanged. Not the same as `Mutually Exclusive`: such `Events` of non-zero `Probability` are never `Independent`, since `P[A ∩ B]` is `0` while `P[A] × P[B]` is not. A `Set` of `Events` is *mutually* independent when the product rule holds for every `Sub` of it; pairwise independence does not suffice.

---

Conditional Distribution / Kernel *(Umownae Razmerkavanne\*)*
: any `Aton` that responds to each condition of a `Set` with a `Probability Distribution` over one and the same `Cluster`.

> `"Kernel" :: <C, K> { (c, A) | * -> c ∈ C ⟹ (Kernel[c] ∈ PD[K] ∧ Kernel[c][A] == Pc[c][A]) | U }`

*NOTE*: the *transition kernel*. Where `C` is a `Set` of `Contexts`, it assigns each `CompleteGroup` its `PD`; where `C` and the `Cluster` are indexed by the same `Interval`, it is a `Stochastic Matrix`. The `Chain Rule` unrolls a `Kernel` into a `Probability Measure` over `Texts`.
