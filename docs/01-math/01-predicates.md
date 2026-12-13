---
title: "Binary Predicates"
description: "Indicator and Predicate, the Invertor, and the Logitron that builds the sixteen binary Predicates from a truth table."
keywords: [math, predicates]
---

Indicator
: `Aton` that responds `empty` only to `Puston`, otherwise `Proston`.

> `# { Z | * -> Z | U }`

*NOTE*: the `.` may be dropped after a one-character symbol (`#`, and `!` below): `#P` is `#.P`.

---

Predicate
: `Aton` that has `Indicator` as its `L-Identity`, so it responds only with `Proston` or `Puston`.

> `Predicate :: #Predicate == Predicate`

*NOTE*: `Puston` is a `Predicate` by definition, and so is `Indicator`: `## == #`.

---

Invertor
: `Predicate` that responds with `Proston` only to `Puston`.

> `! { Z | * -> U | Z }`

---

Logitron
: it builds a `Predicate` from `P` and `Q`, applying `TT` to `#P`, then the result to `#Q`.

> `Logitron <TT, P, Q> { x -> TT[#P[x]][#Q[x]] }`

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧ <P, Q>` is `P ∧ Q`.

*NOTE*: `TT` is the one from truth table: for each value of `#P[x]`, one of `Z`, `U`, `!`, `⊤`, applied to `#Q[x]`.

So there are sixteen, by the values of `#P[x]` and `#Q[x]` (🟩 `U`, 🔴 `Z`):

| Predicate | `TT` | 🟩🟩 | 🟩🔴 | 🔴🟩 | 🔴🔴 |
| --- | --- | --- | --- | --- | --- |
| **Contradiction** | `{ * -> Z }` | 🔴 | 🔴 | 🔴 | 🔴 |
| **Joint Denial** | `{ Z \| U -> ! \| Z }` | 🔴 | 🔴 | 🔴 | 🟩 |
| **Converse Nonimplication** | `{ Z \| U -> U \| Z }` | 🔴 | 🔴 | 🟩 | 🔴 |
| **Negation** of `P` | `{ Z \| U -> ⊤ \| Z }` | 🔴 | 🔴 | 🟩 | 🟩 |
| **Nonimplication** | `{ Z \| U -> Z \| ! }` | 🔴 | 🟩 | 🔴 | 🔴 |
| **Negation** of `Q` | `{ * -> ! }` | 🔴 | 🟩 | 🔴 | 🟩 |
| **Exclusive Disjunction** | `{ Z \| U -> U \| ! }` | 🔴 | 🟩 | 🟩 | 🔴 |
| **Alternative Denial** | `{ Z \| U -> ⊤ \| ! }` | 🔴 | 🟩 | 🟩 | 🟩 |
| **Conjunction** `P ∧ Q` | `{ Z \| U -> Z \| U }` | 🟩 | 🔴 | 🔴 | 🔴 |
| **Biconditional** | `{ Z \| U -> ! \| U }` | 🟩 | 🔴 | 🔴 | 🟩 |
| **Projection** of `Q` | `{ * -> U }` | 🟩 | 🔴 | 🟩 | 🔴 |
| **Implication** `P ⟹ Q` | `{ Z \| U -> ⊤ \| U }` | 🟩 | 🔴 | 🟩 | 🟩 |
| **Projection** of `P` | `{ Z \| U -> Z \| ⊤ }` | 🟩 | 🟩 | 🔴 | 🔴 |
| **Converse Implication** | `{ Z \| U -> ! \| ⊤ }` | 🟩 | 🟩 | 🔴 | 🟩 |
| **Disjunction** `P ∨ Q` | `{ Z \| U -> U \| ⊤ }` | 🟩 | 🟩 | 🟩 | 🔴 |
| **Tautology** | `{ * -> ⊤ }` | 🟩 | 🟩 | 🟩 | 🟩 |

*NOTE*: a row is **`commutative`** where its 🟩🔴 and 🔴🟩 columns agree.
