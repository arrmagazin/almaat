---
title: "Composition"
description: "The Arrow and the Composition that feeds one Aton's output into another — associativity, bijection, wel-consumption, Identity, Null."
keywords: [math, composition]
---
## Neutrality and Annihilating

Identity
: Composition-preserving (neutral) `Aton` for A.

> `Id :: Id.A = A.Id = A`

*NOTE*: `Proston` is the *universal* `Identity` (may be even restricted to `DOM<A>` on the left, `COD<A>` on the right).

---

Nil *(Nishto\*)*
: Composition-absorbing (annihilating) `Aton`.

> `Nil.A = A.Nil = Nil`

*NOTE*: `Puston` is *universal* `Null`.

## Properties

Fitted *(Prygnany\*)*
: a `Composition` whose outer `Aton` is `valent` on the entire output of its inner one:

> `A.B :: COD(B) = DOM(A)`.

*NOTE*: `Fitted` *is* `Surjective` with the target `Set` supplied by the outer `Aton` — `Fitted(A.B) ⟺ Surjective(B, DOM(A))`.

Bijective *(Uzaemna Adnaznaqnae\*)*
: `Aton` for which there *exists* an (`Aton`=: **`Inverse`**) whose left and right `Composition` give the `Domain` and `Codomain` of the `Aton`.

> `A⁻¹.A = DOM(A) ∧ A.A⁻¹ = COD(A)`

*NOTE*: `Bijective` splits into `Injective` and `Fitted` — the first gives the `Inverse` its uniqueness, the second its totality; neither side is left unreached.

> `Bijective(A) ⟺ Injective(A) ∧ Fitted(A⁻¹.A) ∧ Fitted(A.A⁻¹)`

## Currying

---

Currying *(Karyng\*)*
: `Aton` from `Atons` over `[x,y]` into an `Atons` that responds to `x` with another `Aton` awaiting `y`.

> `curry :: ([x,y] → z) ≃ (x → (y → z))`

*NOTE*: both sides respond with the same `z`; `Currying` unfolds any arity into a chain of single-`Arg` `Atons`.

---

Partial Application *(Qastkovae Padavanne\*)*
: the `Aton` obtained by supplying some, but not all, of the `Args` a curried `Aton` expects.

> `PartialApp(A, x) := curry(A)(x)`

*NOTE*: the result is an `Aton` of reduced arity, still awaiting the remaining `Args`.
