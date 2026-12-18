---
title: "Algebras"
description: "The standard algebras built on Structure: magmas and their descendants, ringoids, and lattices."
keywords: [structures, algebra]
---

The standard algebras built on `Structure`: each a `Set` under one or two `Operations` and the [laws](035-laws.md) they obey.

## Magma and Descendants

Magma / Groupoid
: any `Structure` with a single binary `Operation`.

```aton
"Magma" :: <O> O: Magma ⨉ Magma ⇒ Magma
```

---

Quasi-group
: any `Magma` under the Latin square law.

```aton
"Quasi-group" :: <O> Quasi-group ∈ Magma[O] ; LatinSquare[O][Quasi-group]
```

---

Loop
: any `Quasi-group` with identity.

```aton
"Loop" :: <O> Loop ∈ Quasi-group[O] ; Neutral[O][Loop]
```

---

Semi-group
: any `associative` `Magma`.

```aton
"Semi-group" :: <O> Semi-group ∈ Magma[O] ; Associative[O][Semi-group]
```

*NOTE*: `Composition` is one: `combine { (a, b) ➔ a.b | * ➔ Z }`.

---

Semi-lattice
: any idempotent and commutative `Semi-group`.

```aton
"Semi-lattice" :: <O> Semi-lattice ∈ Semi-group[O] ; Idempotent[O][Semi-lattice] ; Commutative[O][Semi-lattice]
```

---

Monoid
: any `Semi-group` with an `Identity` on both sides.

```aton
"Monoid" :: <O> Monoid ∈ Semi-group[O] ; Neutral[O][Monoid]
```

---

Group
: any `Monoid` with an `inverse` (LR-inverse).

```aton
"Group" :: <O> Group ∈ Monoid[O] ; Invertible[O][Group]
```

---

Abelian Group
: any `Group` with commutative `sum`.

```aton
"AbelianGroup" :: <O> AbelianGroup ∈ Group[O] ; Commutative[O][AbelianGroup]
```

## Ringoids

Ringoid
: any `Set` with `add` and `multiply`, multiplication distributing over addition.

```aton
"Ringoid" :: <add, mul> Distributive[mul][add][Ringoid]
```

---

Semiring
: any `Ringoid` that is also a `Monoid` under each `Operation`.

```aton
"Semiring" :: <add, mul> Semiring ∈ Ringoid[add][mul] ; Semiring ∈ Monoid[add] ; Semiring ∈ Monoid[mul]
```

---

Near-ring
: any `Set` whose `add` is a `Group` and whose `multiply` is a `Semi-group`, distributing on one side only.

```aton
"Near-ring" :: <add, mul> Near-ring ∈ Ringoid[add][mul] ; Near-ring ∈ Group[add] ; Near-ring ∈ Semi-group[mul]
```

---

Ring
: any `Semiring` whose `add` is an `Abelian Group`.

```aton
"Ring" :: <add, mul> Ring ∈ Semiring[add][mul] ; Ring ∈ AbelianGroup[add]
```

---

Boolean Ring
: any commutative `Ring` with idempotent multiplication.

```aton
"BooleanRing" :: <add, mul> BooleanRing ∈ Ring[add][mul] ; Commutative[mul][BooleanRing] ; Idempotent[mul][BooleanRing]
```

---

Algebraic Field
: any commutative `Ring` with a multiplicative `inverse` for every nonzero element.

```aton
"AlgebraicField" :: <add, mul> AlgebraicField ∈ Ring[add][mul] ; AlgebraicField ∖ @[0] ∈ AbelianGroup[mul]
```

## Lattices

Lattice
: any `Set` under a `PartialOrder`, with `∧` (meet, infimum) and `∨` (join, supremum).

```aton
"Lattice" :: <meet, join> Lattice ∈ Semi-lattice[meet] ; Lattice ∈ Semi-lattice[join] ; Absorption[meet][join][Lattice]
```

---

Complete Lattice
: any `Lattice` with arbitrary meets and joins.

```aton
"CompleteLattice" :: <meet, join> CompleteLattice ∈ Lattice[meet][join] ; ∀K ∈ PowerSet[CompleteLattice]: {⋀[K], ⋁[K]} ⊆ CompleteLattice
```

---

Bounded Lattice
: any `Lattice` with `1` (greatest, top) and `0` (least, bottom).

```aton
"BoundedLattice" :: <meet, join> BoundedLattice ∈ Lattice[meet][join] ; ∀x ∈ BoundedLattice: 0 ≤ x ≤ 1
```

---

Complemented Lattice
: any `Bounded Lattice` with a unary complement `compl`.

```aton
"ComplementedLattice" :: <meet, join, compl> ComplementedLattice ∈ BoundedLattice[meet][join] ; ∀a ∈ ComplementedLattice: join[(a, compl[a])] = 1 ; meet[(a, compl[a])] = 0
```

---

Distributive Lattice
: any `Lattice` where meet and join distribute over each other.

```aton
"DistributiveLattice" :: <meet, join> DistributiveLattice ∈ Lattice[meet][join] ; Distributive[meet][join][DistributiveLattice]
```

---

Boolean Algebra
: any `Complemented Lattice` that is also a `Distributive Lattice`.

```aton
"BooleanAlgebra" :: <meet, join, compl> BooleanAlgebra ∈ ComplementedLattice[meet][join][compl] ; BooleanAlgebra ∈ DistributiveLattice[meet][join]
```
