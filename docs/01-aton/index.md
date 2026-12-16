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

The primitive and its first steps: the `Aton`, `Equality`, `Composition`, and the truth values a `Predicate` gives.

- [Aton Grammar](000-grammar.md) — The grammar of the Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form.
- [Aton](010-aton.md) — Aton, the sole primitive, and the primitive Atons: Proston and Puston, Indicator, Invertor, Veron and Also.
- [λ-Calculus](012-lambda.md) — The untyped λ-calculus as the Aton core, what the Aton adds to it, and the closest calculi with patterns.
- [Equality](015-equality.md) — Sameness of Atons, the Ton and IsSame, the Intensional, Extensional and full Equality, and the Class of a law.
- [Composition](020-composition.md) — Composition of Atons, the Identities and the Nils it leaves unchanged.
- [Binary Predicates](030-predicates.md) — The Predicate, the Verdict, and the Ternary Conditional that responds as one Aton or another.
- [Logical Connectives](040-logicals.md) — The Logitron, which builds a Predicate from a truth table, and the sixteen logical connectives it gives, from Contradiction to Tautology.
