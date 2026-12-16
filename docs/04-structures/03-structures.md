---
title: "Structures"
description: "The Structure: a Set of Dependencies under a Law — Dependency, Key, Operation, the Laws that constrain them, and the algebras and data structures of computing built on them."
keywords: [structures]
---
Dependency *(Zavisimost)*
: any `Aton` that responds:

- to the `Slice` of a `Point` under (one `Mask` =: **`SourceMask`**)
- with the `Slice` of the *same* `Point` under (another `Mask` =: **`TargetMask`**), for *every* `Point` of the `Origin`.

> `"Dependency" :: <Origin, SourceMask, TargetMask> { p -> p ∈ Origin ⟹ Dependency[Slice[SourceMask][p]] == Slice[TargetMask][p] }`

*NOTE*: the `Origin` (see [Signatures](02-signatures.md#partials)) holds the `Dependency` only if the response is single-valued — `Points` sharing a `Slice` under `SourceMask` share it under `TargetMask` too.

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

## Algebras

The standard algebras built on `Structure`: each a `Set` under one or two `Operations` and the laws above.

### Magma and Descendants

Magma / Groupoid
: any `Structure` with a single binary `Operation`.

> `"Magma" :: <O: Magma ⨉ Magma ⇒ Magma>`

---

Quasi-group
: any `Magma` under the Latin square law.

> `"Quasi-group" :: <O> Quasi-group ∈ Magma[O] ; LatinSquare[O][Quasi-group]`

---

Loop
: any `Quasi-group` with identity.

> `"Loop" :: <O> Loop ∈ Quasi-group[O] ; Neutral[O][Loop]`

---

Semi-group
: any `associative` `Magma`.

> `"Semi-group" :: <O> Semi-group ∈ Magma[O] ; Associative[O][Semi-group]`

*NOTE*: `Composition` is one: `combine { (a, b) | * -> a.b | Z }`.

---

Semi-lattice
: any idempotent and commutative `Semi-group`.

> `"Semi-lattice" :: <O> Semi-lattice ∈ Semi-group[O] ; Idempotent[O][Semi-lattice] ; Commutative[O][Semi-lattice]`

---

Monoid
: any `Semi-group` with an `Identity` on both sides.

> `"Monoid" :: <O> Monoid ∈ Semi-group[O] ; Neutral[O][Monoid]`

---

Group
: any `Monoid` with an `inverse` (LR-inverse).

> `"Group" :: <O> Group ∈ Monoid[O] ; Invertible[O][Group]`

---

Abelian Group
: any `Group` with commutative `sum`.

> `"AbelianGroup" :: <O> AbelianGroup ∈ Group[O] ; Commutative[O][AbelianGroup]`

### Ringoids

Ringoid
: any `Set` with `add` and `multiply`, multiplication distributing over addition.

> `"Ringoid" :: <add, mul> Distributive[mul][add][Ringoid]`

---

Semiring
: any `Ringoid` that is also a `Monoid` under each `Operation`.

> `"Semiring" :: <add, mul> Semiring ∈ Ringoid[add][mul] ; Semiring ∈ Monoid[add] ; Semiring ∈ Monoid[mul]`

---

Near-ring
: any `Set` whose `add` is a `Group` and whose `multiply` is a `Semi-group`, distributing on one side only.

> `"Near-ring" :: <add, mul> { (a, b, c) | * -> Near-ring ∈ Group[add] ; Near-ring ∈ Semi-group[mul] ; mul[(add[(a, b)], c)] = add[(mul[(a, c)], mul[(b, c)])] | U }`

---

Ring
: any `Semiring` whose `add` is an `Abelian Group`.

> `"Ring" :: <add, mul> Ring ∈ Semiring[add][mul] ; Ring ∈ AbelianGroup[add]`

---

Boolean Ring
: any commutative `Ring` with idempotent multiplication.

> `"BooleanRing" :: <add, mul> BooleanRing ∈ Ring[add][mul] ; Commutative[mul][BooleanRing] ; Idempotent[mul][BooleanRing]`

---

Algebraic Field
: any commutative `Ring` with a multiplicative `inverse` for every nonzero element.

> `"AlgebraicField" :: <add, mul> { a -> AlgebraicField ∈ Ring[add][mul] ; Commutative[mul][AlgebraicField] ; (a ∈ AlgebraicField ∧ ![a IS 0]) ⟹ |AlgebraicField ∩ { b -> (mul[(a, b)] IS 1)[b] }| > 0 }`

### Lattices

Lattice
: any `Set` under a `PartialOrder`, with `∧` (meet, infimum) and `∨` (join, supremum).

> `"Lattice" :: <meet, join> Commutative[meet][Lattice] ; Commutative[join][Lattice] ; Associative[meet][Lattice] ; Associative[join][Lattice] ; Absorption[meet][join][Lattice]`

---

Complete Lattice
: any `Lattice` with arbitrary meets and joins.

> `"CompleteLattice" :: <meet, join> { K -> CompleteLattice ∈ Lattice[meet][join] ; K ⊆ CompleteLattice ⟹ (⋀[K] ∈ CompleteLattice ∧ ⋁[K] ∈ CompleteLattice) }`

---

Bounded Lattice
: any `Lattice` with `1` (greatest, top) and `0` (least, bottom).

> `"BoundedLattice" :: <meet, join> { x -> BoundedLattice ∈ Lattice[meet][join] ; x ∈ BoundedLattice ⟹ 0 ≤ x ≤ 1 }`

---

Complemented Lattice
: any `Bounded Lattice` with unary `⊥` complementation.

> `"ComplementedLattice" :: <meet, join, ⊥> { a -> ComplementedLattice ∈ BoundedLattice[meet][join] ; join[(a, ⊥[a])] = 1 ; meet[(a, ⊥[a])] = 0 }`

---

Distributive Lattice
: any `Lattice` where meet and join distribute over each other.

> `"DistributiveLattice" :: <meet, join> DistributiveLattice ∈ Lattice[meet][join] ; Distributive[meet][join][DistributiveLattice]`

---

Boolean Algebra
: any `Complemented Lattice` that is also a `Distributive Lattice`.

> `"BooleanAlgebra" :: <meet, join, ⊥> BooleanAlgebra ∈ ComplementedLattice[meet][join][⊥] ; BooleanAlgebra ∈ DistributiveLattice[meet][join]`

## Data Structures

The concrete data structures of computing, each an `Aton` already available from the earlier parts and narrowed by one constraint. Their carriers `Set`, `Graph`, `Path`, `Cycle` and `Tree` are not redefined here, an `Array` is a `List`, and a `Map` is a `Function Space`.

### Indexed

Linked List<X>
: any `Path` whose `Vertex` are `Elements` of a `Set`.

> `"LinkedList" :: <X> { V -> LinkedList ∈ Paths[COD[LinkedList]] ; Vertex[COD[LinkedList]] ⊆ X ; V ∈ Vertex[COD[LinkedList]] ⟹ |out[V]| ≤ 1 }`

*NOTE*: the same order as an `Array`, reached differently — the `Domain` is not an `Interval`, so an `Element` is found by walking `Pairs`. Length is not fixed in advance, which is what makes it the carrier of `Stack` and `Fifo`.

---

Stack
: any `Linked List` admitting insertion and removal at the same end.

> `"Stack" :: <X> { x -> Stack ∈ LinkedList[X] ; x ∈ X ⟹ Root[push[Stack][x]] IS x ; pop[Stack] IS Root[Stack] }`

*NOTE*: last in, first out. The single end makes the structure its own undo history — expression evaluation, backtracking, call frames.

---

Fifo
: any `Linked List` admitting insertion at one end and removal at the other.

> `"Fifo" :: <X> { x -> Fifo ∈ LinkedList[X] ; x ∈ X ⟹ Leaf[push[Fifo][x]] IS x ; pop[Fifo] IS Root[Fifo] }`

*NOTE*: first in, first out — arrival order is preserved, so the structure is fair. Task scheduling, event processing, waiting lists.

*NOTE*: named `Fifo`, not `Queue`: a `Queue` is an `Aton` over a `Ray`, an unbounded sequence, not a discipline of ends.

### Keyed

Hash Table
: `Map` reached by `Composition` with a `Scoring` `Aton` sending every `Key` into an `Interval`.

> `"HashTable" := <A: List[COD[A]], hash> (COD[hash] ⊆ DOM[A])[A.hash]`

*NOTE*: for `|DOM[hash]| > |DOM[A]|` the hash cannot be `Injective`, so distinct `Keys` land in one cell; the cell holds a `Linked List` of them. Cost stays near-constant while occupancy stays below `|DOM[A]|` — the carrier of database indexes, caches and dictionaries.

---

Bloom Filter
: any `Array` of bits marked by `n` distinct hash `Atons`, tested by their conjunction.

> `"add" :: <B, hash, x> { (i, j) | * -> B[j] IS U ⟹ add[j] IS U ; i ∈ DOM[hash] ⟹ add[hash[i][x]] IS U | U }`
>
> `"test" := <B> { x -> |Interval[n] ∖ { i -> (B[hash[i][x]] IS U)[i] }| < 1 }`

*NOTE*: every stored `Element` tests positive, and so may some others — a negative answer is certain, a positive one is not. It trades exactness for a size independent of the `Elements` stored: spell checkers, router tables, deduplication.

### Tree-shaped

Heap
: any `Tree` whose every `Vertex` precedes its children under a `Total Order`.

> `"Heap" :: { (C, V) | * -> Heap ∈ Tree ; C ∈ children[V] ⟹ V ≤ C | U }`

*NOTE*: the order binds parent to child only, never sibling to sibling — a `PartialOrder`, not a sorted `Array`. The extremum sits at the `Root` and costs nothing to read, which is the whole point: priority queues, selection, heapsort.

---

Balanced Tree<k>
: any `Tree` whose `Root`-to-`Leaf` `Paths` differ in length by at most `k`.

> `"BalancedTree" :: <k> { (P, P') | * -> BalancedTree ∈ Tree ; {P, P'} ⊆ Path[BalancedTree][{Root}][Leaf] ⟹ |DOM[P]| ≤ |DOM[P']| + k | U }`

*NOTE*: bounding `Path` length is what keeps descent logarithmic in the number of `Vertex`; an unbalanced `Tree` degenerates into a `Linked List`. The three structures below are three disciplines for maintaining that bound under insertion.

---

B-tree<m>
: any `Balanced 0 ∈ Tree` whose `Fan-Out` lies between `m/2` and `m`.

> `"BTree" :: <m> { V -> BTree ∈ BalancedTree[0] ; V ∈ Vertex[BTree] ∖ {Root} ⟹ m/2 ≤ |out[V]| ≤ m }`

*NOTE*: all `Leaves` sit at one depth, and a wide `Vertex` is sized to one disk block, so height falls logarithmically, base `m`, and each level costs a single read. The carrier of on-disk indexes and filesystems.

---

AVL Tree
: any `Balanced 1 ∈ Tree` with binary `Fan-Out`, measured on subtree height.

> `"AVL" :: { V -> AVL ∈ Tree ; V ∈ Vertex[AVL] ⟹ (|out[V]| ≤ 2 ∧ height[left[V]] ≤ height[right[V]] + 1 ∧ height[right[V]] ≤ height[left[V]] + 1) }`

*NOTE*: the tightest common bound, restored by rotation after each insertion — fast to search, costlier to write.

---

Red-Black Tree
: any binary `Tree` two-colored so that every `Root`-to-`Leaf` `Path` carries equally many black `Vertex`, and no red `Vertex` has a red parent.

> `"RB" :: { (P, P', V) | * -> RB ∈ Tree ; color: Vertex[RB] ⇒ {red, black} ; {P, P'} ⊆ Path[RB][{Root}][Leaf] ⟹ |black[P]| IS |black[P']| ; ![color[V] IS red ∧ color[parent[V]] IS red] | U }`

*NOTE*: the two rules bound the longest `Path` at twice the shortest — weaker balance than an `AVL Tree`, bought with fewer rotations per write. The usual choice for in-memory ordered `Maps`.

---

Segment Tree<S, op>
: any `Tree` whose `Vertex` are `Ranges` — the `Root` the whole `Range`, each `Vertex` the `Union` of its children's — carrying `op` folded over its own `Range`.

> `"SegmentTree" :: <S, op> { V -> SegmentTree ∈ Tree ; Root = Range[0][|DOM[S]|] ; V ∈ Vertex[SegmentTree] ⟹ (V IS ⋃[children[V]] ∧ value[V] IS op[S.V]) }`

*NOTE*: any `Range` decomposes into logarithmically many such `Vertex`, so a range query is a partial fold rather than a scan, and a point update repairs one `Path`. Range minimum, sum, and similar queries.

---

Fenwick Tree
: `Array` whose cell `i` holds the `Add`-fold of the `Range` ending at `i` whose length is the lowest set bit of `i`.

> `"Fenwick" := <S> { i -> Σj ∈ Range[i − lowbit[i]][i]: S[j] }`

*NOTE*: the `Tree` is implied by the binary digits of the index and stores no `Pairs` at all — descent is bit arithmetic on `i`. Half the space of a `Segment Tree`, at the cost of supporting only invertible `Operations`: prefix sums, running counts.

---

K-Tree<Signature>
: any `Tree` over a `Signature` in which each level splits its `Points` on one `Axis`, cycling through the `Axes`.

> `"KTree" :: <Signature> { d -> KTree ∈ Tree ; d ∈ DOM[Signature] ⟹ split[level[d]] IS Axis[d] ; d ∈ Numerals ⟹ split[level[d + |DOM[Signature]|]] IS split[level[d]] }`

*NOTE*: each `Vertex` owns a region of the `Signature`, so a search prunes whole subtrees whose region lies farther than the best candidate found. Nearest-neighbor and range search in image processing and computer graphics.
