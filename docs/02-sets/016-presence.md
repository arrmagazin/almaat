---
title: "Presence and Absence"
description: "Presence of an Aton, the Universe closed under it, and the Complement and Absence of a Set."
keywords: [sets, universe]
---

Presence
: `Set` of all `Aton` whose `Domain` or `Codomain` contains the reference `Aton`.

```aton
"APPEAR" := <a, x> (a ∈ DOM[x] ? U : a ∈ COD[x])[x]
```

*NOTE*: the existential scope of an entity — every context in which it participates.

---

Universe
: any `Set` closed under `Presence`.

```aton
"Universe" :: ∀k ∈ Universe: APPEAR[k] ⊆ Universe
```

*NOTE*: the `Universe` of discourse for logical reasoning — every entity's full set of contexts is also inside.

*NOTE*: the closure is wide. `Proston` responds to every `Aton` but `Puston`, so a `Universe` that holds one `Aton` holds `Proston`, and then every `Aton` that responds to `Proston`. `Complement` below takes a narrower enclosing `Set` where one is needed.

---

Complement *(Reshta)*
: `Set` of all `Elements` of an enclosing `Set` that do NOT belong to the reference `Set`.

```aton
"∁" := <P, S> P ∖ S
```

*NOTE*: always relative to the enclosing `Set` `P`: a `Universe`, or a narrower `Set` such as a `SampleSpace`.

---

Absence *(Nigda)*
: `Set` of all `Atons` that do NOT belong to the `Universe`.

```aton
"Absence" := <P> U ∖ P
```

*NOTE*: `Complement` is complement *within* `P`; `Absence` is complement *of* `P` — the impossible relative to a given `Universe` of discourse.
