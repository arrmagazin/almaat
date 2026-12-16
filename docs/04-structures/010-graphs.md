---
title: "Graph"
description: "Mesh as a Set of Pairs and Graph as a Mesh apart from its Vertex, the Vertex types classified by in/out connectivity, the Path and Tree built on them, what makes a Graph connected, and the Category, Functor and Natural Transformation recovered from Composition."
keywords: [structures, graphs, categories]
---
## Definitions

Pair
: any `Tuple` of two `valent` `Atons`.

> `"Pair" := Tuple[2][U]`

*DEF*: the first part of a `Pair` *called* **`Subject`**, and the second **`Object`**.

---

Mesh *(Klubok)*
: any `Set` of `Pairs`.

> `"Mesh" :: Mesh ⊆ Pair`

## Vertexes

Vertex *(Styk)*
: one of `Arg` or `Spond` of `Pairs` of `Mesh`.

> `"Vertex" := <G> ⋃[COD[{ a -> {a[0], a[1]} }.G]]`

*NOTE*: a `Category` `C` read as the `Mesh` of its members' `(DOM[A], COD[A])` has `Obj[C]` for its `Vertex`.

*REF*: object (category theory), as a `Vertex` of a `Category`.

A `Vertex` is classified by how many `Pairs` enter and leave it.

Ingoing
: the `Pairs` of a `Graph` whose `Object` is a given `Vertex`.

> `"Ingoing" := <G,v> G ∩ { a -> (v == a[1])[a] }`

---

Outgoing
: the `Pairs` of a `Graph` whose `Subject` is a given `Vertex`.

> `"Outgoing" := <G,v> G ∩ { a -> (v == a[0])[a] }`

---

Root
: `Vertex` that no `Pair` enters.

> `"Root" := <G> { v -> (v ∈ Vertex[G] ; Ingoing[G][v] == Z)[v] }`

---

Leaf
: `Vertex` that no `Pair` leaves.

> `"Leaf" := <G> { v -> (v ∈ Vertex[G] ; Outgoing[G][v] == Z)[v] }`

---

Relay
: `Vertex` with one `Pair` in and one out.

> `"Relay" := <G> { v -> (v ∈ Vertex[G] ; |Ingoing[G][v]| == 1 ; |Outgoing[G][v]| == 1)[v] }`

---

Fan-Out
: `Vertex` with one `Pair` in and many out.

> `"Fan-Out" := <G> { v -> (v ∈ Vertex[G] ; |Ingoing[G][v]| == 1 ; |Outgoing[G][v]| > 1)[v] }`

---

Fan-In
: `Vertex` with many `Pairs` in and one out.

> `"Fan-In" := <G> { v -> (v ∈ Vertex[G] ; |Ingoing[G][v]| > 1 ; |Outgoing[G][v]| == 1)[v] }`

## Graphs

Graph *(Tiaga)*
: any `Mesh` that holds none of its own `Vertex`: no `Pair` of it is also its `Subject` or `Object`.

> `"Graph" :: Graph ∈ Mesh ; Graph.Vertex[Graph] == Z`

---

Path *(Cug)*
: any `Tuple` of `Pairs` of a `Graph`, each starting where the one before ends.

> `"Paths" :: <G> { i -> Paths ∈ List[G] ; i + 1 ∈ DOM[Paths] ⟹ Paths[i][1] == Paths[i + 1][0] }`
>
> `"Path" :: <G,A,B> Path ∈ Paths[G] ; Path[0][0] ∈ A ; Path[|DOM[Path]| − 1][1] ∈ B`

*NOTE*: `|DOM[Path]|` is the length of the `Tuple`: each `Pair` starts at the `Object` of the one before, and `Path[G][A][B]` starts in `A` and ends in `B`.

---

Cycle *(Kola)*
: any `Path` that ends at its own starting `Vertex`.

> `"Cycle" :: <G> Cycle ∈ Paths[G] ; Cycle[0][0] == Cycle[|DOM[Cycle]| − 1][1]`

*NOTE*: the `Composition` of a `Cycle` is `Endogenous`; the self-loop `((a, a),)` is the minimal `Cycle`.

---

Tree *(Dreva)*
: `Graph` with exactly one `Root`, exactly one ingoing `Pair` into every other `Vertex`, and no `Cycle`.

> `"Tree" :: Tree ∈ Graph ; |Root[Tree]| == 1 ; |Tree| == |Vertex[Tree]| − 1 ; Cycle[Tree] == Z`

*NOTE*: each `Pair` enters one `Vertex`, and each `Vertex` but the `Root` takes at least one; so `|Vertex[G]| − 1` `Pairs` leave exactly one for each.

---

Connected Graph
: `Graph` in which, however its `Vertex` are split into two non-empty parts, some `Pair` joins the parts.

> `"Connected" :: Connected ∈ Graph ; { S -> (S ⊆ Vertex[Connected] ∧ |S| > 0 ∧ |Vertex[Connected] ∖ S| > 0) ⟹ |Connected ∩ { a -> (![(a[0] ∈ S) == (a[1] ∈ S)])[a] }| > 0 }`

---

Functional Graph (Mapping)
: `Graph` with at most one outgoing `Pair` per `Vertex`; it *is* the `Aton` responding to each `x` with single `y`.

> `"Functional" :: Functional ∈ Graph ; { v -> |Outgoing[Functional][v]| ≤ 1 }`

## Categories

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
