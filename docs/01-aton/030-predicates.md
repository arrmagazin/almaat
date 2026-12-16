---
title: "Binary Predicates"
description: "The Predicate, the Verdict, the Logitron that builds a Predicate from a truth table, and the Ternary Conditional."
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

Logitron
: it builds a `Predicate` from `P` and `Q`, applying `TT` to `#P`, then the result to `#Q`; from two `Verdicts` it builds a `Verdict`.

> `"Logitron" := <TT, P, Q> { U | * -> TT[P][Q] | { x -> TT[#P[x]][#Q[x]] } }[Verdict[P] ; Verdict[Q]]`

*NOTE*: on two `Verdicts` the table reads them at once: `U ∧ U` is `U`, so `(a ∧ b)[x]` passes `x` where both hold. Applied point by point, `U ∧ U` would be `#`.

*NOTE*: `TT` is the one from truth table: for each value of `#P[x]`, one of `Z`, `U`, `!`, `⊤`, applied to `#Q[x]`.

*NOTE*: a `Logitron` is **`commutative`** where `TT[U][Z] IS TT[Z][U]`.

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧[P][Q]` is `P ∧ Q`.

## Ternaries

Ternary Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

> `"?:" := <C, A, B> { x -> { Z | * -> B | A }[#C[x]][x] }`

*NOTE*: it reads *if `C` then `A` else `B`*.

*NOTE*: for two `Predicates` `A` and `B`, it is `(C ∧ A) ∨ (!C ∧ B)`.
