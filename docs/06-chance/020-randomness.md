---
title: "Random Variables"
description: "Random Variables with their Distribution and moments."
keywords: [chance, probability, random variable]
---

## Random Variables

Random Variable / RV *(Vypadkovaja Veliqynia\*)*
: any `Aton` *from* the `SampleSpace` *into* the `Rationals`.

```aton
"RandomVariable" :: RandomVariable: SampleSpace ⇒ ℚ
```

*NOTE*: a numeric reading of each `Outcome`; the `Outcome` is random, the `Aton` is not. For `X ∈ RandomVariable`, its `Taxon` — the `Cluster` of the `SampleSpace` by shared value — is the `CompleteGroup` of the `Events` `DOM[@[x].X]`, short `{X = x}`. Classically a measurable function into ℝ; on a discrete `SampleSpace` every `Aton` is measurable.

---

Indicator Variable *(Indykatarnaja Veliqynia\*)*
: `Random Variable` responding with 1 on an `Event` and 0 outside it.

```aton
"𝟙" := <A, ω ∈ SampleSpace> { U ➔ 1 | * ➔ 0 }[ω ∈ A]
```

*NOTE*: the bridge from `Events` to `Random Variables`: `E[𝟙[A]] == P[A]`.

---

Distribution *(Razmerkavanne\*)*
: the `Probability Distribution` a `Random Variable` induces over its `Taxon`.

```aton
"Dist" := <X> { x ➔ P[DOM[@[x].X]] }
```

*NOTE*: the *law* of X — the pushforward of `P` along X. Two `Random Variables` on different `SampleSpaces` may share a `Distribution`; everything below depends on the `Distribution` alone.

---

Joint Distribution *(Sumesnae Razmerkavanne\*)*
: the `Distribution` of a `Tuple` of `Random Variables`, over the pairwise `Intersections` of their `Taxons`.

```aton
"JointDist" := <X,Y> {
  | (x, y) ➔ P[DOM[@[x].X] ∩ DOM[@[y].Y]]
  | * ➔ Z
}
```

*NOTE*: the `Distribution` of each one — its *marginal* — is recovered by summing the other out: `P[{X = x}] == Σy ∈ COD[Y]: P[{X = x} ∩ {Y = y}]`. `Random Variables` are `Independent` when every pair of cells `{X = x}`, `{Y = y}` is — the `Joint Distribution` is the product of the marginals.

---

Expected Value / Mean *(Qakanae Znaqenne\*)*
: the `Probability`-weighted sum of the values of a `Random Variable`.

```aton
"E" := <X> Σx ∈ COD[X]: x × Dist[X][x]
```

*NOTE*: the center of mass of the `Distribution`. Linear without any independence: `E[a × X + b × Y] == a × E[X] + b × E[Y]`. For `Independent` X, Y also `E[X × Y] == E[X] × E[Y]`.

---

Variance *(Dyspersija\*)*
: the `Expected Value` of the squared deviation from the `Expected Value`.

```aton
"Var" := <X> E[(X − E[X])²] // equal to E[X²] − E[X]²
```

*NOTE*: the spread of the `Distribution`. `Var[a × X + b] == a² × Var[X]`; `Var[X + Y] == Var[X] + Var[Y] + 2 × Cov[X][Y]`, so `Variances` add for `Independent` `Random Variables`.

---

Standard Deviation *(Standartnae Adxilenne\*)*
: the square root of the `Variance`.

```aton
"SD" := <X> √Var[X]
```

*NOTE*: spread in the units of X itself. Irrational in general — the one place this file leaves the `Rationals`.

---

Covariance *(Kavaryjacyja\*)*
: the `Expected Value` of the product of two deviations.

```aton
"Cov" := <X, Y> E[(X − E[X]) × (Y − E[Y])] // equal to E[X × Y] − E[X] × E[Y]
```

*NOTE*: `Independent` `Random Variables` have `Cov[X][Y] == 0`; the converse fails — zero `Covariance` rules out linear dependence only. Divided by the two `Standard Deviations` it is the *correlation* `ρ := Cov[X][Y] / (SD[X] × SD[Y])`, from `−1` to `1`.
