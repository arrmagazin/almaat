---
title: "Logical Connectives"
description: "The sixteen logical connectives, one Logitron per truth table, from Contradiction to Tautology."
keywords: [aton, predicates, logic]
---
## Logical Connectives

There are sixteen applications of `Logitrons`, one per `TT`.

Contradiction
: `Logitron` that `holds` nowhere.

> `"Contradiction" := Logitron[{ * -> Z }]`

---

Joint Denial
: `Logitron` that `holds` where neither `P` nor `Q` `holds`.

> `"JointDenial" := Logitron[{ Z | * -> ! | Z }]`

---

Converse Nonimplication
: `Logitron` that `holds` where `Q` `holds` and `P` does not.

> `"ConverseNonimplication" := Logitron[{ Z | * -> U | Z }]`

---

NotFirst
: `Logitron` that `holds` where `P` does not.

> `"NotFirst" := Logitron[{ Z | * -> ⊤ | Z }]`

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

> `"ExclusiveDisjunction" := Logitron[{ Z | * -> U | ! }]`

---

Alternative Denial
: `Logitron` that `holds` where `P` and `Q` do not both `hold`.

> `"AlternativeDenial" := Logitron[{ Z | * -> ⊤ | ! }]`

---

Conjunction
: `Logitron` that `holds` where both `P` and `Q` `hold`.

> `"∧" := Logitron[{ Z | * -> Z | U }]`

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

> `"⟹" := Logitron[{ Z | * -> ⊤ | U }]`

---

FirstOnly
: `Logitron` that `holds` where `P` `holds`.

> `"FirstOnly" := Logitron[{ Z | * -> Z | ⊤ }]`

---

Converse Implication
: `Logitron` that `holds` where `P` `holds` or `Q` does not.

> `"ConverseImplication" := Logitron[{ Z | * -> ! | ⊤ }]`

---

Disjunction
: `Logitron` that `holds` where `P` or `Q` `holds`.

> `"∨" := Logitron[{ Z | * -> U | ⊤ }]`

---

Tautology
: `Logitron` that `holds` everywhere.

> `"Tautology" := Logitron[{ * -> ⊤ }]`
