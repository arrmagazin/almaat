---
title: "Random Variables"
description: "Random Variables with their Distribution and moments, the named Distributions, and the limit laws over a growing Sample."
keywords: [math, probability, random variable]
---
## Random Variables

Random Variable / RV *(Vypadkovaja Veliqynia\*)*
: any `Aton` *from* the `SampleSpace` *into* the `Rationals`.

> `"RandomVariable" :: RandomVariable: SampleSpace ⇒ ℚ`

*NOTE*: a numeric reading of each `Outcome`; the `Outcome` is random, the `Aton` is not. For `X ∈ RandomVariable`, its `Taxon` — the `Cluster` of the `SampleSpace` by shared value — is the `CompleteGroup` of the `Events` `DOM[@[x].X]`, short `{X = x}`. Classically a measurable function into ℝ; on a discrete `SampleSpace` every `Aton` is measurable.

---

Indicator Variable *(Indykatarnaja Veliqynia\*)*
: `Random Variable` responding with 1 on an `Event` and 0 outside it.

> `"1" := <A> { ω -> (ω ∈ SampleSpace)[{ (U) | * -> 1 | 0 }[ω ∈ A]] }`

*NOTE*: the bridge from `Events` to `Random Variables`: `E[1[A]] = P[A]`.

---

Distribution *(Razmerkavanne\*)*
: the `Probability Distribution` a `Random Variable` induces over its `Taxon`.

> `"Dist" := <X> { x -> P[{X = x}] }`

*NOTE*: the *law* of X — the pushforward of `P` along X. Two `Random Variables` on different `SampleSpaces` may share a `Distribution`; everything below depends on the `Distribution` alone.

---

Joint Distribution *(Sumesnae Razmerkavanne\*)*
: the `Distribution` of a `Tuple` of `Random Variables`, over the pairwise `Intersections` of their `Taxons`.

> `"JointDist" := <X,Y> { (x, y) | * -> P[{X = x} ∩ {Y = y}] | Z }`

*NOTE*: the `Distribution` of each one — its *marginal* — is recovered by summing the other out: `P[{X = x}] = Σy ∈ COD[Y]: P[{X = x} ∩ {Y = y}]`. `Random Variables` are `Independent` when every pair of cells `{X = x}`, `{Y = y}` is — the `Joint Distribution` is the product of the marginals.

---

Expected Value / Mean *(Qakanae Znaqenne\*)*
: the `Probability`-weighted sum of the values of a `Random Variable`.

> `E { X -> Σx ∈ COD[X]: x × P[{X = x}] }`

*NOTE*: the center of mass of the `Distribution`. Linear without any independence: `E[a × X + b × Y] = a × E[X] + b × E[Y]`. For `Independent` X, Y also `E[X × Y] = E[X] × E[Y]`.

---

Variance *(Dyspersija\*)*
: the `Expected Value` of the squared deviation from the `Expected Value`.

> `Var { X -> E[(X − E[X])²] }` — equal to `E[X²] − E[X]²`

*NOTE*: the spread of the `Distribution`. `Var[a × X + b] = a² × Var[X]`; `Var[X + Y] = Var[X] + Var[Y] + 2 × Cov[(X, Y)]`, so `Variances` add for `Independent` `Random Variables`.

---

Standard Deviation *(Standartnae Adxilenne\*)*
: the square root of the `Variance`.

> `SD { X -> √Var[X] }`

*NOTE*: spread in the units of X itself. Irrational in general — the one place this file leaves the `Rationals`.

---

Covariance *(Kavaryjacyja\*)*
: the `Expected Value` of the product of two deviations.

> `Cov { (X, Y) | * -> E[(X − E[X]) × (Y − E[Y])] | Z }` — equal to `E[X × Y] − E[X] × E[Y]`

*NOTE*: `Independent` `Random Variables` have `Cov = 0`; the converse fails — zero `Covariance` rules out linear dependence only. Divided by the two `Standard Deviations` it is the *correlation* `ρ := Cov[(X, Y)] / (SD[X] × SD[Y])`, from `−1` to `1`.

## Named Distributions

| Distribution | Support | `P[{X = k}]` | `E[X]` | `Var[X]` | Models |
| --- | --- | --- | --- | --- | --- |
| **Uniform** `(n)` | `{1, …, n}` | `1/n` | `(n+1)/2` | `(n²−1)/12` | a fair die; Laplace's equally likely `Outcomes` |
| **Bernoulli** `(p)` | `{0, 1}` | `p^k × (1−p)^(1−k)` | `p` | `p × (1−p)` | one trial with two `Outcomes`; the `Indicator Variable` of an `Event` with `P[A] = p` |
| **Binomial** `(n, p)` | `{0, …, n}` | `C[n][k] × p^k × (1−p)^(n−k)` | `n × p` | `n × p × (1−p)` | count of successes in a `Sample` of `n` Bernoulli trials |
| **Geometric** `(p)` | `{1, 2, …}` | `(1−p)^(k−1) × p` | `1/p` | `(1−p)/p²` | trials until the first success; memoryless |
| **Poisson** `(λ)` | `{0, 1, …}` | `e^(−λ) × λ^k / k!` | `λ` | `λ` | count of rare `Independent` occurrences at rate `λ`; the limit of Binomial as `n → ∞`, `np → λ` |
| **Normal** `(μ, σ²)` | `ℝ` | density `e^(−(x−μ)²/2σ²) / √(2πσ²)` | `μ` | `σ²` | the limit of a `Sample Mean` (`Central Limit Theorem`) |

*NOTE*: Poisson and Normal leave the `Rationals` (`e`, `π`, a density in place of a mass); they are named here as the limits the discrete ones approach.

## Limit Laws

Sample *(Vybarka\*)*
: any `Tuple` (or `Queue`) of `Independent` `Random Variables` sharing one `Distribution`.

> `"Sample" :: <n, X> { i -> Sample ∈ Tuple[n] ; i ∈ Interval[n] ⟹ Dist[Sample[i]] = Dist[X] }`

*NOTE*: *independent and identically distributed* (i.i.d.); the independence is mutual, as for `Independent Events` — the same trial repeated with no memory. A `Queue` of two-valued ones is the classical *Bernoulli scheme*.

---

Sample Mean *(Serednjae Vybarki\*)*
: the average of a `Sample`.

> `"X̄ₙ" := (1 / n) × Σi ∈ Interval[n]: S[i]`

*NOTE*: itself a `Random Variable`, with `E[X̄ₙ] = E[X]` and `Var[X̄ₙ] = Var[X] / n` — the spread shrinks as the `Sample` grows. The two laws below unpack this.

---

Law of Large Numbers / LLN *(Zakon Vialikix Likaw\*)*
: the `Sample Mean` approaches the `Expected Value` as the `Sample` grows.

> `X̄ₙ → E[X]` as `n → ∞`

*NOTE*: the bridge from `Probability` to frequency: the fraction of trials in which an `Event` A occurs is the `Sample Mean` of its `Indicator Variable`, and converges to `P[A]`. Weak form: `P[{ |X̄ₙ − E[X]| > ε }] → 0` for every `ε > 0`; strong form: convergence with `Probability` 1.

---

Central Limit Theorem / CLT *(Centralnaja Graniqnaja Tearema\*)*
: for a `Sample` of finite `Variance`, the standardized `Sample Mean` approaches the standard normal distribution as the `Sample` grows.

> `√n × (X̄ₙ − E[X]) / SD[X] → Normal[0][1]` as `n → ∞`

*NOTE*: the conditions carry the theorem. Without independence, or without finite `Variance`, the limit need not be normal. The error of the `Sample Mean` shrinks as `1/√n` whatever the shape of the `Distribution` — which is why the normal appears wherever many small `Independent` effects add up.
