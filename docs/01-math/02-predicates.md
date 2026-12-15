---
title: "Binary Predicates"
description: "Indicator and Predicate, the Invertor, the Logitron, the sixteen logical connectives it builds from a truth table, and the Ternary Conditional."
keywords: [math, predicates]
---

## Definitions

Indicator
: `Aton` that responds `empty` only to `Puston`, otherwise `Proston`.

> `# { Z | * -> Z | U }`

*NOTE*: `## == #`.

---

Invertor
: `Predicate` that responds with `Proston` only to `Puston`.

> `! { Z | * -> U | Z }`

---

Veron (`T`)
: `Aton` that *always* responds with `Proston`.

> `"⊤" := { * -> U }`

---

Predicate
: `Aton` with `Indicator` as its `L-Identity`.

> `Predicate :: #Predicate == Predicate`

*DEF*: an `Aton` *holds* at `x` where its `Indicator` responds `U` to `x`.

---

Logitron
: it builds a `Predicate` from `P` and `Q`, applying `TT` to `#P`, then the result to `#Q`.

> `Logitron <TT, P, Q> { x -> TT[#P[x]][#Q[x]] }`

*NOTE*: `TT` is the one from truth table: for each value of `#P[x]`, one of `Z`, `U`, `!`, `⊤`, applied to `#Q[x]`.

*NOTE*: a `Logitron` is **`commutative`** where `TT[U][Z]` is `TT[Z][U]`: `Contradiction`, `Joint Denial`, `Exclusive Disjunction`, `Alternative Denial`, `Conjunction`, `Biconditional`, `Disjunction` and `Tautology`.

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧ <P, Q>` is `P ∧ Q`.

## Logical Connectives

There are sixteen fixations of `Logitrons`, one per `TT`.

Contradiction
: `Logitron` that `holds` nowhere.

> `Contradiction <P, Q> := Logitron<{ * -> Z }, P, Q>`

---

Joint Denial
: `Logitron` that `holds` where neither `P` nor `Q` `holds`.

> `JointDenial <P, Q> := Logitron<{ Z | U -> ! | Z }, P, Q>`

---

Converse Nonimplication
: `Logitron` that `holds` where `Q` `holds` and `P` does not.

> `ConverseNonimplication <P, Q> := Logitron<{ Z | U -> U | Z }, P, Q>`

---

NotFirst
: `Logitron` that `holds` where `P` does not.

> `NotFirst <P, Q> := Logitron<{ Z | U -> ⊤ | Z }, P, Q>`

---

Nonimplication
: `Logitron` that `holds` where `P` `holds` and `Q` does not.

> `Nonimplication <P, Q> := Logitron<{ Z | U -> Z | ! }, P, Q>`

---

NotSecond
: `Logitron` that `holds` where `Q` does not.

> `NotSecond <P, Q> := Logitron<{ * -> ! }, P, Q>`

---

Exclusive Disjunction
: `Logitron` that `holds` where exactly one of `P` and `Q` `holds`.

> `ExclusiveDisjunction <P, Q> := Logitron<{ Z | U -> U | ! }, P, Q>`

---

Alternative Denial
: `Logitron` that `holds` where `P` and `Q` do not both `hold`.

> `AlternativeDenial <P, Q> := Logitron<{ Z | U -> ⊤ | ! }, P, Q>`

---

Conjunction
: `Logitron` that `holds` where both `P` and `Q` `hold`.

> `∧ <P, Q> := Logitron<{ Z | U -> Z | U }, P, Q>`

---

Biconditional
: `Logitron` that `holds` where `P` and `Q` both `hold` or both do not.

> `Biconditional <P, Q> := Logitron<{ Z | U -> ! | U }, P, Q>`

---

SecondOnly
: `Logitron` that `holds` where `Q` `holds`.

> `SecondOnly <P, Q> := Logitron<{ * -> U }, P, Q>`

---

Implication
: `Logitron` that `holds` where `Q` `holds` or `P` does not.

> `⟹ <P, Q> := Logitron<{ Z | U -> ⊤ | U }, P, Q>`

---

FirstOnly
: `Logitron` that `holds` where `P` `holds`.

> `FirstOnly <P, Q> := Logitron<{ Z | U -> Z | ⊤ }, P, Q>`

---

Converse Implication
: `Logitron` that `holds` where `P` `holds` or `Q` does not.

> `ConverseImplication <P, Q> := Logitron<{ Z | U -> ! | ⊤ }, P, Q>`

---

Disjunction
: `Logitron` that `holds` where `P` or `Q` `holds`.

> `∨ <P, Q> := Logitron<{ Z | U -> U | ⊤ }, P, Q>`

---

Tautology
: `Logitron` that `holds` everywhere.

> `Tautology <P, Q> := Logitron<{ * -> ⊤ }, P, Q>`

## Ternaries

Ternary Conditional
: `Aton` that responds as `A` where `C` `holds`, and as `B` elsewhere.

> `?: <C, A, B> { x -> { Z | U -> B | A }[#C[x]][x] }`

*NOTE*: it reads *if `C` then `A` else `B`*.

*NOTE*: for two `Predicates` `A` and `B`, it is `(C ∧ A) ∨ (!C ∧ B)`.
