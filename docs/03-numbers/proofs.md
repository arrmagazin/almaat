---
title: "Number Proofs"
description: "The laws of Numbers, each with its Proof: a Number is Proston or a Successor, Numbers commute under Composition, Add and Times commute and are associative, Add cancels, Times distributes over Add, and each gives a Number."
keywords: [numbers, proofs]
---

Each law of this page holds for every `Number`, and carries its `Proof`. The `Proof` is the `∵` lines under the law, as the [Eton Notation](../01-eton/000-notation.md) writes them: first the laws it reuses, then its steps. The law follows from its steps alone. A reused law serves a step, which states what that law gives: `a.b ∈ Numerals` in `AddClosed`. Two steps conclude for all: one for `U`, and one that passes the law from any `Number` `k` to its `Successor`. `Numerals` is the least `Set` that holds `U` and each `Successor`, so the law holds for every `Number`. A law that only unfolds its terms takes one step: a chain from one side to the other.

## Chains Of Next

NextIterate
: `Next` composed as many times as a `Number` counts is that `Number`.

```eton
"NextIterate" :: ∀n ∈ Numerals: Next^n IS n
  ∵ "Iterate"
  ∵ Next^U IS U
  ∵ ∀k ∈ Numerals: Next^k IS k ⟹ Next^(Next.k) IS Next.Next^k IS Next.k
```

---

NextPasses
: a `Number` composed with `Next` is the same `Eton` on either side.

```eton
"NextPasses" :: ∀m ∈ Numerals: m.Next IS Next.m
  ∵ U.Next IS Next IS Next.U
  ∵ ∀k ∈ Numerals: k.Next IS Next.k ⟹ (Next.k).Next IS Next.(k.Next) IS Next.(Next.k)
```

---

NumbersCommute
: two `Numbers` compose into the same `Eton` in either order.

```eton
"NumbersCommute" :: ∀j, m ∈ Numerals: j.m IS m.j
  ∵ "NextPasses"
  ∵ U.m IS m IS m.U
  ∵ ∀k ∈ Numerals: k.m IS m.k ⟹ (Next.k).m IS Next.(m.k) IS m.(Next.k)
```

---

NumbersCompose
: the `Composition` of two `Numbers` is a `Number`.

```eton
"NumbersCompose" :: ∀a, b ∈ Numerals: a.b ∈ Numerals
  ∵ U.b IS b
  ∵ ∀k ∈ Numerals: k.b ∈ Numerals ⟹ (Next.k).b IS Next.(k.b) ∧ Next.(k.b) ∈ Numerals
```

---

NumbersInProston
: every `Number` is an `Element` of `Proston`: none is `Puston`.

```eton
"NumbersInProston" :: ∀n ∈ Numerals: n ∈ U
```

*NOTE*: `Numerals` is a `Closure`, so it is a `Set`. No `Set` holds `Puston`, and `Proston` holds every other `Eton`, as [Sets](../02-sets/010-sets.md) notes. So this law takes no step.

---

ProstonOrSuccessor
: a `Number` is `Proston`, or the `Successor` of a `Number`.

```eton
"ProstonOrSuccessor" :: ∀n ∈ Numerals: n IS U ∨ ∃i ∈ Numerals: n IS Next.i
  ∵ U IS U
  ∵ ∀k ∈ Numerals: ∃i ∈ Numerals: Next.k IS Next.i
```

---

NextMoves
: no `Number` is its own `Successor`.

```eton
"NextMoves" :: ∀n ∈ Numerals: ![Next.n IS n]
  ∵ "NextMissesProston", "NextCancels"
  ∵ ![Next.U IS U]
  ∵ ∀k ∈ Numerals: Next.(Next.k) IS Next.k ⟹ Next.k IS k
```

*REF*: (mathematics) fixed-point-free map.

## Add

AddCommutes
: `Add` of two `Numbers` gives the same `Number` in either order.

```eton
"AddCommutes" :: ∀j, m ∈ Numerals: j + m IS m + j
  ∵ "NextIterate", "NumbersCommute"
  ∵ j + m IS Next^j.Next^m IS j.m IS m.j IS Next^m.Next^j IS m + j
```

---

AddClosed
: `Add` of two `Numbers` is a `Number`.

```eton
"AddClosed" :: ∀a, b ∈ Numerals: a + b ∈ Numerals
  ∵ "NextIterate", "NumbersCompose"
  ∵ a + b IS Next^a.Next^b IS a.b
  ∵ a.b ∈ Numerals
```

---

AddAssociates
: `Add` of three `Numbers` gives the same `Number` however they are grouped.

```eton
"AddAssociates" :: ∀a, b, c ∈ Numerals: (a + b) + c IS a + (b + c)
  ∵ "NextIterate", "NumbersCompose"
  ∵ (a + b) + c IS (a.b).c IS a.(b.c) IS a + (b + c)
```

---

AddCancels
: `Add` of one `Number` to two others gives the same `Number` only when the two are the same.

```eton
"AddCancels" :: ∀a, b, c ∈ Numerals: a + b IS a + c ⟹ b IS c
  ∵ "NextIterate", "NumbersCompose", "NextCancels"
  ∵ U + b IS b
  ∵ ∀k ∈ Numerals: Next.k + b IS Next.(k + b)
  ∵ ∀k ∈ Numerals: Next.(k + b) IS Next.(k + c) ⟹ k + b IS k + c
```

*REF*: (abstract algebra) cancellation property.

## Times

ProstonIterate
: `Proston` composed with itself any number of times is `Proston`.

```eton
"ProstonIterate" :: ∀n ∈ Numerals: U^n IS U
  ∵ "Iterate"
  ∵ U^U IS U
  ∵ ∀k ∈ Numerals: U^k IS U ⟹ U^(Next.k) IS U.U^k IS U
```

---

IterateClosed
: an `Iterate` of a `Number` by a `Number` is a `Number`.

```eton
"IterateClosed" :: ∀k, n ∈ Numerals: k^n ∈ Numerals
  ∵ "Iterate", "NumbersCompose"
  ∵ k^U IS U
  ∵ ∀j ∈ Numerals: k^j ∈ Numerals ⟹ k^(Next.j) IS k.k^j ∧ k.k^j ∈ Numerals
```

---

SuccessorIterate
: an `Iterate` of a `Successor` splits: `Next` iterated alone gives the count itself.

```eton
"SuccessorIterate" :: ∀k, n ∈ Numerals: (Next.k)^n IS n.(k^n)
  ∵ "Iterate", "NumbersCommute"
  ∵ (Next.k)^U IS U IS U.(k^U)
  ∵ ∀j ∈ Numerals: (Next.k)^j IS j.k^j ⟹ (Next.k)^(Next.j) IS Next.k.j.k^j
  ∵ ∀j ∈ Numerals: (Next.j).k^(Next.j) IS Next.j.k.k^j
  ∵ ∀j ∈ Numerals: Next.k.j.k^j IS Next.j.k.k^j
```

---

IteratesSwap
: a `Number` iterated by another is the same `Number` as the other iterated by it.

```eton
"IteratesSwap" :: ∀a, b ∈ Numerals: a^b IS b^a
  ∵ "Iterate", "ProstonIterate", "SuccessorIterate"
  ∵ U^b IS U IS b^U
  ∵ ∀k ∈ Numerals: k^b IS b^k ⟹ (Next.k)^b IS b.k^b IS b.b^k IS b^(Next.k)
```

---

TimesCommutes
: `Times` of two `Numbers` gives the same `Number` in either order.

```eton
"TimesCommutes" :: ∀a, b ∈ Numerals: a × b IS b × a
  ∵ "IteratesSwap"
  ∵ a × b IS (Next^a)^b IS a^b IS b^a IS (Next^b)^a IS b × a
```

---

TimesClosed
: `Times` of two `Numbers` is a `Number`.

```eton
"TimesClosed" :: ∀a, b ∈ Numerals: a × b ∈ Numerals
  ∵ "NextIterate", "IterateClosed"
  ∵ a × b IS (Next^a)^b IS a^b
  ∵ a^b ∈ Numerals
```

---

IterateSplits
: an `Iterate` by a `Composition` of two `Numbers` is the `Composition` of the two `Iterates`.

```eton
"IterateSplits" :: ∀a, m, n ∈ Numerals: a^(m.n) IS a^m.a^n
  ∵ "Iterate", "NumbersCompose"
  ∵ a^(U.n) IS a^n IS a^U.a^n
  ∵ ∀k ∈ Numerals: a^(k.n) IS a^k.a^n ⟹ a^((Next.k).n) IS a.a^(k.n) IS a.a^k.a^n IS a^(Next.k).a^n
```

---

TimesDistributes
: `Times` of a `Number` and a sum is the sum of the two `Times`.

```eton
"TimesDistributes" :: ∀a, b, c ∈ Numerals: a × (b + c) IS (a × b) + (a × c)
  ∵ "NextIterate", "IterateSplits", "IterateClosed"
  ∵ a × (b + c) IS a^(b.c) IS a^b.a^c IS (a × b) + (a × c)
```

---

IteratesNest
: an `Iterate` of an `Iterate` is one `Iterate`, by the `Iterate` of one count by the other.

```eton
"IteratesNest" :: ∀a, b, c ∈ Numerals: (a^b)^c IS a^(b^c)
  ∵ "IterateSplits", "IterateClosed"
  ∵ (a^b)^U IS U IS a^U IS a^(b^U)
  ∵ ∀k ∈ Numerals: (a^b)^k IS a^(b^k) ⟹ (a^b)^(Next.k) IS a^b.(a^b)^k IS a^b.a^(b^k) IS a^(b.b^k) IS a^(b^(Next.k))
```

---

TimesAssociates
: `Times` of three `Numbers` gives the same `Number` however they are grouped.

```eton
"TimesAssociates" :: ∀a, b, c ∈ Numerals: (a × b) × c IS a × (b × c)
  ∵ "NextIterate", "IteratesNest", "IterateClosed"
  ∵ (a × b) × c IS (a^b)^c IS a^(b^c) IS a × (b × c)
```
