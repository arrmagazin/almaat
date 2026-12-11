---
title: "Graph"
description: "Graph as a Set of Arrows, the Vertex types classified by in/out connectivity, the Path and Tree built on them, and what makes a Graph connected."
keywords: [math, graphs]
---
## Definitions

Graph *(Tiaga)*
: `Set` of `Arrows`.

> `Graph<G> :: g ∈ G ⟹ |DOM<g>| ≤ 1`
---

Vertex *(Styk)*
: one of `Arg` or `Spond` of `Arrows` of `Graph`.

> `Vertex<G> := ⋃<COD<{ a -> DOM<a> ∪ COD<a> }.G>>`

A `Vertex` is classified by how many `Arrows` enter and leave it, written `(in:out)`.

| Term | Type | Description |
| --- | --- | --- |
| **Root** | `(0:n)` | no ingoing `Arrow` |
| **Leaf** | `(n:0)` | no outgoing `Arrow` |
| **Relay** | `(1:1)` | one in, one out |
| **Fan-Out** | `(1:n)` | one in, many out |
| **Fan-In** | `(n:1)` | many in, one out |

---

Path *(Cug)*
: `Tuple` of `Arrows` of a `Graph`, each starting where the one before ends.

> `Path<G> := { p -> (Tuple<p, |DOM<p>|> ∧ COD<p> ⊆ G ∧ ![p[|DOM<p>| − 1].….p[0] IS Z])[p] }`
>
> `Path<G,A,B> := { p -> (p ∈ Path<G> ∧ DOM<p[0]> ⊆ A ∧ COD<p[|DOM<p>| − 1]> ⊆ B)[p] }`

*NOTE*: the `Tuple` chains exactly when its `Composition` is `valent`; `|DOM<p>|` is its length, and `Path<G,A,B>` starts in `A` and ends in `B`.

---

Cycle *(Kola)*
: a `Path` that ends at its own starting `Vertex`.

> `Cycle<P,G> :: P ∈ Path<G>, COD<P[|DOM<P>| − 1]> == DOM<P[0]>`

*NOTE*: the `Composition` of a `Cycle` is `Endogenous`; the self-loop `(@<a>,)` is the minimal `Cycle`.

---

Tree *(Dreva)*
: `Graph` with exactly one `Root`, and exactly one ingoing `Arrow` into every other `Vertex`.

> `Tree<G> :: |Vertex<G> ∖ ⋃<COD<{ a -> COD<a> }.G>>| IS 1, ({a, b} ⊆ G ∧ COD<a> ⊆ COD<b>) ⟹ a IS b`

Connected Graph
: `Graph`, that for every proper subset `V'` of its `Vertex` set `V`, some `Arrow` crosses the boundary between `V'` and the rest.

> `Connected<G> :: (S ⊆ Vertex<G> ∧ |S| > 0 ∧ |Vertex<G> ∖ S| > 0) ⟹ |G ∩ { a -> (|(DOM<a> ∪ COD<a>) ∩ S| > 0 ∧ DOM<a> ∪ COD<a> ⊄ S)[a] }| > 0`

Functional Graph(Mapping)
: `Graph` without `Fan-Outs`; it *is* the `Azon` responding to each `x` with single `y`.

> `Functional<G> :: ({a, b} ⊆ G ∧ DOM<a> ⊆ DOM<b>) ⟹ a IS b`
