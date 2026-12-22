---
title: "Spaces"
description: "The Space as a Tuple of Axes, the Point, Place and Volume in it, and its Refinements and Regions."
keywords: [structures, signatures]
---

## Space, Point, Place, Volume

Space
: `Tuple` of (`Fragments` =: **`Axes`**) of a `Cluster`.

```eton
"Space" := <K, N> {i < N} ⇒ K
```

*NOTE*: the `Tuple` may name one `Fragment` at several places, as an `EndoSpace` does. Two `Axes` are then one and the same `Set`, or share no `Element`: the `Cluster` keeps different `Fragments` apart.

---

EndoSpace
: `Space` whose `Axes` are all one `Set`.

```eton
"EndoSpace" := <A,n> { i ➔ (i < n)[A] }
```

---

Point *(Kropka)*
: any `Tuple` of `Elements`, each drawn from the matching `Axis` of the `Space`.

```eton
"Point" :: <S> Point: (i ∈ DOM[S]) ⇒ S[i]
```

---

Volume (Cartesian product) *(Obshar)*
: `Set` of *all* `Points` of the `Space`.

```eton
"Volume" := <S> Point[S]

"⨉" := <A, B> Volume[(A, B)]
```

*NOTE*: the classical product `S[0] ⨉ S[1] ⨉ … ⨉ S[n − 1]`; `A ⨉ B` is the `Volume` of two `Axes`.

---

Place *(Mesto)*
: any `Sub` of `Volume` of one `Space`.

```eton
"Place" :: <S> Place ⊆ Volume[S]
```

---

EndoVolume
: `Volume` of an `EndoSpace`.

```eton
"EndoVolume" := <S, n> {i < n} ⇒ S // short S⨉ⁿ
```

*NOTE*: the same `Set` as `Volume[EndoSpace[S][n]]`: a `Point` of `EndoSpace[S][n]` is a `Tuple` of length `n` with every entry in `S`.

## Refinement

Refinement
: any `Space` whose every `Axis` is a `Sub` of the matching `Axis` of a given `Space`.

```eton
"Refinement" :: <S> Refinement: (i ∈ DOM[S]) ⇒ Sub[S[i]]
```

---

Region *(Ramka)*
: `Volume` of a `Refinement` of a `Space`.

```eton
"Region" := <S, Q ∈ Refinement[S]> Volume[Q]
```

*REF*: (measure theory) rectangle; (interval analysis) box.
