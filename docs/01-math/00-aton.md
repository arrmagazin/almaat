---
title: "Aton"
description: "Aton is the sole primitive of the entire framework."
keywords: [math, aton]
---
Aton
: dependencies between `Atons` defined by setting pattern-matching formula.

> `F <x,N,A,B> { - | x | * -> N | A[x] | B[*] }` — a sample formula

*NOTE*: the patterns stand left of `->` and the responses right of it, paired by position and tried left to right. `-` matches nothing, so `N` is never given. `x` matches the parameter `x` alone, which gets `A[x]`. `*` matches any other `Aton` but `Puston` and gets `B` applied to it. The full grammar is in [Aton Notation](_references/09-aton-notation.md).

**DEF**: any `Aton` in query part *called* **`Arg`**, and its corresponding one - **`Spond`**.

## Puston and Proston

Puston (short `Z`)
: `Aton` that *always* responds with itself.

> `Z { * -> Z }`

**DEF**: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

---

Proston (short `U`)
: `Aton` that *always* responds with `Arg`.

> `U { * -> * }`

**DEF**: response with the `Arg` itself *called* **`fixed`**, *otherwise* **`flexed`**.

*NOTE*: the `Number` `0` is `Proston`, the `Power` that applies `Plus` no times (see [Numerals](03-numerals.md#natural-numbers)). `Puston` is no `Number`.

## Composition

Composition *(Tvor)*
: the `Aton` that feeds the `Sponds` of one `Aton` to another as its `Args`.

> `. { A -> B -> x -> A[B[x]] }` — short `A.B`

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C = A.(B.C)`.

*NOTE*: the `.` may be dropped after a one-character symbol (`#`, `!`): `#P` is `#.P`.

## Predicates

**DEF**: an `Aton` that responds only with `Proston` or `Puston` called **`Binar`**

**DEF**: a `Binar` with one or more parameters also called **`Predicate`**

*NOTE*: `Puston` is a `Binar` by definition.

Verum (short `T`)
: `Binar` that *always* responds with `Proston`.

> `⊤ { Z | * -> U | U }`

*NOTE*: the pattern `Z` is needed: by `AXIOM-1` the catch-all never matches `Puston`.

---

Indicator
: `Binar` that responds `empty` only to `Puston`.

> `# { Z | * -> Z | U }`

---

Invertor
: `Binar` that responds with `Proston` only to `Puston`.

> `! { Z | * -> U | Z }`

## Connectives

Conjunction
: `Predicate` that responds with `#Q` where `#P` holds, and `empty` elsewhere.

> `∧ <P, Q> { x -> #P[x][#Q[x]] }` — short `P ∧ Q`

*NOTE*: `Conjunction` is **`commutative`**.

---

Disjunction
: `Predicate` that responds with `Proston` where `#P` holds, and with `#Q` elsewhere.

> `∨ <P, Q> { x -> { Z | U -> U | ⊤ }[#P[x]][#Q[x]] }` — short `P ∨ Q`

*NOTE*: `Disjunction` is **`commutative`**.

---

Implication
: `Predicate` that responds with `#Q` where `#P` holds, and with `Proston` elsewhere.

> `⟹ <P, Q> { x -> { Z | U -> ⊤ | U }[#P[x]][#Q[x]] }` — short `P ⟹ Q`

## Sameness and Equality

Sameness
: two names denote one `Aton`: the match every pattern makes, taken as given.

> `IS<a> { a | * -> U | Z }` — short `b IS a`

*NOTE*: `Sameness` is built from nothing else, so the `Equalities` below can be built from it.

---

Ton
: the `Aton` that responds with its `param` to `param`, otherwise `empty`.

> `@ <p> { p | * -> p | Z }`

---

Intensional Equality *(Sutnaja Rownost)*
: every `Aton`-probe responds to `A` and `B` with coinciding responses.

> `=== <A,B> { x -> x[A] IS x[B] }`

*NOTE*: Leibniz's *identity of indiscernibles*, `∀F: F(a) ⟺ F(b) ⟹ a = b`, which second-order logic takes as the definition of equality (*Leibniz equality*). Here the quantifier ranges over `Aton` probes, not over a separate universe of predicates.

*NOTE*: its negation, *intensional distinguishability*, holds when some probe tells `A` from `B`.

---

Extensional Equality *(Zmestavaja Rownost)*
: every `Aton` receives coinciding responses from `A` and `B`.

> `== <A,B> { x -> A[x] IS B[x] }`

*NOTE*: ZFC's *axiom of extensionality*, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`, and type theory's *function extensionality*, `(∀x: f(x) = g(x)) ⟹ f = g`. For a `Set` the two coincide, since membership *is* the response: `z ∈ S :: S[z] IS z`.

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `= <A,B> := ===<A,B> ∧ ==<A,B>`

*NOTE*: the two halves collapse into one in classical set theory, where an object *is* its extension. They stay apart here because an `Aton` is both operand and mapping — probed by `x[a]`, probing by `a[x]`.

## Constructiveness

AXIOM-1 (Halt)
: a pattern matches `Puston` only by naming it, so an `Aton` responds `empty` to `Puston` unless one of its patterns is `Z`.

> `{ * -> r }[Z] IS Z, { x -> r }[Z] IS Z`

---

AXIOM-2 (Anti-Self-Valent)
: the response of an `Aton` to itself is *always* `empty`, except for `Proston`.

> `![A IS U] ⟹ { A | * -> Z | A[*] } = A`

*NOTE*: `Proston` is the one `Aton` `valent` on itself, `U[U] IS U`. So truth survives truth, `U ∈ U`, and the `Number` `0` passes every filter.

---

AXIOM-3 (Anti-Self-Generation)
: a non-zero `Aton` never responds with itself to another `Aton`.

> `(A[x] IS A ∧ ![x IS A]) ⟹ A IS Z`

## SEE ALSO

- [Aton Sources](_references/10-aton-sources.md) — Outside sources behind the Aton: its notation and the equalities between Atons.
