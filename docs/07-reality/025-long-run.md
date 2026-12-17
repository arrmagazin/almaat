---
title: "Long-Run Behavior"
description: "What a Flow settles into over many Steps: Recurrent and Transient States, the Stationary Distribution, and the Ergodic Flow that converges to it."
keywords: [reality, process, flow, ergodic]
---

Recurrent *(Zvarotny\*)*
: any `State` returned to with probability 1.

```aton
"Recurrent" :: Pc[Recurrent][Return[Recurrent]] = 1
```

*NOTE*: `Return[s]` is the `Event` that the `Flow` comes back to the `State` `s`.

---

Transient *(Perexodny\*)*
: any `State` eventually abandoned — returned to with probability less than 1.

```aton
"Transient" :: Pc[Transient][Return[Transient]] < 1
```

*NOTE*: recurrent `State` are the long-run support of the `Flow`; the stochastic generalization of a `Circuit`. Transient `State` carry only the approach.

---

Stationary Distribution *(Stalae Razmerkavanne\*)*
: any `Probability Distribution` over `State` left unchanged by the `Circuit`'s `TransitionMatrix` `T`.

```aton
"Stationary" :: <T> (Σi ∈ DOM[Stationary]: Stationary[i]) = 1 ; ∀j ∈ DOM[Stationary]: (Σi ∈ DOM[Stationary]: Stationary[i] × T[i][j]) IS Stationary[j]
```

*NOTE*: the stochastic `Equilibrium`: applying the `Circuit` reproduces the same distribution. Not a single resting `State` but a stable *mixture* of `State`.

---

Ergodic *(Ergadyqny\*)*
: any `Flow` that converges to a unique `Stationary Distribution` regardless of the starting `State`.

```aton
"Ergodic" :: <π> ∀i ∈ DOM[Ergodic]: Lim[{ k -> Ergodic^k[i] }] IS π
```

*NOTE*: `Lim[Q]` is the value a `Queue` `Q` converges to; `i` ranges over every initial `State`.

*NOTE*: requires irreducibility (every `State` reachable) and aperiodicity (no fixed cycle length). The long-run fraction of time in each `State` equals `π`, independent of where the `Flow` began.
