---
title: "Common Structures"
description: "The standard algebras built on Structure — setoids, magmas, ringoids, and lattices."
keywords: [appendices, structures, algebra]
---
## Setoids

Pointed Unary System
: `Structure` with constants and one unary `Operation`.

> `"zero" := { * -> 0 }`

> `"unit" := { * -> 1 }`

> `"inv" := { (1) | * -> 0 | 1 }`

---

POSet
: partially ordered `Set`.

> `"POSet" :: <R> PartialOrder[R][POSet]`

---

Setoid
: `Set` with Equivalence.

> `"Setoid" :: <R> Equivalence[R][Setoid]`

*NOTE*: `Setoid` and `POSet` differ by one law: Symmetric gives equivalence, Antisymmetric gives partial order.

## Magma and Descendants

Magma / Groupoid
: `Structure` with a single binary `Operation`.

> `"Magma" :: <O> O: Magma ⨉ Magma ⇒ Magma`

---

Quasi-group
: `Magma` under the Latin square law.

> `"Quasi-group" :: <O> Quasi-group ∈ Magma[O] ; LatinSquare[O][Quasi-group]`

---

Loop
: `Quasi-group` with identity.

> `"Loop" :: <O> Loop ∈ Quasi-group[O] ; Neutral[O][Loop]`

---

Semi-group
: `associative` `Magma`.

> `"Semi-group" :: <O> Semi-group ∈ Magma[O] ; Associative[O][Semi-group]`

*NOTE*: `Composition` is one: `combine { (a, b) | * -> a.b | Z }`.

---

Semi-lattice
: idempotent and commutative `Semi-group`.

> `"Semi-lattice" :: <O> Semi-lattice ∈ Semi-group[O] ; Idempotent[O][Semi-lattice] ; Commutative[O][Semi-lattice]`

---

Monoid
: `Semi-group` with an `Identity` on both sides.

> `"Monoid" :: <O> Monoid ∈ Semi-group[O] ; Neutral[O][Monoid]`

---

Group
: `Monoid` with an `inverse` (LR-inverse).

> `"Group" :: <O> Group ∈ Monoid[O] ; Invertible[O][Group]`

---

Abelian Group
: `Group` with commutative `sum`.

> `"AbelianGroup" :: <O> AbelianGroup ∈ Group[O] ; Commutative[O][AbelianGroup]`

## Ringoid Structures

Ringoid
: `Set` with `add` and `multiply`, multiplication distributing over addition.

> `"Ringoid" :: <add, mul> Distributive[mul][add][Ringoid]`

---

Semiring
: `Ringoid` that is also a `Monoid` under each `Operation`.

> `"Semiring" :: <add, mul> Semiring ∈ Ringoid[add][mul] ; Semiring ∈ Monoid[add] ; Semiring ∈ Monoid[mul]`

---

Near-ring
: `Set` whose `add` is a `Group` and whose `multiply` is a `Semi-group`, distributing on one side only.

> `"Near-ring" :: <add, mul> { (a, b, c) | * -> Near-ring ∈ Group[add] ; Near-ring ∈ Semi-group[mul] ; mul[(add[(a, b)], c)] = add[(mul[(a, c)], mul[(b, c)])] | U }`

---

Ring
: `Semiring` whose `add` is an `Abelian Group`.

> `"Ring" :: <add, mul> Ring ∈ Semiring[add][mul] ; Ring ∈ AbelianGroup[add]`

---

Boolean Ring
: commutative `Ring` with idempotent multiplication.

> `"BooleanRing" :: <add, mul> BooleanRing ∈ Ring[add][mul] ; Commutative[mul][BooleanRing] ; Idempotent[mul][BooleanRing]`

---

Algebraic Field
: commutative `Ring` with a multiplicative `inverse` for every nonzero element.

> `"AlgebraicField" :: <add, mul> { a -> AlgebraicField ∈ Ring[add][mul] ; Commutative[mul][AlgebraicField] ; (a ∈ AlgebraicField ∧ ![a IS 0]) ⟹ |AlgebraicField ∩ { b -> (mul[(a, b)] IS 1)[b] }| > 0 }`

## Lattice Structures

Lattice
: `POSet` with `∧` (meet, infimum) and `∨` (join, supremum).

> `"Lattice" :: <meet, join> Commutative[meet][Lattice] ; Commutative[join][Lattice] ; Associative[meet][Lattice] ; Associative[join][Lattice] ; Absorption[meet][join][Lattice]`

---

Complete Lattice
: `Lattice` with arbitrary meets and joins.

> `"CompleteLattice" :: <meet, join> { K -> CompleteLattice ∈ Lattice[meet][join] ; K ⊆ CompleteLattice ⟹ (⋀[K] ∈ CompleteLattice ∧ ⋁[K] ∈ CompleteLattice) }`

---

Bounded Lattice
: `Lattice` with `1` (greatest, top) and `0` (least, bottom).

> `"BoundedLattice" :: <meet, join> { x -> BoundedLattice ∈ Lattice[meet][join] ; x ∈ BoundedLattice ⟹ 0 ≤ x ≤ 1 }`

---

Complemented Lattice
: `Bounded Lattice` with unary `⊥` complementation.

> `"ComplementedLattice" :: <meet, join, ⊥> { a -> ComplementedLattice ∈ BoundedLattice[meet][join] ; join[(a, ⊥[a])] = 1 ; meet[(a, ⊥[a])] = 0 }`

---

Distributive Lattice
: `Lattice` where meet and join distribute over each other.

> `"DistributiveLattice" :: <meet, join> DistributiveLattice ∈ Lattice[meet][join] ; Distributive[meet][join][DistributiveLattice]`

---

Boolean Algebra
: `Complemented Lattice` that is also a `Distributive Lattice`.

> `"BooleanAlgebra" :: <meet, join, ⊥> BooleanAlgebra ∈ ComplementedLattice[meet][join][⊥] ; BooleanAlgebra ∈ DistributiveLattice[meet][join]`
