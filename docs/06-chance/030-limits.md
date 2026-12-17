---
title: "Limit Laws"
description: "The Sample and its Sample Mean, and the two limit laws over a growing Sample: the Law of Large Numbers and the Central Limit Theorem."
keywords: [chance, probability, limits]
---

Sample *(Vybarka\*)*
: any `Tuple` (or `Queue`) of `Independent` `Random Variables` sharing one `Distribution`.

```aton
"Sample" :: <n, X> Sample: {i < n} ⇒ RandomVariable ; (∀i ∈ Interval[n]: Dist[Sample[i]] == Dist[X]) ; ∀J ∈ PowerSet[Interval[n]]: ∀x ∈ U: |J| > 0 ⟹ P[⋂[COD[{ i -> DOM[@[x[i]].Sample[i]] }.J]]] == Πi ∈ J: Dist[Sample[i]][x[i]]
```

*NOTE*: *independent and identically distributed* (i.i.d.). The last law is the mutual independence of `Independent Events`: for every non-empty `Sub` `J` of the places and any values `x`, the joint `Probability` is the product of the `Distributions` — the same trial repeated with no memory. A `Queue` of two-valued ones is the classical *Bernoulli scheme*.

---

Sample Mean *(Serednjae Vybarki\*)*
: the average of a `Sample`.

```aton
"X̄ₙ" := <n, S> (1 / n) × Σi ∈ Interval[n]: S[i]
```

*NOTE*: itself a `Random Variable`, with `E[X̄ₙ] == E[X]` and `Var[X̄ₙ] == Var[X] / n` — the spread shrinks as the `Sample` grows. The two laws below unpack this.

---

Law of Large Numbers / LLN *(Zakon Vialikix Likaw\*)*
: the `Sample Mean` approaches the `Expected Value` as the `Sample` grows.

```aton
"LLN" := <X> X̄ₙ → E[X] // as n → ∞
```

*NOTE*: the bridge from `Probability` to frequency: the fraction of trials in which an `Event` A occurs is the `Sample Mean` of its `Indicator Variable`, and converges to `P[A]`. Weak form: `P[{ |X̄ₙ − E[X]| > ε }] → 0` for every `ε > 0`; strong form: convergence with `Probability` 1.

---

Central Limit Theorem / CLT *(Centralnaja Graniqnaja Tearema\*)*
: for a `Sample` of finite `Variance`, the standardized `Sample Mean` approaches the standard normal distribution as the `Sample` grows.

```aton
"CLT" := <X> √n × (X̄ₙ − E[X]) / SD[X] → Normal[0][1] // as n → ∞
```

*NOTE*: the conditions carry the theorem. Without independence, or without finite `Variance`, the limit need not be normal. The error of the `Sample Mean` shrinks as `1/√n` whatever the shape of the `Distribution` — which is why the normal appears wherever many small `Independent` effects add up.
