---
title: "Structures"
description: "The Structure: a Set of Dependencies under a Law — Dependency, Key, Operation, and the Laws that constrain them."
keywords: [structures]
---
Dependency *(Zavisimost)*
: any `Aton` that responds:

- to the `Slice` of a `Point` under (one `Mask` =: **`SourceMask`**)
- with the `Slice` of the *same* `Point` under (another `Mask` =: **`TargetMask`**), for *every* `Point` of the `Origin`.

> `"Dependency" :: <Origin, SourceMask, TargetMask> { p -> p ∈ Origin ⟹ Dependency[Slice[SourceMask][p]] == Slice[TargetMask][p] }`

*NOTE*: the `Origin` (see [Signatures](020-signatures.md#partials)) holds the `Dependency` only if the response is single-valued — `Points` sharing a `Slice` under `SourceMask` share it under `TargetMask` too.

---

KeyMask *(Zrez Kliuchow\*)*
: any `Mask` whose `Slice` responds *back* with its own `Point`, for *every* `Point` of the `Origin`.

> `"KeyMask" :: <Origin> Slice[KeyMask].Origin ∈ Injective`

*NOTE*: the `Slice` determines the whole `Point`, so `Slice[KeyMask].Origin` is `Bijective` from the `Origin` onto its `View`: distinct `Points` never share a `Slice`.

---

Key *(Kluq)*
: `Slice` of a `Point` under a `KeyMask`.

> `"Key" := <M: KeyMask[Origin], Origin, p: Origin> Slice[M][p]`

*NOTE*: a `Key` identifies its `Point` — no two `Points` of the `Origin` carry the same `Key`, and the `View` under a `KeyMask` is the `Set` of all `Keys` of the `Origin`.

---

Operation *(Aperacya)*
: any `Dependency` *from* an `EndoVolume` of `S` *into* `S`.

> `"Operation" :: <S, n> Operation: EndoVolume[S][n] ⇒ S`

---

Constant
: any `0-ary` `Operation`: it takes no operand.

> `"Constant" :: <S> Constant ∈ Operation[S][0]`

*NOTE*: `unit { Z | * -> 1 | Z }` and `zero { Z | * -> 0 | Z }` are two.

---

Unary
: any `1-ary` `Operation`: it takes one operand.

> `"Unary" :: <S> Unary: S ⇒ S`

*NOTE*: `inc { a -> (a ∈ S)[a + 1] }`, `neg { a -> (a ∈ S)[0 − a] }`, `inv { a -> (a ∈ S)[1 / a] }` and `⊥ { a -> ![a] }` are four.

*REF*: pointed unary system (universal algebra): a `Structure` with `Constants` and one `Unary` `Operation`.

---

Binary
: any `2-ary` `Operation`: it takes two operands.

> `"Binary" :: <S> Binary: S ⨉ S ⇒ S`

*NOTE*: `add { (a, b) | * -> ({a, b} ⊆ S)[a + b] | Z }`, `mul { (a, b) | * -> ({a, b} ⊆ S)[a × b] | Z }`, `∧` and `∨` are four.

---

n-ary
: any `Operation`, of any arity `n`: it takes a `Tuple` of `n` operands.

> `"n-ary" := Operation`

*NOTE*: `Constant`, `Unary` and `Binary` are its cases `0`, `1` and `2`. The sum `{ t -> Σi ∈ DOM[t]: t[i] }` on `Numerals` is one for every `n`.

---

A law on an `Operation` and its `Set` is a `Predicate` that holds when its formula holds for every choice of `Elements`. A law `L` takes the `Operation` and its `Set` in turn: `L[O][S]`.

*NOTE*: in the laws below `O` is the `Operation` (or relation) a law constrains and `P` a second one; `O[(a, b)]` is the response to the `Tuple` `(a, b)`, and a free `a`, `b` or `c` ranges over `S`. A name of two words is written as one (`PartialOrder`, `AbelianGroup`).

---

Neutral
: some element `e` leaves every operand unchanged, from both sides.

> `"Neutral" := <O, S> |S ∩ { e -> (S ⊆ { a -> (O[(e, a)] == a ; O[(a, e)] == a)[a] })[e] }| > 0`

---

Invertible
: every element is undoable.

> `"Invertible" := <O, S, e> a ∈ S ⟹ |S ∩ { b -> (O[(a, b)] == e ; O[(b, a)] == e)[b] }| > 0`

*NOTE*: it requires `Neutral`: `e` is the element `Neutral` finds.

---

Idempotent
: repeating an operand has no effect.

> `"Idempotent" := <O, S> O[(a, a)] == a`

---

Reflexive
: a relation relates every element to itself.

> `"Reflexive" := <O, S> a ∈ S ⟹ O[(a, a)]`

---

Symmetric
: a relation relates `b` to `a` whenever it relates `a` to `b`.

> `"Symmetric" := <O, S> {a, b} ⊆ S ⟹ (O[(a, b)] ⟹ O[(b, a)])`

*NOTE*: with `Reflexive` and `Transitive`, it defines an `Equivalence`.

---

Antisymmetric
: a relation relates two elements both ways only when they are the same.

> `"Antisymmetric" := <O, S> ({a, b} ⊆ S ∧ O[(a, b)] ∧ O[(b, a)]) ⟹ a == b`

*NOTE*: it distinguishes orders from equivalences.

---

Transitive
: a relation chains: relating `a` to `b` and `b` to `c`, it relates `a` to `c`.

> `"Transitive" := <O, S> ({a, b, c} ⊆ S ∧ O[(a, b)] ∧ O[(b, c)]) ⟹ O[(a, c)]`

---

Equivalence
: a relation that is `Reflexive`, `Symmetric` and `Transitive`.

> `"Equivalence" := <O, S> Reflexive[O][S] ; Symmetric[O][S] ; Transitive[O][S]`

*NOTE*: it partitions `S` into classes of interchangeable elements.

*REF*: setoid (abstract algebra), a `Set` under an `Equivalence`.

---

PartialOrder
: a relation that is `Reflexive`, `Antisymmetric` and `Transitive`.

> `"PartialOrder" := <O, S> Reflexive[O][S] ; Antisymmetric[O][S] ; Transitive[O][S]`

*NOTE*: it orders `S` without requiring every pair to be comparable.

*NOTE*: it differs from `Equivalence` by one law: `Antisymmetric` in place of `Symmetric`.

*REF*: poset (order theory), a `Set` under a `PartialOrder`.

---

Associative
: the order of grouping is irrelevant.

> `"Associative" := <O, S> O[(O[(a, b)], c)] == O[(a, O[(b, c)])]`

---

Commutative
: the order of operands is irrelevant.

> `"Commutative" := <O, S> O[(a, b)] == O[(b, a)]`

---

Distributive
: `O` distributes over a second `Operation` `P`.

> `"Distributive" := <O, P, S> O[(a, P[(b, c)])] == P[(O[(a, b)], O[(a, c)])]`

---

Absorption
: `O` and `P` absorb each other.

> `"Absorption" := <O, P, S> O[(a, P[(a, b)])] == a ; P[(a, O[(a, b)])] == a`

*NOTE*: it couples two operations in a `Lattice`.

---

LatinSquare
: every `b` has a unique left and a unique right solution under each `a`.

> `"LatinSquare" := <O, S> {a, b} ⊆ S ⟹ (|S ∩ { x -> (O[(a, x)] == b)[x] }| == 1 ∧ |S ∩ { y -> (O[(y, a)] == b)[y] }| == 1)`

*NOTE*: it defines a `Quasi-group`.

*REF*: Latin square (combinatorics): the `Operation` table of a finite `Quasi-group`.

---

Jacobi
: a weakened associativity used in Lie algebras.

> `"Jacobi" := <O, S> O[(a, O[(b, c)])] + O[(b, O[(c, a)])] + O[(c, O[(a, b)])] == 0`

*NOTE*: it also reads the addition `+` and the zero `0` of `S` itself, a second `Operation` that `S` carries beside `O`.

---

Structure *(Stroj)*
: any `Set` of `Dependencies` under a law `L`.

> `"Structure" :: <L> L[Structure]`
