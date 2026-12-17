---
title: "Proof"
description: "The formal apparatus that carries a Thesis to a Proof — formalism, interpretation, satisfaction, and the three bounds every logic runs into."
keywords: [intellect, proof, logic]
---

Proof *(Dokaz)*
: any `Conclusion` that yields `Thesis` under a given `Theory`.

```aton
"Proof" :: <a, Grammar> a: Axiom[Grammar] ; Proof ∈ Conclusion[Grammar] ; Expression[a][Proof] ∈ Thesis
```

*NOTE*: Subjects themselves remain inaccessible; we form `Opinion` about their `View` within specific Logics. `Thesis` is defined in [Knowledge](050-knowledge.md), `Theory` in [Theories](../05-language/015-theories.md).

---

Formalism *(Farmalizm\*)*
: a defined way to construct some theory — a formal or axiomatic system.

```aton
"Formalism" := <Axioms, Grammar> Axioms ⊆ Axiom[Grammar]
```

## Interpretation

Interpretation *(Vytlumaqenne\*)*
: any predefined mapping from each formula of a given theory into an external structure.

```aton
"Interpretation" :: <Theory> ∀f ∈ Theory: Interpretation[f] ∈ Entity ∨ Interpretation[f] ⊆ Predicate
```

A formula maps either to one corresponding entity — *denotation*: extension, referent, example — or to a set of predicates over such entities — *logic*: intension, meaning, sense.

**Formula qualities.** A formula is **satisfied** in a given logic if its corresponding predicate is true. An `Interpretation` that satisfies every formula of a theory is called a **model** of it. A formula is:

- **Logically consistent** if it has at least one satisfied interpretation.
- **Logically valid (logical truth)** if it is satisfied by every interpretation.
- **Logical consequence** of ψ if it is satisfied in every interpretation that satisfies ψ.

## The Bounds of Logic

All logics are bounded along three axes. Each bound has a cost, and they trade against one another.

Completeness
: ability to prove all truths.

```aton
"Completeness" :: <Truths> Truths ⊆ Completeness
```

*NOTE*: having it costs consistency: a system with a listable set of axioms, strong enough to prove every truth about arithmetic, cannot also be consistent. Lacking it leaves some true statements unprovable inside the system: they can only be reached by strengthening it.

---

Consistency
: not proving both true and false.

```aton
"Consistency" :: { f ➔ ![f ∈ Consistency ∧ ![f] ∈ Consistency] }
```

*NOTE*: guaranteeing it limits what the system may assert about itself. Lacking it, a system proves everything, so it distinguishes nothing.

---

Decidability
: proving belonging to a theory.

```aton
"Decidability" :: <T> { f ➔ Decidability[f] IS (f ∈ T) }
```

*NOTE*: having it, a procedure that always terminates restricts what the system can express. Lacking it, no general procedure decides membership, and some questions run forever.

No logic strong enough to express arithmetic escapes all three at once, and decidability fails independently of the other two.

