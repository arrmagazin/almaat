---
title: "Systems"
description: "Things as queues of presentations over a flow: the participants, the communication that couples them, and what the whole exhibits that no part does."
keywords: [reality, system, participant, communication]
---
## Thing and Trajectory

Transition<Thing> *(Perexod)*
: a change of `State` of a `Thing` between consecutive `Step` — a triple of moment, before-state, after-state.

> `"Transition" := <X, i, a: ParticipantState[X][i], b: ParticipantState[X][i + 1]> (i, a, b)`

---

Trajectory<Thing> *(Trajektoria)*
: any track of a `Thing`'s `States` across its `Step`s.

> `"Trajectory" :: <X> { i -> DOM[Trajectory] == DOM[X] ; i ∈ DOM[X] ⟹ Trajectory[i] ∈ ParticipantState[X][i] }`

*NOTE*: the realized `Trajectory` is one sample path of the `Flow`; the space of possible `Trajectories` is the `Circuit`'s support unrolled. A `Trajectory` is a function of `Thing` only where every `Step` is a point mass.

## System and Participant

System *(Svarga)*
: any `Set` of `Participants` coupled by mutual `Communication`.

> `"System" :: { P -> P ∈ System ⟹ (P ∈ Participant ∧ |Environment[P][System]| > 0) }`

---

Participant *(Udelnik)*
: any `Thing` that produces `Communication` toward another `Thing`.

> `"Participant" :: |{ (F, E) | * -> (Participant IS Thing[F][E])[(F, E)] | Z }| > 0 ; |{ Q -> (![Q IS Participant] ∧ ![Communication[Participant][Q] IS Z])[Q] }| > 0`

*NOTE*: the atomic unit of a `System` — defined by its role in the network of `Communication`, not by its internal structure. Every `Participant` is a source: it must produce output in order to communicate.

---

State of a Participant *(Stan Udelnika\*)*
: any `State` of a `Participant` at a given `Step`.

> `"ParticipantState" :: <U, i> U[i] ∈ ParticipantState`

*NOTE*: read over the `Views` of `U` at that `Step`; what `Behavior` projects outward and what `Attention` of others receives.

## Communication

Communication *(Uplyv)*
: projection of one `Participant`'s `Behavior` into another's `Attention`.

> `"Communication" := <A, B> Attention[B].Behavior[A]`

*NOTE*: asymmetric: `![Communication[A][B] IS Communication[B][A]]`. Operates across a single `Step` — A's output at `Step` `i` becomes B's input at `Step` `i + 1`.

---

Behavior *(Pavoda)*
: a `Participant`'s projection of its own `State` toward other `Participant`s.

> `Behavior[A]: { S -> (|S ∩ COD[A]| > 0)[S] } ⇒ View`

*NOTE*: the sending half — the externally-visible aspect of a `Participant` — what it contributes to the `System`.

---

Attention *(Uvaga)*
: a `Participant`'s selection of *other* `Participant`s' `Behavior` into its own `State`.

> `Attention[B]: View ⇒ { S -> (|S ∩ COD[B]| > 0)[S] }`

*NOTE*: the receiving half. `Attention` is selective: not every available `Behavior` enters a `Participant`'s input.

## Coupling

Environment *(Aserodde)*
: the part of the `System` that has mutual `Communication` with a `Participant`.

> `"Environment" := <P, S> { Q -> (Q ∈ S ∧ ![Communication[P][Q] IS Z] ∧ ![Communication[Q][P] IS Z])[Q] }`

*NOTE*: the `Participant`'s local neighborhood — the subset of the `System` it actually exchanges `Behavior`/`Attention` with.

---

Interface *(Oblik)*
: a constraint on the `Behavior` of `Participants` relative to each other.

> `"Interface" :: { (b, a) | * -> #[Interface[(b, a)]] IS Interface[(b, a)] | U }`

*NOTE*: `b` is a `Behavior`, `a` an `Attention`; `Proston` admits the pair. A behavioral contract — a formal specification of admissible `Communication` patterns.

---

Coupling *(Spluq)*
: the persistence of mutual `Communication` between two `Participants` across multiple `Step`s.

> `"Coupling" := <A, B> |{ i -> (![Communication[A][B][i] IS Z] ∧ ![Communication[B][A][i] IS Z])[i] }|`

*NOTE*: `Communication[A][B][i]` is that `Communication` at `Step` `i`.

---

Feedback *(Vodguk)*
: a `Composition` in which a `Participant`'s `Behavior` flows, through other `Participant`s, back into its own `Attention`.

> `"Feedback" := <A, G> |{ C -> (C ∈ Cycle[G] ∧ Vertex[A][C])[C] }| > 0`

*NOTE*: `G` is the `Graph` of `Couplings` between `Participants`. Positive `Feedback` amplifies divergence from a `State`; negative `Feedback` restores it.

## The Whole

Emergence
: a `Behavior` of a `System` not present in any individual `Participant`.

> `"Emergence" := <S> Behavior[S] ⊄ ⋃[COD[{ P -> (P ∈ S)[Behavior[P]] }]]`

*NOTE*: the signature of `System`s: the whole exhibits properties no part can. Not predictable from the `State` of individual `Participants` alone — it must be observed under `Communication`.

---

Equilibrium *(Roynja\*)*
: any `State` of the `System` at which all `Communication` among `Participants` balance, yielding a `Halt` for the whole.

> `"Equilibrium" :: Circuit[Equilibrium] = δ[Equilibrium]`

*NOTE*: the system-level `Halt`. Disturbance by external `Communication` yields either return to the same `Equilibrium` (stable), drift to a different one (metastable), or unbounded divergence (unstable).

---

Entropy
: a measure of the uncertainty in the `State` of a `System` `S` at `Step` `i` — the count of micro-configurations of `Participant`s consistent with one observed macro-`State`.

> `"Entropy" := <S,i> Σx ∈ ParticipantState[S][i]: P[x] × log[1 / P[x]]`

*NOTE*: high `Entropy` means many indistinguishable `State`s, so the macro-`State` carries little information about the micro-`State`. The Boltzmann (counting) and Shannon (information) forms coincide when every micro-`State` is equally likely. Maximal at `Equilibrium`.

---

Order *(Lad\*)*
: the complement of `Entropy`, counted from the greatest `Entropy` `S` reaches over its `Step`s — the degree to which a `System`'s macro-`State` constrains the `State` of its `Participant`s.

> `"Order" := <S,i> (max j: Entropy[S][j]) − Entropy[S][i]`

*NOTE*: structure, pattern, distinguishability — what makes a `System` more than noise. Sometimes called *negentropy*. Sustained only against `Dissipation`.

---

Dissipation *(Rassejvanne\*)*
: the tendency of an isolated `System` — one with no `Environment` — to lose `Order` across `Step`s.

> `"Dissipation" := <S> Environment[S] IS Z ⟹ Entropy[S][i + 1] ≥ Entropy[S][i]`

*NOTE*: the Second Law as a `Flow` property: with no external `Communication`, `Order` never increases and the `System` drifts toward `Equilibrium`. This is the `System`-level arrow of time.

---

Self-Organization *(Samaarganizacyja\*)*
: a local decrease of `Entropy` in an open `System`, paid for by a greater increase of `Entropy` in its `Environment`.

> `"Self-Organization" := <S,i> Entropy[S][i + 1] < Entropy[S][i] ∧ Entropy[S ∪ Environment[S]][i] < Entropy[S ∪ Environment[S]][i + 1]`

*NOTE*: the mechanism behind `Emergence` of `Order` — life, learning, every durable structure. Not a violation of `Dissipation`: `Order` is imported from the `Environment` and `Entropy` is exported back to it.
