---
title: "Binary Predicates"
description: "The Predicate, Hold, Logitron and the sixteen Logical Connectives."
keywords: [aton, predicates, logic]
---

## Predicate

Predicate
: any `Aton` with `Indicator` as its `LeftIdentity`.

```aton
"Predicate" :: #Predicate == Predicate
```

*DEF*: an `Aton` *holds* at `x` where its `Indicator` responds `U` to `x`.

*NOTE*: a comparison such as `x ∈ S` or `A == B` gives `U` or `Z`. A literal law over every `Arg` gives `⊤`, a `Predicate`.

## Logitron

Hold
: `Aton` responding `upper` at `x` where `P` is `U`, or `P[x]` is not `Puston`, otherwise `empty`.

```aton
"Hold" := <P, x> { U | * -> U | #[P[x]] }[P]
```

*NOTE*: `Hold[P][x]` is `U` where `P` `holds` at `x`, otherwise `Z`. A bare `#U[x]` is `#[x]`, which an open `x` leaves undecided.

---

Logitron
: it builds a binary `Predicate` from `P` and `Q`, applying `TT`.

```aton
"Logitron" := <TT, P, Q> { x -> TT[Hold[P][x]][Hold[Q][x]] }
```

*NOTE*: it reads `P` and `Q` point by point, so it gives a `Predicate`, even from `U` and `Z`: `U ∧ U` is `⊤`, and `(U ∧ U)[x]` is `U`. A guard that passes its `Arg` joins its conditions with `;`: `(a ; b)[x]` is `x` where both hold.

*NOTE*: `TT` is the one from truth table: for each value of `Hold[P][x]`, one of `Z`, `U`, `!`, `⊤`, applied to `Hold[Q][x]`.

*NOTE*: a `Logitron` is **`commutative`** where `TT[U][Z] IS TT[Z][U]`.

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧[P][Q]` is `P ∧ Q`.

## Logical Connectives

There are sixteen applications of `Logitrons`, one per `TT`.

Contradiction
: `Logitron` that `holds` nowhere.

```aton
"Contradiction" := Logitron[{ * -> Z }]
```

---

Joint Denial
: `Logitron` that `holds` where neither `P` nor `Q` `holds`.

```aton
"JointDenial" := Logitron[{ Z | * -> ! | Z }]
```

---

Converse Nonimplication
: `Logitron` that `holds` where `Q` `holds` and `P` does not.

```aton
"ConverseNonimplication" := Logitron[{ Z | * -> U | Z }]
```

---

NotFirst
: `Logitron` that `holds` where `P` does not.

```aton
"NotFirst" := Logitron[{ Z | * -> ⊤ | Z }]
```

---

Nonimplication
: `Logitron` that `holds` where `P` `holds` and `Q` does not.

```aton
"Nonimplication" := Logitron[{ Z | * -> Z | ! }]
```

---

NotSecond
: `Logitron` that `holds` where `Q` does not.

```aton
"NotSecond" := Logitron[{ * -> ! }]
```

---

Exclusive Disjunction
: `Logitron` that `holds` where exactly one of `P` and `Q` `holds`.

```aton
"ExclusiveDisjunction" := Logitron[{ Z | * -> U | ! }]
```

---

Alternative Denial
: `Logitron` that `holds` where `P` and `Q` do not both `hold`.

```aton
"AlternativeDenial" := Logitron[{ Z | * -> ⊤ | ! }]
```

---

Conjunction
: `Logitron` that `holds` where both `P` and `Q` `hold`.

```aton
"∧" := Logitron[{ Z | * -> Z | U }]
```

---

Biconditional
: `Logitron` that `holds` where `P` and `Q` both `hold` or both do not.

```aton
"Biconditional" := Logitron[{ Z | * -> ! | U }]
```

---

SecondOnly
: `Logitron` that `holds` where `Q` `holds`.

```aton
"SecondOnly" := Logitron[{ * -> U }]
```

---

Implication
: `Logitron` that `holds` where `Q` `holds` or `P` does not.

```aton
"⟹" := Logitron[{ Z | * -> ⊤ | U }]
```

---

FirstOnly
: `Logitron` that `holds` where `P` `holds`.

```aton
"FirstOnly" := Logitron[{ Z | * -> Z | ⊤ }]
```

---

Converse Implication
: `Logitron` that `holds` where `P` `holds` or `Q` does not.

```aton
"ConverseImplication" := Logitron[{ Z | * -> ! | ⊤ }]
```

---

Disjunction
: `Logitron` that `holds` where `P` or `Q` `holds`.

```aton
"∨" := Logitron[{ Z | * -> U | ⊤ }]
```

---

Tautology
: `Logitron` that `holds` everywhere.

```aton
"Tautology" := Logitron[{ * -> ⊤ }]
```
