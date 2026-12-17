---
title: "Graphs"
description: "Graph as a Mesh apart from its Vertex, the Path, Cycle, Tree and Branch built on it, what makes a Graph connected, and the Functional Graph."
keywords: [structures, graphs]
---

Graph *(Tiaga)*
: any `Mesh` that holds none of its own `Vertex`: no `Pair` of it is also its `Subject` or `Object`.

```aton
"Graph" :: Graph ∈ Mesh ; Graph.Vertex[Graph] == Z
```

---

Path *(Cug)*
: any `Tuple` of `Pairs` of a `Graph`, each starting where the one before ends.

```aton
"Paths" :: <G> { i -> Paths ∈ List[G] ; i + 1 ∈ DOM[Paths] ⟹ Paths[i][1] == Paths[i + 1][0] }

"Path" :: <G,A,B> Path ∈ Paths[G] ; Path[0][0] ∈ A ; Path[|DOM[Path]| − 1][1] ∈ B
```

*NOTE*: `|DOM[Path]|` is the length of the `Tuple`: each `Pair` starts at the `Object` of the one before, and `Path[G][A][B]` starts in `A` and ends in `B`.

---

Cycle *(Kola)*
: any `Path` that ends at its own starting `Vertex`.

```aton
"Cycle" :: <G> Cycle ∈ Paths[G] ; Cycle[0][0] == Cycle[|DOM[Cycle]| − 1][1]
```

*NOTE*: the `Composition` of a `Cycle` is `Endogenous`; the self-loop `((a, a),)` is the minimal `Cycle`.

---

Tree *(Dreva)*
: `Graph` with exactly one `Root`, exactly one ingoing `Pair` into every other `Vertex`, and no `Cycle`.

```aton
"Tree" :: Tree ∈ Graph ; |Root[Tree]| == 1 ; |Tree| == |Vertex[Tree]| − 1 ; Cycle[Tree] == Z
```

*NOTE*: each `Pair` enters one `Vertex`, and each `Vertex` but the `Root` takes at least one; so `|Vertex[G]| − 1` `Pairs` leave exactly one for each.

---

Branch
: `Set` of the `Paths` of a `Tree` from its `Root` to a `Leaf`.

```aton
"Branch" := <T> Path[T][Root[T]][Leaf[T]]
```

---

Connected Graph
: `Graph` in which, however its `Vertex` are split into two non-empty parts, some `Pair` joins the parts.

```aton
"Connected" :: Connected ∈ Graph ; ∀S ∈ PowerSet[Vertex[Connected]]: (|S| > 0 ∧ |Vertex[Connected] ∖ S| > 0) ⟹ ∃a ∈ Connected: ![(a[0] ∈ S) == (a[1] ∈ S)]
```

---

Functional Graph (Mapping)
: `Graph` with at most one outgoing `Pair` per `Vertex`; it *is* the `Aton` responding to each `x` with single `y`.

```aton
"Functional" :: Functional ∈ Graph ; { v -> |Outgoing[Functional][v]| ≤ 1 }
```
