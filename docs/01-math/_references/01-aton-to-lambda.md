---
title: "Correspondence to Lambda Calculus"
description: "The untyped lambda calculus inside the Aton core: the mapping of forms and equalities, what pattern matching adds, and the cost of IsSame."
keywords: [appendices, lambda calculus, aton, pattern matching]
---
The untyped λ-calculus is the `Aton` core with one kind of literal: a single fresh-name pattern and its response. Every λ-term is an `Aton`, written as a [pattern-matching formula](../00-aton.md#aton); the `Aton` adds patterns that read the text of their `Arg`, and pays for them in decidability and confluence.

## Mapping

| Form | Aton | λ-calculus |
| --- | --- | --- |
| **Abstraction** | `{ x -> r }` | `λx. r`: a fresh name binds, as a λ binds its variable |
| **Application** | `A[x]` | `A x` |
| **Parameters** | `<x, y> {…}` | `λx. λy. …`, the curried form |
| **Definition** | `"N" := e` | a δ-rule; a name may call itself, as in `letrec` |
| **Proston** | `{ * -> * }` | `I`, that is `λx. x` |
| **Puston** | `{ * -> Z }` | `Y K`, which eats every argument: `Y K x = Y K` |
| **Verxon** | `{ * -> U }` | `K I`, that is `λx. λy. y`: Church's *false*, while the `Aton` tells truth by `U` and `Z` |
| **Tuple** | `{ 0 \| 1 \| * -> a \| b \| Z }` | `λf. f a b`: an index pattern picks the part, where λ passes a selector |
| **Textual identity** | `A IS B` | α-, β- and δ-conversion: renaming bound names, applying, resolving names |
| **Intensional Equality** | `A === B` | conversion itself, since `===` coincides with `IS` |
| **Extensional Equality** | `A == B` | conversion plus the ω-rule: equal responses to every closed argument make two terms equal |
| **Constructive** | a `constructive` `Spond` | weakly normalizing: some order of steps ends, as for `K I Ω`; strongly normalizing asks every order to end |

## What Aton Adds

- **Several patterns** — a λ binder has one body, so a case split needs an encoding, Church's or Scott's; a literal tries its patterns left to right.
- **Constant patterns** — `X` matches by `IS`, so an `Aton` reads the text of its `Arg`. No λ-term can: `I` and `λx. λy. x y` differ as text, yet no context tells them apart, since λβη is consistent.
- **The dead pattern** — `-` matches no `Arg`; it keeps the patterns and the responses paired by position.
- **Puston as a value** — `Y K` has no head normal form, so the λ-theory `H` counts it as meaningless, equal to `Ω`; the `Aton` makes it the `empty` response. The lazy λ-calculus also keeps it apart from `Ω`: it observes weak head normal forms, and `Y K` reaches one (Abramsky, 1990).

## The Cost of IsSame

`IS` is λ-conversion with definitions, and λ-conversion is undecidable (Church, 1936). So [Aton](../00-aton.md#sameness) lets `IS` give `Z` only once both `Args` are reached.

A rule that compares two subterms is not left-linear, and such a rule can cost λ its confluence: adding surjective pairing does (Klop, 1980). `IS` and every constant pattern are tests of this kind, so the Church–Rosser theorem does not carry over from λ for free.

Two names defined alike never become the same text: resolving `Z' := { * -> Z' }` always leaves `Z'` where `Puston` leaves `Z`, and renaming reaches bound names only. As every equality here comes down to `IS`, `Z'` and `Puston` stay apart under all three, while λ gives both the same Böhm tree.

## Closest Calculi

- **ρ-calculus** — abstraction over a pattern, `P → M`, with matching as its main rule and non-deterministic results; it encodes both λ and first-order rewriting (Cirstea & Kirchner, 2001). It is the nearest match to a literal `{ p | q -> r | s }`.
- **λ-calculus with patterns** — `λP. M` abstracts over a whole term, with a condition on the patterns that keeps it confluent (Klop, van Oostrom & de Vrijer, 2008).
- **SF-calculus** — a factorization combinator `F` reads the inner structure of a term, so it decides the structural equality of normal forms, as `IS` does once both `Args` are reached (Jay & Given-Wilson, 2011).

## Sources

- Alonzo Church, "An Unsolvable Problem of Elementary Number Theory" — λ-conversion is undecidable. (1936)
- Jan Willem Klop, "Combinatory Reduction Systems" — λ with surjective pairing is not confluent. (1980)
- Henk Barendregt, "The Lambda Calculus: Its Syntax and Semantics" — the theory `H`, solvability, Böhm trees and the ω-rule. (1984)
- Samson Abramsky, "The Lazy Lambda Calculus" — convergence to weak head normal form as the observation. (1990)
- Horatiu Cirstea and Claude Kirchner, "The Rewriting Calculus — Part I" — the ρ-calculus. (2001)
- Jan Willem Klop, Vincent van Oostrom and Roel de Vrijer, "Lambda Calculus with Patterns" — `λP. M` and its confluence. (2008)
- Barry Jay and Thomas Given-Wilson, "A Combinatory Account of Internal Structure" — the SF-calculus and its equality of normal forms. (2011)
