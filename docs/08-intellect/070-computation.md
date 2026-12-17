---
title: "Computation"
description: "Reasoning mechanized: Data carried through Transformers by a Runtime, expressed as a Program, prescribed by an Algorithm, and judged against a Specification."
keywords: [intellect, computation]
---

Computation *(Liqenne\*)*
: the process of `Reasoning` by executing `Dataflow` on given input by some real `Runtime` until the outcome is evaluated.

> `"Computation" :: Computation: Runtime ⨉ Dataflow ⨉ Data ⇒ Data`

## Data and Transformers

Data *(Danyja\*)*
: a `Text` that contains some `Information`.

> `"Data" :: <Alphabet> Data ∈ Text[Alphabet]`

---

Information *(Infa)*
: a `Message` encoded in `Data` that has precise influence on a receiver.

> `"Information" :: Information: Data ⇒ Message`

---

Transformation *(Perawtvarenne\*)*
: replacing input data with output data in some deterministic way.

> `"Transformation" :: Transformation: Data ⇒ Data`

---

Transformer *(Perawtvaralnik\*)*
: a specific circuit that deterministically consumes input data, transforms it, and provides output data under some `Algorithm`.

> `"Transformer" :: Transformer ∈ deterministic ; Transformer: Algorithm ⇒ Transformation`

---

Dataflow *(Rux Danyx\*)*
: interdependent exchange of computed data between `Transformers` over time.

> `"Dataflow" :: Dataflow: Time ⇒ Transformer ⨉ Transformer ⇒ Data`

---

Runtime *(Vykananne\*)*
: a system of transformers able to execute dataflow — recognize, store, access, interpret, and transform `Data`.

> `"Runtime" :: Runtime ∈ System ; Runtime ⊆ Transformer`

---

Runtime-Contract *(Damova Vykanannia\*)*
: conditions and limitations that guarantee predictable `Runtime` behavior; errors reported when violated.

> `"Runtime-Contract" :: Runtime-Contract: Runtime ⨉ Program ⇒ {U, Z}`

## Program

Program *(Pragrama)*
: Text in some formal language interpreted by a `Runtime` as instructions for `Data` transformations.

> `"Program" :: Program: Runtime ⇒ Transformation`

---

Referential Transparency *(Spasylkavaja Prazrystasc\*)*
: ensuring an expression can be replaced with its value without changing program behavior.

> `"ReferentialTransparency" :: { (e, v) | * -> e == v ⟹ ReferentialTransparency[e] == ReferentialTransparency[v] | U }`

---

Program Equivalence (≡) *(Rawnaznaqnasc\*)*
: ensuring two expressions can be safely swapped in program text.

> `"≡" := <a, b> { C -> (C ∈ ReferentialTransparency ⟹ C[a] == C[b])[C] } == U`

---

Equational Reasoning *(Rawnannae Razvazhanne\*)*
: ability to infer truths about a system from its parts; possible when composed of expressions devoid of side effects.

> `"EquationalReasoning" :: EquationalReasoning: ReferentialTransparency ⇒ Inference`

## Algorithm and Correctness

Algorithm *(Algarytm\*)*
: a prescription for how to apply certain transformations on data pursuing a specific goal; may halt with terminal output or never halt.

> `"Algorithm" :: Algorithm: Goal ⇒ Data ⇒ Data`

---

Specification *(Apisanne\*)*
: formal properties used to outline expected output of an algorithm in correspondence to its input.

> `"Specification" :: Specification: Data ⨉ Data ⇒ {U, Z}`

---

Correctness *(Slushnasc\*)*
: satisfaction of an algorithm's actual computation with respect to a priori defined specification.

> `"Correctness" :: <S> { x -> S[(x, Correctness[x])] IS U }`
