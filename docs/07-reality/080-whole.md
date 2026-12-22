---
title: "The Whole"
description: "What a System as a whole exhibits that no Participant does: Emergence, Equilibrium, Entropy and Order, Dissipation, and Self-Organization."
keywords: [reality, system, emergence, entropy]
---

Emergence
: a `Behavior` of a `System` not present in any individual `Participant`.

```eton
"Emergence" := <S> Behavior[S] ⊄ ⋃[COD[{ P ➔ (P ∈ S)[Behavior[P]] }]]
```

*NOTE*: the signature of `System`s: the whole exhibits properties no part can. Not predictable from the `State` of individual `Participants` alone — it must be observed under `Communication`.

---

Equilibrium *(Roynja\*)*
: any `State` of the `System` at which all `Communication` among `Participants` balance, yielding an `Absorbing State` for the whole.

```eton
"Equilibrium" :: Circuit[Equilibrium] = δ[Equilibrium]
```

*NOTE*: the system-level `Absorbing State`. Disturbance by external `Communication` yields either return to the same `Equilibrium` (stable), drift to a different one (metastable), or unbounded divergence (unstable).

---

Entropy
: a measure of the uncertainty in the `State` of a `System` `S` at `Step` `i` — the count of micro-configurations of `Participant`s consistent with one observed macro-`State`.

```eton
"Entropy" := <S,i> Σx ∈ ParticipantState[S][i]: P[x] × log[1 / P[x]]
```

*NOTE*: high `Entropy` means many indistinguishable `State`s, so the macro-`State` carries little information about the micro-`State`. The Boltzmann (counting) and Shannon (information) forms coincide when every micro-`State` is equally likely. Maximal at `Equilibrium`.

---

Order *(Lad\*)*
: the complement of `Entropy`, counted from the greatest `Entropy` `S` reaches over its `Step`s — the degree to which a `System`'s macro-`State` constrains the `State` of its `Participant`s.

```eton
"Order" := <S,i> (max j ∈ Time: Entropy[S][j]) − Entropy[S][i]
```

*NOTE*: structure, pattern, distinguishability — what makes a `System` more than noise. Sometimes called *negentropy*. Sustained only against `Dissipation`.

---

Dissipation *(Rassejvanne\*)*
: the tendency of an isolated `System` — one with no `Environment` — to lose `Order` across `Step`s.

```eton
"Dissipation" := <S> Environment[S] IS Z ⟹ Entropy[S][i + 1] ≥ Entropy[S][i]
```

*NOTE*: the Second Law as a `Flow` property: with no external `Communication`, `Order` never increases and the `System` drifts toward `Equilibrium`. This is the `System`-level arrow of time.

---

Self-Organization *(Samaarganizacyja\*)*
: a local decrease of `Entropy` in an open `System`, paid for by a greater increase of `Entropy` in its `Environment`.

```eton
"Self-Organization" := <S,i> Entropy[S][i + 1] < Entropy[S][i] ∧ Entropy[S ∪ Environment[S]][i] < Entropy[S ∪ Environment[S]][i + 1]
```

*NOTE*: the mechanism behind `Emergence` of `Order` — life, learning, every durable structure. Not a violation of `Dissipation`: `Order` is imported from the `Environment` and `Entropy` is exported back to it.
