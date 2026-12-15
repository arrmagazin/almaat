---
title: "Composition"
description: "Composition of Atons, the Identities and the Nil it leaves unchanged, and the Fixator that partially applies a family."
keywords: [math, composition]
---
## Composition

Composition *(Tvor)*
: the `Aton` that feeds the `Sponds` of one `Aton` to another as its `Args`.

> `"." := <A, B> { * -> A[B[*]] }` // infix `A.B`

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C == A.(B.C)`.

*NOTE*: the `.` may be dropped in infix form after a one-character punctuation symbol (`#`, and `!` below): `#P` is `#.P`.

---

LeftIdentity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on the left.

> `"LeftId" :: <A> LeftId.A == A`

---

RightIdentity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on the right.

> `"RightId" :: <A> A.RightId == A`

---

Identity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on either side.

> `"Id" :: <A> Id.A == A.Id == A`

*NOTE*: `Proston` is the *universal* `Identity`.

---

Nil
: `Aton` that `Composition` with any `Aton` turns into itself, on either side.

> `"Nil" :: <A> Nil.A == A.Nil == Nil`

*NOTE*: `Puston` is the *universal* left (not right) `Nil`: `Z.A == Z`.

---

Fixator
: the partial application of a family `A<C>`: the `Aton` that fixes its first parameter to `C` and awaits the second.

> `"Fixator" := <A<C>, C> { * -> A[C][*] }`
