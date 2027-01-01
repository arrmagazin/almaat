---
title: "Compare To Others"
description: "The untyped λ-calculus as the Eton core, what the Eton adds to it, the closest calculi with patterns, the Class beside a type, and the Eton beside Lean."
keywords: [eton, lambda, calculus]
---

## Compare with λ-calculus

The untyped λ-calculus is the `Eton` core with one kind of literal: a single fresh-name pattern and its response. Every λ-term is an `Eton`; the `Eton` adds patterns that read the text of their `Arg`, and pays for them in decidability and confluence.

- `{ x ➔ r }` is the abstraction `λx. r`: a fresh name binds, as a λ binds its variable.
- `A[x]` is the application `A x`.
- `<x, y> {…}` is the curried `λx. λy. …`.
- `"N" := e` is a δ-rule; a name may call itself, as in `letrec`.

The combinators the pages cite, each as a λ-term and, where one fits, as an `Eton`:

- **I** — `λx. x`, the identity: it is the `Proston`, `{ x ➔ x }`.
- **K** — `λx. λy. x`, keeps its first arg and drops the second: `<x, y> x`.
- **K I** - `λx. λy. y`, Church's *false*.
- **Y** — `λf. (λx. f (x x)) (λx. f (x x))`, the fixed-point combinator: `Y f` reduces to `f (Y f)`. A name that calls itself, `"N" := e`, takes its place, so no `Eton` needs it.
- **Ω** — `(λx. x x) (λx. x x)`, which reduces only to itself: it has no normal form, so its `Spond` is `divergent`, as each `Spond` of the `Bottom` is. `K I Ω` still reaches `I`, by dropping `Ω` unread.
- **Y K** — `K (Y K)`, so applied to any `x` it gives `Y K` again: it eats every arg, as the `Puston` does.

### What Eton Adds

- **Several patterns** — a λ binder has one body, so a case split needs an encoding, Church's or Scott's; a literal tries its patterns left to right.
- **Constant patterns** — `X` matches by `IS`, so an `Eton` reads the text of its `Arg`. No λ-term can: `I` and `λx. λy. x y` differ as text, yet no context tells them apart, since λβη is consistent.
- **Puston as a value** — `Y K` has no head normal form, so the λ-theory `H` counts it as meaningless, equal to `Ω`; the `Eton` makes it the `empty` response, apart from the `Bottom`. The lazy λ-calculus also keeps it apart from `Ω`: it observes weak head normal forms, and `Y K` reaches one (Abramsky, 1990).

## Closest Calculi

Three calculi come closest to the `Eton`: each lets a term read the structure of its argument, which plain λ cannot.

### ρ-Calculus

The rewriting calculus of Cirstea and Kirchner (2001) makes a rewrite rule a term of its own. An abstraction `P → M` takes a pattern `P` in place of a variable. Applied to `N`, it matches `N` against `P` and, for each match found, applies its substitution to `M`. It encodes both the λ-calculus, writing `λx. M` as `x → M`, and first-order term rewriting. It is the nearest match to a literal `{ p ➔ r | q ➔ s }`.

- **Rule as a term** — `P → M` is a value: it can be passed, returned and applied like any other term.
- **Matching theory** — the calculus is built over a chosen matching, syntactic or modulo laws such as associativity and commutativity.
- **Result structure** — a match may fail or succeed in several ways, so an application yields a collection of results: empty on failure, several when the matching theory finds several. The `Eton` takes the first matching pattern and gives `Z` on failure, so its response is always one `Eton`.
- **Confluence by restriction** — with results collected and patterns unrestricted, the calculus is not confluent; it is shown confluent under restrictions on patterns and evaluation.

### λ-Calculus with Patterns

Klop, van Oostrom and de Vrijer (2008) let λ bind a whole term: `λP. M` abstracts over a pattern `P`. Its β-rule fires only on an argument that is an instance of `P`: `(λP. M) Pσ → Mσ`, where `σ` is a substitution.

- **Pattern abstraction** — one pattern per abstraction, as in λ; a case split still takes several abstractions.
- **Rigid Pattern Condition** — a condition on the set of patterns that keeps the calculus confluent; pair patterns such as `λ⟨x, y⟩. M` meet it.
- **Loss of confluence** — patterns that fail the condition, such as an application pattern whose head is a variable, let one term reduce to two that never meet.

### SF-Calculus

Jay and Given-Wilson (2011) replace the `K` of combinatory logic by a factorization combinator `F`, beside the usual `S`. `F` asks whether its first argument is an atom or a compound, and splits a compound into its two parts.

- **Factorable forms** — the arguments `F` may inspect: the operators `S` and `F` and their partial applications. On anything else `F` waits, so it never reads an unfinished computation, and the calculus stays confluent.
- **Factorization rules** — `F O M N → M` for an operator `O`, and `F (P Q) M N → N P Q` for a compound `P Q`. `K` returns as `F F`: `F F M N → M`, since `F` is an operator.
- **Structure completeness** — through `F`, a term can compute any function of the inner structure of normal forms, their equality included, which no λ-term or `S K` combination can. It decides the structural equality of normal forms, as `IS` does once both `Args` are reached.

## Compare with Type Systems

The `Eton` has no types: every value is an `Eton`. A `Class` takes a type's role. `::[L]` passes each `Arg` where the law `L` gives a `valent` response, and absorbs the rest into `Z`.

- **Predicate subtypes** — PVS writes `{ x: T | p(x) }`, a base type cut down by a predicate (Owre, Rushby and Shankar, 1998). A `Class` is the same cut with no base type: its law ranges over every `Eton`.
- **Dependent args** — in `<G, v ∈ Vertex[G]>`, the law of `v` names `G`, as the dependent type `Π G. Vertex G → …` does.
- **Checked by computing** — a type checker proves membership before a run; `a :: P` computes `Hold[P][a]`, which gives `U` or `Z`. A law may diverge, so membership is undecidable in general. PVS meets the same limit: it hands such obligations to its prover.
- **Contracts** — a contract checks its law at run time too, and a failure blames a party (Findler and Felleisen, 2002). A failed `Class` or arg law gives `Z` instead, an `empty` response that flows on.

## Compare with Lean Language

Lean is a proof assistant and a programming language on a dependent `Type Theory` (de Moura and Ullrich, 2021). Both grow from the λ-calculus: the `Eton` untyped, Lean with a type for every term. So Lean proves a law for every case before a run, and the `Eton` computes it.

- **Law as a type** — in Lean a law is a type, and its proof is a term of that type (`Curry–Howard Correspondence`). In the `Eton` a law is a formula: it gives `U` or `Z`, or never ends. A `Class` takes the type's role there, as [Compare with Type Systems](others.md#compare-with-type-systems) shows.
- **Proof by induction** — both settle a law by conversion, the steps of [Sameness](015-compare.md#sameness). Lean adds induction and the reuse of proved laws, and its kernel checks each proof. The `Eton` computes `2 + 3 == 3 + 2`, but only a [note](../03-numbers/010-numerals.md#numeric-arithmetic) argues that `Add` commutes for every `Number`.
- **Safe recursion** — Lean wants a reason that each recursive function is safe: free recursion makes its logic inconsistent. A function marked `partial` still runs, but no proof reads its body. An `Eton` may call itself freely, and the `Bottom` is one that never responds.
- **Strict positivity** — Lean refuses a type built from functions over its own values, since such a type can prove a falsehood. The `Eton` writes the self-application `x[x]`. Russell's `R` is a `Class` there, and it only diverges at itself ([Sets](../02-sets/010-sets.md)).
- **Hidden text** — in Lean functions with equal responses are equal, so none reads the text of its `Arg`. Only a macro reads text, before the check. In the `Eton` a constant pattern reads it, which keeps `IS` apart from `==`.
- **Ground** — Lean rests on universes, function types, quotients and inductive types, plus axioms such as choice. The `Eton` rests on one primitive, and states the rest as formulas.
- **Compiler and macros** — Lean compiles to native code, and its users extend its syntax and tactics in Lean itself. The [Eton Notation](000-notation.md) has one rule per form, and a new name is its only extension.

*NOTE*: conversion works as a calculator: it settles one case, and leaves a law for every `Number` undecided. A `Proof` adds its moves: it supposes a law, reuses a proved one, and concludes for all `Numerals` from `U` through each `Successor`. With them, and the law of `Iterate`, `Add` commutes for every two `Numbers` (`AddCommutes`). In Lean a script of tactics builds the proof term. A `Proof` here stands under its law as `∵` lines, and each step follows from the lines above it ([Number Proofs](../03-numbers/proofs.md)).
