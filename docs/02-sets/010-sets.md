---
title: "Sets"
description: "Set and its Elements, OneOf and Contains, the Sole Set, Subset and Difference."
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
