---
title: "Correspondence from Graphs to Category Theory"
description: "Category theory recovered from Graph: Category, Object, Morphism, One-Object Category, Functor, and Natural Transformation as Atons under Composition."
keywords: [appendices, categories, morphism, functor]
---
Category
: a `Set` of `Atons` closed under `Composition`, holding an `Identity` for each `Domain` and `Codomain` of its members.

> `Category :: ({A, B} ⊆ Category ∧ COD[B] ⊆ DOM[A]) ⟹ A.B ∈ Category, X ∈ Obj[Category] ⟹ X ∈ Category`

---

Object *(Pradmet\*)*
: a `Domain` or `Codomain` of some `Aton` in `C` — itself a `Set`, hence an `Aton` (see [Sets](../01-sets.md)).

> `Obj <C> := COD[{ A -> DOM[A] }.C] ∪ COD[{ A -> COD[A] }.C]`

---

Morphism
: an `Aton` `A ∈ C`, viewed as going from `DOM[A]` into `COD[A]`.

> `A: DOM[A] ⇒ COD[A]`

*NOTE*: no extra structure — an `Aton` *is* a `Morphism`.

---

Identity Morphism
: the `Aton` that fixes every `Element` of an `Object` `X` and is `empty` elsewhere: `Proston` narrowed to `X`, which is the `Set` `X` itself.

> `1_X := X`

*NOTE*: `A.DOM[A] = A` and `COD[A].A = A` (see [Composition](../02-composition.md)).

---

Isomorphism
: a `Bijective` `Aton` (see [Composition](../02-composition.md)).

> `A.A⁻¹ == COD[A], A⁻¹.A == DOM[A]`

---

One-Object Category
: a `Category` over a single `Object` `X`: every member goes from `X` into `X`.

> `A ∈ M ⟹ DOM[A] == COD[A] == X`

*NOTE*: the classical view of a monoid as a category; the algebraic `Monoid` is in [Common Structures](06-common-structures.md).

---

Functor
: an `Aton` that maps one `Category` into another, preserving `Composition` and `Identities`.

> `F[A.B] = F[A].F[B], F[1_X] = 1_{F[X]}`

---

Natural Transformation
: an `Aton` `η` assigning to each `Object` `X` an `Aton` `η[X]: F[X] ⇒ G[X]` that commutes with two `Functors` `F` and `G`.

> `A ∈ C ⟹ η[COD[A]].F[A] = G[A].η[DOM[A]]`

*NOTES*:

- A `Category` is *itself* an `Aton` — a `Set` of `Atons`. Nothing leaves the framework.
- An `Object` is not a separate kind of entity: it is a `Set`, which is an `Aton`.
- The categorical axioms (left and right unit, associativity, chain-composability) are the properties of `Composition` in [Aton](../00-aton.md#composition) and [Composition](../02-composition.md) — renamed, not re-asserted.
- A `Functor` maps each `Path` of a [Graph](../04-graphs.md) to a `Path`: preserving `Composition` is preserving `Paths`.
- ALMAAT does not depend on category theory, but every `Composition`-based chapter (`Conclusion` in `Language`, `Plus` in `Numerals`, `Feedback` in `System`, `Validation` in `Mind`) inherits categorical structure for free.

*SEE ALSO*:

- [Category theory (Wikipedia)](https://en.wikipedia.org/wiki/Category_theory) — the classical theory restated above.
- [Functor (Wikipedia)](https://en.wikipedia.org/wiki/Functor) — maps between categories that preserve composition and identities.
