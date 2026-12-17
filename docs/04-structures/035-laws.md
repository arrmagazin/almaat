---
title: "Laws"
description: "The laws an Operation or a relation obeys on its Set, from Neutral to Jacobi, and the Equivalence and PartialOrder they make."
keywords: [structures, laws]
---

A law on an `Operation` and its `Set` is a `Predicate` that holds when its formula holds for every choice of `Elements`. A law `L` takes the `Operation` and its `Set` in turn: `L[O][S]`.

*NOTE*: in the laws below `O` is the `Operation` (or relation) a law constrains and `P` a second one; `O[(a, b)]` is the response to the `Tuple` `(a, b)`, and a free `a`, `b` or `c` ranges over `S`. A name of two words is written as one (`PartialOrder`, `AbelianGroup`).

---

Neutral
: some element `e` leaves every operand unchanged, from both sides.

```aton
"Neutral" := <O, S> ∃e ∈ S: ∀a ∈ S: O[(e, a)] == a ; O[(a, e)] == a
```

---

Invertible
: every element is undoable.

```aton
"Invertible" := <O, S, e> ∀a ∈ S: ∃b ∈ S: O[(a, b)] == e ; O[(b, a)] == e
```

*NOTE*: it requires `Neutral`: `e` is the element `Neutral` finds.

---

Idempotent
: repeating an operand has no effect.

```aton
"Idempotent" := <O, S> O[(a, a)] == a
```

---

Reflexive
: a relation relates every element to itself.

```aton
"Reflexive" := <O, S> a ∈ S ⟹ O[(a, a)]
```

---

Symmetric
: a relation relates `b` to `a` whenever it relates `a` to `b`.

```aton
"Symmetric" := <O, S> {a, b} ⊆ S ⟹ (O[(a, b)] ⟹ O[(b, a)])
```

*NOTE*: with `Reflexive` and `Transitive`, it defines an `Equivalence`.

---

Antisymmetric
: a relation relates two elements both ways only when they are the same.

```aton
"Antisymmetric" := <O, S> ({a, b} ⊆ S ∧ O[(a, b)] ∧ O[(b, a)]) ⟹ a == b
```

*NOTE*: it distinguishes orders from equivalences.

---

Transitive
: a relation chains: relating `a` to `b` and `b` to `c`, it relates `a` to `c`.

```aton
"Transitive" := <O, S> ({a, b, c} ⊆ S ∧ O[(a, b)] ∧ O[(b, c)]) ⟹ O[(a, c)]
```

---

Equivalence
: a relation that is `Reflexive`, `Symmetric` and `Transitive`.

```aton
"Equivalence" := <O, S> Reflexive[O][S] ; Symmetric[O][S] ; Transitive[O][S]
```

*NOTE*: it partitions `S` into classes of interchangeable elements.

*REF*: (abstract algebra) setoid, a `Set` under an `Equivalence`.

---

PartialOrder
: a relation that is `Reflexive`, `Antisymmetric` and `Transitive`.

```aton
"PartialOrder" := <O, S> Reflexive[O][S] ; Antisymmetric[O][S] ; Transitive[O][S]
```

*NOTE*: it orders `S` without requiring every pair to be comparable.

*NOTE*: it differs from `Equivalence` by one law: `Antisymmetric` in place of `Symmetric`.

*REF*: (order theory) poset, a `Set` under a `PartialOrder`.

---

Associative
: the order of grouping is irrelevant.

```aton
"Associative" := <O, S> O[(O[(a, b)], c)] == O[(a, O[(b, c)])]
```

---

Commutative
: the order of operands is irrelevant.

```aton
"Commutative" := <O, S> O[(a, b)] == O[(b, a)]
```

---

Distributive
: `O` distributes over a second `Operation` `P`.

```aton
"Distributive" := <O, P, S> O[(a, P[(b, c)])] == P[(O[(a, b)], O[(a, c)])]
```

---

Absorption
: `O` and `P` absorb each other.

```aton
"Absorption" := <O, P, S> O[(a, P[(a, b)])] == a ; P[(a, O[(a, b)])] == a
```

*NOTE*: it couples two operations in a `Lattice`.

---

LatinSquare
: every `b` has a unique left and a unique right solution under each `a`.

```aton
"LatinSquare" := <O, S> {a, b} ⊆ S ⟹ (|S ∩ { x -> (O[(a, x)] == b)[x] }| == 1
  ∧ |S ∩ { y -> (O[(y, a)] == b)[y] }| == 1)
```

*NOTE*: it defines a `Quasi-group`.

*REF*: (combinatorics) Latin square: the `Operation` table of a finite `Quasi-group`.

---

Jacobi
: a weakened associativity used in Lie algebras.

```aton
"Jacobi" := <O, S> O[(a, O[(b, c)])] + O[(b, O[(c, a)])] + O[(c, O[(a, b)])] == 0
```

*NOTE*: it also reads the addition `+` and the zero `0` of `S` itself, a second `Operation` that `S` carries beside `O`.
