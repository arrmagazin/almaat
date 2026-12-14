---
title: "Structures"
description: "The Structure: a Set of Dependencies under a Law — Dependency, Key, Operation, and the Laws that constrain them."
keywords: [math, structures]
---
Dependency *(Zavisimost)*
: `Aton` that responds

- to the `Slice` of a `Point` under (one `Mask` =: **`SourceMask`**)
- with the `Slice` of the *same* `Point` under (another `Mask` =: **`TargetMask`**), for *every* `Point` of the `Origin`.

> `Dependency <Origin, SourceMask, TargetMask> :: { p -> p ∈ Origin ⟹ Dependency[p.SourceMask] IS p.TargetMask }`

*NOTE*: the `Origin` (see [Spaces](09-spaces.md#partials)) holds the `Dependency` only if the response is single-valued — `Points` sharing a `Slice` under `SourceMask` share it under `TargetMask` too.

---

KeyMask *(Zrez Kliuchow\*)*
: `Mask` whose `Slice` responds *back* with its own `Point`, for *every* `Point` of the `Origin`.

> `KeyMask <Origin> :: |{ D -> (|Origin ∖ { p -> (D[p.KeyMask] IS p)[p] }| < 1)[D] }| > 0`

*NOTE*: equivalently, `D ∈ Dependency[Origin][M][Id]` holds for some `D` — the `Slice` determines the whole `Point`. Hence the `Mask` is `Bijective` from the `Origin` onto its `View`: distinct `Points` never share a `Slice`.

---

Key *(Kluq)*
: `Slice` of a `Point` under a `KeyMask`.

> `Key <M,Origin,p> := p.M, M ∈ KeyMask[Origin], p ∈ Origin`

*NOTE*: a `Key` identifies its `Point` — no two `Points` of the `Origin` carry the same `Key`, and the `View` under a `KeyMask` is the `Set` of all `Keys` of the `Origin`.

---

Operation *(Aperacya)*
: `Dependency` *from* `S×ⁿ` *into* `S`.

> `Operation <S, n> :: Operation: ((i < n) ⇒ S) ⇒ S`

| Term | Arity | Signature | Examples |
| --- | --- | --- | --- |
| **Constant** | `0-ary` | `O ∈ Operation[S][0]` | `unit { Z | * -> 1 | Z }`, `zero { Z | * -> 0 | Z }` |
| **Unary** | `1-ary` | `O: S ⇒ S` | `inc { a -> (a ∈ S)[a + 1] }`, `neg { a -> (a ∈ S)[0 − a] }`, `inv { a -> (a ∈ S)[1 / a] }`, `⊥ { a -> ![a] }` |
| **Binary** | `2-ary` | `O: S × S ⇒ S` | `add { (a, b) -> ({a, b} ⊆ S)[a + b] }`, `mul { (a, b) -> ({a, b} ⊆ S)[a · b] }`, `∧`, `∨` |
| **n-ary** | `n-ary` | `O ∈ Operation[S][n]` | `combine` over a `Tuple` of `n` operands |

---

A law on an `Operation` and its `Set` is a `Predicate` that holds when its formula holds for every choice of `Elements`. A law `L` is written `L[O][S]` for `L[(O, S)]`.

*NOTE*: in the table `O` is the `Operation` (or relation) a law constrains and `P` a second one; `O[(a, b)]` is the response to the `Tuple` `(a, b)`, and a free `a`, `b` or `c` ranges over `S`. `Jacobi` also reads the addition `+` and the zero `0` of `S` itself, a second `Operation` that `S` carries beside `O`. A row's name, as a family over its `Operations` and the `Set` `S` (`Associative[O][S]`, `Distributive[O][P][S]`), states its formula; a name of two words is written as one (`PartialOrder`, `AbelianGroup`).

| Law | Formula | Notes |
| --- | --- | --- |
| **Neutral** | `\|S ∩ { e -> (\|S ∖ { a -> (O[(e, a)] IS a ∧ O[(a, e)] IS a)[a] }\| < 1)[e] }\| > 0` | Some element `e` leaves every operand unchanged, from both sides |
| **Inverse** | `a ∈ S ⟹ \|S ∩ { b -> (O[(a, b)] IS e ∧ O[(b, a)] IS e)[b] }\| > 0` | Every element is undoable; requires `Neutral` |
| **Idempotent** | `O[(a, a)] = a` | Repeating an operand has no effect |
| **Reflexive** | `a ∈ S ⟹ O[(a, a)]` | For relations: every element relates to itself |
| **Symmetric** | `{a, b} ⊆ S ⟹ (O[(a, b)] ⟹ O[(b, a)])` | For relations; with reflexivity and transitivity, defines an equivalence |
| **Antisymmetric** | `({a, b} ⊆ S ∧ O[(a, b)] ∧ O[(b, a)]) ⟹ a IS b` | Distinguishes orders from equivalences |
| **Transitive** | `({a, b, c} ⊆ S ∧ O[(a, b)] ∧ O[(b, c)]) ⟹ O[(a, c)]` | Chains relate |
| **Equivalence** | `Reflexive[O][S], Symmetric[O][S], Transitive[O][S]` | Partitions `S` into classes of interchangeable elements; defines a setoid |
| **Partial order** | `Reflexive[O][S], Antisymmetric[O][S], Transitive[O][S]` | Orders `S` without requiring every pair to be comparable; defines a poset |
| **Associative** | `O[(O[(a, b)], c)] = O[(a, O[(b, c)])]` | Order of grouping is irrelevant |
| **Commutative** | `O[(a, b)] = O[(b, a)]` | Order of operands is irrelevant |
| **Distributive** | `O[(a, P[(b, c)])] = P[(O[(a, b)], O[(a, c)])]` | One operation distributes over another |
| **Absorption** | `O[(a, P[(a, b)])] = a, P[(a, O[(a, b)])] = a` | Couples two operations in a lattice |
| **Latin square** | `{a, b} ⊆ S ⟹ (\|S ∩ { x -> (O[(a, x)] IS b)[x] }\| IS 1 ∧ \|S ∩ { y -> (O[(y, a)] IS b)[y] }\| IS 1)` | Unique left- and right-solutions; defines a quasigroup |
| **Jacobi** | `O[(a, O[(b, c)])] + O[(b, O[(c, a)])] + O[(c, O[(a, b)])] = 0` | A weakened associativity used in Lie algebras |

---

Structure *(Stroj)*
: `Set` of `Dependencies` under a law `L`.

> `Structure <L> :: L[Structure] IS U`

## SEE ALSO

- [Common Structures](_references/06-common-structures.md) — the standard algebras built on Structure: setoids, magmas, ringoids, and lattices.
