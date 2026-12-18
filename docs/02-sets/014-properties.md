---
title: "Properties by Domain and Codomain"
description: "The properties of an Aton by its Domain and Codomain: Endogenous, Endemic, Injective, Surjective, Fitted and Bijective."
keywords: [sets, functions]
---

Endogenous
: any `Aton` whose `Domain` and `Codomain` coincide.

```aton
"Endogenous" :: DOM[Endogenous] == COD[Endogenous]
```

*NOTE*: any `Set` is `Endogenous`.

---

Endemic
: `Atons` sharing both `Domain` and `Codomain`.

```aton
"Endemic" := <A₁,A₂> DOM[A₁] == DOM[A₂] ∧ COD[A₁] == COD[A₂]
```

---

Injective
: any `Aton` whose distinct `Args` never get the same `Spond`.

```aton
"Injective" :: ∀x, y ∈ DOM[Injective]: Injective[x] IS Injective[y] ⟹ x IS y
```

---

Surjective
: any `Aton` *onto* a given `Set` — its `Codomain` *is* that `Set`.

```aton
"Surjective" :: <S> COD[Surjective] == S
```

*NOTE*: the `Set` must be given — `Codomain` *is* the image, so every `Aton` is `Surjective` onto its own `Codomain`.

---

Fitted
: a `Composition` whose outer `Aton` is `valent` on exactly the output of its inner one.

```aton
"Fitted" := <A,B> COD[B] == DOM[A]
```

*NOTE*: `Fitted` *is* `Surjective`, with the target `Set` supplied by the outer `Aton`: `Fitted[A][B] ⟺ B ∈ Surjective[DOM[A]]`.

---

Bijective
: any `Aton` that has an (`Aton` =: **`Inverse`**) whose `Composition` with it leaves only its `Domain` on one side and its `Codomain` on the other.

```aton
"A⁻¹" :: A⁻¹.A == DOM[A] ; A.A⁻¹ == COD[A]
```

*NOTE*: a `Codomain` holds only the `Sponds` actually given, so every `Injective` `Aton` is `Bijective` onto it: `Bijective[A] ⟺ A ∈ Injective`. Being `Bijective` onto a given `Set` `S` adds `A ∈ Surjective[S]`, which `Fitted` states for a `Composition`.

*REF*: (category theory) isomorphism.
