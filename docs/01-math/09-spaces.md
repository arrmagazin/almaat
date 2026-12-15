---
title: "Signatures"
description: "The Signature as a Tuple of Axes, the Point, Place and Volume in it, and its Views, Subsignatures, Zones and Regions."
keywords: [math, signatures]
---
## Signature, Point, Place, Volume

Signature *(Signatura)*
: `Tuple` of (`Fragments` =: **`Axes`**) of a `Cluster`.

> `"Signature" := <K> { S -> (S ∈ Tuple[|DOM[S]|] ∧ COD[S] ⊆ K)[S] }`

*NOTE*: the `Tuple` may name one `Fragment` at several places, as an `EndoSignature` does. Two `Axes` are then one and the same `Set`, or share no `Element`: the `Cluster` keeps different `Fragments` apart.

---

Point *(Kropka)*
: `Tuple` of `Elements`, each drawn from the matching `Axis` of the `Signature`.

> `"Point" :: <S> { i -> Point ∈ Tuple[|DOM[S]|], i ∈ DOM[S] ⟹ Point[i] ∈ S[i] }`

---

Place *(Mesto)*
: `Set` of `Points` of one `Signature`.

> `"Place" :: <S> { q -> q ∈ Place ⟹ q ∈ Point[S] }`

---

Volume (Cartesian product) *(Obshar)*
: `Place` of *all* `Points` of the `Signature`.

> `"Volume" := <S> { p -> (p ∈ Point[S])[p] }`

*NOTE*: the classical product `S[0] × S[1] × … × S[n − 1]`.

## Partials

View *(Vid)*
: `Place` made of the `Slices` of every `Point` of a given (`Place` =: **`Origin`**) under one `Mask`.

> `"View" := <Origin,M> COD[{ p -> Slice[M][p] }.Origin]`

---

Subsignature *(Padshyr)*
: `Slice` of a `Signature`.

> `"Subsignature" := <S,M> Slice[M][S]`

---

Zone
: `Signature` whose every `Axis` is a `Sub` of the matching `Axis` of a given `Signature`.

> `"Zone" :: <S> { i -> DOM[Zone] == DOM[S], i ∈ DOM[S] ⟹ Zone[i] ⊆ S[i] }`

---

Region *(Ramka)*
: `Volume` of a `Zone` of a `Signature`.

> `"Region" := <Z,S> Volume[Z], Z ∈ Zone[S]`

---

EndoSignature
: `Signature` whose `Axes` are all one `Set`.

> `"EndoSignature" := <A,n> { i -> (i < n)[A] }`

---

EndoVolume
: `Volume` of an `EndoSignature`.

> `"S×ⁿ" := {i < n} ⇒ S`

*NOTE*: the same `Set` as `Volume[EndoSignature[S][n]]`: a `Point` of `EndoSignature[S][n]` is a `Tuple` of length `n` with every entry in `S`.

---

Vector
: `Scoring` `Tuple`.

> `"Vector" := <N> {i < N} ⇒ Numerals`
