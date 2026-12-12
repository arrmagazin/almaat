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

- [Aton Sources](_references/10-aton-sources.md) — Outside sources behind the Aton: its notation and the equalities between Atons.
