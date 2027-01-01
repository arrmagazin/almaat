---
title: "Composition Proofs"
description: "The laws of Composition over the Elements of Proston, each with its Proof: it is associative, Proston is its Identity, and Puston its LeftNil."
keywords: [sets, proofs, composition]
---

Each law of this page holds for every `Element` of `Proston`, which is every `Eton` but `Puston`, and carries its `Proof`. These three reuse no law: their two sides convert to the same text, by the steps of [Sameness](../01-eton/015-compare.md#sameness).

CompositionAssociates
: `Composition` of three `Etons` gives the same `Eton` however they are grouped.

```eton
"CompositionAssociates" :: ∀A, B, C ∈ U: (A.B).C IS A.(B.C)
```

*PROOF*: both sides give each `Arg` `x` the same `Spond`, `A[B[C[x]]]`.

---

ProstonIdentity
: `Proston` composed with an `Eton`, on either side, is that `Eton`.

```eton
"ProstonIdentity" :: ∀A ∈ U: U.A IS A ; A.U IS A
```

*PROOF*: `Proston` gives each `Arg` back. So `U.A` and `A.U` both give `x` the `Spond` `A[x]`, as `A` does.

---

PustonLeftNil
: `Puston` composed with an `Eton` on its right is `Puston`.

```eton
"PustonLeftNil" :: ∀A ∈ U: Z.A IS Z
```

*PROOF*: `Puston` gives `Z` to every `Arg`. So `Z.A` gives `Z` to every `Arg` too.
