---
title: "Mind"
description: "Mind as a System of Neuron and Sensor — thought as state and memory as disposition."
keywords: [intellect, mind]
---

## The Substrate

In a `System`, a source is any `Aton` characterized primarily by the values it produces for other `Participant`s.

---

Sensor *(Datqyk)*
: any `Participant` that outputs a numerical Weight in response to external `Communication`.

```aton
"Sensor" :: <M, r> Sensor ∈ Participant ; Sensor ∈ M ; r: Communication ⇒ Number ; ∀i ∈ DOM[Sensor]: ∃A ∈ Participant ∖ M: Sensor[i + 1] = r[Communication[A][Sensor]]
```

*NOTE*: `M` is the `Mind` the `Sensor` belongs to, so `A` is outside it. Within the `Mind`'s internal topology, `Sensor` is a source (origin): it converts `Communication` from outside the `Mind` into an internal `Signal`.

---

Neuron *(Nejron)*
: a `Participant` that outputs a numerical Weight equal to the weighted sum of evaluations of `Neuron`s/`Sensors` in its Context.

```aton
"Neuron" :: <C, w> Neuron ∈ Participant ; C ⊆ Neuron ∪ Sensor ; w: C ⇒ Number ; ∀i ∈ DOM[Neuron]: Neuron[i + 1] = Σc ∈ C: w[c] × c[i]
```

*NOTE*: each `Neuron` is a tiny weighted `Composition` over its Context.

*NOTE*: a brain cell works the same way with a threshold. Excitatory inputs push it toward the threshold and inhibitory inputs away; once it crosses, it fires an all-or-none spike, and a stronger stimulus shows as more spikes per second, not bigger ones.[^1]

---

Mind *(Razvaga)*
: any `System` of `Neuron` and `Sensor`.

```aton
"Mind" :: Mind ∈ System ; Mind ⊆ Neuron ∪ Sensor
```

*NOTE*: a `Mind` is a `System` whose **`State`** is `Thought` (the distribution of weights across `Neuron`s), whose internal **`Communication`** is the weighted signals between `Neuron`s, and whose **`Behavior`** is the projection of `Thought` into actions or expressed words (speech, motor output, writing).

---

Thought *(Dumka)*
: any distribution of Weight across `Neuron`s.

```aton
"Thought" := Neuron ⇒ Number
```

*NOTE*: the internal representation — the pattern of activation across the network. `Thought` is the `Mind`'s `State`, not its `Behavior`.

---

Signal *(Zyk\*)*
: any distribution of Weight across `Sensor`s.

```aton
"Signal" := Sensor ⇒ Number
```

*NOTE*: the external stimulus pattern — the input projection from the `Environment` into the `Mind`.

---

Codebook *(Kodavik\*)*
: any mapping a `Mind` holds between `Signal` and `Thought`.

```aton
"Codebook" := Signal ⇒ Thought ⇒ {U, Z}
```

*NOTE*: what encodes a `Thought` for transmission and decodes an arriving `Signal`. Two `Minds` communicate reliably only where their `Codebooks` agree.

---

Message *(Vestka)*
: a `Signal` intended by a source to be decoded by a receiver's `Codebook`.

```aton
"Message" :: <C> C: Codebook ; Message ∈ Signal ; ∃t ∈ Thought: C[Message][t]
```

*NOTE*: the unit `Communication` exchanges. A `Message` is a `Signal` viewed *under* a sender's intent and a receiver's decoding apparatus — not raw sensory pattern but pattern shaped for transmission.

---

Memory *(Pamiac)*
: a persistent modification of `Neuron` weights such that prior `Thought` can be re-evoked by partial `Signal`.

```aton
"Memory" := Signal ⇒ Thought
```

*NOTE*: Compression of past `Signals` into the structure of the `Mind` itself. `Memory` is not storage of past `Thought` — it is the *disposition to reproduce them*. Re-evocation is reconstruction, not retrieval.

[^1]: John H. Byrne, UTHealth — [Neuroscience Online, chapter 1: resting potentials and action potentials](https://nba.uth.tmc.edu/neuroscience/s1/chapter01.html) (accessed 2026); Newcastle University — [Properties of action potentials](https://teaching.ncl.ac.uk/bms/wiki/index.php/Properties_of_Action_Potentials) (accessed 2026) · from [Intro to Neuroscience 15:28](https://www.youtube.com/watch?v=nlSL7Qg7-Po&t=928s)
