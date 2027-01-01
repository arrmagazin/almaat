---
title: "Total Order Proofs"
description: "The laws of LessThan, each with its Proof: it is transitive, Add and Times keep the order, no Number is less than itself, and of two Numbers exactly one is less, or they are the same."
keywords: [numbers, proofs, order]
---

Each law of this page is a part of the `Total Order` of `Numbers`, and carries its `Proof`. `a < b` says that `b` is `a + Next.j` for some `Number` `j`, as [Numerals](010-numerals.md) notes. A `Proof` of such a law names that `j`. A `Proof` of `![P]` supposes `P`, and ends at what a law denies.

## Order

LessThanSuccessor
: a `Number` is less than its `Successor`.

```eton
"LessThanSuccessor" :: ∀a ∈ Numerals: a < Next.a
```

*PROOF*: by `NextIterate`, `NextPasses`. `a + Next.U` is `a.Next`, which is `Next.a`, as `a` passes `Next`. So `j` is `U`.

---

LessThanChains
: `LessThan` passes along a chain: from `a < b` and `b < c` to `a < c`.

```eton
"LessThanChains" :: ∀a, b, c ∈ Numerals: (a < b ∧ b < c) ⟹ a < c
```

*PROOF*: by `NextIterate`, `NumbersCompose`. `b` is `a + Next.j`, and `c` is `b + Next.k`. So `c` is `a.Next.j.Next.k`, which is `a + Next.(j.Next.k)`. `j.Next.k` is a `Number`, as a `Composition` of two `Numbers`.

---

AddKeepsOrder
: `Add` of one `Number` to two others keeps their order.

```eton
"AddKeepsOrder" :: ∀a, b, c ∈ Numerals: a < b ⟹ a + c < b + c
```

*PROOF*: by `NextIterate`, `NumbersCommute`, `NumbersCompose`. `b` is `a + Next.j`, so `b + c` is `a.Next.j.c`. `c` commutes with `Next.j`, so `b + c` is `(a + c) + Next.j`.

---

TimesKeepsOrder
: `Times` of a `Successor` by two `Numbers` keeps their order.

```eton
"TimesKeepsOrder" :: ∀a, b, c ∈ Numerals: a < b ⟹ Next.c × a < Next.c × b
```

*PROOF*: by `NextIterate`, `IterateSplits`, `IterateClosed`, `NumbersCompose`. `b` is `a + Next.j`, which is `a.Next.j`. So `Next.c × b` splits into `(Next.c)^a.(Next.c)^(Next.j)`. The first part is `Next.c × a`. The second is `Next.(c.(Next.c)^j)`, the `Successor` of a `Number`.

## Total Order

LessThanStrict
: no `Number` is less than itself.

```eton
"LessThanStrict" :: ∀a ∈ Numerals: ![a < a]
```

*PROOF*: by `NextIterate`, `NextMissesProston`, `AddCancels`. Suppose `a < a`: then `a` is `a + Next.j`. `a` is also `a + U`, so `Add` cancels `a`: `Next.j` is `U`. But no `Successor` is `U`.

*REF*: (order theory) irreflexive relation.

---

LessThanOneWay
: two `Numbers` are never each less than the other.

```eton
"LessThanOneWay" :: ∀a, b ∈ Numerals: ![a < b ∧ b < a]
```

*PROOF*: by `LessThanStrict`, `LessThanChains`. Suppose both: the chain from `a` to `b` and back gives `a < a`. But no `Number` is less than itself.

*REF*: (order theory) asymmetric relation.

---

LessThanCompares
: of two `Numbers`, one is less than the other, or they are the same.

```eton
"LessThanCompares" :: ∀a, b ∈ Numerals: a < b ∨ a IS b ∨ b < a
```

*PROOF*: by `NextIterate`. For `U` and `U`, the two are the same. `U` is less than each `Successor`, as `Next.m` is `U + Next.m`. For two `Successors`, the law holds for `k` and `m`, and each of its three cases passes to `Next.k` and `Next.m`: `Next.(k + Next.j)` is `Next.k + Next.j`.

*REF*: (order theory) connected relation.

---

LessThanTotal
: `LessThan` is a `Total Order`: of `a < b`, `a IS b` and `b < a`, exactly one holds.

```eton
"LessThanTotal" :: ∀a, b ∈ Numerals: (a < b ∨ a IS b ∨ b < a) ∧ ![a < b ∧ a IS b] ∧ ![a IS b ∧ b < a] ∧ ![a < b ∧ b < a]
```

*PROOF*: by `LessThanCompares`, `LessThanOneWay`. One of the three holds, as two `Numbers` compare. No two hold together: with `a IS b`, each of `a < b` and `b < a` gives the other, and the two never hold together.

*REF*: (order theory) strict total order; law of trichotomy.
