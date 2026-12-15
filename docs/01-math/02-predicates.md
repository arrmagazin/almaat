---
title: "Binary Predicates"
description: "Indicator and Predicate, the Invertor, the Logitron, the sixteen logical connectives it builds from a truth table, and the Ternary Conditional."
keywords: [math, predicates]
---
## Definitions

Predicate
: `Aton` with `Indicator` as its `LeftIdentity`.

> `"Predicate" :: #Predicate == Predicate`

*DEF*: an `Aton` *holds* at `x` where its `Indicator` responds `U` to `x`.

---

Logitron
: it builds a `Predicate` from `P` and `Q`, applying `TT` to `#P`, then the result to `#Q`.

> `"Logitron" := <TT, P, Q> { * -> TT[#P[*]][#Q[*]] }`

*NOTE*: `TT` is the one from truth table: for each value of `#P[x]`, one of `Z`, `U`, `!`, `⊤`, applied to `#Q[x]`.

*NOTE*: a `Logitron` is **`commutative`** where `TT[U][Z] IS TT[Z][U]`.

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧[P][Q]` is `P ∧ Q`.

## Logical Connectives

There are sixteen fixations of `Logitrons`, one per `TT`.

Contradiction
: `Logitron` that `holds` nowhere.

> `"Contradiction" := Logitron[{ * -> Z }]`

---

Joint Denial
: `Logitron` that `holds` where neither `P` nor `Q` `holds`.

> `"JointDenial" := Logitron[{ Z | U -> ! | Z }]`

---

Converse Nonimplication
: `Logitron` that `holds` where `Q` `holds` and `P` does not.

> `"ConverseNonimplication" := Logitron[{ Z | U -> U | Z }]`

---

NotFirst
: `Logitron` that `holds` where `P` does not.

> `"NotFirst" := Logitron[{ Z | U -> ⊤ | Z }]`

---

Nonimplication
: `Logitron` that `holds` where `P` `holds` and `Q` does not.

> `"Nonimplication" := Logitron[{ Z | * -> Z | ! }]`

---

NotSecond
: `Logitron` that `holds` where `Q` does not.

> `"NotSecond" := Logitron[{ * -> ! }]`

---

Exclusive Disjunction
: `Logitron` that `holds` where exactly one of `P` and `Q` `holds`.

> `"ExclusiveDisjunction" := Logitron[{ Z | U -> U | ! }]`

---

Alternative Denial
: `Logitron` that `holds` where `P` and `Q` do not both `hold`.

> `"AlternativeDenial" := Logitron[{ Z | U -> ⊤ | ! }]`

---

Conjunction
: `Logitron` that `holds` where both `P` and `Q` `hold`.

> `"∧" := Logitron[{ Z | U -> Z | U }]`

---

Biconditional
: `Logitron` that `holds` where `P` and `Q` both `hold` or both do not.

> `"Biconditional" := Logitron[{ Z | * -> ! | U }]`

---

SecondOnly
: `Logitron` that `holds` where `Q` `holds`.

> `"SecondOnly" := Logitron[{ * -> U }]`

---

Implication
: `Logitron` that `holds` where `Q` `holds` or `P` does not.

> `"⟹" := Logitron[{ Z | U -> ⊤ | U }]`

---

FirstOnly
: `Logitron` that `holds` where `P` `holds`.

> `"FirstOnly" := Logitron[{ Z | U -> Z | ⊤ }]`

---

Converse Implication
: `Logitron` that `holds` where `P` `holds` or `Q` does not.

> `"ConverseImplication" := Logitron[{ Z | U -> ! | ⊤ }]`

---

Disjunction
: `Logitron` that `holds` where `P` or `Q` `holds`.

> `"∨" := Logitron[{ Z | U -> U | ⊤ }]`

---

Tautology
: `Logitron` that `holds` everywhere.

> `"Tautology" := Logitron[{ * -> ⊤ }]`

## Ternaries

Ternary Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

> `"?:" := <C, A, B> { x -> { Z | U -> B | A }[#C[x]][x] }`

*NOTE*: it reads *if `C` then `A` else `B`*.

*NOTE*: for two `Predicates` `A` and `B`, it is `(C ∧ A) ∨ (!C ∧ B)`.

## Sources

- [First-order logic (Wikipedia)](https://en.wikipedia.org/wiki/First-order_logic) — predicate logic in the classical sense.
- [Boolean algebra (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra) — structure formed by predicates on a fixed `Universe`.
- [De Morgan's laws (Wikipedia)](https://en.wikipedia.org/wiki/De_Morgan%27s_laws) — duality of `∧`/`∨` under negation.
- [Universal quantification (Wikipedia)](https://en.wikipedia.org/wiki/Universal_quantification) and [Existential quantification (Wikipedia)](https://en.wikipedia.org/wiki/Existential_quantification) — quantifier semantics.
