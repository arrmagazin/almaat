---
title: "Aton"
description: "Aton is the sole primitive of the entire framework."
keywords: [math, aton]
---
Aton
: dependencies between `Atons` defined by setting pattern-matching formula.

> `F <x,N,A,B> { - | x | * -> N | A[x] | B[*] }` — a sample formula

*NOTE*: the patterns stand left of `->` and the responses right of it, paired by position and tried left to right. `-` matches nothing, so `N` is never given. `x` matches the parameter `x` alone, which gets `A[x]`. `*` matches any other `Aton` and gets `B` applied to it. The full grammar is in [Aton Notation](_references/09-aton-notation.md).

*NOTE*: a parameter is syntactic sugar: `A <x> { … }` is `A { x -> { … } }`, and `A <x, y> { … }` is `A { x -> y -> { … } }`.

**DEF**: any `Aton` in query part *called* **`Arg`**, and its corresponding one - **`Spond`**.

**DEF**: a `Spond` reached in finitely many steps *called* **`constructive`**, *otherwise* **`divergent`**.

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

## Sameness and Equality

Sameness
: two names denote one `Aton`: the match every pattern makes, taken as given.

> `IS <a> { a | * -> U | Z }` — infix `b IS a`

*NOTE*: `Sameness` is built from nothing else, so the `Equalities` below can be built from it.

*NOTE*: `Puston` is the only `Aton` whose every response is `empty`: an `Aton` that responds `empty` to every `Arg` *is* `Puston`.

*NOTE*: `Proston` is the only `Aton` whose every response is `fixed`: an `Aton` that responds `fixed` to every `Arg` *is* `Proston`.

---

Definition *(Vyznaqenne)*
: `Sameness` stated as given: from here on the name `N` denotes the `Aton` `e`.

> `:= { N -> e -> N IS e }` — infix `N := e`

*NOTE*: with parameters, `N <p> := e` is `N { p -> e }`, so `N[p]` is `e` with `p` filled in.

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

*NOTE*: ZFC's *axiom of extensionality*, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`.

*NOTE*: type theory's *function extensionality*, `(∀x: f(x) = g(x)) ⟹ f = g`.

*NOTE*: For a `Set` the two coincide, since membership *is* the response: `z ∈ S ⟺ S[z] IS z`.

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `= <A,B> { x -> (A === B)[x][(A == B)[x]] }`

*NOTE*: `(A === B)[x]` is `U` or `Z`, so applied to `(A == B)[x]` it passes it on or absorbs it: both must give `U`.

*NOTE*: the two halves collapse into one in classical set theory, where an object *is* its extension.

## Law

Verum (Tautology, short `T`)
: `Aton` that *always* responds with `Proston`.

> `⊤ { * -> U }`

---

Law *(Zakon)*
: `Aton` that checks whether a given `Aton` always satisfies a rule: applying the rule to that input always equals `Verum`.

> `:: <D> { E<D> -> E[D] == ⊤ }` — infix `D :: E<D>`
> `:: <D<p>> { E<D<p>> -> E[D[p]] == ⊤ }` — infix `D<p> :: E<D<p>>`

## Composition

Composition *(Tvor)*
: the `Aton` that feeds the `Sponds` of one `Aton` to another as its `Args`.

> `. { A -> B -> x -> A[B[x]] }` — infix `A.B`

*NOTE*: `Composition` is **`associative`**, straight from the formula: `(A.B).C == A.(B.C)`.

*NOTE*: the `.` may be dropped after a one-character punctuation symbol (`#`, and `!` below): `#P` is `#.P`.

---

L-Identity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on the left.

> `LId <A> :: LId.A == A`

---

R-Identity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on the right.

> `RId <A> :: A.RId == A`

---

Identity
: `Aton` that `Composition` with a given `Aton` leaves unchanged, on either side.

> `Id <A> :: Id.A == A.Id == A`

*NOTE*: `Proston` is the *universal* `Identity`.

---

Nil
: `Aton` that `Composition` with any `Aton` turns into itself, on either side.

> `Nil :: { A -> Nil.A == A.Nil == Nil }`

*NOTE*: `Puston` is the *universal* left `Nil`: `Z.A == Z`. It is no right `Nil`: `(⊤.Z)[x]` is `⊤[Z]`, that is `U`.

## SEE ALSO

- [Aton Sources](_references/10-aton-sources.md) — Outside sources behind the Aton: its notation and the equalities between Atons.
