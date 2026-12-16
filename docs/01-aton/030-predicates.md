---
title: "Binary Predicates"
description: "The Predicate, the Verdict, and the Ternary Conditional that responds as one Aton or another."
keywords: [aton, predicates]
---

## Definitions

Predicate
: any `Aton` with `Indicator` as its `LeftIdentity`.

> `"Predicate" :: #Predicate == Predicate`

*DEF*: an `Aton` *holds* at `x` where its `Indicator` responds `U` to `x`.

---

Verdict
: `Aton` responding `upper` to the two responses of a comparison, `Proston` and `Puston`, otherwise `empty`.

> `"Verdict" := { U | Z | * -> U | U | Z }`

*NOTE*: a comparison such as `x ∈ S` or `A == B` gives a `Verdict`. A literal law over every `Arg` gives `⊤`, a `Predicate`.

---

Ternary Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

> `"?:" := <C, A, B> { x -> { Z | * -> B | A }[#C[x]][x] }`

*NOTE*: it reads *if `C` then `A` else `B`*.
