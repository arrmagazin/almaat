---
title: "Conditioning"
description: "Conditional Events with their Context and CompleteGroup, then Conditional Probability, the Chain Rule, the Law of Total Probability, Bayes' Theorem, Independent Events, and the Conditional Distribution."
keywords: [chance, probability, conditioning, bayes]
---

## Conditional Events

Context *(Ataqenne\*)*
: any `Text[SampleSpace]` of `Outcomes` preceding an `Event`, or `Puston` where there is none.

```aton
"Context" :: Context ∈ Text[SampleSpace]
```

---

Conditional Event *(Umownaja Zjava\*)*
: pair of `Context`, `Event`.

```aton
"ConditionalEvent" := <c, A> (c, A)
```

*NOTE*: read as *the `Event` given the `Context`* — written `A | Context`. It lives on the space of `Texts` one `Word` longer than the `Context`; with `Context = Puston` it is the plain `Event`.

---

CompleteGroup *(Pownaja Grupa Zjaw\*)*
: `Set` of `Conditional Events` with the same `Context`, whose `Events` comprise a `Cluster` of the `SampleSpace`.

```aton
"CompleteGroup" := <c, K> (K: Cluster[SampleSpace])[COD[{ A -> (c, A) }.K]]
```

*NOTE*: the classical *complete group of events*, carried at a `Context` — mutually exclusive *and* exhaustive, so exactly one of its `Events` occurs. The finest one is the `Cluster` of `Tons`, one per `Outcome`.

## Conditional Probabilities

Conditional Probability *(Umownaja Veragodnasc\*)*
: the `Probability` of an `Event` A given that an `Event` B of non-zero `Probability` occurred.

```aton
"Pc" := <B> (P[B] > 0)[{ A -> P[A ∩ B] / P[B] }] // classically P(A | B)
```

*NOTE*: `Pc[B]` is itself a `Probability Measure`, with B as the new certain event. A `Conditional Event` `(c, A)` carries `Pc[c][A]`.

---

Chain Rule / Multiplication Rule *(Pravilo Lancuga\*)*
: the `Probability` of an `Intersection` is the product of successive `Conditional Probabilities`.

```aton
"ChainRule" := ∀n ∈ Numerals: ∀A ∈ Tuple[n][Event]: P[SampleSpace ∩ ⋂[COD[A]]] == Πi ∈ Interval[n]: Pc[SampleSpace ∩ ⋂[COD[A.Interval[i]]]][A[i]]
```

*NOTE*: the `Probability` of a `Text` is the product of the `Probabilities` of its `Words`, each given its `Context`. This is how a `Conditional Distribution` over single `Outcomes` assigns `Probability` to whole `Texts`. `A.Interval[i]` is the first `i` `Events` of `A`; with none, their `Intersection` is the `SampleSpace`. Each such `Intersection` needs `Probability` above 0, as `Conditional Probability` asks.

---

Law of Total Probability / LTP *(Zakon Pownaj Veragodnasci\*)*
: the `Probability` of an `Event` is the sum of its `Conditional Probabilities` over the `Events` of a `Cluster` with non-zero `Probability`, each weighted by the `Probability` of the condition.

```aton
"LTP" := ∀K ∈ Cluster[SampleSpace]: ∀A ∈ Event: P[A] == ΣB ∈ Support[P][K]: Pc[B][A] × P[B]
```

*NOTE*: the `Cluster` splits A into `Mutually Exclusive` pieces `A ∩ B`; the `Additivity Axiom` sums them, the `Chain Rule` factors each. With `A = SampleSpace` it reduces to `Normalization`.

---

Bayes' Theorem *(Tearema Bajesa\*)*
: reverses a `Conditional Probability`: the `Probability` of a hypothesis A given evidence B, from the `Probability` of B given A.

```aton
"BayesTheorem" := <A, B> Pc[B][A] == Pc[A][B] × P[A] / P[B] // with P[B] == ΣH ∈ Support[P][K]: Pc[H][B] × P[H] over a Cluster K of hypotheses
```

*NOTE*: the roles — `P[A]` the *prior*, `Pc[A][B]` the *likelihood*, `P[B]` the *evidence* (by the `Law of Total Probability`), `Pc[B][A]` the *posterior*. Applied step after step, the posterior of one observation is the prior of the next: this is how a `Probability Distribution` is updated by a `Text` of evidence.

---

Independent Events / Independent *(Nezaleznyja Zjavy\*)*
: `Events` whose joint `Probability` is the product of their `Probabilities`.

```aton
"Independent" := <A,B> P[A ∩ B] == P[A] × P[B] // equivalently Pc[B][A] == P[A] when P[B] > 0
```

*NOTE*: conditioning on B leaves A unchanged. Not the same as `Mutually Exclusive`: such `Events` of non-zero `Probability` are never `Independent`, since `P[A ∩ B]` is `0` while `P[A] × P[B]` is not. A `Set` of `Events` is *mutually* independent when the product rule holds for every `Sub` of it; pairwise independence does not suffice.

---

Conditional Distribution / Kernel *(Umownae Razmerkavanne\*)*
: any `Aton` that responds to each condition of a `Set` with a `Probability Distribution` over one and the same `Cluster`.

```aton
"Kernel" :: <C, K> ∀c ∈ C: Kernel[c] ∈ PD[K] ; ∀A ∈ K: Kernel[c][A] == Pc[c][A]
```

*NOTE*: the *transition kernel*. Where `C` is a `Set` of `Contexts`, it assigns each `CompleteGroup` its `PD`; where `C` and the `Cluster` are indexed by the same `Interval`, it is a `Stochastic Matrix`. The `Chain Rule` unrolls a `Kernel` into a `Probability Measure` over `Texts`.
