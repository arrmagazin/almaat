---
title: "Correspondence from Graphs to Category Theory"
description: "Category theory recovered from Graph: Category, Object, Morphism, One-Object Category, Functor, and Natural Transformation as Atons under Composition."
keywords: [appendices, categories, morphism, functor]
---
Category
: any `Set` of `Atons` closed under `Composition`, holding an `Identity` for each `Domain` and `Codomain` of its members.

> `"Category" :: { (A, B, X) | * -> ({A, B} ⊆ Category ∧ COD[B] ⊆ DOM[A]) ⟹ A.B ∈ Category ; X ∈ Obj[Category] ⟹ X ∈ Category | U }`

---

Object *(Pradmet\*)*
: a `Domain` or `Codomain` of some `Aton` in `C` — itself a `Set`, hence an `Aton` (see [Sets](../02-sets/01-sets.md)).

> `"Obj" := <C> COD[{ A -> DOM[A] }.C] ∪ COD[{ A -> COD[A] }.C]`

---

Morphism
: an `Aton` `A ∈ C`, viewed as going from `DOM[A]` into `COD[A]`.

> `{ A -> A: DOM[A] ⇒ COD[A] }`

*NOTE*: no extra structure — an `Aton` *is* a `Morphism`.

---

Identity Morphism
: the `Aton` that fixes every `Element` of an `Object` `X` and is `empty` elsewhere: `Proston` narrowed to `X`, which is the `Set` `X` itself.

> `"1_X" := X`

*NOTE*: `A.DOM[A] = A` and `COD[A].A = A` (see [Composition](../01-aton/02-composition.md)).

---

Isomorphism
: any `Bijective` `Aton` (see [Composition](../01-aton/02-composition.md)).

> `"Isomorphism" :: Isomorphism.Isomorphism⁻¹ == COD[Isomorphism] ; Isomorphism⁻¹.Isomorphism == DOM[Isomorphism]`

---

One-Object Category
: any `Category` over a single `Object` `X`: every member goes from `X` into `X`.

> `"OneObjectCategory" :: <X> { A -> A ∈ OneObjectCategory ⟹ DOM[A] == COD[A] == X }`

*NOTE*: the classical view of a monoid as a category; the algebraic `Monoid` is in [Common Structures](06-common-structures.md).

---

Functor
: any `Aton` that maps one `Category` into another, preserving `Composition` and `Identities`.

> `"F" :: { (A, B) | * -> F[A.B] = F[A].F[B] | U }`

*NOTE*: `Identities` keep by themselves: an `Identity Morphism` is its `Object` (`"1_X" := X`), so `F` sends it to `F[X]`, the `Identity Morphism` of `F[X]`.

---

Natural Transformation
: any `Aton` `η` assigning to each `Object` `X` an `Aton` `η[X]: F[X] ⇒ G[X]` that commutes with two `Functors` `F` and `G`.

> `"η" :: <C, F, G> { A -> A ∈ C ⟹ η[COD[A]].F[A] = G[A].η[DOM[A]] }`

*NOTES*:

- A `Category` is *itself* an `Aton` — a `Set` of `Atons`. Nothing leaves the framework.
- An `Object` is not a separate kind of entity: it is a `Set`, which is an `Aton`.
- The categorical axioms (left and right unit, associativity, chain-composability) are the properties of `Composition` in [Composition](../01-aton/02-composition.md#composition) — renamed, not re-asserted.
- A `Functor` maps each `Path` of a [Graph](../04-structures/01-graphs.md) to a `Path`: preserving `Composition` is preserving `Paths`.
- ALMAAT does not depend on category theory, but every `Composition`-based chapter (`Plus` in `Numerals`, `Feedback` in `System`, `Validation` in `Mind`) inherits categorical structure for free.
