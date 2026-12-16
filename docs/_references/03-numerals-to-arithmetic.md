---
title: "Correspondence to Arithmetic"
description: "Arithmetic recovered from Plus, Power, and Composition rather than introduced as a new primitive."
keywords: [appendices, arithmetic, successor, numerals]
---
Arithmetic is not introduced as a new primitive — it is *recovered* from `Plus`, `Power`, and `Composition`, as [Numerals](../03-numbers/01-numerals.md#natural-numbers) defines them.

---

0
: `Proston`, the `Power` that applies `Plus` no times.

> `"0" := Plus^0 = U`

---

Successor
: `Composition` of `Plus` with a `Number`.

> `"succ" := <n> Plus.n`

---

1
: the successor of `0`, which is `Plus` itself.

> `"1" := succ[0] = Plus`

---

Predecessor
: the `Inverse` of `Successor` on a non-zero `Number`.

> `"pred" :: pred[0] = 0 ; { n -> n > 0 ⟹ succ[pred[n]] = n }`

---

Addition
: `Composition` of two `Numbers`.

> `a + b := a.b`

---

Subtraction
: the `Number` that `Addition` to `a` turns into `b`, defined only when `a ≤ b`.

> `b − a := ι[{ c -> (a + c == b)[c] }]`

*NOTE*: on `Integers` it is always defined, as `Add` of a `Negation` (see [Integers](../03-numbers/03-arithmetic.md#integers)).

---

Multiplication
: `Power` of a `Number` by another.

> `a × b := (Plus^a)^b`

---

Exponentiation
: the count of `Tuples` of length `a` over `Interval[b]` — i.e., functions `Interval[a] → Interval[b]`.

> `"b^a" := |{i < a} ⇒ Interval[b]|`

*NOTE*: not the `Power` of a `Number`: `(Plus^b)^a` is `b × a`.

---

Less-than
: `less than` of [Numerals](../03-numbers/01-numerals.md#natural-numbers): `b` is `a` plus a non-zero `Number`.

> `a < b ⟺ ∃c ∈ Numerals ∖ @[0]: b = a + c`

---

Divisibility
: `a` divides `b` iff some `c` makes `b = a × c`.

> `a ∣ b ⟺ ∃c: b = a × c`

**Properties:**

- **Associativity of `+` and `×`** is inherited from `Composition`: `(a.b).c = a.(b.c)`, and a `Power` of a `Power` is one `Power`.
- **Commutativity of `+`** holds because `Powers` of one `Aton` commute: `Plus^a.Plus^b` and `Plus^b.Plus^a` are the same chain of `Plus`.
- **Commutativity of `×`** holds because `(Plus^a)^b` and `(Plus^b)^a` read one grid of `Plus`, by rows and by columns.
- **Distributivity** `a × (b + c) = a × b + a × c` holds because a `Power` by a sum splits into a `Composition`: `A^(b + c) = A^b.A^c`, with `A` as `Plus^a`.
- **Order** is not an extra relation: `a < b` is stated by `Composition` alone, and it is total because no two `Powers` of `Plus` are the same.
