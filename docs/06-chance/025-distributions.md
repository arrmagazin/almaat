---
title: "Named Distributions"
description: "The named Distributions, Uniform, Bernoulli, Binomial, Geometric, Poisson and Normal, each with its Expected Value and Variance."
keywords: [chance, probability, distributions]
---

Uniform Distribution
: `Distribution` of `n` equally likely values, from 1 to `n`.

```aton
"Uniform" := <n, k ∈ Range[0][n]> 1 / n
```

*NOTE*: a fair die; the equally likely `Outcomes` of the `Laplace Rule`.

- **Expected Value** — `(n+1)/2`.
- **Variance** — `(n²−1)/12`.

---

Bernoulli Distribution
: `Distribution` of one trial with two `Outcomes`: 1 with `Probability` `p`, else 0.

```aton
"Bernoulli" := <p, k ∈ Interval[2]> p ↑ k × (1 − p) ↑ (1 − k)
```

*NOTE*: the `Distribution` of the `Indicator Variable` of an `Event` with `P[A] == p`.

- **Expected Value** — `p`.
- **Variance** — `p × (1−p)`.

---

Binomial Distribution
: `Distribution` of the count of successes in a `Sample` of `n` Bernoulli trials.

```aton
"Binomial" := <n, p> { k -> (k ≤ n)[C[n][k] × p ↑ k × (1 − p) ↑ (n − k)] }
```

- **Expected Value** — `n × p`.
- **Variance** — `n × p × (1−p)`.

---

Geometric Distribution
: `Distribution` of the count of trials until the first success.

```aton
"Geometric" := <p, k ∈ Ray[1]> (1 − p) ↑ (k − 1) × p
```

*NOTE*: memoryless.

- **Expected Value** — `1/p`.
- **Variance** — `(1−p)/p²`.

---

Poisson Distribution
: `Distribution` of the count of rare `Independent` occurrences at rate `λ`.

```aton
"Poisson" := <λ, k ∈ Numerals> e ↑ (−λ) × λ ↑ k / (Πi ∈ Interval[k]: i + 1)
```

*NOTE*: the limit of the `Binomial Distribution` as `n → ∞`, `np → λ`. The product is `k!`.

- **Expected Value** — `λ`.
- **Variance** — `λ`.

---

Normal Distribution
: `Distribution` that a `Sample Mean` approaches, by the `Central Limit Theorem`.

```aton
"Normal" := <μ, σ, x ∈ ℝ> e ↑ (−(x − μ)² / (2 × σ²)) / √(2 × π × σ²)
```

*NOTE*: a density in place of a mass. With the `Poisson Distribution` it leaves the `Rationals` (`e`, `π`); both are named here as the limits the discrete ones approach.

- **Expected Value** — `μ`.
- **Variance** — `σ²`.
