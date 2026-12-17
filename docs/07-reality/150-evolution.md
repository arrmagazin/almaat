---
title: "Evolution"
description: "Evolution is the dynamics of a Paradigm: how it improves, adapts, stagnates, or regresses as Circumstances shift, the Freedom and Constraint that bound it, and the ceiling that Improvement approaches and Breakthrough escapes."
keywords: [reality, evolution, adaptation, freedom, constraint, excellence, breakthrough, crisis]
---

## Trajectories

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

## External Bounds

Freedom *(Svaboda)*
: a `Participant`'s independence from `Communication` that would coerce a change of its `Paradigm`.

```aton
"Freedom" := <A> { c -> (Accessible[A][Z] ⊆ Accessible[A][c])[c] }
```

*NOTE*: always relative to specified `Communication` — never absolute.

---

Constraint *(Skuta)*
: the set of `Communication` that limit the range of accessible `Plan` for a `Participant` `A`.

```aton
"Constraint" := <A> { c -> (Accessible[A][Z] ⊄ Accessible[A][c])[c] }
```

*NOTE*: `Accessible[A][c]` is the `Set` of `Plan`s open to `A` under the `Communication` `c`, and `Accessible[A][Z]` the ones open with none: `c` limits `A` when some `Plan` open without it is closed under it. Dual to `Freedom`: growth comes from navigating constraints, not from removing them, and a useful `Constraint` becomes the scaffold of `Mastery`.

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
"Crisis" := <P,C,A,ε> Potency[P][C] ≤ ε ∧ |A ∩ { x -> (Potency[x][C] > Potency[P][C])[x] }| < 1
```

*NOTE*: the branching point: `Improvement` is no longer sufficient, so either `Breakthrough` yields a new `Paradigm`, or the `Agent`'s capacity to participate in the `System` collapses.
