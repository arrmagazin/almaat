---
title: "Probability"
description: "The SampleSpace and its Events, the algebra of Events, and the Conditional Events."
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
