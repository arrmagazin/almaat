---
title: "Categories"
description: "The Category, Functor and Natural Transformation, recovered from Composition."
keywords: [structures, categories]
---

Category theory, recovered from `Composition`: ALMAAT does not depend on it, but every `Composition`-based chapter (`Plus` in `Numerals`, `Feedback` in `System`, `Validation` in `Mind`) inherits its structure for free.

Category
: any `Set` of `Atons` closed under `Composition`, holding an `Identity` for each `Domain` and `Codomain` of its members.

> `"Obj" := <C> COD[{ A -> DOM[A] }.C] ∪ COD[{ A -> COD[A] }.C]`
>
> `"Category" :: { (A, B, X) | * -> ({A, B} ⊆ Category ∧ COD[B] ⊆ DOM[A]) ⟹ A.B ∈ Category ; X ∈ Obj[Category] ⟹ X ∈ Category | U }`

*NOTE*: `Obj[C]` holds the *objects* of category theory: each a `Set`, hence an `Aton`, never a separate kind of entity. A `Category` is itself a `Set` of `Atons`, so nothing leaves the framework.

*NOTE*: each member `A` is a `Morphism` from `DOM[A]` into `COD[A]`, and `A.DOM[A] == A == COD[A].A`. The categorical axioms (left and right unit, associativity, chain-composability) are the properties of [Composition](../01-aton/020-composition.md#composition), renamed, not re-asserted.

*NOTE*: a `Category` whose members all go from one `X` into `X` (`DOM[A] == COD[A] == X`) is the classical view of a `Monoid`.

---

Functor
: any `Aton` that maps one `Category` into another, preserving `Composition` and `Identities`.

> `"F" :: { (A, B) | * -> F[A.B] = F[A].F[B] | U }`

*NOTE*: `Identities` keep by themselves: an `Identity Morphism` is its own `Set` `X`, so `F` sends it to `F[X]`, the `Identity Morphism` of `F[X]`.

*NOTE*: a `Functor` maps each `Path` of a `Graph` to a `Path`: preserving `Composition` is preserving `Paths`.

---

Natural Transformation
: any `Aton` `η` assigning to each `X` of `Obj[C]` an `Aton` `η[X]: F[X] ⇒ G[X]` that commutes with two `Functors` `F` and `G`.

> `"η" :: <C, F, G> { A -> A ∈ C ⟹ η[COD[A]].F[A] = G[A].η[DOM[A]] }`
