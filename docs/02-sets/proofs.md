---
title: "Composition Proofs"
description: "The laws of Composition over the Elements of Proston, each with its Proof: it is associative, Proston is its Identity, and Puston its LeftNil."
keywords: [sets, proofs, composition]
---

Each law of this page holds for every `Element` of `Proston`, which is every `Eton` but `Puston`, and carries its `Proof`. The `Proof` is the `∵` lines under the law, as the [Eton Notation](../01-eton/000-notation.md) writes them. These three reuse no law: each step names the text that both sides of its law convert to, by the steps of [Sameness](../01-eton/015-compare.md#sameness).

CompositionAssociates
: `Composition` of three `Etons` gives the same `Eton` however they are grouped.

```eton
"CompositionAssociates" :: ∀A, B, C ∈ U: (A.B).C IS A.(B.C)
  ∵ (A.B).C IS { x ➔ A[B[C[x]]] } IS A.(B.C)
```

---

ProstonIdentity
: `Proston` composed with an `Eton`, on either side, is that `Eton`.

```eton
"ProstonIdentity" :: ∀A ∈ U: U.A IS A ; A.U IS A
  ∵ U.A IS { x ➔ A[x] } IS A
  ∵ A.U IS { x ➔ A[x] } IS A
```

---

PustonLeftNil
: `Puston` composed with an `Eton` on its right is `Puston`.

```eton
"PustonLeftNil" :: ∀A ∈ U: Z.A IS Z
  ∵ Z.A IS { x ➔ Z } IS Z
```
