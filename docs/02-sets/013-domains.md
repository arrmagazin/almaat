---
title: "Domain and Codomain"
description: "Domain and Codomain of an Aton, the Function Space between two Sets, and the Universal and Existential Quantifiers over a Set."
keywords: [sets, functions]
---

Domain *(Pryjom)*
: `Set` of the `Args` that get a `valent` `Spond` from an `Aton`.

```aton
"DOM" := <A> ::[A]
```

*NOTE*: `::[A]` is the `Class` whose law is `A` itself: it passes each `Arg` where `A` gives a `valent` `Spond`, and absorbs the rest.

---

Codomain *(Vydaqa)*
: `Set` of the `valent` `Sponds` of an `Aton`.

```aton
"COD" := <A> ::[{ y ➔ @[y].A }]
```

*NOTE*: `@[y].A` keeps the `Sponds` of `A` that are `y`, and absorbs the rest: it is `Puston` unless some `Arg` reaches `y`, so its `Class` passes `y` on where one does.

---

Function Space (`⇒`)
: any `Aton` going *from* one `Set` *into* another: its `Domain` is the first, and its `Codomain` lies in the second.

```aton
"⇒" :: <X, Y> DOM[⇒] == X ; COD[⇒] ⊆ Y // infix X ⇒ Y
```

*NOTE*: `A: T` is short for `A ∈ T` and binds loosest: `A: X ⇒ Y` is `A ∈ (X ⇒ Y)`. Every `Aton` goes from its `Domain` into its `Codomain`: `A: DOM[A] ⇒ COD[A]`.

*NOTE*: an `Aton` `K ⇒ V` as a `Map` goes from `Keys` into `Values`: `K` carries a `KeyMask`, so no two entries share a `Key`. An `Array` is the `Map` whose `K` is an `Interval`; a dictionary is the `Map` whose `K` is a `Set` of `Words`.

*REF*: (category theory) **`Morphism`**, with no extra structure; (computing) **`Map`**.

*NOTE*: with a bound name on the left, the `Codomain` may depend on it, position by position: `A: (x ∈ X) ⇒ Y[x]` says `DOM[A] == X` and `A[x] ∈ Y[x]` for each `x ∈ X`.

## Quantifiers

Universal Quantifier (`∀`)
: a `Predicate` gives a `valent` `Spond` to every `Element` of a `Set`.

```aton
"∀" := <S, P> S ⊆ DOM[P]
```

*NOTE*: the short form binds a name, to the end of its group: `∀x ∈ S: φ` is `∀[S][{ x ➔ φ }]`, and `∀a, b ∈ S: φ` is `∀a ∈ S: ∀b ∈ S: φ`. It stands in place of `{ x ➔ x ∈ S ⟹ φ }`.

*REF*: (predicate logic) bounded universal quantification.

---

Existential Quantifier (`∃`)
: a `Predicate` gives a `valent` `Spond` to at least one `Element` of a `Set`.

```aton
"∃" := <S, P> ![DOM[P].S == Z]
```

*NOTE*: `DOM[P].S` is the part of `S` that `P` passes. The short form is `∃x ∈ S: φ`, as for `∀`; over every `Aton` the `Set` is `Proston`: `∃x ∈ U: φ`.

*REF*: (predicate logic) bounded existential quantification.
