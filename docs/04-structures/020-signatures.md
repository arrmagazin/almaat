---
title: "Signatures"
description: "The Signature as a Tuple of Axes, the Point, Place and Volume in it, and its Views, Subsignatures, Refinements and Regions."
keywords: [structures, signatures]
---

## Signature, Point, Place, Volume

Signature
: `Tuple` of (`Fragments` =: **`Axes`**) of a `Cluster`.

```aton
"Signature" := <K, N> {i < N} ⇒ K
```

*NOTE*: the `Tuple` may name one `Fragment` at several places, as an `EndoSignature` does. Two `Axes` are then one and the same `Set`, or share no `Element`: the `Cluster` keeps different `Fragments` apart.

---

EndoSignature
: `Signature` whose `Axes` are all one `Set`.

```aton
"EndoSignature" := <A,n> { i ➔ (i < n)[A] }
```

---

Point *(Kropka)*
: any `Tuple` of `Elements`, each drawn from the matching `Axis` of the `Signature`.

```aton
"Point" :: <S> Point: (i ∈ DOM[S]) ⇒ S[i]
```

---

Place *(Mesto)*
: any `Set` of `Points` of one `Signature`.

```aton
"Place" :: <S> Place ⊆ Point[S]
```

---

Volume (Cartesian product) *(Obshar)*
: `Place` of *all* `Points` of the `Signature`.

```aton
"Volume" := <S> Point[S]

"⨉" := <A, B> Volume[(A, B)]
```

*NOTE*: the classical product `S[0] ⨉ S[1] ⨉ … ⨉ S[n − 1]`; `A ⨉ B` is the `Volume` of two `Axes`.

---

EndoVolume
: `Volume` of an `EndoSignature`.

```aton
"EndoVolume" := <S, n> {i < n} ⇒ S // classically S⨉ⁿ
```

*NOTE*: the same `Set` as `Volume[EndoSignature[S][n]]`: a `Point` of `EndoSignature[S][n]` is a `Tuple` of length `n` with every entry in `S`.

## Partials

View *(Vid)*
: `Place` made of the `Slices` of every `Point` of a given (`Place` =: **`Origin`**) under one `Mask`.

```aton
"View" := <Origin,M> COD[Slice[M].Origin]
```

---

Subsignature *(Padshyr)*
: `Slice` of a `Signature`.

```aton
"Subsignature" := <S,M> Slice[M][S]
```

---

Refinement
: any `Signature` whose every `Axis` is a `Sub` of the matching `Axis` of a given `Signature`.

```aton
"Refinement" :: <S> Refinement: (i ∈ DOM[S]) ⇒ Sub[S[i]]
```

---

Region *(Ramka)*
: `Volume` of a `Refinement` of a `Signature`.

```aton
"Region" := <Q, S> (Q: Refinement[S])[Volume[Q]]
```

*REF*: (measure theory) rectangle; (interval analysis) box.
