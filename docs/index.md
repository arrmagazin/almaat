---
title: "ALMAAT"
description: "Master index of the ALMAAT framework."
keywords: [almaat]
---

The book builds one ontology from a single primitive (the `Aton`) up through the formal layer, dynamics, and mind.

## 01 — Aton · The Primitive

The primitive and its first steps: the `Aton`, `Composition`, and the truth values a `Predicate` gives.

- [Aton Grammar](01-aton/000-grammar.md) — The grammar of the Aton notation: a definition, a Formula, a Match, a Pattern, and an Expr, one rule per form.
- [Aton](01-aton/010-aton.md) — Aton, the sole primitive, and the primitive Atons: Proston and Puston, Indicator, Invertor, Veron and Also.
- [Equality](01-aton/015-compare.md) — Sameness of Atons, the Ton and IsSame, the Intensional, Extensional and full Equality, and the Class of a law.
- [Composition](01-aton/020-compose.md) — Composition of Atons, the Identities and the Nils it leaves unchanged.
- [Binary Predicates](01-aton/030-predicates.md) — The Predicate, the Verdict, and the Ternary Conditional that responds as one Aton or another.
- [Logical Connectives](01-aton/040-logicals.md) — The Logitron, which builds a Predicate from a truth table, and the sixteen logical connectives it gives, from Contradiction to Tautology.
- [λ-Calculus](01-aton/910-others.md) — The untyped λ-calculus as the Aton core, what the Aton adds to it, and the closest calculi with patterns.

## 02 — Sets · Collecting

A `Set` passes each `Arg` unchanged or blocks it, and a `Collection` is a `Set` of `Sets`.

- [Sets](02-sets/010-sets.md) — Set and its Elements, OneOf and Contains, and the Sole Set.
- [Subset and Difference](02-sets/012-subsets.md) — The Sub of a Set, the SubOf relation between two Sets, and the Diff of two Sets.
- [Domain and Codomain](02-sets/013-domains.md) — Domain and Codomain of an Aton, the Function Space between two Sets, and the properties they define: Endogenous, Endemic, Injective, Surjective, Fitted and Bijective.
- [Presence and Absence](02-sets/016-presence.md) — Presence of an Aton, the Universe closed under it, and the Complement and Absence of a Set.
- [Collections](02-sets/020-collections.md) — Collections of Sets: their Intersection and Union, Set-Difference and PowerSet, and the Cluster and Taxon that split a Set.

## 03 — Numbers · Counting

The `Numbers` are the chains of `Plus`, the `Tuples` run over them, and the `Integers` and `Rationals` are built from both.

- [Numerals](03-numbers/010-numerals.md) — Numbers built from Plus, the Scoring Atons that respond with them, their Power and order, and Add, Times, Subtraction and Divisibility.
- [Sequences](03-numbers/020-sequences.md) — Ranges of Numbers, the Tuples over them, their Slices, and Matrices.
- [Counting](03-numbers/025-counting.md) — Combinatorics as counting over finite Sets and Tuples: Permutation, Factorial, Arrangement, Combination, and the compositions and partitions of a Number.
- [Integers](03-numbers/030-integers.md) — Integers as Tuples of Numbers, their Negation, and Integer Arithmetic.
- [Rational Numbers](03-numbers/040-rationals.md) — Ratios of Integers, their Proportion, the Rationals, and Rational Arithmetic.
- [Complex Numbers](03-numbers/050-complex.md) — Complexes as Tuples of two Rationals, the Imaginary Unit, the Conjugate, and Complex Arithmetic.

## 04 — Structures · Relating

A `Graph` is a `Set` of `Pairs`, a `Signature` spans a space of `Points`, and a `Structure` is a `Set` of `Dependencies` under a law.

- [Meshes](04-structures/010-meshes.md) — Pair and Mesh as a Set of Pairs, its Vertex, and the Vertex types classified by in/out connectivity.
- [Graphs](04-structures/012-graphs.md) — Graph as a Mesh apart from its Vertex, the Path, Cycle and Tree built on it, what makes a Graph connected, and the Functional Graph.
- [Categories](04-structures/015-categories.md) — The Category, Functor and Natural Transformation, recovered from Composition.
- [Signatures](04-structures/020-signatures.md) — The Signature as a Tuple of Axes, the Point, Place and Volume in it, and its Views, Subsignatures, Zones and Regions.
- [Structures](04-structures/030-structures.md) — The Structure: a Set of Dependencies under a law — Dependency, KeyMask, Key, and the Operations of each arity.
- [Laws](04-structures/035-laws.md) — The laws an Operation or a relation obeys on its Set, from Neutral to Jacobi, and the Equivalence and PartialOrder they make.
- [Algebras](04-structures/040-algebras.md) — The standard algebras built on Structure: magmas and their descendants, ringoids, and lattices.
- [Data Structures](04-structures/050-data-structures.md) — The data structures of computing as Atons narrowed by one constraint: indexed and keyed.
- [Tree-Shaped Structures](04-structures/060-trees.md) — Data structures shaped as a Tree: the Heap, the balanced B-tree, AVL and Red-Black Trees, the Segment and Fenwick Trees, and the K-Tree.

## 05 — Language · Expressing

A `Language` grows from binary `Letters` into `Words`, and a `Grammar` derives a `Theory`.

- [Formal Language](05-language/010-language.md) — How a Language is built from binary Letters up through Alphabet, Word and Dictionary, the Rules and Grammar that transform them, and the Theory derivable from an Axiom.
- [Classification of Grammars](05-language/020-grammars.md) — The four nested classes of Grammar, Unrestricted, Context-sensitive, Context-free and Regular, each with the automaton that recognizes it.
- [Tries](05-language/030-tries.md) — The Trie, a Tree labeled by Letters that stores Words, and the Suffix Tree that holds every suffix of one Word.

## 06 — Chance · Uncertainty

A `Probability` measures the `Events` of a `SampleSpace`, and a `Random Variable` reads a `Number` off each `Outcome`.

- [Sample Space and Events](06-chance/010-events.md) — The SampleSpace, its Outcomes and Events, and the algebra of Events.
- [Measure](06-chance/012-measure.md) — Probability as the Rationals from 0 to 1, the Probability Measure under the Kolmogorov Axioms and the rules derived from them, and the Probability Space with its Distributions.
- [Conditioning](06-chance/015-conditioning.md) — Conditional Events with their Context and CompleteGroup, then Conditional Probability, the Chain Rule, the Law of Total Probability, Bayes' Theorem, Independent Events, and the Conditional Distribution.
- [Random Variables](06-chance/020-randomness.md) — Random Variables with their Distribution and moments.
- [Named Distributions](06-chance/025-distributions.md) — The named Distributions, Uniform, Bernoulli, Binomial, Geometric, Poisson and Normal, each with its Expected Value and Variance.
- [Limit Laws](06-chance/030-limits.md) — The Sample and its Sample Mean, and the two limit laws over a growing Sample: the Law of Large Numbers and the Central Limit Theorem.

## 07 — Reality · Dynamics

How static primitives become living systems that act: Frame → Process → System → Entropy → Evolution.

- [Frame](07-reality/010-frame.md) — Frame as a static Tuple of Attributes over a common Basis, and the Attribution, Entity, Form, Content, Keys, Schema, and Quality built on it.
- [Normal Forms](07-reality/015-normal-forms.md) — The relational normal forms 1NF, 2NF, 3NF and BCNF of a Frame, stated over its Attributes, KeyMask and Reference.
- [Dynamic Processes](07-reality/020-process.md) — Time and the Flow of Frames over it, then the Process as a controlled Queue of Words: its Circuit, the kinds of Circuit, and the landmarks of a Flow.
- [Long-Run Behavior](07-reality/025-long-run.md) — What a Flow settles into over many Steps: Recurrent and Transient States, the Stationary Distribution, and the Ergodic Flow that converges to it.
- [Systems](07-reality/070-system.md) — Things as queues of presentations over a flow: the participants, and the communication that couples them.
- [The Whole](07-reality/080-whole.md) — What a System as a whole exhibits that no Participant does: Emergence, Equilibrium, Entropy and Order, Dissipation, and Self-Organization.
- [Evolution](07-reality/150-evolution.md) — Evolution is the dynamics of a Paradigm: how it improves, adapts, stagnates, or regresses as Circumstances shift, the Freedom and Constraint that bound it, and the ceiling that Improvement approaches and Breakthrough escapes.

## 08 — Mind · Knowing

The framework's cognitive core: Content → Form → Mechanism → Process → Purpose → Capacity → Substrate.

- [Knowledge](08-info/050-knowledge.md) — The atomic units of belief — Opinion, Doubt, Thesis, Theory, Name, Concept.
- [Proof](08-info/060-proof.md) — The formal apparatus that carries a Thesis to a Proof — formalism, interpretation, satisfaction, the three bounds every logic runs into, and type theory, where a proof is a program.
- [Computation](08-info/070-computation.md) — Reasoning mechanized: Data carried through Transformers by a Runtime, expressed as a Program, prescribed by an Algorithm, and judged against a Specification.
- [Reasoning](08-info/080-reasoning.md) — Generating new a priori Knowledge from existing Knowledge — the Inference path, and the nine modes a Mind reasons in.
- [Agency & Teleology](08-info/090-teleos.md) — The anatomy of intentional action: who the Agent is, what drives motion toward a Future, what means are deployed, and how the outcome is judged.
- [Intellect](08-info/110-intellect.md) — The capacity to form, validate, and apply one's own Reality — cognition, validation, learning, skill, bias, and judgment under uncertainty.
- [Mind](08-info/120-mind.md) — Mind as a System of Neuron and Sensor — thought as state and memory as disposition.
- [Knowledge Organization](08-info/910-organization.md) — Knowledge as a Set of Opinions, its four properties, and the five forms it is organized into: Taxonomy, Ontology, Knowledge Base, Data Model and Domain-Specific Language.

## 09 — Paradigm · Worldview

How the whole is read and how knowledge of it is earned: Metaphysics → Scientific Method → Branches.

- [Metaphysics](09-paradigm/220-metaphysics.md) — Being as three sides — perceptive Sensation, creative Consciousness, and representative Reality — seen as one Consciousness from many points of view; the perceived world is small and the universe is inferred, so the governing question is what matters.
- [The Scientific Method](09-paradigm/900-scientific.md) — The empirical route to Scientific Knowledge: the nine criteria a claim must meet, and the five phases that produce it.
- [Branches of Intellectual Work](09-paradigm/950-science-branches.md) — A map of the scientific, applied, and humanistic disciplines, each given by what it studies.

## Sources

- [Sources](sources.md) — The sources behind the pages of the book, one section per page, under its title.
