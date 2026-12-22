---
title: "Collections"
description: "Collections of Sets: their Intersection and Union, Set-Difference and PowerSet, the Cluster and Taxon that split a Set, and the Closure of a Set under an Eton."
keywords: [sets, collections]
---

Collection *(Kupa)*
: any `Set` of (`Sets` =: **`Parts`**).

```eton
"Coll" :: Coll ⊆ Set
```

---

Intersection *(Vseqa)*
: `Set` of `Elements` which belong to every `Part` of the `Collection`.

```eton
"⋂" := <Coll> { x ➔ (∀S ∈ Coll: x ∈ S)[x] }

"∩" := <A, B> A.B
```

*NOTE*: for two `Parts` `A` and `B`, it is `A ∩ B`, their `Composition` `A.B`. `Sets` commute under `Composition` and `S.S == S`, so neither the order of the `Parts` nor a repeat matters.

*NOTE*: With no `Part` it is `Proston`, as `A^0` is.

---

Union *(Sojma)*
: `Set` of `Elements` which belong to at least one `Set` of the `Collection`.

```eton
"⋃" := <Coll> { x ➔ (∃S ∈ Coll: x ∈ S)[x] }

"∪" := <A, B> A ? U : B
```

*NOTE*: for two `Parts` `A` and `B`, it is `A ∪ B`: it passes what `A` passes, and asks `B` for the rest.

---

PowerSet *(Gurba)*
: the `Collection` of all `Sub` of the reference `Set`.

```eton
"PowerSet" := <S> Sub[S]
```

---

Cluster *(Kryga)*
: a `Collection` that splits a `Set`: no two of its (`Parts` =: **`Fragments`**) share an `Element`, and their `Union` is that `Set`.

```eton
"Cluster" :: <S> Cluster ⊆ PowerSet[S] ; ⋃[Cluster] IS S ; ∀A, B ∈ Cluster: A IS B ∨ A ∩ B IS Z
```

---

Taxon *(Gatunak)*
: a `Cluster` that splits `Domain` of an `Eton` by same `Sponds`.

```eton
"Taxon" := <A> COD[{ y ➔ DOM[@[y].A] }]
```

*HINT*: `DOM[@[y].A]` is the `Fragment` of the `Args` that `A` sends to `y`; a `y` that `A` never gives makes it `Puston`, which `COD` drops. The `Fragments` share no `Arg` and cover `DOM[A]`, so `Taxon[A] ∈ Cluster[DOM[A]]`.

---

Closed
: the test that an `Eton` `F` sends every `Element` of a `Set` `S` back into `S`.

```eton
"Closed" := <F, S> ∀x ∈ S: F[x] ∈ S
```

*REF*: (algebra) closure property.

---

Closure
: the least `Set` that holds a `Set` `S` and is `Closed` under an `Eton` `F`: the `Intersection` of all such `Sets`.

```eton
"Closure" := <F, S> ⋂[{ T ➔ (S ⊆ T ; Closed[F][T])[T] }]
```

*REF*: (set theory) closure of a set under a function.
