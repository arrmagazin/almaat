---
title: "Meshes"
description: "Pair and Mesh as a Set of Pairs, its Vertex, and the Vertex types classified by in/out connectivity."
keywords: [structures, meshes]
---

## Definitions

Pair
: any `Tuple` of two `valent` `Atons`.

```aton
"Pair" := Tuple[2][U]
```

*DEF*: the first part of a `Pair` *called* **`Subject`**, and the second **`Object`**.

---

Mesh *(Klubok)*
: any `Set` of `Pairs`.

```aton
"Mesh" :: Mesh ⊆ Pair
```

## Vertexes

Vertex *(Styk)*
: one of `Arg` or `Spond` of `Pairs` of `Mesh`.

```aton
"Vertex" := <G> COD[{ a -> a[0] }.G]
  ∪ COD[{ a -> a[1] }.G]
```

*NOTE*: a `Category` `C` read as the `Mesh` of its members' `(DOM[A], COD[A])` has `Obj[C]` for its `Vertex`.

*REF*: (category theory) object, as a `Vertex` of a `Category`.

A `Vertex` is classified by how many `Pairs` enter and leave it.

Ingoing
: the `Pairs` of a `Graph` whose `Object` is a given `Vertex`.

```aton
"Ingoing" := <G,v> G ∩ { a -> (v == a[1])[a] }
```

---

Outgoing
: the `Pairs` of a `Graph` whose `Subject` is a given `Vertex`.

```aton
"Outgoing" := <G,v> G ∩ { a -> (v == a[0])[a] }
```

---

Root
: `Vertex` that no `Pair` enters.

```aton
"Root" := <G, v ∈ Vertex[G]> (Ingoing[G][v] == Z)[v]
```

---

Leaf
: `Vertex` that no `Pair` leaves.

```aton
"Leaf" := <G, v ∈ Vertex[G]> (Outgoing[G][v] == Z)[v]
```

---

Relay
: `Vertex` with one `Pair` in and one out.

```aton
"Relay" := <G, v ∈ Vertex[G]> (|Ingoing[G][v]| == 1 ; |Outgoing[G][v]| == 1)[v]
```

---

Fan-Out
: `Vertex` with one `Pair` in and many out.

```aton
"Fan-Out" := <G, v ∈ Vertex[G]> (|Ingoing[G][v]| == 1 ; |Outgoing[G][v]| > 1)[v]
```

---

Fan-In
: `Vertex` with many `Pairs` in and one out.

```aton
"Fan-In" := <G, v ∈ Vertex[G]> (|Ingoing[G][v]| > 1 ; |Outgoing[G][v]| == 1)[v]
```
