---
title: "Spaces"
description: "The Space as a Tuple of Axes, the Point, Place and Volume in it, and its Views, Subspaces, Zones and Regions."
keywords: [math, spaces]
---
## Space, Point, Volume

Space *(Shyr\*)*
: `Tuple` of (`Fragments` =: **`Axes`**) of a `Cluster`.

> `Space<S,K> :: Tuple<S, |DOM<S>|>, COD<S> ⊆ K`

*NOTE*: the `Cluster` keeps the `Axes` apart: no two share an `Element`. So each `Element` names its own `Axis`, and a `Point` read as a plain `Set` of `Elements` can still be put back in order.

---

Point *(Kropka)*
: `Tuple` of `Elements`, each drawn from the matching `Axis` of the `Space`.

> `Point<P,S> :: Tuple<P, |DOM<S>|>, i ∈ DOM<S> ⟹ P[i] ∈ S[i]`

---

Place *(Mesto)*
: `Set` of `Points` of one `Space`.

> `Place<Q,S> :: q ∈ Q ⟹ Point<q,S>`

---

Volume (Cartesian product) *(Obshar)*
: `Place` of *all* `Points` of the `Space`.

> `Volume<S> { p -> (Point<p,S>)[p] }`

*NOTE*: the classical product `S[0] × S[1] × … × S[n − 1]`.

## Partials

View *(Vid)*
: `Place` made of the `Slices` of every `Point` of a given (`Place` =: **`Origin`**) under one `Mask`.

> `View<Origin,M> := COD<{ p -> p.M }.Origin>`

---

Subspace *(Padshyr\*)*
: `Slice` of a `Space`.

> `Subspace<S,M> := S.M`

---

Zone
: `Space` whose every `Axis` is a `Subset` of the matching `Axis` of a given `Space`.

> `Zone<Z,S> :: DOM<Z> == DOM<S>, i ∈ DOM<S> ⟹ Z[i] ⊆ S[i]`

---

Region *(Ramka)*
: `Volume` of a `Zone` of a `Space`.

> `Region<Z,S> := Volume<Z>, Zone<Z,S>`

## Endo-space

EndoSpace
: `Space` whose `Axes` are all one `Set`.

> `EndoSpace<A,n> := { i -> A }.Interval<n>`

---

EndoVolume
: `Volume` of an `EndoSpace`.

> `S×ⁿ := Volume<EndoSpace<S,n>>`
