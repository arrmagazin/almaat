---
title: "λ-Calculus"
description: "The untyped λ-calculus as the Aton core, what the Aton adds to it, and the closest calculi with patterns."
keywords: [aton, lambda, calculus]
---

The untyped λ-calculus is the `Aton` core with one kind of literal: a single fresh-name pattern and its response. Every λ-term is an `Aton`; the `Aton` adds patterns that read the text of their `Arg`, and pays for them in decidability and confluence.

- `{ x -> r }` is the abstraction `λx. r`: a fresh name binds, as a λ binds its variable.
- `A[x]` is the application `A x`.
- `<x, y> {…}` is the curried `λx. λy. …`.
- `"N" := e` is a δ-rule; a name may call itself, as in `letrec`.

## What Aton Adds

- **Several patterns** — a λ binder has one body, so a case split needs an encoding, Church's or Scott's; a literal tries its patterns left to right.
- **Constant patterns** — `X` matches by `IS`, so an `Aton` reads the text of its `Arg`. No λ-term can: `I` and `λx. λy. x y` differ as text, yet no context tells them apart, since λβη is consistent.
- **Puston as a value** — `Y K` has no head normal form, so the λ-theory `H` counts it as meaningless, equal to `Ω`; the `Aton` makes it the `empty` response. The lazy λ-calculus also keeps it apart from `Ω`: it observes weak head normal forms, and `Y K` reaches one (Abramsky, 1990).

## Closest Calculi

- **ρ-calculus** — abstraction over a pattern, `P → M`, with matching as its main rule and non-deterministic results; it encodes both λ and first-order rewriting (Cirstea & Kirchner, 2001). It is the nearest match to a literal `{ p | q -> r | s }`.
- **λ-calculus with patterns** — `λP. M` abstracts over a whole term, with a condition on the patterns that keeps it confluent (Klop, van Oostrom & de Vrijer, 2008).
- **SF-calculus** — a factorization combinator `F` reads the inner structure of a term, so it decides the structural equality of normal forms, as `IS` does once both `Args` are reached (Jay & Given-Wilson, 2011).
