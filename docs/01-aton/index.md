---
title: "Aton"
description: "The primitive Aton and its first steps: the primitive Atons, Composition with its Identities and Nils, and the Binary Predicates."
keywords: [aton]
---
## Core idea

All of mathematics here grows from one primitive, the `Aton`: a transition that takes an `Arg` and gives a `Spond`, by a pattern-matching formula. Nothing else is assumed: each structure below is an `Aton` made of `Atons`.

Two `Atons` come first. The `Proston` `U` gives back its `Arg`, and the `Puston` `Z` gives back itself. So `U` lets an `Arg` pass and `Z` blocks it: any condition that gives `U` or `Z` works as a filter.

Each part then builds one step on the ones before:

- A `Predicate` responds with `U` or `Z`, and a `Set` passes each `Arg` unchanged or blocks it.
- `Composition` chains `Atons`, and the `Numbers` are the chains of `Plus`: `U`, `Plus`, `Plus.Plus`, and so on.
- A `Graph` is a `Set` of `Pairs`, a `Structure` is a `Set` of `Dependencies` under a law, and a `Language` grows from binary `Letters`.

Equality follows the same rule: an `Aton` is known only by how it responds. `Intensional Equality` asks whether every probe answers alike to `A` and `B`, `Extensional Equality` whether `A` and `B` answer alike to every `Arg`, and `Equality` asks for both.

## Content

The primitive and its first steps: the `Aton`, `Composition`, and the truth values a `Predicate` gives.

- [Aton](01-aton.md) — Aton, the sole primitive: the primitive Atons, Sameness, the Equalities, and the Class of a law.
- [Composition](02-composition.md) — Composition of Atons, the Identities and the Nils it leaves unchanged.
- [Binary Predicates](03-predicates.md) — Indicator and Predicate, the Invertor, the Logitron, the sixteen logical connectives it builds from a truth table, and the Ternary Conditional.

## Correspondences

The classical disciplines this part recovers.

- [Correspondence to Lambda Calculus](../_references/01-aton-to-lambda.md) — The untyped lambda calculus inside the Aton core: the mapping of forms and equalities, what pattern matching adds, and the cost of IsSame.
- [Aton Grammar](../_references/09-aton-grammar.md) — The grammar of the Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form.
