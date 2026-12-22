---
title: "Computation"
description: "Reasoning mechanized: Data carried through Transformers by a Runtime, expressed as a Program, prescribed by an Algorithm, and judged against a Specification."
keywords: [intellect, computation]
---

## Algorithm and Correctness

Algorithm *(Algarytm\*)*
: a prescription for how to apply certain transformations on data pursuing a specific goal; may halt with terminal output or never halt.

```eton
"Algorithm" := Data ⇒ Data
```

---

Specification *(Speka)*
: formal properties used to outline expected output of an algorithm in correspondence to its input.

```eton
"Specification" := Data ⨉ Data ⇒ {U, Z}
```

---

Correctness *(Slushnost)*
: satisfaction of an algorithm's actual computation with respect to a priori defined specification.

```eton
"Correctness" :: <S> { x ➔ S[(x, Correctness[x])] IS U }
```

## Transformers

Transformation *(Perawtvarenne\*)*
: replacing input data with output data in some deterministic way.

```eton
"Transformation" := Data ⇒ Data
```

---

Transformer *(Perawtvaralnik\*)*
: a specific circuit that deterministically consumes input data, transforms it, and provides output data under some `Algorithm`.

```eton
"Transformer" :: Transformer ∈ deterministic ; Transformer: Algorithm ⇒ Transformation
```

---

Dataflow *(Rux Danyx\*)*
: interdependent exchange of computed data between `Transformers` over time.

```eton
"Dataflow" := Time ⇒ Transformer ⨉ Transformer ⇒ Data
```

---

Runtime *(Vykananne\*)*
: a system of transformers able to execute dataflow — recognize, store, access, interpret, and transform `Data`.

```eton
"Runtime" :: Runtime ∈ System ; Runtime ⊆ Transformer
```

---

Computation *(Liqenne\*)*
: the process of `Reasoning` by executing `Dataflow` on given input by some real `Runtime` until the outcome is evaluated.

```eton
"Computation" := Runtime ⨉ Dataflow ⨉ Data ⇒ Data
```

## Program

Program *(Pragrama)*
: Text in some formal language interpreted by a `Runtime` as instructions for `Data` transformations.

```eton
"Program" := Runtime ⇒ Transformation
```

---

Runtime-Contract *(Damova Vykanannia\*)*
: conditions and limitations that guarantee predictable `Runtime` behavior; errors reported when violated.

```eton
"Runtime-Contract" := Runtime ⨉ Program ⇒ {U, Z}
```

---

Referential Transparency *(Spasylkavaja Prazrystost)*
: ensuring an expression can be replaced with its value without changing program behavior.

```eton
"ReferentialTransparency" :: ∀e, v ∈ U: e == v ⟹ ReferentialTransparency[e] == ReferentialTransparency[v]
```

---

Program Equivalence (≡) *(Rawnaznaqnost)*
: ensuring two expressions can be safely swapped in program text.

```eton
"≡" := <a, b> ∀C ∈ ReferentialTransparency: C[a] == C[b]
```

---

Equational Reasoning *(Rawnannae Razvazhanne\*)*
: ability to infer truths about a system from its parts; possible when composed of expressions devoid of side effects.

```eton
"EquationalReasoning" := ReferentialTransparency ⇒ Inference
```
