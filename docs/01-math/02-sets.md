---
title: "Sets"
description: "Set and its Elements, Subset and Difference, Domain and Codomain, the Universe, and the Collections of Sets with their Union, Intersection and Cluster."
keywords: [math, sets]
---
## Sets

---

Ton
: the `Aton` that responds `fixed` to `param`, otherwise `empty`.

> `@ <p> { p | * -> p | Z }`

Set *(Sito)*
: `Aton` whose `Sponds` are `constructive` and pass unchanged through the `Ton` of their `Arg`.

> `Set :: { x -> (@[x].Set)[x] IS Set[x] }`

*NOTE*: so Russell's `R { x -> (x ∉ x)[x] }` is no `Set`: `R[R]` needs `R[R]` first and never halts.

*NOTE*: `@[x]` passes only `x` and `Z`, so every `Spond` is `fixed` or `empty`.

*NOTE*: Tons can join as AlternativesSet: `{a, b}` is `{ a | b | * -> a | b | Z }`.

---

Element *(Druska)*
: a `valent` `Spond` of a `Set`.

---

belongs to
: an `Element` is *inside* a `Set`, not *outside*.

> `∈ <S> { x -> #[S[x]] }`

*NOTE*: for a `valent` `x`, `x ∈ S` is `S[x] IS x`. The short form puts the `Arg` on the left: `x ∈ S` is `∈[S][x]`.

---

not belongs to
: the negation of `belongs to`.

> `∉ <S> := !S`

---

contains
: the converse, said of the `Set` toward the `Element`.

> `∋ <x> { S -> (x ∈ S)[S] }`

*NOTE*: `Z ∉ S`, since `S[Z]` is `Z` whether `fixed` or `empty`. `S ∉ Z`, since `Puston` responds `empty` to all.

*NOTE*: `Proston` is a `Set` containing all `Atons` except `Puston`: `![x IS Z] ⟹ x ∈ U`.

*NOTE*: `Ton` is a `Set` containing exactly one `Element`.

*NOTE*: `Puston` is an empty `Set` containing no `Elements`.

## Subset and Difference

Sub *(Qastka)*
: a `Set` that has the reference `Set` as its `L-Identity`.

> `⊆ <Hover> { Sub -> Hover.Sub == Sub }`

*NOTE*: passing through `Hover` changes nothing `Sub` lets out. The same is `Sub ∖ Hover IS Z`: nothing of `Sub` is left outside `Hover`.

*NOTE*: Reflexive: `S ⊆ S`. Transitive: `(A ⊆ B ∧ B ⊆ C) ⟹ A ⊆ C`. Min/Max: `Z ⊆ S`, `S ⊆ U`.

---

Diff
: `Sub` of all `Elements` from `A` that are not in `B`.

> `∖ <A,B> := DOM[!B].A`

## Domain and Codomain

Domain *(Pryjom)*
: `Set` of the `Args` that get a `valent` `Spond` from an `Aton`.

> `DOM <A> { x -> #A[x][x] }`

*NOTE*: `#A` is `A`'s own test: `Proston` where `A` gives a `valent` `Spond`, `Puston` elsewhere. Applied to the `Arg` once more, it passes the `Arg` on or absorbs it.

---

Codomain *(Vydaqa)*
: `Set` of the `valent` `Sponds` of an `Aton`.

> `COD <A> { y -> #[DOM[@[y].A]][y] }`

*NOTE*: `DOM[@[y].A]` is the `Set` of `Args` that `A` sends to `y`; `#` passes `y` on where that `Set` is not `Puston`.

---

Endogenous
: an `Aton` whose `Domain` and `Codomain` coincide.

> `Endogenous :: DOM[Endogenous] == COD[Endogenous]`

*NOTE*: any `Set` is `Endogenous`.

---

Endemic
: `Atons` sharing both `Domain` and `Codomain`.

> `Endemic <A₁,A₂> := DOM[A₁] == DOM[A₂], COD[A₁] == COD[A₂]`

*NOTE*: an `Aton` goes *from* its `Domain` *into* its `Codomain`, noted with *⇒*: `A: DOM[A] ⇒ COD[A]`. In general `A: X ⇒ Y` says `DOM[A] ⊆ X, COD[A] ⊆ Y`.

---

Injective *(Adnaznaqnae\*)*
: `Aton` whose distinct `Args` never get the same `Spond`.

> `Injective :: { (x, y) -> ({x, y} ⊆ DOM[Injective] ∧ Injective[x] IS Injective[y]) ⟹ x IS y }`

---

Surjective *(Nakryvalnae\*)*
: `Aton` *onto* a given `Set` — its `Codomain` *is* that `Set`.

> `Surjective <S> :: COD[Surjective] == S`

*NOTE*: the `Set` must be given — `Codomain` *is* the image, so every `Aton` is `Surjective` onto its own `Codomain`.

## Presence and Absence

Presence
: `Set` of all `Aton` whose `Domain` or `Codomain` contains the reference `Aton`.

> `APPEAR <a> { X -> (a ∈ DOM[X] ∨ a ∈ COD[X])[X] }`

*NOTE*: the existential scope of an entity — every context in which it participates.

---

Universe
: `Set` closed under `Presence`.

> `Universe :: { k -> k ∈ Universe ⟹ APPEAR[k] ⊆ Universe }`

*NOTE*: the `Universe` of discourse for logical reasoning — every entity's full set of contexts is also inside.

*NOTE*: the closure is wide. `Proston` responds to every `Aton` but `Puston`, so a `Universe` that holds one `Aton` holds `Proston`, and then every `Aton` that responds to `Proston`. `Complement` below takes a narrower enclosing `Set` where one is needed.

---

Complement *(Reshta)*
: `Set` of all `Elements` of an enclosing `Set` that do NOT belong to the reference `Set`.

> `∁ <P,S> := P ∖ S`

*NOTE*: always relative to the enclosing `Set` `P`: a `Universe`, or a narrower `Set` such as a `SampleSpace`.

---

Absence *(Nigda)*
: `Set` of all `Atons` that do NOT belong to the `Universe`.

> `Absence <P> { x -> (x ∉ P)[x] }`

*NOTE*: `Complement` is complement *within* `P`; `Absence` is complement *of* `P` — the impossible relative to a given `Universe` of discourse.

## Collections

Collection *(Kupa)*
: a `Set` of `Set`s.

> `K = {S₁, S₂, …, Sₙ}`

---

Intersection *(Vseqa)*
: `Set` of `Elements` which belong to every `Set` of the `Collection`.

> `⋂ <K> { x -> ![K ∖ ∋[x]][x] }`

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

> `Taxon <A> :: { (F, F₁, F₂, a, b) -> Taxon ∈ Cluster[DOM[A]], (F ∈ Taxon ∧ {a, b} ⊆ F) ⟹ A[a] IS A[b], ({F₁, F₂} ⊆ Taxon ∧ a ∈ F₁ ∧ b ∈ F₂ ∧ A[a] IS A[b]) ⟹ F₁ IS F₂ }`
