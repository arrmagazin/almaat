---
title: "Sample Space and Events"
description: "The SampleSpace, its Outcomes and Events, and the algebra of Events."
keywords: [chance, probability, events]
---

SampleSpace *(Prastor Vynikaw\*)*
: `Dictionary` whose `Words` are the mutually exclusive outcomes of one trial.

```eton
"SampleSpace" :: ∃N ∈ Number: SampleSpace ∈ Dictionary[Alphabet[N]]
```

*NOTE*: the classical Ω. Discrete here, since a `Dictionary` is a `Set` of `Words`; the continuous case sits outside `01-math`. Like `P` below, it is given, not built: the law fixes one `Dictionary`, and every term below reads that one.

---

Outcome *(Vynik\*)*
: any `Word` of the `SampleSpace` — what one trial yields.

```eton
"Outcome" :: Outcome ∈ SampleSpace
```

---

Event *(Zjava)*
: any `Sub` of a `SampleSpace`.

```eton
"Event" :: Event ⊆ SampleSpace
```

*NOTE*: an `Event` *occurs* when the `Outcome` belongs to it. The event algebra is the `Set` algebra of [Collections](../02-sets/020-collections.md), with the `SampleSpace` as the enclosing `Set` of every `Complement`.

## Event Algebra

Each `Event` below is a `Set` form of [Collections](../02-sets/020-collections.md), read over the `SampleSpace`.

Elementary Event
: `Ton` of one `Outcome`.

```eton
"ElementaryEvent" := <ω> {ω}
```

---

Certain Event
: the `SampleSpace` itself, as an `Event`: it always occurs.

```eton
"CertainEvent" := SampleSpace
```

---

Impossible Event
: `Puston`, as an `Event`: it never occurs.

```eton
"ImpossibleEvent" := Z
```

---

Event Intersection
: `Intersection` of two `Events`: it occurs when both occur.

```eton
"EventIntersection" := <A, B> A ∩ B
```

*NOTE*: classically *A and B*.

---

Event Union
: `Union` of two `Events`: it occurs when either occurs.

```eton
"EventUnion" := <A, B> A ∪ B
```

*NOTE*: classically *A or B*.

---

Complementary Event
: `Complement` of an `Event` in the `SampleSpace`: it occurs when that `Event` does not.

```eton
"ComplementaryEvent" := <A> ∁[SampleSpace][A]
```

*NOTE*: classically *not A*.

---

Subevent
: any `Sub` of an `Event`: when it occurs, that `Event` occurs too.

```eton
"Subevent" :: <B> Subevent ⊆ B
```

*NOTE*: classically *A implies B*.

---

Mutually Exclusive
: pair of `Events` with no `Outcome` in common: they never occur together.

```eton
"MutuallyExclusive" := <A, B> (A ∩ B == Z)[(A, B)]
```

---

Exhaustive
: `Set` of `Events` whose `Union` is the `SampleSpace`: one of them always occurs.

```eton
"Exhaustive" :: ⋃[Exhaustive] == SampleSpace
```

*NOTE*: mutually exclusive and exhaustive, the `Events` form the classical *complete group of events*: see `CompleteGroup`.
