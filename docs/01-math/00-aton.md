---
title: "Aton"
description: "Aton is the sole primitive of the entire framework."
---

Aton
: dependencies between `Atons` defined by setting query-matching-to-response formula in [Aton Notation](_references/09-aton-notation.md) .

> `A <x,N,A,B> { - | x | * -> N | A[x] | B[*] }` -  sample formula

**DEF**: any `Aton` in query part called **`Arg`**,
and its corresponding in response part  `Aton` - **`Spond`**.

## Puston and Proston

Puston (Zero, short `Z`)
: `Aton` that *always* responds with itself.

> `Z { * -> Z }`

**DEF**: response with `Puston` *called* **`empty`**, *otherwise* **`valent`**.

---

Proston (Unit, short `U`)
: `Aton` that *always* responds with `Arg`.

> `Proston {  *  ->  * }`

**DEF**: response with the `Arg` itself *called* **`fixed`**, *otherwise* **`flexed`**.

## Composition

Tvor
: the `Aton` built by appying the `Sponds` of the one param as the `Args` of the another.

> `. { A -> B -> x -> A[B[x]] }` - in short `A.B`

**NOTE**: may omit `.` for `A.B` where `A` is punctuation symbol ('#±@$')

## Predicates

**DEF**: an `Aton` that responds only with `Proston` or `Puston` called **`Binar`**

**DEF**: an `Binar` with one or more parameters also called **`Predicate`**

**NOTE**: `Puston` is `Binar` by definition.

Verum (short `T`)
: `Binar` that *always* responds with `Proston`.

> `⊤ { * -> U }`

---

Indicator
: `Binar` that responds `empty` only to `Puston`.

> `# { Z | * -> Z | U }`

---

Invertor
: `Binar` that responds with `Proston` only to `Puston`.

> `! { Z | * -> U | Z }`

---

## Connectivity

Conjunction
: `Predicate` that responds with `#Q` where `#P` holds, and `empty` elsewhere.

> `∧ <P, Q> { x -> #P[x][#Q[x]] }` — short `P ∧ Q`

**NOTE**: `Conjunction` is **`commutative`**.

---

Disjunction
: `Predicate` that responds with `Proston` where `#P` holds, and with `#Q` elsewhere.

> `∨ <P, Q> { x -> { Z | U -> U | ⊤ }[#P[x]][#Q[x]] }` — short `P ∨ Q`

**NOTE**: `Disjunction` is **`commutative`**.

---

Implication
: `Predicate` that responds with `#Q` where `#P` holds, and with `Proston` elsewhere.

> `⟹ <P, Q> { x -> { Z | U -> ⊤ | U }[#P[x]][#Q[x]] }` — short `P ⟹ Q`

## Sameness and Equality

Ton
: the `Aton` that responds with its `param` to `param`, otherwise `empty`.

> `@ <p> { p | * -> p | Z }`

---

Intensional Equality *(Sutnasnaja Rownasc)*
: every `Aton`-probe responds to `A` and `B` with coinciding responses; the negation of `Intensional Distinguishability`.

> `IEQ<A,B> { x -> x[A] === x[B] }` — short `A === B`

*NOTE*: Leibniz's *identity of indiscernibles*, `∀F: F(a) ⟺ F(b) ⟹ a = b`, which second-order logic takes as the definition of equality (*Leibniz equality*). Here the quantifier ranges over `Aton` probes, not over a separate universe of predicates.

---

Extensional Equality *(Zmestavaja Rownasc)*
: every `Aton` receives coinciding responses from `A` and `B`.

> `EEQ<A,B> { x -> A[x] == B[x] }` — short `A == B`

*NOTE*: ZFC's *axiom of extensionality*, `∀z: z ∈ A ⟺ z ∈ B ⟹ A = B`, and type theory's *function extensionality*, `(∀x: f(x) = g(x)) ⟹ f = g`. For a `Set` the two coincide, since membership *is* the response: `z ∈ S :: S[z] IS z`.

---

Total Equality *(Pownaja Rownasc)*
: both `Intensional Equality` and `Extensional Equality` hold.

> `EQ<A,B> { x -> IEQ<A,B>[x] ∧ EEQ<A,B>[x] }` — short `A = B`

*NOTE*: the two halves collapse into one in classical set theory, where an object *is* its extension. They stay apart here because an `Aton` is both operand and mapping — probed by `x[a]`, probing by `a[x]`.

*NOTE*: `EQ` could be stated recursively — `#[A] ⟺ #[B]`, and `EQ` again on `x[A], x[B]` and on `A[x], B[x]` for every probe `x`. An equation `R = F[R]` is a definition only once a solution is chosen. The least one is empty: an `Aton` answers every probe, so probing never bottoms out. The greatest one is *bisimilarity*, the equality Aczel's AFA gives non-well-founded sets. It keeps only the match on `Puston` as primitive, but it quantifies over the probes, `EQ` itself among them, and it is not decidable. `IS` is kept as the match instead, so `EQ` stays a constructed `Aton`.

## Constructiveness

AXIOM-1 (Halt)
: the response to `Puston` is *always* `empty`.

> `{ Z | * -> Z | A[*] } = A`

---

AXIOM-2 (Anti-Self-Valent)
: the response to the `Aton` itself is *always* `empty`.

> `{ A | * -> Z | A[*] } = A`

---

AXIOM-3 (Anti-Self-Generation)
: non-zero `Aton` cannot respond with itself

> `{ - | *  -> A | A[*] } = A`

## SEE ALSO

- [Abstract syntax tree (Wikipedia)](https://en.wikipedia.org/wiki/Abstract_syntax_tree) — what the types of the grammar block describe.
- [Pattern matching (Wikipedia)](https://en.wikipedia.org/wiki/Pattern_matching) — first-match clauses with a catch-all, the reading of a literal.
- [Currying (Wikipedia)](https://en.wikipedia.org/wiki/Currying) — `A[x][y]`: a response that is itself applied.
- [Identity of Indiscernibles (Wikipedia)](https://en.wikipedia.org/wiki/Identity_of_indiscernibles) — `∀x∀y[∀F(Fx ⟺ Fy) -> x = y]`; grounds `≠` and `=`.
- [Axiom of Extensionality (Wikipedia)](https://en.wikipedia.org/wiki/Axiom_of_extensionality) — `∀x∀y[∀z(z ∈ x ⟺ z ∈ y) -> x = y]`; grounds `==` for a `Set`.
- [Extensionality (Wikipedia)](https://en.wikipedia.org/wiki/Extensionality) — the general principle, including function extensionality: equality by external behavior rather than internal definition.
- [Intension (Wikipedia)](https://en.wikipedia.org/wiki/Intension) — intension as the properties connoted, extension as the referents: why `x[a]` is the intensional side and `a[x]` the extensional one.
- [Extensional and intensional definitions (Wikipedia)](https://en.wikipedia.org/wiki/Extensional_and_intensional_definitions) — the same contrast applied to definitions: listing instances versus stating conditions.
- [Extensional type theory (nLab)](https://ncatlab.org/nlab/show/extensional+type+theory) — intensional identity is so named because it does *not* validate function extensionality; the reason `==` is the extensional criterion.
- [Equality (mathematics) (Wikipedia)](https://en.wikipedia.org/wiki/Equality_(mathematics)) — broader survey of equality notions.
- [Russell's paradox (Wikipedia)](https://en.wikipedia.org/wiki/Russell%27s_paradox) — `R = {x | x ∉ x} ⟹ (R ∈ R ⟺ R ∉ R)`; the contradiction from unrestricted self-membership that `AXIOM-2` forecloses by fixing `A[A] IS Puston`.
- [Bisimulation (Wikipedia)](https://en.wikipedia.org/wiki/Bisimulation) — bisimilarity is the union of all bisimulations, the greatest fixed point; the only solution of a recursive `EQ` over `Aton`.
- [Coinduction (Wikipedia)](https://en.wikipedia.org/wiki/Coinduction) — `μF` as the intersection of `F`-closed sets, `νF` as the union of `F`-consistent sets; why a recursive equation names two relations.
- [Non-well-founded set theory (Wikipedia)](https://en.wikipedia.org/wiki/Non-well-founded_set_theory) — AFA: bisimilar sets are equal; the set theory whose equality a recursive `EQ` would reproduce.
- [Mostowski collapse lemma (Wikipedia)](https://en.wikipedia.org/wiki/Mostowski_collapse_lemma) — equality grounded by well-founded recursion; what `Aton` lacks, since `U[x] = x`.
- [Impredicativity (Wikipedia)](https://en.wikipedia.org/wiki/Impredicativity) — a definition that quantifies over what it defines; a recursive `EQ` ranges over probes that include `EQ` itself.
- [Scott–Curry theorem (Wikipedia)](https://en.wikipedia.org/wiki/Scott%E2%80%93Curry_theorem) — equivalence of λ-terms is undecidable; a behavioral `EQ` is never a `Predicate`.
- [Gordon, *A Tutorial on Co-induction and Functional Programming* (1994)](https://www.microsoft.com/en-us/research/wp-content/uploads/1994/01/fp94.pdf) — induction and coinduction derived dually from Tarski–Knaster; bisimilarity coincides with contextual equivalence.
