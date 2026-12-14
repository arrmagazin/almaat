---
title: "Composition"
description: "The properties of Composition: Fitted and Bijective Atons, Currying and Partial Application."
keywords: [math, composition]
---
## Properties

Fitted *(Shtyvnost)*
: a `Composition` whose outer `Aton` is `valent` on exactly the output of its inner one.

> `Fitted <A,B> := COD[B] == DOM[A]`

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

Partial Application *(Fixator)*
: the `Aton` that fixes the first parameter of a family `A<x,y>` to `C` and awaits the second.

> `Fixator <A<x,y>, C> { y -> A[C][y] }`

*NOTE*: a family is curried already, so `Fixator[A][C] == A[C]`; an `Aton` over `Tuples` takes `curry[A]` first.
