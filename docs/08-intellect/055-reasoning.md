---
title: "Reasoning"
description: "Generating new a priori Knowledge from existing Knowledge — the Inference path, Formalism and Proof, the nine modes a Mind reasons in, and the three bounds every logic runs into."
keywords: [intellect, reasoning]
---

## Reasoning

Reasoning *(Razvaga)*
: the process of generating new *a priori* `Knowledge` (conclusions) from existing `Knowledge` (premises).

```aton
"Reasoning" := Knowledge ⇒ Knowledge
```

---

Inference *(Vysnova)*
: a path of `Reasoning` that either validates a given `Opinion` or constructs a new valid `Opinion`.

```aton
"Inference" := Knowledge ⇒ Opinion
```

*NOTE*: the mechanism by which `Proof` is assembled.

---

Intuition *(Qujka)*
: a non-constructive, direct way of reasoning without need of external foundations or proof.

```aton
"Intuition" := Thought ⇒ Opinion
```

---

Logic *(Logika)*
: a constructive way of inferencing based on an *a priori* foundation.

```aton
"Logic" := Thesis ⇒ Opinion
```

---

Formalism *(Farmalizm\*)*
: a defined way to construct some theory — a formal or axiomatic system.

```aton
"Formalism" := <Axioms, Grammar> Axioms ⊆ Axiom[Grammar]
```

---

Proof *(Dokaz)*
: any `Conclusion` that yields `Thesis` under a given `Formalism`.

```aton
"Proof" :: <a, Grammar> a: Axiom[Grammar] ; Proof ∈ Conclusion[Grammar] ; Expression[a][Proof] ∈ Thesis
```

*NOTE*: Subjects themselves remain inaccessible; we form `Opinion` about their `View` within specific Logics. `Thesis` is defined in [Knowledge](050-knowledge.md), `Theory` in [Theories](../05-language/015-theories.md).

## Types of Reasoning

Deductive Reasoning
: `Reasoning` from a general rule to a guaranteed specific conclusion.

```aton
"DeductiveReasoning" := Concept ⨉ Name ⇒ Opinion
```

---

Inductive Reasoning
: `Reasoning` from limited observations to a generalized conclusion, likely in light of accumulated evidence.

```aton
"InductiveReasoning" := Experience ⇒ Thesis
```

---

Backward Reasoning
: `Reasoning` from a hypothesis introduced first, back to the inference that would reach it.

```aton
"BackwardReasoning" := Opinion ⇒ Inference
```

---

Abductive Reasoning
: `Reasoning` from an incomplete set of information to the likeliest explanation.

```aton
"AbductiveReasoning" := Information ⇒ Opinion
```

---

Abstractive Reasoning
: `Reasoning` by cutting off details, slicing dimensions, and reducing the qualities considered.

```aton
"AbstractiveReasoning" := Frame ⇒ Frame
```

---

Analytic Reasoning
: `Reasoning` by narrowing context, or splitting it into particular contexts.

```aton
"AnalyticReasoning" := Context ⇒ {Context}
```

---

Synthetic Reasoning
: `Reasoning` by extending context, or gathering correlated contexts.

```aton
"SyntheticReasoning" := {Context} ⇒ Context
```

---

Analogical Reasoning
: `Reasoning` by partial mapping of phenomena between different contexts.

```aton
"AnalogicalReasoning" := Context ⇒ Context
```

---

Model-based Reasoning
: `Reasoning` by constructing an abstract model of the phenomena, mapped to some extent.

```aton
"ModelBasedReasoning" := System ⇒ DataModel
```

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
