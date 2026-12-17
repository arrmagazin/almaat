---
title: "Composition"
description: "Composition of Atons, the Identities and the Nils."
keywords: [aton, composition]
---

## Composition

Composition *(Tvor)*
: the `Aton` that feeds the `Sponds` of one `Aton` to another as its `Args`.

```aton
"." := <A, B> { x -> A[B[x]] } // infix A.B
```

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C == A.(B.C)`.

*NOTE*: the `.` may be dropped in infix form after a one-character punctuation symbol (`#` and `!`): `#P` is `#.P`.

*REF*: (category theory) composition of morphisms; (mathematics) function composition.

## Identities

LeftIdentity
: any `Aton` that `Composition` with a given `Aton` leaves unchanged, on the left.

```aton
"LeftId" :: <A> LeftId.A == A
```

---

RightIdentity
: any `Aton` that `Composition` with a given `Aton` leaves unchanged, on the right.

```aton
"RightId" :: <A> A.RightId == A
```

---

Identity
: any `Aton` that `Composition` with a given `Aton` leaves unchanged, on either side.

```aton
"Id" :: <A> Id.A == A.Id == A
```

*NOTE*: `Proston` is the *universal* `Identity`. `Proston` narrowed to a `Set` `X` is `X` itself.

*REF*: (category theory) **`Identity Morphism`**, which is `X` on `X`.

## Nil

LeftNil
: any `Aton` that `Composition` with any `Aton` turns into itself, on the left.

```aton
"LeftNil" :: <A> LeftNil.A == LeftNil
```

*NOTE*: `Puston` is the *universal* `LeftNil` (not `RightNil`): `Z.A == Z`.

---

RightNil
: any `Aton` that `Composition` with any `Aton` turns into itself, on the right.

```aton
"RightNil" :: <A> A.RightNil == RightNil
```

---

Nil
: any `Aton` that `Composition` with any `Aton` turns into itself, on either side.

```aton
"Nil" :: <A> Nil.A == A.Nil == Nil
```
