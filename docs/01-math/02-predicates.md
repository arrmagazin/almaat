---
title: "Binary Predicates"
description: "Indicator and Predicate, the Invertor, the Logitron, the sixteen logical connectives it builds from a truth table, and the Ternary Conditional."
keywords: [math, predicates]
---
## Definitions

Predicate
: any `Aton` with `Indicator` as its `LeftIdentity`.

> `"Predicate" :: #Predicate == Predicate`

*DEF*: an `Aton` *holds* at `x` where its `Indicator` responds `U` to `x`.

---

Verdict
: `Aton` responding `upper` to the two responses of a comparison, `Proston` and `Puston`, otherwise `empty`.

> `"Verdict" := { "U" | "Z" | * -> U | U | Z }`

*NOTE*: a comparison such as `x ∈ S` or `A == B` gives a `Verdict`. A literal law over every `Arg` gives `⊤`, a `Predicate`.

---

Logitron
: it builds a `Predicate` from `P` and `Q`, applying `TT` to `#P`, then the result to `#Q`; from two `Verdicts` it builds a `Verdict`.

> `"Logitron" := <TT, P, Q> { "U" | * -> TT[P][Q] | { x -> TT[#P[x]][#Q[x]] } }[Verdict[P] ; Verdict[Q]]`

*NOTE*: on two `Verdicts` the table reads them at once: `U ∧ U` is `U`, so `(a ∧ b)[x]` passes `x` where both hold. Applied point by point, `U ∧ U` would be `#`.

*NOTE*: `TT` is the one from truth table: for each value of `#P[x]`, one of `Z`, `U`, `!`, `⊤`, applied to `#Q[x]`.

*NOTE*: a `Logitron` is **`commutative`** where `TT[U][Z] IS TT[Z][U]`.

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧[P][Q]` is `P ∧ Q`.

## Logical Connectives

There are sixteen applications of `Logitrons`, one per `TT`.

Contradiction
: `Logitron` that `holds` nowhere.

> `"Contradiction" := Logitron[{ * -> Z }]`

---

Joint Denial
: `Logitron` that `holds` where neither `P` nor `Q` `holds`.

> `"JointDenial" := Logitron[{ "Z" | * -> ! | Z }]`

---

Converse Nonimplication
: `Logitron` that `holds` where `Q` `holds` and `P` does not.

> `"ConverseNonimplication" := Logitron[{ "Z" | * -> U | Z }]`

---

NotFirst
: `Logitron` that `holds` where `P` does not.

> `"NotFirst" := Logitron[{ "Z" | * -> ⊤ | Z }]`

---

Nonimplication
: `Logitron` that `holds` where `P` `holds` and `Q` does not.

> `"Nonimplication" := Logitron[{ "Z" | * -> Z | ! }]`

---

NotSecond
: `Logitron` that `holds` where `Q` does not.

> `"NotSecond" := Logitron[{ * -> ! }]`

---

Exclusive Disjunction
: `Logitron` that `holds` where exactly one of `P` and `Q` `holds`.

> `"ExclusiveDisjunction" := Logitron[{ "Z" | * -> U | ! }]`

---

Alternative Denial
: `Logitron` that `holds` where `P` and `Q` do not both `hold`.

> `"AlternativeDenial" := Logitron[{ "Z" | * -> ⊤ | ! }]`

---

Conjunction
: `Logitron` that `holds` where both `P` and `Q` `hold`.

> `"∧" := Logitron[{ "Z" | * -> Z | U }]`

---

Biconditional
: `Logitron` that `holds` where `P` and `Q` both `hold` or both do not.

> `"Biconditional" := Logitron[{ "Z" | * -> ! | U }]`

---

SecondOnly
: `Logitron` that `holds` where `Q` `holds`.

> `"SecondOnly" := Logitron[{ * -> U }]`

---

Implication
: `Logitron` that `holds` where `Q` `holds` or `P` does not.

> `"⟹" := Logitron[{ "Z" | * -> ⊤ | U }]`

---

FirstOnly
: `Logitron` that `holds` where `P` `holds`.

> `"FirstOnly" := Logitron[{ "Z" | * -> Z | ⊤ }]`

---

Converse Implication
: `Logitron` that `holds` where `P` `holds` or `Q` does not.

> `"ConverseImplication" := Logitron[{ "Z" | * -> ! | ⊤ }]`

---

Disjunction
: `Logitron` that `holds` where `P` or `Q` `holds`.

> `"∨" := Logitron[{ "Z" | * -> U | ⊤ }]`

---

Tautology
: `Logitron` that `holds` everywhere.

> `"Tautology" := Logitron[{ * -> ⊤ }]`

## Ternaries

Ternary Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

> `"?:" := <C, A, B> { x -> { "Z" | * -> B | A }[#C[x]][x] }`

*NOTE*: it reads *if `C` then `A` else `B`*.

*NOTE*: for two `Predicates` `A` and `B`, it is `(C ∧ A) ∨ (!C ∧ B)`.
