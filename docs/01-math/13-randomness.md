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

> `"𝟙" := <A> { ω -> (ω ∈ SampleSpace)[{ "U" | * -> 1 | 0 }[ω ∈ A]] }`

*NOTE*: the bridge from `Events` to `Random Variables`: `E[𝟙[A]] == P[A]`.

---

Distribution *(Razmerkavanne\*)*
: the `Probability Distribution` a `Random Variable` induces over its `Taxon`.

> `"Dist" := <X> { x -> P[DOM[@[x].X]] }`

*NOTE*: the *law* of X — the pushforward of `P` along X. Two `Random Variables` on different `SampleSpaces` may share a `Distribution`; everything below depends on the `Distribution` alone.

---

Joint Distribution *(Sumesnae Razmerkavanne\*)*
: the `Distribution` of a `Tuple` of `Random Variables`, over the pairwise `Intersections` of their `Taxons`.

> `"JointDist" := <X,Y> { (x, y) | * -> P[DOM[@[x].X] ∩ DOM[@[y].Y]] | Z }`

*NOTE*: the `Distribution` of each one — its *marginal* — is recovered by summing the other out: `P[{X = x}] == Σy ∈ COD[Y]: P[{X = x} ∩ {Y = y}]`. `Random Variables` are `Independent` when every pair of cells `{X = x}`, `{Y = y}` is — the `Joint Distribution` is the product of the marginals.

---

Expected Value / Mean *(Qakanae Znaqenne\*)*
: the `Probability`-weighted sum of the values of a `Random Variable`.

> `"E" := <X> Σx ∈ COD[X]: x × Dist[X][x]`

*NOTE*: the center of mass of the `Distribution`. Linear without any independence: `E[a × X + b × Y] == a × E[X] + b × E[Y]`. For `Independent` X, Y also `E[X × Y] == E[X] × E[Y]`.

---

Variance *(Dyspersija\*)*
: the `Expected Value` of the squared deviation from the `Expected Value`.

> `"Var" := <X> E[(X − E[X])²]` — equal to `E[X²] − E[X]²`

*NOTE*: the spread of the `Distribution`. `Var[a × X + b] == a² × Var[X]`; `Var[X + Y] == Var[X] + Var[Y] + 2 × Cov[X][Y]`, so `Variances` add for `Independent` `Random Variables`.

---

Standard Deviation *(Standartnae Adxilenne\*)*
: the square root of the `Variance`.

> `"SD" := <X> √Var[X]`

*NOTE*: spread in the units of X itself. Irrational in general — the one place this file leaves the `Rationals`.

---

Covariance *(Kavaryjacyja\*)*
: the `Expected Value` of the product of two deviations.

> `"Cov" := <X, Y> E[(X − E[X]) × (Y − E[Y])]` — equal to `E[X × Y] − E[X] × E[Y]`

*NOTE*: `Independent` `Random Variables` have `Cov[X][Y] == 0`; the converse fails — zero `Covariance` rules out linear dependence only. Divided by the two `Standard Deviations` it is the *correlation* `ρ := Cov[X][Y] / (SD[X] × SD[Y])`, from `−1` to `1`.

## Named Distributions

Uniform Distribution
: `Distribution` of `n` equally likely values, from 1 to `n`.

> `"Uniform" := <n> { k -> (k ∈ Range[0][n])[1 / n] }`

*NOTE*: a fair die; the equally likely `Outcomes` of the `Laplace Rule`.

- **Expected Value** — `(n+1)/2`.
- **Variance** — `(n²−1)/12`.

---

Bernoulli Distribution
: `Distribution` of one trial with two `Outcomes`: 1 with `Probability` `p`, else 0.

> `"Bernoulli" := <p> { k -> (k ∈ Interval[2])[p ↑ k × (1 − p) ↑ (1 − k)] }`

*NOTE*: the `Distribution` of the `Indicator Variable` of an `Event` with `P[A] == p`.

- **Expected Value** — `p`.
- **Variance** — `p × (1−p)`.

---

Binomial Distribution
: `Distribution` of the count of successes in a `Sample` of `n` Bernoulli trials.

> `"Binomial" := <n, p> { k -> (k ∈ Interval[n + 1])[(Πi ∈ Interval[k]: (n − i) / (i + 1)) × p ↑ k × (1 − p) ↑ (n − k)] }`

- **Expected Value** — `n × p`.
- **Variance** — `n × p × (1−p)`.

---

Geometric Distribution
: `Distribution` of the count of trials until the first success.

> `"Geometric" := <p> { k -> (k ∈ Ray[1])[(1 − p) ↑ (k − 1) × p] }`

*NOTE*: memoryless.

- **Expected Value** — `1/p`.
- **Variance** — `(1−p)/p²`.

---

Poisson Distribution
: `Distribution` of the count of rare `Independent` occurrences at rate `λ`.

> `"Poisson" := <λ> { k -> (k ∈ Numerals)[e ↑ (−λ) × λ ↑ k / (Πi ∈ Interval[k]: i + 1)] }`

*NOTE*: the limit of the `Binomial Distribution` as `n → ∞`, `np → λ`. The product is `k!`.

- **Expected Value** — `λ`.
- **Variance** — `λ`.

---

Normal Distribution
: `Distribution` that a `Sample Mean` approaches, by the `Central Limit Theorem`.

> `"Normal" := <μ, σ> { x -> (x ∈ ℝ)[e ↑ (−(x − μ)² / (2 × σ²)) / √(2 × π × σ²)] }`

*NOTE*: a density in place of a mass. With the `Poisson Distribution` it leaves the `Rationals` (`e`, `π`); both are named here as the limits the discrete ones approach.

- **Expected Value** — `μ`.
- **Variance** — `σ²`.

## Limit Laws

Sample *(Vybarka\*)*
: any `Tuple` (or `Queue`) of `Independent` `Random Variables` sharing one `Distribution`.

> `"Sample" :: <n, X> Sample ∈ Tuple[n][RandomVariable] ; { i -> i < n ⟹ Dist[Sample[i]] == Dist[X] } ; { (J, x) | * -> (J ⊆ Interval[n] ; |J| > 0) ⟹ P[⋂[COD[{ i -> DOM[@[x[i]].Sample[i]] }.J]]] == (Πi ∈ J: Dist[Sample[i]][x[i]]) | U }`

*NOTE*: *independent and identically distributed* (i.i.d.). The last law is the mutual independence of `Independent Events`: for every non-empty `Sub` `J` of the places and any values `x`, the joint `Probability` is the product of the `Distributions` — the same trial repeated with no memory. A `Queue` of two-valued ones is the classical *Bernoulli scheme*.

---

Sample Mean *(Serednjae Vybarki\*)*
: the average of a `Sample`.

> `"X̄ₙ" := <n, S> (1 / n) × Σi ∈ Interval[n]: S[i]`

*NOTE*: itself a `Random Variable`, with `E[X̄ₙ] == E[X]` and `Var[X̄ₙ] == Var[X] / n` — the spread shrinks as the `Sample` grows. The two laws below unpack this.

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
