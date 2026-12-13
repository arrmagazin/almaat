---
title: "Common Structures"
description: "The standard algebras built on Structure — setoids, magmas, ringoids, and lattices."
keywords: [appendices, structures, algebra]
---
## Setoids

Pointed Unary System
: `Structure` with constants and one unary `Operation`.

> `zero := { * -> 0 }, unit := { * -> 1 }, inv := { 1 | * -> 0 | 1 }`

---

POSet
: partially ordered `Set`.

> `POSet <R> :: { D -> PartialOrder[R][D] }`

---

Setoid
: `Set` with Equivalence.

> `Setoid <R> :: { D -> Equivalence[R][D] }`

*NOTE*: `Setoid` and `POSet` differ by one law: Symmetric gives equivalence, Antisymmetric gives partial order.

## Magma and Descendants

Magma / Groupoid
: `Structure` with a single binary `Operation`.

> `Magma <O> :: { D -> O: D × D ⇒ D }`

---

Quasi-group
: `Magma` under the Latin square law.

> `Quasi-group <O> :: { D -> D ∈ Magma[O], LatinSquare[O][D] }`

---

Loop
: `Quasi-group` with identity.

> `Loop <O> :: { D -> D ∈ Quasi-group[O], Neutral[O][D] }`

---

Semi-group
: `associative` `Magma`.

> `Semi-group <O> :: { D -> D ∈ Magma[O], Associative[O][D] }`

*NOTE*: `Composition` is one: `combine { (a, b) -> a.b }`.

---

Semi-lattice
: idempotent and commutative `Semi-group`.

> `Semi-lattice <O> :: { D -> D ∈ Semi-group[O], Idempotent[O][D], Commutative[O][D] }`

---

Monoid
: `Semi-group` with an `Identity` on both sides.

> `Monoid <O> :: { D -> D ∈ Semi-group[O], Neutral[O][D] }`

---

Group
: `Monoid` with an `inverse` (LR-inverse).

> `Group <O> :: { D -> D ∈ Monoid[O], Inverse[O][D] }`

---

Abelian Group
: `Group` with commutative `sum`.

> `AbelianGroup <O> :: { D -> D ∈ Group[O], Commutative[O][D] }`

## Ringoid Structures

Ringoid
: `Set` with `add` and `multiply`, multiplication distributing over addition.

> `Ringoid <add, mul> :: { D -> Distributive[mul][add][D] }`

---

Semiring
: `Ringoid` that is also a `Monoid` under each `Operation`.

> `Semiring <add, mul> :: { D -> D ∈ Ringoid[add][mul], D ∈ Monoid[add], D ∈ Monoid[mul] }`

---

Near-ring
: `Set` whose `add` is a `Group` and whose `multiply` is a `Semi-group`, distributing on one side only.

> `Near-ring <add, mul> :: { D -> D ∈ Group[add], D ∈ Semi-group[mul], mul[(add[(a, b)], c)] = add[(mul[(a, c)], mul[(b, c)])] }`

---

Ring
: `Semiring` whose `add` is an `Abelian Group`.

> `Ring <add, mul> :: { D -> D ∈ Semiring[add][mul], D ∈ AbelianGroup[add] }`

---

Boolean Ring
: commutative `Ring` with idempotent multiplication.

> `BooleanRing <add, mul> :: { D -> D ∈ Ring[add][mul], Commutative[mul][D], Idempotent[mul][D] }`

---

Algebraic Field
: commutative `Ring` with a multiplicative `inverse` for every nonzero element.

> `AlgebraicField <add, mul> :: { D -> D ∈ Ring[add][mul], Commutative[mul][D], (a ∈ D ∧ ![a IS 0]) ⟹ |D ∩ { b -> (mul[(a, b)] IS 1)[b] }| > 0 }`

## Lattice Structures

Lattice
: `POSet` with `∧` (meet, infimum) and `∨` (join, supremum).

> `Lattice <meet, join> :: { D -> Commutative[meet][D], Commutative[join][D], Associative[meet][D], Associative[join][D], Absorption[meet][join][D] }`

---

Complete Lattice
: `Lattice` with arbitrary meets and joins.

> `CompleteLattice <meet, join> :: { D -> D ∈ Lattice[meet][join], K ⊆ D ⟹ (⋀[K] ∈ D ∧ ⋁[K] ∈ D) }`

---

Bounded Lattice
: `Lattice` with `1` (greatest, top) and `0` (least, bottom).

> `BoundedLattice <meet, join> :: { D -> D ∈ Lattice[meet][join], x ∈ D ⟹ 0 ≤ x ≤ 1 }`

---

Complemented Lattice
: `Bounded Lattice` with unary `⊥` complementation.

> `ComplementedLattice <meet, join, ⊥> :: { D -> D ∈ BoundedLattice[meet][join], join[(a, ⊥[a])] = 1, meet[(a, ⊥[a])] = 0 }`

---

Distributive Lattice
: `Lattice` where meet and join distribute over each other.

> `DistributiveLattice <meet, join> :: { D -> D ∈ Lattice[meet][join], Distributive[meet][join][D] }`

---

Boolean Algebra
: `Complemented Lattice` that is also a `Distributive Lattice`.

> `BooleanAlgebra <meet, join, ⊥> :: { D -> D ∈ ComplementedLattice[meet][join][⊥], D ∈ DistributiveLattice[meet][join] }`
