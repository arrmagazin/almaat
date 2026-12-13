---
title: "Composition"
description: "The properties of Composition: Identity and Nil, Fitted and Bijective Atons, Currying and Partial Application."
keywords: [math, composition]
---

## Neutrality and Annihilating

Identity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on either side.

> `Id <A> :: Id.A = A.Id = A`

*NOTE*: `Proston` is the *universal* `Identity`. For one `A` it may be narrowed to `DOM[A]` on the right and `COD[A]` on the left: `A.DOM[A] = COD[A].A = A`.

**DEF**: an `Aton` `F` with `F.A == A`, on the left alone, *called* a **`Left Identity`** of `A`.

---

Nil *(Nishto\*)*
: `Aton` that `Composition` with any `Aton` turns into itself, on either side.

> `Nil :: Nil.A = A.Nil = Nil`

*NOTE*: `Puston` is the *universal* `Nil`.

## Properties

Fitted *(Shtyvnost)*
: a `Composition` whose outer `Aton` is `valent` on exactly the output of its inner one.

> `Fitted <A,B> :: COD[B] == DOM[A]`

*NOTE*: `Fitted` *is* `Surjective`, with the target `Set` supplied by the outer `Aton`: `Fitted[A][B] ⟺ B ∈ Surjective[DOM[A]]`.

---

Bijective
: `Aton` that has an (`Aton` =: **`Inverse`**) whose `Composition` with it leaves only its `Domain` on one side and its `Codomain` on the other.

> `A⁻¹ :: A⁻¹.A == DOM[A], A.A⁻¹ == COD[A]`

*NOTE*: a `Codomain` holds only the `Sponds` actually given, so every `Injective` `Aton` is `Bijective` onto it: `Bijective[A] ⟺ A ∈ Injective`. Being `Bijective` onto a given `Set` `S` adds `A ∈ Surjective[S]`, which `Fitted` states for a `Composition`.

## Currying

Currying
: `Aton` that turns an `Aton` over `Tuples` `(x, y)` into one that responds to `x` with another `Aton` awaiting `y`.

> `curry <A<(x,y)>> { x -> y -> A[(x, y)] }`

*NOTE*: both forms give the same `Spond`: `curry[A][x][y] IS A[(x, y)]`. `Currying` unfolds any arity into a chain of single-`Arg` `Atons`.

---

Partial Application
: the `Aton` obtained by supplying some, but not all, of the `Args` a curried `Aton` expects.

> `PartialApp <A,x> := curry[A][x]`

*NOTE*: the result is an `Aton` of reduced arity, still awaiting the remaining `Args`.
