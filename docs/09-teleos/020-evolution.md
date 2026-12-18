---
title: "Evolution"
description: "Evolution is the dynamics of a Paradigm: the Circumstances and Potency its Plans are judged by, how it improves, adapts, stagnates, or regresses as Circumstances shift, and the ceiling that Improvement approaches and Breakthrough escapes."
keywords: [teleos, evolution, paradigm, adaptation, excellence, breakthrough, crisis]
---

Paradigm *(Vega)*
: any method that generates `Plans` for a `System`.

```aton
"Paradigm" := System ⇒ Plan
```

---

Circumstances *(Varunki)*
: the `State` bearing on a `Plan`'s evaluation that the `Plan` does not determine.

```aton
"Circumstances" :: Circumstances ∈ State
```

*NOTE*: what an actor does not set — outcome, timing, and other participants' responses. `Circumstances` is what a `Paradigm` must track.

---

Potency *(Magna)*
: an evaluation of a `Plan`, under given `Circumstances`.

```aton
"Potency" := Plan ⇒ Circumstances ⇒ Number
```

*NOTE*: written `Potency[Plan][Circumstances]` for one `Plan`, `Potency[Paradigm][Circumstances]` for the `Paradigm` as a whole, and `PotencyIn[Plan][Paradigm][Circumstances]` where a `Plan` is evaluated within a specific `Paradigm`.

---

Evolution *(Razvoj)*
: a change of `Paradigm` `P` into `Q` toward strictly greater `Potency` across some `Plan`s, with no `Plan` worsened, under given `Circumstances` `C`.

```aton
"Evolution" := <P,Q,C> (∀p ∈ Plan: PotencyIn[p][Q][C] ≥ PotencyIn[p][P][C]) ; ∃p ∈ Plan: PotencyIn[p][Q][C] > PotencyIn[p][P][C]
```

---

Adaptation *(Gart)*
: a change of `Paradigm` `P` into `Q` tracking a change of `Circumstances` `C` into `D`, so that `Potency` is preserved within a tolerance `ε`.

```aton
"Adaptation" := <P,Q,C,D,ε> Potency[Q][D] ≥ Potency[P][C] − ε
```

---

Stagnation *(Zastoj)*
: persistence of `Paradigm` `P` despite `Circumstances` shifting from `C` to `D`, with strictly declining `Potency`.

```aton
"Stagnation" := <P,C,D> Potency[P][D] < Potency[P][C]
```

---

Regression *(Adkat\*)*
: a change of `Paradigm` `P` itself into `Q` toward lower `Potency` under unchanged `Circumstances` `C`.

```aton
"Regression" := <P,Q,C> Potency[Q][C] < Potency[P][C]
```

## The Ceiling

Excellence *(Daskanalost)*
: the ceiling of `Potency` achievable within a given `Paradigm` `P`, under `Circumstances` `C`.

```aton
"Excellence" := <P,C> max p ∈ Plans[P]: PotencyIn[p][P][C]
```

*DEF*: the `Plan`s a `Paradigm` generates, for any `System`: `Plans <P> := ⋃[COD[P]]`.

*NOTE*: a *relative* ceiling, not absolute: a new `Paradigm` can extend it, after which the prior `Excellence` becomes a plateau.

---

Improvement *(Dhivna)*
: intention toward `Excellence` *within* the bounds of the current `Paradigm` `P`: from a `Plan` `p` to a better `Plan` `q` of the same `Paradigm`, under `Circumstances` `C`.

```aton
"Improvement" := <P,p,q,C> ({p, q} ⊆ Plans[P]) ∧ (PotencyIn[p][P][C] < PotencyIn[q][P][C] ≤ Excellence[P][C])
```

*NOTE*: incremental refinement: it produces depth, not novelty.

---

Breakthrough *(Dxarna)*
: intention to escape the current `Paradigm` `P` into a new one `Q`.

```aton
"Breakthrough" := <P,Q> ![Q IS P]
```

## Branching

Crisis *(Zlam\*)*
: a `State` at a `Bifurcation`: the existing `Paradigm` `P` is inadequate to current `Circumstances` `C` — its `Potency` is at most a tolerance `ε` — AND no replacement `Paradigm` in the `Set` `A` of attainable ones does better.

```aton
"Crisis" := <P,C,A,ε> Potency[P][C] ≤ ε ∧ |A ∩ { x ➔ (Potency[x][C] > Potency[P][C])[x] }| < 1
```

*NOTE*: the branching point: `Improvement` is no longer sufficient, so either `Breakthrough` yields a new `Paradigm`, or the `Agent`'s capacity to participate in the `System` collapses.
