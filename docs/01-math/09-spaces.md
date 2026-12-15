---
title: "Spaces"
description: "The Space as a Tuple of Axes, the Point, Place and Volume in it, and its Views, Subspaces, Zones and Regions."
keywords: [math, spaces]
---
## Space, Point, Place, Volume

Space *(Prastora)*
: `Tuple` of (`Fragments` =: **`Axes`**) of a `Cluster`.

> `"Space" := <K> { S -> (S ∈ Tuple[|DOM[S]|] ∧ COD[S] ⊆ K)[S] }`

*NOTE*: the `Tuple` may name one `Fragment` at several places, as an `EndoSpace` does. Two `Axes` are then one and the same `Set`, or share no `Element`: the `Cluster` keeps different `Fragments` apart.

---

Point *(Kropka)*
: `Tuple` of `Elements`, each drawn from the matching `Axis` of the `Space`.

> `"Point" :: <S> { i -> Point ∈ Tuple[|DOM[S]|], i ∈ DOM[S] ⟹ Point[i] ∈ S[i] }`

---

Place *(Mesto)*
: `Set` of `Points` of one `Space`.

> `"Place" :: <S> { q -> q ∈ Place ⟹ q ∈ Point[S] }`

---

Volume (Cartesian product) *(Obshar)*
: `Place` of *all* `Points` of the `Space`.

> `"Volume" := <S> { p -> (p ∈ Point[S])[p] }`

*NOTE*: the classical product `S[0] × S[1] × … × S[n − 1]`.

## Partials

View *(Vid)*
: `Place` made of the `Slices` of every `Point` of a given (`Place` =: **`Origin`**) under one `Mask`.

> `"View" := <Origin,M> COD[{ p -> Slice[M][p] }.Origin]`

---

Subspace *(Padshyr)*
: `Slice` of a `Space`.

> `"Subspace" := <S,M> Slice[M][S]`

---

Zone
: `Space` whose every `Axis` is a `Sub` of the matching `Axis` of a given `Space`.

> `"Zone" :: <S> { i -> DOM[Zone] == DOM[S], i ∈ DOM[S] ⟹ Zone[i] ⊆ S[i] }`

---

Region *(Ramka)*
: `Volume` of a `Zone` of a `Space`.

> `"Region" := <Z,S> Volume[Z], Z ∈ Zone[S]`

---

EndoSpace
: `Space` whose `Axes` are all one `Set`.

> `"EndoSpace" := <A,n> { i -> (i < n)[A] }`

---

EndoVolume
: `Volume` of an `EndoSpace`.

> `"S×ⁿ" := {i < n} ⇒ S`

*NOTE*: the same `Set` as `Volume[EndoSpace[S][n]]`: a `Point` of `EndoSpace[S][n]` is a `Tuple` of length `n` with every entry in `S`.

---

Vector
: `Scoring` `Tuple`.

> `"Vector" := <N> {i < N} ⇒ Numerals`
