---
title: "Graph"
description: "Mesh as a Set of Strelkaw and Graph as a Mesh apart from its Vertex, the Vertex types classified by in/out connectivity, the Path and Tree built on them, and what makes a Graph connected."
keywords: [math, graphs]
---
## Definitions

Strelka
: an `Aton` that has at most one `valent` response.

> `Arr <s,J> { s | * -> J[s] | Z }`

**DEF**: the one `Arg` of a `Strelka` *called* **`Subject`**, and its `Spond` **`Object`**.

---

Mesh *(Klubok)*
: `Set` of `Strelkaw`.

> `Mesh :: { g -> g ∈ Mesh ⟹ |DOM[g]| ≤ 1 }`

---

Vertex *(Styk)*
: one of `Arg` or `Spond` of `Strelkaw` of `Mesh`.

> `Vertex <G> := ⋃[COD[{ a -> DOM[a] ∪ COD[a] }.G]]`

A `Vertex` is classified by how many `Strelkaw` enter and leave it, written `(in:out)`.

| Term | Type | Description |
| --- | --- | --- |
| **Root** | `(0:n)` | no ingoing `Strelka` |
| **Leaf** | `(n:0)` | no outgoing `Strelka` |
| **Relay** | `(1:1)` | one in, one out |
| **Fan-Out** | `(1:n)` | one in, many out |
| **Fan-In** | `(n:1)` | many in, one out |

---

Graph *(Tiaga)*
: `Mesh` that holds none of its own `Vertex`: no `Strelka` of it is also its `Subject` or `Object`.

> `Graph :: { v -> Graph ∈ Mesh, v ∈ Vertex[Graph] ⟹ v ∉ Graph }`

---

Path *(Cug)*
: `Tuple` of `Strelkaw` of a `Graph`, each starting where the one before ends.

> `Paths <G> := { p -> (p ∈ Tuple[|DOM[p]|] ∧ COD[p] ⊆ G ∧ ![p[|DOM[p]| − 1].….p[0] IS Z])[p] }`
>
> `Path <G,A,B> := { p -> (p ∈ Paths[G] ∧ DOM[p[0]] ⊆ A ∧ COD[p[|DOM[p]| − 1]] ⊆ B)[p] }`

*NOTE*: the `Tuple` chains exactly when its `Composition` is `valent`; `|DOM[p]|` is its length, and `Path[G][A][B]` starts in `A` and ends in `B`.

---

Cycle *(Kola)*
: a `Path` that ends at its own starting `Vertex`.

> `Cycle <G> :: Cycle ∈ Paths[G], COD[Cycle[|DOM[Cycle]| − 1]] == DOM[Cycle[0]]`

*NOTE*: the `Composition` of a `Cycle` is `Endogenous`; the self-loop `(@[a],)` is the minimal `Cycle`.

---

Tree *(Dreva)*
: `Graph` with exactly one `Root`, exactly one ingoing `Strelka` into every other `Vertex`, and no `Cycle`.

> `Tree :: { (a, b) -> |Vertex[Tree] ∖ ⋃[COD[{ a -> COD[a] }.Tree]]| IS 1, ({a, b} ⊆ Tree ∧ COD[a] ⊆ COD[b]) ⟹ a IS b, Cycle[Tree] IS Z }`

---

Connected Graph
: `Graph` in which, however its `Vertex` are split into two non-empty parts, some `Strelka` joins the parts.

> `Connected :: { S -> (S ⊆ Vertex[Connected] ∧ |S| > 0 ∧ |Vertex[Connected] ∖ S| > 0) ⟹ |Connected ∩ { a -> (|(DOM[a] ∪ COD[a]) ∩ S| > 0 ∧ ![DOM[a] ∪ COD[a] ⊆ S])[a] }| > 0 }`

---

Functional Graph (Mapping)
: `Graph` without `Fan-Outs`; it *is* the `Aton` responding to each `x` with single `y`.

> `Functional :: { (a, b) -> ({a, b} ⊆ Functional ∧ DOM[a] ⊆ DOM[b]) ⟹ a IS b }`
