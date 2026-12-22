---
title: "Type Theory"
description: "A Formalism in which every term carries a type: its four judgments, the type constructors, and the Curry–Howard Correspondence, where a proof is a program."
keywords: [intellect, types, logic, programs]
---

Set Theory
: a foundation of mathematics on first-order logic, plus axioms about sets.

```eton
"SetTheory" :: <Grammar> SetTheory ⊆ Axiom[Grammar]
```

*NOTE*: membership `x ∈ S` is a claim that can be true or false, and `1 + 1 = 2` is proved from the axioms.

## Judgments

Four judgments make up the whole of type theory. `Γ` is the context — the assumptions already in force.

Type Formation
: the judgment `Γ ⊢ A type`: `A` is a type.

```eton
"TypeFormation" := <A> A ∈ Set
```

---

Typing
: the judgment `Γ ⊢ t : A`: `t` is a term of type `A`.

```eton
"Typing" := <A, t> t ∈ A
```

---

Type Equality
: the judgment `Γ ⊢ A ≡ B`: types `A` and `B` are equal.

```eton
"TypeEquality" := <A, B> A == B
```

---

Term Equality
: the judgment `Γ ⊢ t ≡ u : A`: terms `t` and `u` of type `A` are equal.

```eton
"TermEquality" := <A, t ∈ A, u ∈ A> t == u
```

---

Type Theory
: a `Formalism` in which every term carries a type: its own logic, with no separate layer of axioms.

```eton
"TypeTheory" := (TypeFormation, Typing, TypeEquality, TermEquality)
```

*NOTE*: its basic statement is the *typing judgment* `t : A` — "term `t` has type `A`": `42 : Nat`, `true : Bool`. Membership `t : A` is fixed when `t` is built, and `1 + 1 = 2` holds by computation: `1 + 1` reduces to `2`.

It began as the fix for [Russell's paradox](../02-sets/010-sets.md): types form a strict hierarchy, and a collection holds only members of a lower type. So `x ∈ x` cannot even be written, and the paradox has no way to start (Russell and Whitehead, *Principia Mathematica*).

## Type Constructors

New types are built from simpler ones.

Function Type
: the type `A ⇒ B`: its value is a rule that turns any `A` into a `B`.

```eton
"FunctionType" := <A, B> A ⇒ B
```

*NOTE*: under the `Curry–Howard Correspondence`, it reads "`A` implies `B`": it turns any proof of `A` into a proof of `B`.

---

Product Type
: the type `A ⨉ B`: its value is a pair, an `A` and a `B`.

```eton
"ProductType" := <A, B> A ⨉ B
```

*NOTE*: under the `Curry–Howard Correspondence`, it reads "`A` and `B`": a pair of the two proofs.

---

Sum Type
: the type `A + B`: its value is either an `A` or a `B`, tagged with which.

```eton
"SumType" := <A, B> {
  | (i, x) ➔ ((i IS 0 ∧ x ∈ A) ∨ (i IS 1 ∧ x ∈ B))[(i, x)]
  | * ➔ Z
}
```

*NOTE*: under the `Curry–Howard Correspondence`, it reads "`A` or `B`": a proof of one side, tagged with which.

---

Dependent Type
: a type that depends on a value: `Vec(n)` is a list of exactly `n` items (Martin-Löf, 1970s).

```eton
"DependentType" :: <X> DependentType: X ⇒ Set
```

## Proofs as Programs

Curry–Howard Correspondence
: the formal equivalence, not an analogy, that reads a proposition as a type and a proof of it as a `Program` of that type.

```eton
"Curry-Howard" := Thesis ⇒ Set
```

*NOTE*: a proposition `A` is the type `A`, and a proof of `A` is a term `t : A`; implication, conjunction and disjunction are the `Function Type`, `Product Type` and `Sum Type`. To prove a theorem is to write a program that type-checks; to check the proof is to type-check the program.

In practice the type plays the role of a `Specification`, and type-checking proves `Correctness` before the program runs. With dependent types the checker can prove exact properties — a list's length, an index in range — and so rule out whole classes of bugs. Proof assistants such as Lean, Agda and Coq check every step of a proof this way.

*NOTE*: *Homotopy type theory* reads a type as a space and a proof of `a = b` as a path from `a` to `b`, which gives equality its own structure.

*NOTE*: *Cubical type theory* (Cohen, Coquand, Huber and Mörtberg, 2018) builds such a path as a function from an abstract interval with two endpoints. A path from `a` to `b` gives `a` at one endpoint and `b` at the other. Paths between paths form squares and cubes, hence the name. In it, equivalent types are equal, a law called *univalence*, and proofs that use it still compute. Cubical Agda checks proofs this way.
