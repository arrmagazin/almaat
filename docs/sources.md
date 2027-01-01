---
title: "Sources"
description: "The sources behind the pages of the book, one section per page, under its title."
keywords: [sources]
---

The sources behind each page, under the page's title: the main pages in reading order, then the appendices.

## Eton Notation

- [Abstract syntax tree (Wikipedia)](https://en.wikipedia.org/wiki/Abstract_syntax_tree) — what the types of the grammar block describe.
- [Pattern matching (Wikipedia)](https://en.wikipedia.org/wiki/Pattern_matching) — first-match clauses with a catch-all, the reading of a literal.

## Compare To Others

- Samson Abramsky, "The Lazy Lambda Calculus" — convergence to weak head normal form as the observation. (1990)
- Horatiu Cirstea and Claude Kirchner, "The Rewriting Calculus — Part I" — the ρ-calculus. (2001)
- Jan Willem Klop, Vincent van Oostrom and Roel de Vrijer, "Lambda Calculus with Patterns" — `λP. M` and its confluence. (2008)
- Barry Jay and Thomas Given-Wilson, "A Combinatory Account of Internal Structure" — the SF-calculus and its equality of normal forms. (2011)
- Leonardo de Moura and Sebastian Ullrich, "The Lean 4 Theorem Prover and Programming Language" — Lean as a proof assistant and a programming language that its users extend. (2021)
- [The Lean Language Reference](https://lean-lang.org/doc/reference/latest/) — the type theory of Lean: safe recursion, strict positivity, quotients and function extensionality, axioms, macros.
- [Lean (lean-lang.org)](https://lean-lang.org/) — Lean compiles to native code.

## Eton

- [Currying (Wikipedia)](https://en.wikipedia.org/wiki/Currying) — `A[x][y]`: a response that is itself applied.
- Alan Turing, "On Computable Numbers, with an Application to the Entscheidungsproblem" — no procedure decides whether a computation ever ends. (1936)

## Equality

- [Identity of Indiscernibles (Wikipedia)](https://en.wikipedia.org/wiki/Identity_of_indiscernibles) — `∀x∀y[∀F(Fx ⟺ Fy) -> x = y]`; grounds `≠` and `=`.
- [Axiom of Extensionality (Wikipedia)](https://en.wikipedia.org/wiki/Axiom_of_extensionality) — `∀x∀y[∀z(z ∈ x ⟺ z ∈ y) -> x = y]`; grounds `==` for a `Set`.
- [Extensionality (Wikipedia)](https://en.wikipedia.org/wiki/Extensionality) — the general principle, including function extensionality: equality by external behavior rather than internal definition.
- [Intension (Wikipedia)](https://en.wikipedia.org/wiki/Intension) — intension as the properties connoted, extension as the referents: why `x[a]` is the intensional side and `a[x]` the extensional one.
- [Extensional and intensional definitions (Wikipedia)](https://en.wikipedia.org/wiki/Extensional_and_intensional_definitions) — the same contrast applied to definitions: listing instances versus stating conditions.
- [Extensional type theory (nLab)](https://ncatlab.org/nlab/show/extensional+type+theory) — intensional identity is so named because it does *not* validate function extensionality; the reason `==` is the extensional criterion.
- [Equality (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Equality_(mathematics)) — broader survey of equality notions.
- [Bisimulation (Wikipedia)](https://en.wikipedia.org/wiki/Bisimulation) — bisimilarity is the union of all bisimulations, the greatest fixed point; the only solution of a recursive `Equality` over `Eton`.
- [Coinduction (Wikipedia)](https://en.wikipedia.org/wiki/Coinduction) — `μF` as the intersection of `F`-closed sets, `νF` as the union of `F`-consistent sets; why a recursive equation names two relations.
- [Non-well-founded set theory (Wikipedia)](https://en.wikipedia.org/wiki/Non-well-founded_set_theory) — AFA: bisimilar sets are equal; the set theory whose equality a recursive `Equality` would reproduce.
- [Mostowski collapse lemma (Wikipedia)](https://en.wikipedia.org/wiki/Mostowski_collapse_lemma) — equality grounded by well-founded recursion; what `Eton` lacks, since `U[x] = x`.
- [Impredicativity (Wikipedia)](https://en.wikipedia.org/wiki/Impredicativity) — a definition that quantifies over what it defines; a recursive `Equality` ranges over probes that include `Equality` itself.
- [Scott–Curry theorem (Wikipedia)](https://en.wikipedia.org/wiki/Scott%E2%80%93Curry_theorem) — equivalence of λ-terms is undecidable; a behavioral `Equality` is never a `Predicate`.
- [Gordon, *A Tutorial on Co-induction and Functional Programming* (1994)](https://www.microsoft.com/en-us/research/wp-content/uploads/1994/01/fp94.pdf) — induction and coinduction derived dually from Tarski–Knaster; bisimilarity coincides with contextual equivalence.
- Alonzo Church, "An Unsolvable Problem of Elementary Number Theory" — λ-conversion is undecidable. (1936)
- Jan Willem Klop, "Combinatory Reduction Systems" — λ with surjective pairing is not confluent. (1980)
- Henk Barendregt, "The Lambda Calculus: Its Syntax and Semantics" — the theory `H`, solvability, Böhm trees and the ω-rule. (1984)
- Barry Jay and Thomas Given-Wilson, "A Combinatory Account of Internal Structure" — the SF-calculus and its equality of normal forms. (2011)

## Binary Predicates

- [First-order logic (Wikipedia)](https://en.wikipedia.org/wiki/First-order_logic) — predicate logic in the classical sense.
- [Boolean algebra (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra) — structure formed by predicates on a fixed `Universe`.
- [Universal quantification (Wikipedia)](https://en.wikipedia.org/wiki/Universal_quantification) and [Existential quantification (Wikipedia)](https://en.wikipedia.org/wiki/Existential_quantification) — quantifier semantics.

## Logical Connectives

- [De Morgan's laws (Wikipedia)](https://en.wikipedia.org/wiki/De_Morgan%27s_laws) — duality of `∧`/`∨` under negation.

## Sets

- [Russell's paradox (Wikipedia)](https://en.wikipedia.org/wiki/Russell%27s_paradox) — `R = {x | x ∉ x} ⟹ (R ∈ R ⟺ R ∉ R)`; the contradiction from unrestricted self-membership, which a `Set` escapes by responding `constructively`: `R[R]` never halts.
- [Algebra of sets (Wikipedia)](https://en.wikipedia.org/wiki/Algebra_of_sets) — the operations the page mirrors.

## Numerals

- [Dedekind-infinite set (Wikipedia)](https://en.wikipedia.org/wiki/Dedekind-infinite_set) — the property that defines `Next`.
- [Peano axioms (Wikipedia)](https://en.wikipedia.org/wiki/Peano_axioms) — recursive definition of `Number` via `Successor`.
- [Set-theoretic definition of natural numbers (Wikipedia)](https://en.wikipedia.org/wiki/Set-theoretic_definition_of_natural_numbers) — two classical models of `Successor`: Zermelo's `n ↦ {n}` and Von Neumann's `n ↦ n ∪ {n}`.
- [Natural-number arithmetic (Wikipedia)](https://en.wikipedia.org/wiki/Natural_number#Algebraic_properties_satisfied_by_the_natural_numbers) — the algebraic laws `Add` and `Times` recover.

## Counting

- [Multiset (Wikipedia)](https://en.wikipedia.org/wiki/Multiset) — formal basis for a `Scoring` over a `Set`.
- [Combinatorics (Wikipedia)](https://en.wikipedia.org/wiki/Combinatorics) — overview of the discipline the page restates.
- [Twelvefold way (Wikipedia)](https://en.wikipedia.org/wiki/Twelvefold_way) — the four-toggle classification.
- [Binomial coefficient (Wikipedia)](https://en.wikipedia.org/wiki/Binomial_coefficient) — Pascal's identity and the binomial theorem.
- [Integer partition (Wikipedia)](https://en.wikipedia.org/wiki/Partition_(number_theory)) — partitions of `n` as `Multiset`.

## Categories

- [Category theory (Wikipedia)](https://en.wikipedia.org/wiki/Category_theory) — the classical theory the page restates.
- [Functor (Wikipedia)](https://en.wikipedia.org/wiki/Functor) — maps between categories that preserve composition and identities.

## Algebras

- [Algebraic structure (Wikipedia)](https://en.wikipedia.org/wiki/Algebraic_structure) — the classical algebras the page restates.

## Reasoning

- [Curry's Paradox (Stanford Encyclopedia of Philosophy)](https://plato.stanford.edu/entries/curry-paradox/) — a sentence that says of itself that, if it is true, an arbitrary claim is true; its existence appears to imply that claim.
