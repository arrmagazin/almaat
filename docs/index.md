---
title: "ALMAAT"
description: "Master index of the ALMAAT framework."
keywords: [almaat]
---

The book builds a theory of human thinking: one ontology from a single primitive (the `Eton`) up through the formal layer, dynamics, intellect, and agency.

## 01 — Eton · The Primitive

The primitive and its first steps: the `Eton`, `Composition`, and the truth values a `Predicate` gives.

- [Eton Notation](01-eton/000-notation.md) — The Eton notation: a definition, a Formula, a Match, a Pattern, an Expr, and a Proof, one rule per form.
- [Eton](01-eton/010-eton.md) — Eton, the sole primitive, and the primitive Etons: Proston, Veron, Puston and Bottom; Indicator and Invertor; Also, Conditional; Class.
- [Equality](01-eton/015-compare.md) — Sameness of Etons, the Ton and IsSame, the Intensional, Extensional and full Equality.
- [Composition](01-eton/020-compose.md) — Composition of Etons, the Identities and the Nils.
- [Binary Predicates](01-eton/030-predicates.md) — The Predicate, Hold, Logitron and the sixteen Logical Connectives.

Also [Compare To Others](01-eton/others.md) — The untyped λ-calculus as the Eton core, what the Eton adds to it, the closest calculi with patterns, the Class beside a type, and the Eton beside Lean.

## 02 — Sets · Collecting

A `Set` passes each `Arg` unchanged or blocks it, and a `Collection` is a `Set` of `Sets`.

- [Sets](02-sets/010-sets.md) — Set and its Elements, OneOf and Contains, and the Sole Set.
- [Subset and Difference](02-sets/012-subsets.md) — The Sub of a Set, the SubOf relation between two Sets, and the Diff of two Sets.
- [Domain and Codomain](02-sets/013-domains.md) — Domain and Codomain of an Eton, the Function Space between two Sets, and the Universal and Existential Quantifiers over a Set.
- [Properties by Domain and Codomain](02-sets/014-properties.md) — The properties of an Eton by its Domain and Codomain: Endogenous, Endemic, Injective, Surjective, Fitted and Bijective.
- [Presence and Absence](02-sets/016-presence.md) — Presence of an Eton, the Universe closed under it, and the Complement and Absence of a Set.
- [Collections](02-sets/020-collections.md) — Collections of Sets: their Intersection and Union, Set-Difference and PowerSet, the Cluster and Taxon that split a Set, and the Closure of a Set under an Eton.
- [Composition Proofs](02-sets/proofs.md) — The laws of Composition over the Elements of Proston, each with its Proof: it is associative, Proston is its Identity, and Puston its LeftNil.

## 03 — Numbers · Counting

The `Numbers` are the chains of `Next`, the `Tuples` run over them, and the `Integers` and `Rationals` are built from both.

- [Numerals](03-numbers/010-numerals.md) — Numbers built from Next, their Iterates and order, and Add, Times, Subtraction and Divisibility.
- [Sequences](03-numbers/020-sequences.md) — Ranges of Numbers, the Tuples over them, their Slices, and Matrices.
- [Counting](03-numbers/025-counting.md) — Combinatorics as counting over finite Sets and Tuples: Scoring and Multiset, Permutation, Factorial, Arrangement, Combination, and the compositions and partitions of a Number.
- [Integers](03-numbers/030-integers.md) — Integers as Tuples of Numbers, their Negation, and Integer Arithmetic.
- [Rational Numbers](03-numbers/040-rationals.md) — Ratios of Integers, their Proportion, the Rationals, and Rational Arithmetic.
- [Complex Numbers](03-numbers/050-complex.md) — Complexes as Tuples of two Rationals, the Imaginary Unit, the Conjugate, and Complex Arithmetic.
- [Number Proofs](03-numbers/proofs.md) — The laws of Numbers, each with its Proof: a Number is Proston or a Successor, Numbers commute under Composition, Add and Times commute and are associative, Add cancels, Times distributes over Add, and each gives a Number.
- [Total Order Proofs](03-numbers/total-order-proofs.md) — The laws of LessThan, each with its Proof: it is transitive, Add and Times keep the order, no Number is less than itself, and of two Numbers exactly one is less, or they are the same.

## 04 — Structures · Relating

A `Graph` is a `Set` of `Pairs`, a `Space` spans a `Volume` of `Points`, and a `Structure` is a `Set` of `Dependencies` under a law.

- [Meshes](04-structures/010-meshes.md) — Pair and Mesh as a Set of Pairs, its Vertex, and the Vertex types classified by in/out connectivity.
- [Graphs](04-structures/012-graphs.md) — Graph as a Mesh apart from its Vertex, the Path, Cycle, Tree and Branch built on it, what makes a Graph connected, and the Functional Graph.
- [Categories](04-structures/015-categories.md) — The Category, Functor and Natural Transformation, recovered from Composition.
- [Spaces](04-structures/020-spaces.md) — The Space as a Tuple of Axes, the Point, Place and Volume in it, and its Refinements and Regions.
- [Structures](04-structures/030-structures.md) — The Structure: a Set of Dependencies under a law — Subspace, View, Dependency, KeyMask, Key, and the Operations of each arity.
- [Laws](04-structures/035-laws.md) — The laws an Operation or a relation obeys on its Set, from Neutral to Jacobi, and the Equivalence and PartialOrder they make.
- [Algebras](04-structures/040-algebras.md) — The standard algebras built on Structure: magmas and their descendants, ringoids, and lattices.
- [Data Structures](04-structures/050-data-structures.md) — The data structures of computing as Etons narrowed by one constraint: indexed and keyed.
- [Tree-Shaped Structures](04-structures/060-trees.md) — Data structures shaped as a Tree: the Heap, the balanced B-tree, AVL and Red-Black Trees, the Segment and Fenwick Trees, the K-Tree, and the Trie and Suffix Tree that store Words.

## 05 — Language · Expressing

A `Language` grows from binary `Letters` into `Words` and `Texts`, `Rules` form a `Grammar`, and the `Grammar` derives a `Theory`.

- [Texts](05-language/005-texts.md) — How binary Letters build up an Alphabet, Words, a Dictionary and Texts, and how a Tokenizer splits Data into a Text and a Detokenizer joins it back.
- [Rules and Grammar](05-language/010-rules.md) — How Rules on a Dictionary form a Grammar, whose Rewriting of Words yields Conclusions.
- [Theories](05-language/015-theories.md) — How a Grammar derives Expressions and a Theory from a Word, which Words are its Axioms and Terminals, and the Language they bound.
- [Classification of Grammars](05-language/020-grammars.md) — The four nested classes of Grammar, Unrestricted, Context-sensitive, Context-free and Regular, each with the automaton that recognizes it.

## 06 — Chance · Uncertainty

A `Probability` measures the `Events` of a `SampleSpace`, and a `Random Variable` reads a `Number` off each `Outcome`.

- [Sample Space and Events](06-chance/010-events.md) — The SampleSpace, its Outcomes and Events, and the algebra of Events.
- [Measure](06-chance/012-measure.md) — Probability as the Rationals from 0 to 1, the Probability Measure under the Kolmogorov Axioms and the rules derived from them, and the Probability Space with its Distributions.
- [Conditioning](06-chance/015-conditioning.md) — Conditional Events with their Context and CompleteGroup, then Conditional Probability, the Chain Rule, the Law of Total Probability, Bayes' Theorem, Independent Events, and the Conditional Distribution.
- [Random Variables](06-chance/020-randomness.md) — Random Variables with their Distribution and moments.
- [Named Distributions](06-chance/025-distributions.md) — The named Distributions, Uniform, Bernoulli, Binomial, Geometric, Poisson and Normal, each with its Expected Value and Variance.
- [Limit Laws](06-chance/030-limits.md) — The Sample and its Sample Mean, and the two limit laws over a growing Sample: the Law of Large Numbers and the Central Limit Theorem.

## 07 — Reality · Dynamics

How static primitives become living systems that act: Frame → Process → Circuit → System → Entropy.

- [Frame](07-reality/010-frame.md) — Frame as a static Tuple of Attributes over a common Basis, and the Field, Attribution, Entity, Form, Content, Quality and Sigma built on it.
- [Keys and Normal Forms](07-reality/015-normal-forms.md) — The keys and References that link Frames into a Schema, then the relational normal forms 1NF, 2NF, 3NF and BCNF stated over them.
- [Dynamic Processes](07-reality/020-process.md) — Time, the Flow of Frames over it and the finite Plan, then the Process as a controlled Queue of Words: its State, Ingress and Generator.
- [Kinds of Circuit](07-reality/022-circuits.md) — The Circuit, a Conditional Distribution over Contexts of one length, and its kinds: memoryless, context-free, the TransitionMatrix, deterministic and periodic.
- [Long-Run Behavior](07-reality/025-long-run.md) — Where a Flow can go and what it settles into over many Steps: the Future of a State, Absorbing State and Bifurcation, Recurrent and Transient States, the Stationary Distribution, and the Ergodic Flow that converges to it.
- [Systems](07-reality/070-system.md) — Things as queues of presentations over a flow: the participants, and the communication that couples them.
- [The Whole](07-reality/080-whole.md) — What a System as a whole exhibits that no Participant does: Emergence, Equilibrium, Entropy and Order, Dissipation, and Self-Organization.

## 08 — Intellect · Knowing

How a `Thesis` is formed and carried forward: the `Mind` that holds it, units of `Knowledge`, `Reasoning` over them, its formal side in `Proof`, its mechanized side in `Computation`, and type theory, where the two meet.

- [Mind](08-intellect/045-mind.md) — Mind as a System of Neuron and Sensor — thought as state and memory as disposition.
- [Knowledge](08-intellect/050-knowledge.md) — The atomic units of knowing — Interpretation and Information, Opinion, Knowledge and Thesis, Name and Concept.
- [Reasoning](08-intellect/055-reasoning.md) — Generating new a priori Knowledge from existing Knowledge — the Inference path and Formalism, the nine modes a Mind reasons in, and the three bounds every logic runs into.
- [Proof](08-intellect/060-proof.md) — A Conclusion that yields Thesis under a Formalism — the six moves of a Proof, its standards by field, the classic methods, what makes a proof sound, and the five pitfalls that break one.
- [Computation](08-intellect/070-computation.md) — Reasoning mechanized: Data carried through Transformers by a Runtime, expressed as a Program, prescribed by an Algorithm, and judged against a Specification.
- [Type Theory](08-intellect/080-types.md) — A Formalism in which every term carries a type: its four judgments, the type constructors, and the Curry–Howard Correspondence, where a proof is a program.

## 09 — Teleos · Agency

How an `Agent` acts toward a `Goal`: the means it deploys, the `Solution` it commits to, and whether it authors that `Solution`: Agency → The Agent → Commitment and Result → Free Will.

- [Agency & Teleology](09-teleos/090-teleos.md) — The anatomy of intentional action: Value, Purpose an Entity serves toward a Goal, its quality for that Purpose, and the Resources a Plan consumes.
- [The Agent](09-teleos/093-agent.md) — Who acts toward a Goal: Self-Efficacy, the Decision-Context and the Solution it yields, Wisdom, and the Agent.
- [Commitment and Result](09-teleos/095-commitment.md) — How the outcome of a Solution is judged: its Result and Cost, Success that keeps Potency, and Victory against Synergy.
- [Free Will](09-teleos/100-free-will.md) — Whether an Agent authors its Solutions: Freedom and Constraint, Will, Free-Will against Determinism, the Authorship-Illusion and the Veto, Forward-Responsibility and Computational-Irreducibility, and why the illusion of authorship is useful.

## Sources

- [Sources](sources.md) — The sources behind the pages of the book, one section per page, under its title.
