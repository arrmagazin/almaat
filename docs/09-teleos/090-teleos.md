---
title: "Agency & Teleology"
description: "The anatomy of intentional action: Value, Purpose an Entity serves toward a Goal, its quality for that Purpose, and the Resources a Plan consumes."
keywords: [teleos, value, goal,  evolution, paradigm, adaptation, excellence, breakthrough, crisis]
---

## Value and Drive

Vega
: any method that generates `Plans` for a `System`.

```eton
"Vega" := System ⇒ Plan
```

---

Circumstances *(Varunki)*
: the `State` bearing on a `Plan`'s evaluation that the `Plan` does not determine.

```eton
"Circumstances" :: Circumstances ∈ State
```

*NOTE*: what an actor does not set — outcome, timing, and other participants' responses. `Circumstances` is what a `Vega` must track.

---

Potency *(Magna)*
: an evaluation of a `Plan`, under given `Circumstances`.

```eton
"Potency" := Plan ⇒ Circumstances ⇒ Number
```

*NOTE*: written `Potency[Plan][Circumstances]` for one `Plan`, `Potency[Vega][Circumstances]` for the `Vega` as a whole, and `PotencyIn[Plan][Vega][Circumstances]` where a `Plan` is evaluated within a specific `Vega`.

---

CoreValue *(Skarb)*
: any criterion for ranking `Future` such that, if a `Future` violates it, continued participation in the `System` is rated worse than ceasing.

```eton
"CoreValue" := Future ⨉ Future ⇒ {U, Z}
```

*NOTE*: the non-negotiable ranker over `Future` — not a `Future` state itself, but the rule by which `Futures` are compared. Identity is constituted by `CoreValue`: what an `Agent` ranks above survival defines who that `Agent` is.

---

Core-Need *(Patreba)*
: what is deemed necessary for satisfying `CoreValue`.

```eton
"Core-Need" := CoreValue ⇒ {State}
```

*NOTE*: the derived non-negotiables — concrete conditions that make a `CoreValue`-aligned `Future` attainable.

---

Drive *(Prugna)*
: a tension between evaluations of Being (actual) and Needed (required).

```eton
"Drive" := State ⨉ Core-Need ⇒ Number
```

*NOTE*: the gap between current `State` and required `State` — the fundamental deficit that drives action.

## Goal

Goal *(Ajmeta)*
: an image of a `Future` selected for achievement, given `Drive` and `Potency` across alternative `Plan`.

```eton
"Goal" := Drive ⨉ Potency ⇒ Future
```

*NOTE*: a top-level declaration of conditions to satisfy in a given Context.

## Goal and Means

Purpose *(Pryznaqenne)*
: any method of using a given Entity to achieve a `Goal`.

```eton
"Purpose" := Entity ⇒ Goal
```

*NOTE*: the role assigned to an Entity within a `Plan`. The same Entity may have many `Purposes` across different `Plan`s.

---

Quality-Attribute *(Jakost)*
: any evaluation of an Entity's suitability for a given `Purpose`.

```eton
"Quality-Attribute" := Entity ⨉ Purpose ⇒ Number
```

*NOTE*: always relative to a `Purpose` — there is no "quality" in the abstract, only fit-for-use.

---

Resources *(Majno)*
: a series of Entities available for use according to their `Purpose`.

```eton
"Resources" := Time ⇒ {Entity}
```

## Evolution

Evolution *(Razvoj)*
: a change of `Vega` `P` into `Q` toward strictly greater `Potency` across some `Plan`s, with no `Plan` worsened, under given `Circumstances` `C`.

```eton
"Evolution" := <P,Q,C> (∀p ∈ Plan: PotencyIn[p][Q][C] ≥ PotencyIn[p][P][C]) ; ∃p ∈ Plan: PotencyIn[p][Q][C] > PotencyIn[p][P][C]
```

---

Adaptation *(Gart)*
: a change of `Vega` `P` into `Q` tracking a change of `Circumstances` `C` into `D`, so that `Potency` is preserved within a tolerance `ε`.

```eton
"Adaptation" := <P,Q,C,D,ε> Potency[Q][D] ≥ Potency[P][C] − ε
```

---

Stagnation *(Zastoj)*
: persistence of `Vega` `P` despite `Circumstances` shifting from `C` to `D`, with strictly declining `Potency`.

```eton
"Stagnation" := <P,C,D> Potency[P][D] < Potency[P][C]
```

---

Regression *(Adkat\*)*
: a change of `Vega` `P` itself into `Q` toward lower `Potency` under unchanged `Circumstances` `C`.

```eton
"Regression" := <P,Q,C> Potency[Q][C] < Potency[P][C]
```

## The Ceiling

Excellence *(Daskanalost)*
: the ceiling of `Potency` achievable within a given `Vega` `P`, under `Circumstances` `C`.

```eton
"Excellence" := <P,C> max p ∈ Plans[P]: PotencyIn[p][P][C]
```

*DEF*: the `Plan`s a `Vega` generates, for any `System`: `Plans <P> := ⋃[COD[P]]`.

*NOTE*: a *relative* ceiling, not absolute: a new `Vega` can extend it, after which the prior `Excellence` becomes a plateau.

---

Improvement *(Dhivna)*
: intention toward `Excellence` *within* the bounds of the current `Vega` `P`: from a `Plan` `p` to a better `Plan` `q` of the same `Vega`, under `Circumstances` `C`.

```eton
"Improvement" := <P,p,q,C> ({p, q} ⊆ Plans[P]) ∧ (PotencyIn[p][P][C] < PotencyIn[q][P][C] ≤ Excellence[P][C])
```

*NOTE*: incremental refinement: it produces depth, not novelty.

---

Breakthrough *(Dxarna)*
: intention to escape the current `Vega` `P` into a new one `Q`.

```eton
"Breakthrough" := <P,Q> ![Q IS P]
```

## Branching

Crisis *(Zlam\*)*
: a `State` at a `Bifurcation`: the existing `Vega` `P` is inadequate to current `Circumstances` `C` — its `Potency` is at most a tolerance `ε` — AND no replacement `Vega` in the `Set` `A` of attainable ones does better.

```eton
"Crisis" := <P,C,A,ε> Potency[P][C] ≤ ε ∧ |A ∩ { x ➔ (Potency[x][C] > Potency[P][C])[x] }| < 1
```

*NOTE*: the branching point: `Improvement` is no longer sufficient, so either `Breakthrough` yields a new `Vega`, or the `Agent`'s capacity to participate in the `System` collapses.
