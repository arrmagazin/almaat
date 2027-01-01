---
title: "Composition"
description: "Composition of Etons, the Identities and the Nils."
keywords: [eton, composition]
---

## Composition

Composition *(Tvor)*
: the `Eton` that feeds the `Sponds` of one `Eton` to another as its `Args`.

```eton
"." := <A, B> { x ➔ A[B[x]] } // infix A.B
```

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C == A.(B.C)` (`CompositionAssociates`).

*NOTE*: the `.` may be dropped in infix form after a one-character punctuation symbol (`#` and `!`): `#P` is `#.P`.

*REF*: (category theory) composition of morphisms; (mathematics) function composition.

## Identities

LeftIdentity
: any `Eton` that `Composition` with a given `Eton` leaves unchanged, on the left.

```eton
"LeftId" :: <A> LeftId.A == A
```

---

RightIdentity
: any `Eton` that `Composition` with a given `Eton` leaves unchanged, on the right.

```eton
"RightId" :: <A> A.RightId == A
```

---

Identity
: any `Eton` that `Composition` with a given `Eton` leaves unchanged, on either side.

```eton
"Id" :: <A> Id.A == A.Id == A
```

*NOTE*: `Proston` is the *universal* `Identity` (`ProstonIdentity`). `Proston` narrowed to a `Set` `X` is `X` itself.

*REF*: (category theory) **`Identity Morphism`**, which is `X` on `X`.

## Nil

LeftNil
: any `Eton` that `Composition` with any `Eton` turns into itself, on the left.

```eton
"LeftNil" :: <A> LeftNil.A == LeftNil
```

*NOTE*: `Puston` is the *universal* `LeftNil` (not `RightNil`): `Z.A == Z` (`PustonLeftNil`).

---

RightNil
: any `Eton` that `Composition` with any `Eton` turns into itself, on the right.

```eton
"RightNil" :: <A> A.RightNil == RightNil
```

---

Nil
: any `Eton` that `Composition` with any `Eton` turns into itself, on either side.

```eton
"Nil" :: <A> Nil.A == A.Nil == Nil
```
