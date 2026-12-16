---
title: "Sets"
description: "Set and its Elements, Subset and Difference, Domain and Codomain, Presence and Absence, and the Universe."
keywords: [sets]
---
## Sets

Set *(Sito)*
: any `Aton` whose `Sponds` are `straight` or `empty`: each passes unchanged through the `Ton` of its `Arg`.

> `"Set" :: { x -> @[x][Set[x]] } == Set`

*HINT*: `@[x]` passes only `x` and `Z`, so `@[x][Set[x]]` is `Set[x]` exactly when `Set[x]` is `x` or `Z`. The law asks this at every `x`: a `Set` answers each `Arg` with itself or with `Z`.

*NOTE*: Russell's `R { x -> (x ∉ x)[x] }` is no `Set`: `R[R]` needs `R[R]` first and never halts.

*NOTE*: a `Class` is a `Set`.

*NOTE*: Tons can join as FiniteSet: `{a, b}` is `{ a | b | * -> a | b | Z }`.

*DEF*: a `valent` `Spond` of a `Set` *called* **`Element`** *(Druska)*.

---

OneOf ("belongs to")
: an `Element` is *inside* a `Set`, not *outside*.

> `"∈" := <S> #S`

*NOTE*: for a `valent` `x`, `x ∈ S` is `S[x] IS x`. The short form puts the `Arg` on the left: `x ∈ S` is `∈[S][x]`.

---

NotOneOf ("not belongs to")
: the negation of `belongs to`.

> `"∉" := <S> !.∈[S]`

---

Contains
: the converse, said of the `Set` toward the `Element`.

> `"∋" := <x> { S -> (x ∈ S)[S] }`

*NOTE*: `Z ∉ S`, since `S[Z]` is `Z` whether `straight` or `empty`. `S ∉ Z`, since `Puston` responds `empty` to all.

*NOTE*: `Proston` is a `Set` containing all `Atons` except `Puston`: `![x IS Z] ⟹ x ∈ U`.

*NOTE*: `Ton` is a `Set` containing exactly one `Element`.

*NOTE*: `Puston` is an empty `Set` containing no `Elements`.

---

Sole
: the one `Element` of a `Set` that has exactly one.

> `ι[@[a]] := a`

*NOTE*: the classical definite description `ιx: φ(x)`, *the* `x` such that `φ(x)`. The equation holds up to `==`: any `Set` `== @[a]` gives `a`. It turns a `Class` that a law narrows to one `Aton` into that `Aton`, as `Slice` does with `Rank`.

## Subset and Difference

Sub *(Qastka)*
: any `Set` that has the reference (`Set` =: **`Hover`**) as its `LeftIdentity`.

> `"Sub" :: <Hover> Hover.Sub == Sub`

*NOTE*: passing through `Hover` changes nothing `Sub` lets out. The same is `Sub ∖ Hover IS Z`: nothing of `Sub` is left outside `Hover`.

---

SubOf ("is a sub of")
: a `Set` is a `Sub` of another `Set`.

> `"⊆" := <Hover, S> Sub[Hover][S] IS S`

*NOTE*: the short form puts the `Arg` on the left: `S ⊆ Hover` is `⊆[Hover][S]`.

*NOTE*: Reflexive: `S ⊆ S`. Transitive: `(A ⊆ B ∧ B ⊆ C) ⟹ A ⊆ C`. Min/Max: `Z ⊆ S`, `S ⊆ U`.

---

Diff
: `Sub` of all `Elements` from `A` that are not in `B`.

> `"∖" := <A,B> DOM[!B].A`

## Domain and Codomain

Domain *(Pryjom)*
: `Set` of the `Args` that get a `valent` `Spond` from an `Aton`.

> `"DOM" := <A> { x -> #A[x][x] }`

*NOTE*: `#A` is `A`'s own test: `Proston` where `A` gives a `valent` `Spond`, `Puston` elsewhere. Applied to the `Arg` once more, it passes the `Arg` on or absorbs it.

---

Codomain *(Vydaqa)*
: `Set` of the `valent` `Sponds` of an `Aton`.

> `"COD" := <A> { y -> #[DOM[@[y].A]][y] }`

*NOTE*: `DOM[@[y].A]` is the `Set` of `Args` that `A` sends to `y`; `#` passes `y` on where that `Set` is not `Puston`.

---

Function Space (`⇒`)
: any `Aton` going *from* one `Set` *into* another: its `Domain` is the first, and its `Codomain` lies in the second.

> `"⇒" :: <X, Y> DOM[⇒] == X ; COD[⇒] ⊆ Y` — infix `X ⇒ Y`

*NOTE*: `A: T` is short for `A ∈ T` and binds loosest: `A: X ⇒ Y` is `A ∈ (X ⇒ Y)`. Every `Aton` goes from its `Domain` into its `Codomain`: `A: DOM[A] ⇒ COD[A]`. So viewed, an `Aton` is a **`Morphism`** of category theory, with no extra structure.

*NOTE*: an `Aton` `K ⇒ V` is a **`Map`** of computing, from `Keys` into `Values`: `K` carries a `KeyMask`, so no two entries share a `Key`. An `Array` is the `Map` whose `K` is an `Interval`; a dictionary is the `Map` whose `K` is a `Set` of `Words`.

*NOTE*: with a bound name on the left, the `Codomain` may depend on it, position by position: `A: (x ∈ X) ⇒ Y[x]` says `DOM[A] == X` and `A[x] ∈ Y[x]` for each `x ∈ X`.

## Properties by Domain and Codomain

Endogenous
: any `Aton` whose `Domain` and `Codomain` coincide.

> `"Endogenous" :: DOM[Endogenous] == COD[Endogenous]`

*NOTE*: any `Set` is `Endogenous`.

---

Endemic
: `Atons` sharing both `Domain` and `Codomain`.

> `"Endemic" := <A₁,A₂> DOM[A₁] == DOM[A₂] ∧ COD[A₁] == COD[A₂]`

---

Injective
: any `Aton` whose distinct `Args` never get the same `Spond`.

> `"Injective" :: { (x, y) | * -> ({x, y} ⊆ DOM[Injective] ∧ (Injective[x] IS Injective[y])) ⟹ x IS y | U }`

---

Surjective
: any `Aton` *onto* a given `Set` — its `Codomain` *is* that `Set`.

> `"Surjective" :: <S> COD[Surjective] == S`

*NOTE*: the `Set` must be given — `Codomain` *is* the image, so every `Aton` is `Surjective` onto its own `Codomain`.

---

Fitted
: a `Composition` whose outer `Aton` is `valent` on exactly the output of its inner one.

> `"Fitted" := <A,B> COD[B] == DOM[A]`

*NOTE*: `Fitted` *is* `Surjective`, with the target `Set` supplied by the outer `Aton`: `Fitted[A][B] ⟺ B ∈ Surjective[DOM[A]]`.

---

Bijective
: any `Aton` that has an (`Aton` =: **`Inverse`**) whose `Composition` with it leaves only its `Domain` on one side and its `Codomain` on the other.

> `"A⁻¹" :: A⁻¹.A == DOM[A] ; A.A⁻¹ == COD[A]`

*NOTE*: a `Codomain` holds only the `Sponds` actually given, so every `Injective` `Aton` is `Bijective` onto it: `Bijective[A] ⟺ A ∈ Injective`. Being `Bijective` onto a given `Set` `S` adds `A ∈ Surjective[S]`, which `Fitted` states for a `Composition`.

*NOTE*: a `Bijective` `Aton` is an **`Isomorphism`** of category theory.

## Presence and Absence

Presence
: `Set` of all `Aton` whose `Domain` or `Codomain` contains the reference `Aton`.

> `"APPEAR" := <a> { x -> (a ∈ DOM[x] ∪ COD[x])[x] }`

*NOTE*: the existential scope of an entity — every context in which it participates.

---

Universe
: any `Set` closed under `Presence`.

> `"Universe" :: { k -> k ∈ Universe ⟹ APPEAR[k] ⊆ Universe }`

*NOTE*: the `Universe` of discourse for logical reasoning — every entity's full set of contexts is also inside.

*NOTE*: the closure is wide. `Proston` responds to every `Aton` but `Puston`, so a `Universe` that holds one `Aton` holds `Proston`, and then every `Aton` that responds to `Proston`. `Complement` below takes a narrower enclosing `Set` where one is needed.

---

Complement *(Reshta)*
: `Set` of all `Elements` of an enclosing `Set` that do NOT belong to the reference `Set`.

> `"∁" := <P, S> P ∖ S`

*NOTE*: always relative to the enclosing `Set` `P`: a `Universe`, or a narrower `Set` such as a `SampleSpace`.

---

Absence *(Nigda)*
: `Set` of all `Atons` that do NOT belong to the `Universe`.

> `"Absence" := <P> U ∖ P`

*NOTE*: `Complement` is complement *within* `P`; `Absence` is complement *of* `P` — the impossible relative to a given `Universe` of discourse.
