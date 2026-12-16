---
title: "Collections"
description: "Collections of Sets: their Intersection and Union, Set-Difference and PowerSet, and the Cluster and Taxon that split a Set."
keywords: [math, collections]
---
Collection *(Kupa)*
: any `Set` of (`Sets` =: **`Parts`**).

> `"Coll" :: Coll ⊆ Set`

---

Intersection *(Vseqa)*
: `Set` of `Elements` which belong to every `Part` of the `Collection`.

> `"⋂" := <Coll> { x -> (Coll ∖ ∋[x] IS Z)[x] }`

*NOTE*: for two `Parts` `A` and `B`, it is their `Composition` `A.B`. `Sets` commute under `Composition` and `S.S == S`, so neither the order of the `Parts` nor a repeat matters.

*NOTE*: With no `Part` it is `Proston`, as `A^0` is.

---

Union *(Sojma)*
: `Set` of `Elements` which belong to at least one `Set` of the `Collection`.

> `"⋃" := <Coll> { x -> #[Coll ∩ ∋[x]][x] }`

---

PowerSet *(Gurba)*
: the `Collection` of all `Sub` of the reference `Set`.

> `"2^" := <S> { Q -> (Q ⊆ S)[Q] }`

---

Cluster *(Kryga)*
: a `Collection` that splits a `Set`: no two of its (`Parts` =: **`Fragments`**) share an `Element`, and their `Union` is that `Set`.

> `"&" :: <S> { (A, B) | * -> & ⊆ 2^S ; ⋃[&] IS S ; A ∈ & ∧ B ∈ & ⟹ A IS B ∨ A ∩ B IS Z | U }`

---

Taxon
: a `Cluster` that splits `Domain` of an `Aton` by same `Sponds`.

> `"%" := <A> COD[{ y -> DOM[@[y].A] }]`

*HINT*: `DOM[@[y].A]` is the `Fragment` of the `Args` that `A` sends to `y`; a `y` that `A` never gives makes it `Puston`, which `COD` drops. The `Fragments` share no `Arg` and cover `DOM[A]`, so `%[A] ∈ Cluster[DOM[A]]`.
