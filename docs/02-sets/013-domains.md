---
title: "Domain and Codomain"
description: "Domain and Codomain of an Aton, the Function Space between two Sets, and the properties they define: Endogenous, Endemic, Injective, Surjective, Fitted and Bijective, the Sole Element of a Set, and the Universal and Existential Quantifiers over a Set."
keywords: [sets, functions]
---

Domain *(Pryjom)*
: `Set` of the `Args` that get a `valent` `Spond` from an `Aton`.

> `"DOM" := <A> { x -> #A[x][x] }`

*NOTE*: `#A` is `A`'s own test: `Proston` where `A` gives a `valent` `Spond`, `Puston` elsewhere. Applied to the `Arg` once more, it passes the `Arg` on or absorbs it.

---

Codomain *(Vydaqa)*
: `Set` of the `valent` `Sponds` of an `Aton`.

> `"COD" := <A> { y -> #[DOM[@[y].A]][y] }`

*NOTE*: `DOM[@[y].A]` is the `Set` of `Args` that `A` sends to `y`; `#` passes `y` on where that `Set` is not `Puston`.

---

Function Space (`⇒`)
: any `Aton` going *from* one `Set` *into* another: its `Domain` is the first, and its `Codomain` lies in the second.

> `"⇒" :: <X, Y> DOM[⇒] == X ; COD[⇒] ⊆ Y` — infix `X ⇒ Y`

*NOTE*: `A: T` is short for `A ∈ T` and binds loosest: `A: X ⇒ Y` is `A ∈ (X ⇒ Y)`. Every `Aton` goes from its `Domain` into its `Codomain`: `A: DOM[A] ⇒ COD[A]`.

*NOTE*: an `Aton` `K ⇒ V` as a `Map` goes from `Keys` into `Values`: `K` carries a `KeyMask`, so no two entries share a `Key`. An `Array` is the `Map` whose `K` is an `Interval`; a dictionary is the `Map` whose `K` is a `Set` of `Words`.

*REF*: (category theory) **`Morphism`**, with no extra structure; (computing) **`Map`**.

*NOTE*: with a bound name on the left, the `Codomain` may depend on it, position by position: `A: (x ∈ X) ⇒ Y[x]` says `DOM[A] == X` and `A[x] ∈ Y[x]` for each `x ∈ X`.

## Properties by Domain and Codomain

Endogenous
: any `Aton` whose `Domain` and `Codomain` coincide.

> `"Endogenous" :: DOM[Endogenous] == COD[Endogenous]`

*NOTE*: any `Set` is `Endogenous`.

---

Endemic
: `Atons` sharing both `Domain` and `Codomain`.

> `"Endemic" := <A₁,A₂> DOM[A₁] == DOM[A₂] ∧ COD[A₁] == COD[A₂]`

---

Injective
: any `Aton` whose distinct `Args` never get the same `Spond`.

> `"Injective" :: { (x, y) | * -> ({x, y} ⊆ DOM[Injective] ∧ (Injective[x] IS Injective[y])) ⟹ x IS y | U }`

---

Surjective
: any `Aton` *onto* a given `Set` — its `Codomain` *is* that `Set`.

> `"Surjective" :: <S> COD[Surjective] == S`

*NOTE*: the `Set` must be given — `Codomain` *is* the image, so every `Aton` is `Surjective` onto its own `Codomain`.

---

Fitted
: a `Composition` whose outer `Aton` is `valent` on exactly the output of its inner one.

> `"Fitted" := <A,B> COD[B] == DOM[A]`

*NOTE*: `Fitted` *is* `Surjective`, with the target `Set` supplied by the outer `Aton`: `Fitted[A][B] ⟺ B ∈ Surjective[DOM[A]]`.

---

Bijective
: any `Aton` that has an (`Aton` =: **`Inverse`**) whose `Composition` with it leaves only its `Domain` on one side and its `Codomain` on the other.

> `"A⁻¹" :: A⁻¹.A == DOM[A] ; A.A⁻¹ == COD[A]`

*NOTE*: a `Codomain` holds only the `Sponds` actually given, so every `Injective` `Aton` is `Bijective` onto it: `Bijective[A] ⟺ A ∈ Injective`. Being `Bijective` onto a given `Set` `S` adds `A ∈ Surjective[S]`, which `Fitted` states for a `Composition`.

*REF*: (category theory) isomorphism.

---

Sole
: the one `Element` of a `Set` that has exactly one.

> `"ι" := @⁻¹`

*NOTE*: the classical definite description `ιx: φ(x)`, *the* `x` such that `φ(x)`. `Ton` is `Injective`, so it has an `Inverse`: `ι[@[a]] IS a` for every `a`. The equation holds up to `==`: any `Set` `== @[a]` gives `a`. It turns a `Class` that a law narrows to one `Aton` into that `Aton`, as `Slice` does with `Rank`.

## Quantifiers

Universal Quantifier (`∀`)
: a `Predicate` gives a `valent` `Spond` to every `Element` of a `Set`.

> `"∀" := <S, P> S ⊆ DOM[P]`

*NOTE*: the short form binds a name, to the end of its group: `∀x ∈ S: φ` is `∀[S][{ x -> φ }]`, and `∀a, b ∈ S: φ` is `∀a ∈ S: ∀b ∈ S: φ`. It stands in place of `{ x -> x ∈ S ⟹ φ }`.

*REF*: (predicate logic) bounded universal quantification.

---

Existential Quantifier (`∃`)
: a `Predicate` gives a `valent` `Spond` to at least one `Element` of a `Set`.

> `"∃" := <S, P> ![DOM[P].S == Z]`

*NOTE*: `DOM[P].S` is the part of `S` that `P` passes. The short form is `∃x ∈ S: φ`, as for `∀`; over every `Aton` the `Set` is `Proston`: `∃x ∈ U: φ`.

*REF*: (predicate logic) bounded existential quantification.
