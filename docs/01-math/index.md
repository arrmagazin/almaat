---
title: "Math"
description: "The formal core: the structures built directly on the primitive Aton — Set, Composition, Numerals, Graph, Signatures, Structures, formal Language, and Probability."
keywords: [math]
---
## Core idea

All of mathematics here grows from one primitive, the `Aton`: a transition that takes an `Arg` and gives a `Spond`, by a pattern-matching formula. Nothing else is assumed: each structure below is an `Aton` made of `Atons`.

Two `Atons` come first. The `Proston` `U` gives back its `Arg`, and the `Puston` `Z` gives back itself. So `U` lets an `Arg` pass and `Z` blocks it: any condition that gives `U` or `Z` works as a filter.

Each page then builds one step on the ones before:

- A `Predicate` responds with `U` or `Z`, and a `Set` passes each `Arg` unchanged or blocks it.
- `Composition` chains `Atons`, and the `Numbers` are the chains of `Plus`: `U`, `Plus`, `Plus.Plus`, and so on.
- A `Graph` is a `Set` of `Pairs`, a `Structure` is a `Set` of `Dependencies` under a law, and a `Language` grows from binary `Letters`.

Equality follows the same rule: an `Aton` is known only by how it responds. `Intensional Equality` asks whether every probe answers alike to `A` and `B`, `Extensional Equality` whether `A` and `B` answer alike to every `Arg`, and `Equality` asks for both.

## Content

The formal core: the structures built directly on the primitive `Aton`.

- [Aton](00-aton.md) — Aton, the sole primitive: the primitive Atons, Sameness, the Equalities, and the Class of a law.
- [Composition](01-composition.md) — Composition of Atons, the Identities and the Nils it leaves unchanged.
- [Binary Predicates](02-predicates.md) — Indicator and Predicate, the Invertor, the Logitron, the sixteen logical connectives it builds from a truth table, and the Ternary Conditional.
- [Sets](03-sets.md) — Set and its Elements, Subset and Difference, Domain and Codomain, Presence and Absence, and the Universe.
- [Collections](04-collections.md) — Collections of Sets: their Intersection and Union, Set-Difference and PowerSet, and the Cluster and Taxon that split a Set.
- [Numerals](05-numerals.md) — Numbers built from Plus, the Scoring Atons that respond with them, their Power and order, and Add and Times.
- [Sequences](06-sequences.md) — Ranges of Numbers, the Tuples over them, their Slices, and Matrices.
- [Integers and Rationals](07-arithmetic.md) — Integers as Tuples of Numbers, Ratios of Integers and the Rationals, each with its arithmetic, and the Complexes built on them.
- [Graph](08-graphs.md) — Mesh as a Set of Pairs and Graph as a Mesh apart from its Vertex, the Vertex types classified by in/out connectivity, the Path and Tree built on them, and what makes a Graph connected.
- [Signatures](09-places.md) — The Signature as a Tuple of Axes, the Point, Place and Volume in it, and its Views, Subsignatures, Zones and Regions.
- [Structures](10-structures.md) — The Structure: a Set of Dependencies under a Law — Dependency, Key, Operation, and the Laws that constrain them.
- [Formal Language](11-language.md) — How a Language is built from binary Letters up through Alphabet, Word and Dictionary, the Rules and Grammar that transform them, the Theory derivable from an Axiom, and the four nested classes of Grammar.
- [Probability](12-probability.md) — The SampleSpace and its Events, the Probability Measure and Distribution over them, and conditioning up to Bayes' Theorem.
- [Random Variables](13-randomness.md) — Random Variables with their Distribution and moments, the named Distributions, and the limit laws over a growing Sample.

## Correspondences to others

Correspondences from the formal core to the classical disciplines it recovers (`01`–`07`), a map of the branches of intellectual work (`08`), the grammar of the Aton notation (`09`), and the sources behind each page.

- [Correspondence to Lambda Calculus](../_references/01-aton-to-lambda.md) — The untyped lambda calculus inside the Aton core: the mapping of forms and equalities, what pattern matching adds, and the cost of IsSame.
- [Correspondence from Graphs to Category Theory](../_references/02-graph-to-categories.md) — Category theory recovered from Graph: Category, Object, Morphism, One-Object Category, Functor, and Natural Transformation as Atons under Composition.
- [Correspondence to Arithmetic](../_references/03-numerals-to-arithmetic.md) — Arithmetic recovered from Plus, Power, and Composition rather than introduced as a new primitive.
- [Correspondence to Combinatorics](../_references/04-numerals-to-combinatorics.md) — Counting over finite Sets and Tuples: every classical count reduced to the Cardinality of a constructed Set.
- [Fundamental Data Structures](../_references/05-data-structures.md) — The data structures of computing as Atons already available from Set, Graph, and Numerals, each narrowed by one constraint.
- [Common Structures](../_references/06-common-structures.md) — The standard algebras built on Structure — setoids, magmas, ringoids, and lattices.
- [Correspondence to Data Normalization](../_references/07-data-normalization.md) — The relational normal forms 1NF to BCNF stated over Schema, Frame, Attribute, and Reference.
- [Branches of Intellectual Work](../_references/08-science-branches.md) — A map of the scientific, applied, and humanistic disciplines, each given by what it studies.
- [Aton Grammar](../_references/09-aton-grammar.md) — The grammar of the Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form.
- [Sources](sources.md) — The sources behind the pages of the book, one section per page, under its title.
