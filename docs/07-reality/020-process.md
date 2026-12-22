---
title: "Dynamic Processes"
description: "Time, the Flow of Frames over it and the finite Plan, then the Process as a controlled Queue of Words: its State, Ingress and Generator."
keywords: [reality, process, time, flow]
---

## Time and Flow

Time *(Chasis\*)*
: `Ray` whose (`Numbers` =: **`Steps`**) order the `Frames` of a `Flow`.

```eton
"Time" := Ray[0]
```

---

Flow *(Rux)*
: any `Queue` of `Frames` over `Time`, all with the same `Basis` and `Palette`.

```eton
"Flow" :: <n, Basis, Palette> Flow: Time ⇒ Frame[n][Basis][Palette]
```

---

Plan
: any finite `Tuple` of `Frames`, all with the same `Basis` and `Palette`, intended rather than observed.

```eton
"Plan" :: <n, k, Basis, Palette> Plan: {i < k} ⇒ Frame[n][Basis][Palette]
```

*NOTE*: a `periodic` `Flow` repeats one `Plan` without end.

---

static
: any `Flow` whose `Frames` are all the same.

```eton
"static" :: ∀t ∈ Time: static[t] IS static[0]
```

## Parts of a Process

Process *(Praces\*)*
: any `Flow` produced by some `Generator` from its initial `Frames` `Q[0]` to `Q[n]`.

```eton
"Process" :: <G, n> DOM[Process] == Time ; ∀i ∈ Time: Process[i + n + 1] IS G[{ j ➔ (j ≤ n)[Process[i + j]] }]
```

---

State *(Stan)*
: any `Event` a `Process` is in at a given `t ∈ Time`.

```eton
"State" :: <Q, t> Q[t] ∈ State
```

---

Ingress *(Uvod\*)*
: the `State` presented to a `Controller[Schema]` at a given `Step`, typed by that `Schema`.

```eton
"Ingress" :: <Q, t, Schema> Ingress IS Q[t] ; Ingress ∈ Schema[0]
```

---

Generator
: any `Eton` that responds to a `Ingress` with a next `Frame`.

```eton
"Generator" := Ingress ⇒ Frame
```
