---
title: "Number Proofs"
description: "The laws of Numbers, each with its Proof: Numbers commute under Composition, Add and Times commute and are associative, Times distributes over Add, and each gives a Number. LessThan is transitive, and Add and Times keep the order."
keywords: [numbers, proofs]
---

Each law of this page holds for every `Number`, and carries its `Proof`. The `Proof` names the laws it reuses, then gives the reason in two steps: for `U`, and for the `Successor` of any `Number` `k` that the law holds for. `Numerals` is the least `Set` that holds `U` and each `Successor`, so the law holds for every `Number`.

## Chains Of Next

NextIterate
: `Next` composed as many times as a `Number` counts is that `Number`.

```eton
"NextIterate" :: ∀n ∈ Numerals: Next^n IS n
```

*PROOF*: by `Iterate`. For `U`, `Next^U` is `U`. For a `Successor`, `Next^(Next.k)` is `Next.Next^k`, and `Next^k` is `k`.

---

NextPasses
: a `Number` composed with `Next` is the same `Eton` on either side.

```eton
"NextPasses" :: ∀m ∈ Numerals: m.Next IS Next.m
```

*PROOF*: for `U`, both sides are `Next`. For a `Successor`, `(Next.k).Next` is `Next.(k.Next)`, and `k.Next` is `Next.k`.

---

NumbersCommute
: two `Numbers` compose into the same `Eton` in either order.

```eton
"NumbersCommute" :: ∀j, m ∈ Numerals: j.m IS m.j
```

*PROOF*: by `NextPasses`. For `U`, both sides are `m`. For a `Successor`, `(Next.k).m` is `Next.(m.k)`, as `k.m` is `m.k`. `m.(Next.k)` is the same, as `m` passes `Next`.

---

NumbersCompose
: the `Composition` of two `Numbers` is a `Number`.

```eton
"NumbersCompose" :: ∀a, b ∈ Numerals: a.b ∈ Numerals
```

*PROOF*: for `U`, `U.b` is `b`. For a `Successor`, `(Next.k).b` is `Next.(k.b)`: the `Successor` of the `Number` `k.b`.

---

NumbersInProston
: every `Number` is an `Element` of `Proston`: none is `Puston`.

```eton
"NumbersInProston" :: ∀n ∈ Numerals: n ∈ U
```

*PROOF*: `Numerals` is a `Closure`, so it is a `Set`. No `Set` holds `Puston`, and `Proston` holds every other `Eton`, as [Sets](../02-sets/010-sets.md) notes.

## Add

AddCommutes
: `Add` of two `Numbers` gives the same `Number` in either order.

```eton
"AddCommutes" :: ∀j, m ∈ Numerals: j + m IS m + j
```

*PROOF*: by `NextIterate`, `NumbersCommute`. `j + m` is `Next^j.Next^m`, which is `j.m`. So the law says that `j.m` is `m.j`.

---

AddClosed
: `Add` of two `Numbers` is a `Number`.

```eton
"AddClosed" :: ∀a, b ∈ Numerals: a + b ∈ Numerals
```

*PROOF*: by `NextIterate`, `NumbersCompose`. `a + b` is `a.b`, the `Composition` of two `Numbers`.

---

AddAssociates
: `Add` of three `Numbers` gives the same `Number` however they are grouped.

```eton
"AddAssociates" :: ∀a, b, c ∈ Numerals: (a + b) + c IS a + (b + c)
```

*PROOF*: by `NextIterate`, `NumbersCompose`, `CompositionAssociates`. Each sum of two `Numbers` is their `Composition`, a `Number`. So the sides are `(a.b).c` and `a.(b.c)`.

## Times

ProstonIterate
: `Proston` composed with itself any number of times is `Proston`.

```eton
"ProstonIterate" :: ∀n ∈ Numerals: U^n IS U
```

*PROOF*: by `Iterate`. For `U`, `U^U` is `U`. For a `Successor`, `U^(Next.k)` is `U.U^k`, and `U^k` is `U`.

---

IterateClosed
: an `Iterate` of a `Number` by a `Number` is a `Number`.

```eton
"IterateClosed" :: ∀k, n ∈ Numerals: k^n ∈ Numerals
```

*PROOF*: by `Iterate`, `NumbersInProston`, `NumbersCompose`. For `U`, `k^U` is `U`. For a `Successor`, `k^(Next.j)` is `k.k^j`, the `Composition` of two `Numbers`.

---

SuccessorIterate
: an `Iterate` of a `Successor` splits: `Next` iterated alone gives the count itself.

```eton
"SuccessorIterate" :: ∀k, n ∈ Numerals: (Next.k)^n IS n.(k^n)
```

*PROOF*: by `Iterate`, `NumbersInProston`, `NumbersCommute`. For `U`, both sides are `U`. For a `Successor`, `(Next.k)^(Next.j)` is `Next.k.j.k^j`, as `(Next.k)^j` is `j.k^j`. The other side, `(Next.j).k^(Next.j)`, is `Next.j.k.k^j`. The two differ by the order of `k` and `j`.

---

IteratesSwap
: a `Number` iterated by another is the same `Number` as the other iterated by it.

```eton
"IteratesSwap" :: ∀a, b ∈ Numerals: a^b IS b^a
```

*PROOF*: by `Iterate`, `NumbersInProston`, `ProstonIterate`, `SuccessorIterate`. For `U`, `U^b` is `U`, and so is `b^U`. For a `Successor`, `(Next.k)^b` is `b.k^b`, and `b^(Next.k)` is `b.b^k`. `k^b` is `b^k`.

---

TimesCommutes
: `Times` of two `Numbers` gives the same `Number` in either order.

```eton
"TimesCommutes" :: ∀a, b ∈ Numerals: a × b IS b × a
```

*PROOF*: by `NextIterate`, `IteratesSwap`. `a × b` is `(Next^a)^b`, which is `a^b`. So the law says that `a^b` is `b^a`.

---

TimesClosed
: `Times` of two `Numbers` is a `Number`.

```eton
"TimesClosed" :: ∀a, b ∈ Numerals: a × b ∈ Numerals
```

*PROOF*: by `NextIterate`, `IterateClosed`. `a × b` is `a^b`, an `Iterate` of a `Number` by a `Number`.

---

IterateSplits
: an `Iterate` by a `Composition` of two `Numbers` is the `Composition` of the two `Iterates`.

```eton
"IterateSplits" :: ∀a, m, n ∈ Numerals: a^(m.n) IS a^m.a^n
```

*PROOF*: by `Iterate`, `NumbersCompose`. For `U`, `a^(U.n)` is `a^n`, and so is `a^U.a^n`. For a `Successor`, `a^((Next.k).n)` is `a.a^(k.n)`, as `(Next.k).n` is the `Successor` of the `Number` `k.n`. `a^(k.n)` is `a^k.a^n`, so both sides are `a.a^k.a^n`.

---

TimesDistributes
: `Times` of a `Number` and a sum is the sum of the two `Times`.

```eton
"TimesDistributes" :: ∀a, b, c ∈ Numerals: a × (b + c) IS (a × b) + (a × c)
```

*PROOF*: by `NextIterate`, `IterateSplits`, `IterateClosed`. `b + c` is `b.c`, so `a × (b + c)` is `a^(b.c)`. The other side is `a^b.a^c`. So the law says that `a^(b.c)` splits.

---

IteratesNest
: an `Iterate` of an `Iterate` is one `Iterate`, by the `Iterate` of one count by the other.

```eton
"IteratesNest" :: ∀a, b, c ∈ Numerals: (a^b)^c IS a^(b^c)
```

*PROOF*: by `IterateSplits`, `IterateClosed`. For `U`, `(a^b)^U` is `U`, and `a^(b^U)` is `a^U`, which is `U`. For a `Successor`, `Next.k` is a `Composition` of two `Numbers`, so `(a^b)^(Next.k)` splits into `a^b.(a^b)^k`, and `(a^b)^k` is `a^(b^k)`. The other side, `a^(b^(Next.k))`, is `a^(b.b^k)`, which splits into `a^b.a^(b^k)`.

---

TimesAssociates
: `Times` of three `Numbers` gives the same `Number` however they are grouped.

```eton
"TimesAssociates" :: ∀a, b, c ∈ Numerals: (a × b) × c IS a × (b × c)
```

*PROOF*: by `NextIterate`, `IteratesNest`, `IterateClosed`. `(a × b) × c` is `(a^b)^c`, and `a × (b × c)` is `a^(b^c)`. So the law says that the two `Iterates` nest.

## Order

`a < b` says that `b` is `a + Next.j` for some `Number` `j`, as [Numerals](010-numerals.md) notes. A `Proof` of such a law names that `j`.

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
