---
title: "Dynamic Processes"
description: "Time and the Flow of Frames over it, then the Process as a controlled Queue of Words: its Circuit, the kinds of Circuit, and the landmarks of a Flow."
keywords: [reality, process, time, flow, circuit]
---

## Time and Flow

Time *(Chasis\*)*
: `Ray` whose (`Numbers` =: **`Steps`**) order the `Frames` of a `Flow`.

```aton
"Time" := Ray[0]
```

---

Flow *(Rux)*
: any `Queue` of `Frames` over `Time`, all with the same `Basis` and `Palette`.

```aton
"Flow" :: <n, Basis, Palette> Flow: Time ⇒ Frame[n][Basis][Palette]
```

---

Thing<Entity> *(Shtuka)*
: a `Queue` of `Attributions` of a single `Entity` across a `Flow`.

```aton
"Thing" := <F, E> { t -> Attribution[F[t]][E] }
```

---

static
: any `Flow` whose `Frames` are all the same.

```aton
"static" :: ∀t ∈ Time: static[t] IS static[0]
```

## Parts of a Process

Process *(Praces\*)*
: any `Flow` produced by some `Generator` from its initial `Frames` `Q[0]` to `Q[n]`.

```aton
"Process" :: <G, n> DOM[Process] == Time ; ∀i ∈ Time: Process[i + n + 1] IS G[{ j -> (j ≤ n)[Process[i + j]] }]
```

---

State *(Stan)*
: any `Event` a `Process` is in at a given `t ∈ Time`.

```aton
"State" :: <Q, t> Q[t] ∈ State
```

---

Ingress *(Uvod\*)*
: the `State` presented to a `Controller[Schema]` at a given `Step`, typed by that `Schema`.

```aton
"Ingress" :: <Q, t, Schema> Ingress IS Q[t] ; Ingress ∈ Schema[0]
```

## Kinds of Circuit

Generator
: any `Aton` that responds to a `Ingress` with a next `Frame`.

```aton
"Generator" :: Generator: Ingress ⇒ Frame
```

---

Circuit *(Dvigun)*
: any `Set` of `CompleteGroup` with same-sized `Contexts` under `Normalization`.

```aton
"Circuit" :: CompleteGroup[Circuit] ; Normalization[Circuit]
```

*NOTE*: a `Conditional Distribution` whose conditions are the `Contexts` of one length `n` — the `Circuit` responds to the last `n` `Words` with a `PD` over the next. The `Chain Rule` turns it into a `Probability Measure` over whole `Flows`.

memoryless
: any `Circuit` whose distribution depends only on the present `State`, not on prior history.

```aton
"memoryless" :: ∀i ∈ Time: Pc[⋂[COD[memoryless.Interval[i + 1]]]][memoryless[i + 1]] = Pc[memoryless[i]][memoryless[i + 1]]
```

*NOTE*: `memoryless[i]` is the `State` at `Step` `i`, and `Pc[B][A]` is the probability of `A` given `B`. Any finite-history process is recovered by enlarging the `State` to encode it.

---

context-free
: a `Circuit` whose distribution does not depend on the `Context` at all — for all `Conditional Events` with the same `Event`, the `Probability` is the same.

```aton
"context-free" :: context-free ∈ Circuit ; ∀c, d, A ∈ U: context-free[c][A] = context-free[d][A]
```

*NOTE*: its `Flow` is a `Sample`: `Independent` draws from one `Distribution`, to which the `Law of Large Numbers` and `Central Limit Theorem` apply directly. A context-free `Circuit` is `memoryless` with nothing to remember.

---

TransitionMatrix *(Mantra Perexodaw\*)*
: any `Stochastic Matrix` of transition probabilities between `State`s.

```aton
"TransitionMatrix" :: ∀i ∈ DOM[TransitionMatrix]: (Σk ∈ DOM[TransitionMatrix[i]]: TransitionMatrix[i][k]) IS 1 ; ∀j ∈ DOM[TransitionMatrix[i]]: TransitionMatrix[i][j] = Pc[i][j]
```

*NOTE*: a Markov kernel — the transition rule of a `memoryless` `Flow`. Where the `Circuit` is `memoryless`, the `Flow` is a Markov chain: the `Circuit` is the kernel, the `Flow` is the process it unrolls. Multi-`State` evolution is matrix power — the `k`-step distribution is `T^k`.

---

deterministic
: any `Circuit` whose distribution is a `Point Mass` — one `State` carries all the probability.

```aton
"deterministic" :: { i -> |support[deterministic[i]]| IS 1 }
```

---

periodic
: any `Circuit` that is a `Flow` composed of infinite repetitions of a `Plan`.

```aton
"periodic" :: ∃m ∈ Ray[1]: ∃k ∈ Time: ∀n ∈ Ray[k + 1]: periodic[m + n] IS periodic[n]
```

*NOTE*: `periodic[i]` is the `State` at `Step` `i`, as in `memoryless`.

## Landmarks of a Flow

Circumstances *(Varunki)*
: the `State` bearing on a `Plan`'s evaluation that the `Plan` does not determine.

```aton
"Circumstances" :: <Plan> Circumstances ∈ State ; Circumstances ∈ DOM[Potency[Plan]]
```

*NOTE*: what an actor does not set — outcome, timing, and other participants' responses. `Circumstances` is what a `Paradigm` must track: see [Evolution](150-evolution.md).

---

Potency *(Magna)*
: an evaluation of a `Plan`, under given `Circumstances`.

```aton
"Potency" :: Potency: Plan ⇒ Circumstances ⇒ Number
```

*NOTE*: written `Potency[Plan][Circumstances]` for one `Plan`, `Potency[Paradigm][Circumstances]` for the `Paradigm` as a whole, and `PotencyIn[Plan][Paradigm][Circumstances]` where a `Plan` is evaluated within a specific `Paradigm`.

---

Future<State> *(Majbutnee)*
: `Set` of `State` accessible from a given `State`.

```aton
"Future" := <s> { x -> (∃k ∈ Time: T^k[s][x] > 0)[x] }
```

---

Halt / Absorbing State *(Krant)*
: any `State` whose `Circuit` distribution is the `Point Mass` on itself — once entered, never left.

```aton
"Halt" :: Circuit[Halt] = δ[Halt] ; Pc[Halt][Halt] = 1 ; TransitionMatrix[Halt][Halt] = 1
```

*NOTE*: a fixed point at the `Flow` level. A `Flow` may contain several; which one absorbs is itself random.

---

Bifurcation *(Razvoda\*)*
: any `State` whose `Circuit` distribution has more than one `State` in its `Support`.

```aton
"Bifurcation" :: |support[Circuit[Bifurcation]]| > 1
```

*NOTE*: a weighted branch — the `Circuit` assigns each next `State` its transition probability. The realized choice samples from that distribution; `Communication` from outside the `State` biases the weights. `Crisis` is a `State` at a `Bifurcation`.
