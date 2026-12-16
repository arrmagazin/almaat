---
title: "Graph"
description: "Mesh as a Set of Arrows and Graph as a Mesh apart from its Vertex, the Vertex types classified by in/out connectivity, the Path and Tree built on them, and what makes a Graph connected."
keywords: [math, graphs]
---
## Definitions

Arrow *(Strelka)*
: an `Aton` that has at most one `valent` response.

> `"Arr" := <s,J> { s | * -> J[s] | Z }`

*DEF*: the one `Arg` of an `Arrow` *called* **`Subject`**, and its `Spond` **`Object`**.

---

Mesh *(Klubok)*
: any `Set` of `Arrows`.

> `"Mesh" :: { g -> g ∈ Mesh ⟹ |DOM[g]| ≤ 1 }`

---

Graph *(Tiaga)*
: `Mesh` that holds none of its own `Vertex`: no `Arrow` of it is also its `Subject` or `Object`.

> `"Graph" := OneOf(Graph, Mesh) Vertex[Graph]  Graph`

---

Vertex *(Styk)*
: one of `Arg` or `Spond` of `Arrows` of `Graph`.

> `"Vertex" := <G> ⋃[COD[{ a -> DOM[a] ∪ COD[a] }.G]]`

A `Vertex` is classified by how many `Arrows` enter and leave it.

Ingoing
: the `Arrows` of a `Graph` whose `Object` is a given `Vertex`.

> `"Ingoing" := <G,v> G ∩ { a -> (v ∈ COD[a])[a] }`

---

Outgoing
: the `Arrows` of a `Graph` whose `Subject` is a given `Vertex`.

> `"Outgoing" := <G,v> G ∩ { a -> (v ∈ DOM[a])[a] }`

---

Root
: `Vertex` that no `Arrow` enters.

> `"Root" := <G> { v -> (v ∈ Vertex[G] ∧ Ingoing[G][v] IS Z)[v] }`

---

Leaf
: `Vertex` that no `Arrow` leaves.

> `"Leaf" := <G> { v -> (v ∈ Vertex[G] ∧ Outgoing[G][v] IS Z)[v] }`

---

Relay
: `Vertex` with one `Arrow` in and one out.

> `"Relay" := <G> { v -> (v ∈ Vertex[G] ∧ |Ingoing[G][v]| IS 1 ∧ |Outgoing[G][v]| IS 1)[v] }`

---

Fan-Out
: `Vertex` with one `Arrow` in and many out.

> `"Fan-Out" := <G> { v -> (v ∈ Vertex[G] ∧ |Ingoing[G][v]| IS 1 ∧ |Outgoing[G][v]| > 1)[v] }`

---

Fan-In
: `Vertex` with many `Arrows` in and one out.

> `"Fan-In" := <G> { v -> (v ∈ Vertex[G] ∧ |Ingoing[G][v]| > 1 ∧ |Outgoing[G][v]| IS 1)[v] }`

---

Path *(Cug)*
: `Tuple` of `Arrows` of a `Graph`, each starting where the one before ends.

> `"Paths" := <G> { p -> (p ∈ Tuple[|DOM[p]|] ∧ COD[p] ⊆ G ∧ ![p[|DOM[p]| − 1].….p[0] IS Z])[p] }`
>
> `"Path" := <G,A,B> { p -> (p ∈ Paths[G] ∧ DOM[p[0]] ⊆ A ∧ COD[p[|DOM[p]| − 1]] ⊆ B)[p] }`

*NOTE*: the `Tuple` chains exactly when its `Composition` is `valent`; `|DOM[p]|` is its length, and `Path[G][A][B]` starts in `A` and ends in `B`.

---

Cycle *(Kola)*
: a `Path` that ends at its own starting `Vertex`.

> `"Cycle" := <G> { p -> (p ∈ Path[G][DOM[p[0]]][DOM[p[0]]])[p] }`

*NOTE*: the `Composition` of a `Cycle` is `Endogenous`; the self-loop `(@[a],)` is the minimal `Cycle`.

---

Tree *(Dreva)*
: `Graph` with exactly one `Root`, exactly one ingoing `Arrow` into every other `Vertex`, and no `Cycle`.

> `"Tree" := { G -> (|Root[G]| IS 1 ∧ |G| IS |Vertex[G]| − 1 ∧ Cycle[G] IS Z)[G] }`

*NOTE*: each `Arrow` enters one `Vertex`, and each `Vertex` but the `Root` takes at least one; so `|Vertex[G]| − 1` `Arrows` leave exactly one for each.

---

Connected Graph
: `Graph` in which, however its `Vertex` are split into two non-empty parts, some `Arrow` joins the parts.

> `"Connected" := { G -> ({ S -> (S ⊆ Vertex[G] ∧ |S| > 0 ∧ |Vertex[G] ∖ S| > 0) ⟹ |G ∩ { a -> (|(DOM[a] ∪ COD[a]) ∩ S| > 0 ∧ ![DOM[a] ∪ COD[a] ⊆ S])[a] }| > 0 } == ⊤)[G] }`

---

Functional Graph (Mapping)
: `Graph` with at most one outgoing `Arrow` per `Vertex`; it *is* the `Aton` responding to each `x` with single `y`.

> `"Functional" := { G -> ({ v -> |Outgoing[G][v]| ≤ 1 } == ⊤)[G] }`
