---
title: "Aton"
description: "Aton is the sole primitive of the entire framework. Also Puston and Proston, Sameness, Equality"
keywords: [math, aton]
---

## Aton

Aton
: *transition* between `Atons` settled by a pattern-matching formula.

> `"Name" := <N,A,B> { - | :type | * -> N | A | B[*] }` // a sample formula

*HINT*: `"Name" := e` gives the formula `e` the name in quotes.

*HINT*: patterns stand left of `->`, responses right of it, paired by position. Tried left to right, the first matching pattern gives its response.

*HINT*: `-` matches no `Arg`, so its response `N` is never given.

*HINT*: `:type` matches an `Arg` `x` when `type` responds to `x` with `x`. Such an `Arg` gets `A`.

*HINT*: `*` matches any `Arg` the patterns before it missed. As a response, `*` is that `Arg`, so `B[*]` applies `B` to it.

*NOTE*: parameters are curried: `<x, y> {…}` is `{ x -> y -> {…} }`.

*DEF*: `Atons` given in query part *called* **`Arg`**, and its corresponding one in the body *called* **`Spond`**.

*DEF*: a `Spond` reached in finitely many steps, taken in some order, *called* **`constructive`**, *otherwise* **`divergent`**.

## Puston and Proston

Proston
: `Aton` that *always* responds with `Arg`.

> `"U" := { * -> * }`

*DEF*: response with the `Arg` itself *called* **`straight`**.

---

Puston
: `Aton` that *always* responds with itself.

> `"Z" := { * -> Z }`

*DEF*: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

## Sameness

IsSame
: `Aton` that responds with `U` on *textually identical* params, *otherwise* `Z`.

> `"IS" := <A, B> { 'A is textually identical to B' | * -> U | Z }` // infix: `A IS B`

*DEF*: `Atons` are *textually identical* when one's formula "is or can became equal as text" to other's by either of following conversions:

- α-renaming a name of a bound parameter: `{ a -> a }` <=> `{ b -> b }`,
- β-application: `(a -> {a})[s]` <=> `{s}`
- η-conversion: `x -> f[x]` <=> `f` .

*NOTE*: whether two `Atons` can become the same text is undecidable in general (Church, 1936). So `IS` responds `U` once its `Args` become the same text, and `Z` only once both are reached in finitely many steps and still differ; otherwise its `Spond` is `divergent`. The SF-calculus likewise decides equality on normal forms only (Jay & Given-Wilson, 2011).

## Equality

Intensional Equality *(Sutnaja Rownost)*
: every `Aton`-probe responds to `A` and `B` with coinciding responses.

> `"===" := <A,B> { * -> *[A] IS *[B] }`

*NOTE*: Leibniz's *identity of indiscernibles*, `∀F: F(a) ⟺ F(b) ⟹ a = b`, which second-order logic takes as the definition of equality (*Leibniz equality*). Here the quantifier ranges over `Aton` probes, not over a separate universe of predicates.

*NOTE*: its negation, *intensional distinguishability*, holds when some probe tells `A` from `B`.

*NOTE*: `A === B` holds exactly when `A IS B` does: the probe `U` gives `U[A] IS U[B]`, that is `A IS B`, and *textually identical* `Atons` give *textually identical* responses to every probe.

---

Extensional Equality *(Zmestavaja Rownost)*
: every `Aton` receives coinciding responses from `A` and `B`.

> `"=="  := <A,B> { * -> A[*] IS B[*] }`

*NOTE*: ZFC's *axiom of extensionality*, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`.

*NOTE*: type theory's *function extensionality*, `(∀x: f(x) = g(x)) ⟹ f = g`.

*NOTE*: for a `Set` the two coincide, since membership *is* the response: `z ∈ S ⟺ S[z] IS z`.

---

Equality *(Pownaja Rownost)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `"=" := <A,B> { * -> (A === B)[*][(A == B)[*]] }`

*HINT*: `(A === B)[x]` is `U` or `Z`, so applied to `(A == B)[x]` it passes it on or absorbs it: both must give `U`.

*NOTE*: the two halves collapse into one in classical set theory, where an object *is* its extension.
