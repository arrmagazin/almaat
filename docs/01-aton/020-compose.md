---
title: "Composition"
description: "Composition of Atons, the Identities and the Nils it leaves unchanged."
keywords: [aton, composition]
---

## Composition

Composition *(Tvor)*
: the `Aton` that feeds the `Sponds` of one `Aton` to another as its `Args`.

> `"." := <A, B> { x -> A[B[x]] }` — infix `A.B`

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C == A.(B.C)`.

*NOTE*: the `.` may be dropped in infix form after a one-character punctuation symbol (`#` and `!`): `#P` is `#.P`.

*REF*: composition of morphisms (category theory); function composition (mathematics).

## Identities

LeftIdentity
: any `Aton` that `Composition` with a given `Aton` leaves unchanged, on the left.

> `"LeftId" :: <A> LeftId.A == A`

---

RightIdentity
: any `Aton` that `Composition` with a given `Aton` leaves unchanged, on the right.

> `"RightId" :: <A> A.RightId == A`

---

Identity
: any `Aton` that `Composition` with a given `Aton` leaves unchanged, on either side.

> `"Id" :: <A> Id.A == A.Id == A`

*NOTE*: `Proston` is the *universal* `Identity`. `Proston` narrowed to a `Set` `X` is `X` itself.

*REF*: **`Identity Morphism`** (category theory), which is `X` on `X`.

## Nil

LeftNil
: any `Aton` that `Composition` with any `Aton` turns into itself, on the left.

> `"LeftNil" :: <A> LeftNil.A == LeftNil`

*NOTE*: `Puston` is the *universal* `LeftNil` (not `RightNil`): `Z.A == Z`.

---

RightNil
: any `Aton` that `Composition` with any `Aton` turns into itself, on the right.

> `"RightNil" :: <A> A.RightNil == RightNil`

---

Nil
: any `Aton` that `Composition` with any `Aton` turns into itself, on either side.

> `"Nil" :: <A> Nil.A == A.Nil == Nil`
