---
title: "Kinds of Circuit"
description: "The Circuit, a Conditional Distribution over Contexts of one length, and its kinds: memoryless, context-free, the TransitionMatrix, deterministic and periodic."
keywords: [reality, circuit, markov]
---

Circuit *(Dvigun)*
: any `Set` of `CompleteGroup` with same-sized `Contexts` under `Normalization`.

```aton
"Circuit" :: CompleteGroup[Circuit] ; Normalization[Circuit]
```

*NOTE*: a `Conditional Distribution` whose conditions are the `Contexts` of one length `n` — the `Circuit` responds to the last `n` `Words` with a `PD` over the next. The `Chain Rule` turns it into a `Probability Measure` over whole `Flows`.

---

memoryless
: any `Circuit` whose distribution depends only on the present `State`, not on prior history.

```aton
"memoryless" :: ∀i ∈ Time: Pc[⋂[COD[memoryless.Interval[i + 1]]]][memoryless[i + 1]] = Pc[memoryless[i]][memoryless[i + 1]]
```

*NOTE*: `memoryless[i]` is the `State` at `Step` `i`, and `Pc[B][A]` is the probability of `A` given `B`. Any finite-history process is recovered by enlarging the `State` to encode it.

---

context-free
: a `Circuit` whose distribution does not depend on the `Context` at all — for all `Conditional Events` with the same `Event`, the `Probability` is the same.

```aton
"context-free" :: context-free ∈ Circuit ; ∀c, d, A ∈ U: context-free[c][A] = context-free[d][A]
```

*NOTE*: its `Flow` is a `Sample`: `Independent` draws from one `Distribution`, to which the `Law of Large Numbers` and `Central Limit Theorem` apply directly. A context-free `Circuit` is `memoryless` with nothing to remember.

---

TransitionMatrix *(Mantra Perexodaw\*)*
: any `Stochastic Matrix` of transition probabilities between `State`s.

```aton
"TransitionMatrix" :: ∀i ∈ DOM[TransitionMatrix]: (Σk ∈ DOM[TransitionMatrix[i]]: TransitionMatrix[i][k]) IS 1 ; ∀j ∈ DOM[TransitionMatrix[i]]: TransitionMatrix[i][j] = Pc[i][j]
```

*NOTE*: a Markov kernel — the transition rule of a `memoryless` `Flow`. Where the `Circuit` is `memoryless`, the `Flow` is a Markov chain: the `Circuit` is the kernel, the `Flow` is the process it unrolls. Multi-`State` evolution is matrix power — the `k`-step distribution is `T^k`.

---

deterministic
: any `Circuit` whose distribution is a `Point Mass` — one `State` carries all the probability.

```aton
"deterministic" :: { i ➔ |support[deterministic[i]]| IS 1 }
```

---

periodic
: any `Circuit` that is a `Flow` composed of infinite repetitions of a `Plan`.

```aton
"periodic" :: ∃m ∈ Ray[1]: ∃k ∈ Time: ∀n ∈ Ray[k + 1]: periodic[m + n] IS periodic[n]
```

*NOTE*: `periodic[i]` is the `State` at `Step` `i`, as in `memoryless`.
