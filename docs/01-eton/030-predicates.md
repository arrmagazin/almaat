---
title: "Binary Predicates"
description: "The Predicate, Hold, Logitron and the sixteen Logical Connectives."
keywords: [eton, predicates, logic]
---

## Predicate

Predicate
: any `Eton` with `Indicator` as its `LeftIdentity`.

```eton
"Predicate" :: #Predicate == Predicate
```

*DEF*: an `Eton` *holds* at `x` where its `Indicator` responds `U` to `x`.

*NOTE*: a comparison such as `x ∈ S` or `A == B` gives `U` or `Z`. A literal law over every `Arg` gives `⊤`, a `Predicate`.

## Logitron

Hold
: `Eton` responding `upper` at `x` where `P` is `U`, or `P[x]` is not `Puston`, otherwise `empty`.

```eton
"Hold" := <P, x> { U ➔ U | * ➔ #[P[x]] }[P]
```

*NOTE*: `Hold[P][x]` is `U` where `P` `holds` at `x`, otherwise `Z`. A bare `#U[x]` is `#[x]`, which an open `x` leaves undecided.

---

Logitron
: it builds a binary `Predicate` from `P` and `Q`, applying `TT`.

```eton
"Logitron" := <TT, P, Q> { x ➔ TT[Hold[P][x]][Hold[Q][x]] }
```

*NOTE*: it reads `P` and `Q` point by point, so it gives a `Predicate`, even from `U` and `Z`: `U ∧ U` is `⊤`, and `(U ∧ U)[x]` is `U`. A guard that passes its `Arg` joins its conditions with `;`: `(a ; b)[x]` is `x` where both hold.

*NOTE*: `TT` is the one from truth table: for each value of `Hold[P][x]`, one of `Z`, `U`, `!`, `⊤`, applied to `Hold[Q][x]`.

*NOTE*: a `Logitron` is **`commutative`** where `TT[U][Z] IS TT[Z][U]`.

*NOTE*: a named `Logitron` can be written infix, between its two `Predicates`: `∧[P][Q]` is `P ∧ Q`.

## Logical Connectives

There are sixteen applications of `Logitrons`, one per `TT`.

Contradiction
: `Logitron` that `holds` nowhere.

```eton
"Contradiction" := Logitron[{ * ➔ Z }]
```

---

Joint Denial
: `Logitron` that `holds` where neither `P` nor `Q` `holds`.

```eton
"JointDenial" := Logitron[{ Z ➔ ! | * ➔ Z }]
```

---

Converse Nonimplication
: `Logitron` that `holds` where `Q` `holds` and `P` does not.

```eton
"ConverseNonimplication" := Logitron[{ Z ➔ U | * ➔ Z }]
```

---

NotFirst
: `Logitron` that `holds` where `P` does not.

```eton
"NotFirst" := Logitron[{ Z ➔ ⊤ | * ➔ Z }]
```

---

Nonimplication
: `Logitron` that `holds` where `P` `holds` and `Q` does not.

```eton
"Nonimplication" := Logitron[{ Z ➔ Z | * ➔ ! }]
```

---

NotSecond
: `Logitron` that `holds` where `Q` does not.

```eton
"NotSecond" := Logitron[{ * ➔ ! }]
```

---

Exclusive Disjunction
: `Logitron` that `holds` where exactly one of `P` and `Q` `holds`.

```eton
"ExclusiveDisjunction" := Logitron[{ Z ➔ U | * ➔ ! }]
```

---

Alternative Denial
: `Logitron` that `holds` where `P` and `Q` do not both `hold`.

```eton
"AlternativeDenial" := Logitron[{ Z ➔ ⊤ | * ➔ ! }]
```

---

Conjunction
: `Logitron` that `holds` where both `P` and `Q` `hold`.

```eton
"∧" := Logitron[{ Z ➔ Z | * ➔ U }]
```

---

Biconditional
: `Logitron` that `holds` where `P` and `Q` both `hold` or both do not.

```eton
"Biconditional" := Logitron[{ Z ➔ ! | * ➔ U }]
```

---

SecondOnly
: `Logitron` that `holds` where `Q` `holds`.

```eton
"SecondOnly" := Logitron[{ * ➔ U }]
```

---

Implication
: `Logitron` that `holds` where `Q` `holds` or `P` does not.

```eton
"⟹" := Logitron[{ Z ➔ ⊤ | * ➔ U }]
```

---

FirstOnly
: `Logitron` that `holds` where `P` `holds`.

```eton
"FirstOnly" := Logitron[{ Z ➔ Z | * ➔ ⊤ }]
```

---

Converse Implication
: `Logitron` that `holds` where `P` `holds` or `Q` does not.

```eton
"ConverseImplication" := Logitron[{ Z ➔ ! | * ➔ ⊤ }]
```

---

Disjunction
: `Logitron` that `holds` where `P` or `Q` `holds`.

```eton
"∨" := Logitron[{ Z ➔ U | * ➔ ⊤ }]
```

---

Tautology
: `Logitron` that `holds` everywhere.

```eton
"Tautology" := Logitron[{ * ➔ ⊤ }]
```
