---
title: "Total Order Proofs"
description: "The laws of LessThan, each with its Proof: it is transitive, Add and Times keep the order, no Number is less than itself, and of two Numbers exactly one is less, or they are the same."
keywords: [numbers, proofs, order]
---

Each law of this page is a part of the `Total Order` of `Numbers`, and carries its `Proof`. The `Proof` is the `∵` lines under the law, as the [Eton Notation](../01-eton/000-notation.md) writes them: first the laws it reuses, then its steps. `a < b` says that `b` is `a + Next.j` for some `Number` `j`, as [Numerals](010-numerals.md) notes. A step of such a law names that `j`: `Next.a IS a + Next.U`. A step `P ⟹ Q` supposes `P`. A `Proof` of `![P]` supposes `P` too, and ends at what one of its steps denies: `![a < a]` in `LessThanOneWay`.

## Order

LessThanSuccessor
: a `Number` is less than its `Successor`.

```eton
"LessThanSuccessor" :: ∀a ∈ Numerals: a < Next.a
  ∵ "NextIterate", "NextPasses"
  ∵ Next.a IS a.Next IS a + Next.U
  ∵ a < a + Next.U
```

---

LessThanChains
: `LessThan` passes along a chain: from `a < b` and `b < c` to `a < c`.

```eton
"LessThanChains" :: ∀a, b, c ∈ Numerals: (a < b ∧ b < c) ⟹ a < c
  ∵ "NextIterate", "NumbersCompose"
  ∵ ∀j, k ∈ Numerals: (b IS a + Next.j ∧ c IS b + Next.k) ⟹ c IS a.Next.j.Next.k IS a + Next.(j.Next.k)
  ∵ ∀j, k ∈ Numerals: j.Next.k ∈ Numerals
```

---

AddKeepsOrder
: `Add` of one `Number` to two others keeps their order.

```eton
"AddKeepsOrder" :: ∀a, b, c ∈ Numerals: a < b ⟹ a + c < b + c
  ∵ "NextIterate", "NumbersCommute", "NumbersCompose"
  ∵ a + c ∈ Numerals
  ∵ ∀j ∈ Numerals: b IS a + Next.j ⟹ b + c IS a.Next.j.c IS a.c.Next.j IS (a + c) + Next.j
```

---

TimesKeepsOrder
: `Times` of a `Successor` by two `Numbers` keeps their order.

```eton
"TimesKeepsOrder" :: ∀a, b, c ∈ Numerals: a < b ⟹ Next.c × a < Next.c × b
  ∵ "NextIterate", "IterateSplits", "IterateClosed", "NumbersCompose"
  ∵ Next.c × a IS (Next.c)^a
  ∵ Next.c × a ∈ Numerals
  ∵ ∀j ∈ Numerals: (Next.c)^(Next.j) IS Next.(c.(Next.c)^j)
  ∵ ∀j ∈ Numerals: c.(Next.c)^j ∈ Numerals
  ∵ ∀j ∈ Numerals: b IS a + Next.j ⟹ Next.c × b IS (Next.c)^a.(Next.c)^(Next.j) IS (Next.c × a) + Next.(c.(Next.c)^j)
```

## Total Order

LessThanStrict
: no `Number` is less than itself.

```eton
"LessThanStrict" :: ∀a ∈ Numerals: ![a < a]
  ∵ "NextIterate", "NextMissesProston", "AddCancels"
  ∵ a IS a + U
  ∵ ∀j ∈ Numerals: a IS a + Next.j ⟹ Next.j IS U
  ∵ ∀j ∈ Numerals: ![Next.j IS U]
```

*REF*: (order theory) irreflexive relation.

---

LessThanOneWay
: two `Numbers` are never each less than the other.

```eton
"LessThanOneWay" :: ∀a, b ∈ Numerals: ![a < b ∧ b < a]
  ∵ "LessThanStrict", "LessThanChains"
  ∵ (a < b ∧ b < a) ⟹ a < a
  ∵ ![a < a]
```

*REF*: (order theory) asymmetric relation.

---

LessThanCompares
: of two `Numbers`, one is less than the other, or they are the same.

```eton
"LessThanCompares" :: ∀a, b ∈ Numerals: a < b ∨ a IS b ∨ b < a
  ∵ "NextIterate"
  ∵ U IS U
  ∵ ∀m ∈ Numerals: U < Next.m
  ∵ ∀k, j ∈ Numerals: Next.(k + Next.j) IS Next.k + Next.j
  ∵ ∀k, m ∈ Numerals: k < m ⟹ Next.k < Next.m
```

*REF*: (order theory) connected relation.

---

LessThanTotal
: `LessThan` is a `Total Order`: of `a < b`, `a IS b` and `b < a`, exactly one holds.

```eton
"LessThanTotal" :: ∀a, b ∈ Numerals: (a < b ∨ a IS b ∨ b < a) ∧ ![a < b ∧ a IS b] ∧ ![a IS b ∧ b < a] ∧ ![a < b ∧ b < a]
  ∵ "LessThanCompares", "LessThanOneWay"
  ∵ a < b ∨ a IS b ∨ b < a
  ∵ ![a < b ∧ b < a]
  ∵ (a < b ∧ a IS b) ⟹ b < a
  ∵ (a IS b ∧ b < a) ⟹ a < b
```

*REF*: (order theory) strict total order; law of trichotomy.
