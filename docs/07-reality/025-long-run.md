---
title: "Long-Run Behavior"
description: "Where a Flow can go and what it settles into over many Steps: the Future of a State, Absorbing State and Bifurcation, Recurrent and Transient States, the Stationary Distribution, and the Ergodic Flow that converges to it."
keywords: [reality, process, flow, ergodic]
---

## Landmarks of a Flow

Future<State> *(Majbutnee)*
: `Set` of `State` accessible from a given `State`.

```aton
"Future" := <s> { x ➔ (∃k ∈ Time: T^k[s][x] > 0)[x] }
```

---

Absorbing State *(Krant)*
: any `State` whose `Circuit` distribution is the `Point Mass` on itself — once entered, never left.

```aton
"AbsorbingState" :: Circuit[AbsorbingState] = δ[AbsorbingState] ; Pc[AbsorbingState][AbsorbingState] = 1 ; TransitionMatrix[AbsorbingState][AbsorbingState] = 1
```

*NOTE*: a fixed point at the `Flow` level. A `Flow` may contain several; which one absorbs is itself random.

---

Bifurcation *(Razvoda\*)*
: any `State` whose `Circuit` distribution has more than one `State` in its `Support`.

```aton
"Bifurcation" :: |support[Circuit[Bifurcation]]| > 1
```

*NOTE*: a weighted branch — the `Circuit` assigns each next `State` its transition probability. The realized choice samples from that distribution; `Communication` from outside the `State` biases the weights. `Crisis` is a `State` at a `Bifurcation`.

## Long Run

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
"Ergodic" :: <π> ∀i ∈ DOM[Ergodic]: Lim[{ k ➔ Ergodic^k[i] }] IS π
```

*NOTE*: `Lim[Q]` is the value a `Queue` `Q` converges to; `i` ranges over every initial `State`.

*NOTE*: requires irreducibility (every `State` reachable) and aperiodicity (no fixed cycle length). The long-run fraction of time in each `State` equals `π`, independent of where the `Flow` began.
