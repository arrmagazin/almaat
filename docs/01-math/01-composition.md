---
title: "Composition"
description: "Composition of Atons, the Identities and the Nil it leaves unchanged."
keywords: [math, composition]
---
## Composition

Composition *(Tvor)*
: the `Aton` that feeds the `Sponds` of one `Aton` to another as its `Args`.

> `"." := <A, B> { x -> A[B[x]] }` // infix `A.B`

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C == A.(B.C)`.

*NOTE*: the `.` may be dropped in infix form after a one-character punctuation symbol (`#`, and `!` below): `#P` is `#.P`.

## Identities and Nil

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

*NOTE*: `Proston` is the *universal* `Identity`.

---

Nil
: any `Aton` that `Composition` with any `Aton` turns into itself, on either side.

> `"Nil" :: <A> Nil.A == A.Nil == Nil`

*NOTE*: `Puston` is the *universal* left (not right) `Nil`: `Z.A == Z`.
