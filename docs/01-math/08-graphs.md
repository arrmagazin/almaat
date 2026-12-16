---
title: "Graph"
description: "Mesh as a Set of Pairs and Graph as a Mesh apart from its Vertex, the Vertex types classified by in/out connectivity, the Path and Tree built on them, and what makes a Graph connected."
keywords: [math, graphs]
---
## Definitions

Pair
: any `Tuple` of two `valent` `Atons`.

> `"Pair" := Tuple[2][U]`

*DEF*: the first part of a `Pair` *called* **`Subject`**, and the second **`Object`**.

---

Arrow *(Strelka)*
: the `Aton` a `Pair` draws: it responds to the `Subject` with the `Object`, and `empty` elsewhere.

> `"Arrow" := { (s, o) | * -> { s | * -> o | Z } | Z }`

---

Mesh *(Klubok)*
: any `Set` of `Pairs`.

> `"Mesh" :: Mesh ⊆ Pair`

---

Graph *(Tiaga)*
: any `Mesh` that holds none of its own `Vertex`: no `Pair` of it is also its `Subject` or `Object`.

> `"Graph" :: Graph ∈ Mesh ; Graph.Vertex[Graph] IS Z`

---

Vertex *(Styk)*
: one of `Arg` or `Spond` of `Pairs` of `Graph`.

> `"Vertex" := <G> ⋃[COD[{ a -> DOM[Arrow[a]] ∪ COD[Arrow[a]] }.G]]`

A `Vertex` is classified by how many `Pairs` enter and leave it.

Ingoing
: the `Pairs` of a `Graph` whose `Object` is a given `Vertex`.

> `"Ingoing" := <G,v> G ∩ { a -> (v ∈ COD[Arrow[a]])[a] }`

---

Outgoing
: the `Pairs` of a `Graph` whose `Subject` is a given `Vertex`.

> `"Outgoing" := <G,v> G ∩ { a -> (v ∈ DOM[Arrow[a]])[a] }`

---

Root
: `Vertex` that no `Pair` enters.

> `"Root" := <G> { v -> (v ∈ Vertex[G] ∧ Ingoing[G][v] IS Z)[v] }`

---

Leaf
: `Vertex` that no `Pair` leaves.

> `"Leaf" := <G> { v -> (v ∈ Vertex[G] ∧ Outgoing[G][v] IS Z)[v] }`

---

Relay
: `Vertex` with one `Pair` in and one out.

> `"Relay" := <G> { v -> (v ∈ Vertex[G] ∧ |Ingoing[G][v]| IS 1 ∧ |Outgoing[G][v]| IS 1)[v] }`

---

Fan-Out
: `Vertex` with one `Pair` in and many out.

> `"Fan-Out" := <G> { v -> (v ∈ Vertex[G] ∧ |Ingoing[G][v]| IS 1 ∧ |Outgoing[G][v]| > 1)[v] }`

---

Fan-In
: `Vertex` with many `Pairs` in and one out.

> `"Fan-In" := <G> { v -> (v ∈ Vertex[G] ∧ |Ingoing[G][v]| > 1 ∧ |Outgoing[G][v]| IS 1)[v] }`

---

Path *(Cug)*
: any `Tuple` of `Pairs` of a `Graph`, each starting where the one before ends.

> `"Paths" :: <G> { i -> Paths ∈ Tuple[|DOM[Paths]|] ; COD[Paths] ⊆ G ; i + 1 ∈ DOM[Paths] ⟹ Paths[i][1] IS Paths[i + 1][0] }`
>
> `"Path" :: <G,A,B> Path ∈ Paths[G] ; Path[0][0] ∈ A ; Path[|DOM[Path]| − 1][1] ∈ B`

*NOTE*: `|DOM[Paths]|` is the length of the `Tuple`: each `Pair` starts at the `Object` of the one before, and `Path[G][A][B]` starts in `A` and ends in `B`.

---

Cycle *(Kola)*
: any `Path` that ends at its own starting `Vertex`.

> `"Cycle" :: <G> Cycle ∈ Paths[G] ; Cycle[0][0] IS Cycle[|DOM[Cycle]| − 1][1]`

*NOTE*: the `Composition` of a `Cycle` is `Endogenous`; the self-loop `(@[a],)` is the minimal `Cycle`.

---

Tree *(Dreva)*
: `Graph` with exactly one `Root`, exactly one ingoing `Pair` into every other `Vertex`, and no `Cycle`.

> `"Tree" := { G -> (|Root[G]| IS 1 ∧ |G| IS |Vertex[G]| − 1 ∧ Cycle[G] IS Z)[G] }`

*NOTE*: each `Pair` enters one `Vertex`, and each `Vertex` but the `Root` takes at least one; so `|Vertex[G]| − 1` `Pairs` leave exactly one for each.

---

Connected Graph
: `Graph` in which, however its `Vertex` are split into two non-empty parts, some `Pair` joins the parts.

> `"Connected" := { G -> ({ S -> (S ⊆ Vertex[G] ∧ |S| > 0 ∧ |Vertex[G] ∖ S| > 0) ⟹ |G ∩ { a -> (|(DOM[Arrow[a]] ∪ COD[Arrow[a]]) ∩ S| > 0 ∧ ![DOM[Arrow[a]] ∪ COD[Arrow[a]] ⊆ S])[a] }| > 0 } == ⊤)[G] }`

---

Functional Graph (Mapping)
: `Graph` with at most one outgoing `Pair` per `Vertex`; it *is* the `Aton` responding to each `x` with single `y`.

> `"Functional" := { G -> ({ v -> |Outgoing[G][v]| ≤ 1 } == ⊤)[G] }`
