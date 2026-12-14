---
title: "Collections"
description: "Collections of Sets: their Intersection and Union, Set-Difference and PowerSet, and the Cluster and Taxon that split a Set."
keywords: [math, collections]
---
Collection *(Kupa)*
: a `Set` of `Set`s.

> `K = {S₁, S₂, …, Sₙ}`

---

Intersection *(Vseqa)*
: `Set` of `Elements` which belong to every `Set` of the `Collection`.

> `⋂ <K> := S₁.S₂.….Sₙ, K = {S₁, S₂, …, Sₙ}`

*NOTE*: `Sets` commute under `Composition` and `S.S == S`, so neither the order of the `Sets` nor a repeat matters. With no `Sets` it is `Proston`, as `A^0` is.

---

non-intersecting
: a `Collection` no two of whose `Sets` share an `Element`.

> `non-intersecting :: { (S₁, S₂, x) -> ({S₁, S₂} ⊆ non-intersecting ∧ x ∈ S₁ ∧ x ∈ S₂) ⟹ S₁ IS S₂ }`

**DEF**: for two `Set`s, `∩ <A,B> := A.B` — short `A ∩ B`: `B` passes on its `Elements`, and `A` keeps those it holds too. Not `⋂[{A, B}]`: `Puston` is no `Element`, so `{Z, B}` is `{B}` and an empty `A` would drop out.

---

Union *(Sojma)*
: `Set` of `Elements` which belong to at least one `Set` of the `Collection`.

> `⋃ <K> { x -> #[K ∩ ∋[x]][x] }`

---

saturated to S
: a `Collection` whose `Union` *is* the reference `Set`.

> `saturated <S> :: ⋃[saturated] == S`

**DEF**: for two `Set`s, `∪ <A,B> := ⋃[{A, B}]` — short `A ∪ B`, the binary form

---

Set-Difference *(Dapasok)*
: `Set` of `Elements` in the `Union` of the `Collection` but NOT in the reference `Set`.

> `SetDiff <K,S> := ⋃[K] ∖ S`

---

PowerSet *(Gurba)*
: the `Collection` of all `Sub` of the reference `Set`.

> `2^ <S> { Q -> (Q ⊆ S)[Q] }`

---

Cluster *(Kryga)*
: a `Collection` of (`Sets` =: **`Fragment`**) that is `non-intersecting` AND saturated to a reference `Set`.

> `Cluster <S> :: Cluster ∈ non-intersecting, Cluster ∈ saturated[S]`

*NOTE*: a partition — mutually disjoint `Sets` whose `Union` covers the reference `Set`.

*NOTE*: `{∁[P][S], S}` is a `Cluster` saturated to the `Universe` `P`: `{∁[P][S], S} ∈ Cluster[P]`.

---

Taxon
: a `Cluster` of the `Domain` of an `Aton`, one `Fragment` per `Spond`: two `Args` share a `Fragment` exactly when they get the same `Spond`.

> `Taxon <A> := COD[{ y -> DOM[@[y].A] }]`

*NOTE*: `DOM[@[y].A]` is the `Fragment` of the `Args` that `A` sends to `y`; a `y` that `A` never gives makes it `Puston`, which `COD` drops. The `Fragments` share no `Arg` and cover `DOM[A]`, so `Taxon[A] ∈ Cluster[DOM[A]]`.
