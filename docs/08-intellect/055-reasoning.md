---
title: "Reasoning"
description: "Generating new a priori Knowledge from existing Knowledge — the Inference path, Formalism and Proof, the nine modes a Mind reasons in, and the three bounds every logic runs into."
keywords: [intellect, reasoning]
---

## Reasoning

Reasoning *(Razvaga)*
: the process of generating new *a priori* `Knowledge` (conclusions) from existing `Knowledge` (premises).

```eton
"Reasoning" := Knowledge ⇒ Knowledge
```

---

Inference *(Vysnova)*
: a path of `Reasoning` that either validates a given `Opinion` or constructs a new valid `Opinion`.

```eton
"Inference" := Knowledge ⇒ Opinion
```

*NOTE*: the mechanism by which `Proof` is assembled.

---

Intuition *(Qujka)*
: a non-constructive, direct way of reasoning without need of external foundations or proof.

```eton
"Intuition" := Thought ⇒ Opinion
```

---

Logic *(Logika)*
: a constructive way of inferencing based on an *a priori* foundation.

```eton
"Logic" := Thesis ⇒ Opinion
```

---

Formalism *(Farmalizm\*)*
: a defined way to construct some theory — a formal or axiomatic system.

```eton
"Formalism" := <Axioms, Grammar> Axioms ⊆ Axiom[Grammar]
```

---

Proof *(Dokaz)*
: any `Conclusion` that yields `Thesis` under a given `Formalism`.

```eton
"Proof" :: <Grammar, a ∈ Axiom[Grammar]> Proof ∈ Conclusion[Grammar] ; Expression[a][Proof] ∈ Thesis
```

*NOTE*: Subjects themselves remain inaccessible; we form `Opinion` about their `View` within specific Logics. `Thesis` is defined in [Knowledge](050-knowledge.md), `Theory` in [Theories](../05-language/015-theories.md).

*NOTE*: a `Proof` covers every case with a finite text, where a computation settles one case. So it is not `Inductive Reasoning`, which generalizes from some cases. It is built of six moves, under one limit:

- **Convert** — two formulas become the same text, by the steps of [Sameness](../01-eton/015-compare.md#sameness).
- **Suppose** — a law is taken as given for a name that stands for any `Element` of a `Set`. Under `P ⟹ Q`, `P` is taken as given, to show `Q`. To show `![P]`, `P` is taken as given, to reach what a law denies.
- **Reuse** — a law that is proved becomes a step of the next `Proof`.
- **Name** — a law that speaks of some `Element`, `∃x ∈ S: A`, holds once that `Element` is named: `a < b`, once `b IS a + Next.j`.
- **Split** — a law holds once it holds in each case of a given `A ∨ B`. A case that a law denies needs no `Proof`.
- **Conclude for all** — take a `Closure` under an `Eton` `F`. A law holds for each `Element` it starts from, and passes from each `Element` `x` to `F[x]`. So it holds for every `Element`, as a row of dominoes falls: the `Closure` is the least such `Set`.
- **Three forms** — the moves take only a law built of `a IS b`, `a ∈ S` and `a < b`, with `∀`, `∃`, `∧`, `∨`, `!` and `⟹`. A `Proof` that may suppose any formula yields every claim, as Curry's paradox shows.

*NOTE*: so `Add` commutes for every two `Numbers` (`AddCommutes`): the law holds for `U`, and passes from each `Number` to its `Successor`. Each such law stands with its `Proof` in [Composition Proofs](../02-sets/proofs.md), [Number Proofs](../03-numbers/proofs.md) and [Total Order Proofs](../03-numbers/total-order-proofs.md).

*NOTE*: the [Eton Notation](../01-eton/000-notation.md) writes a `Proof` under its law, one line per reason, each led by `∵`. The first line names the reused laws; each next line is a step, a law of its own. So five moves need no mark: a chain `A IS M IS B` converts, `P ⟹ Q` supposes, and a step for `U` with a step from `k` to `Next.k` concludes for all `Numerals`.

## Types of Reasoning

Deductive Reasoning
: `Reasoning` from a general rule to a guaranteed specific conclusion.

```eton
"DeductiveReasoning" := Concept ⨉ Name ⇒ Opinion
```

---

Inductive Reasoning
: `Reasoning` from limited observations to a generalized conclusion, likely in light of accumulated evidence.

```eton
"InductiveReasoning" := Experience ⇒ Thesis
```

---

Backward Reasoning
: `Reasoning` from a hypothesis introduced first, back to the inference that would reach it.

```eton
"BackwardReasoning" := Opinion ⇒ Inference
```

---

Abductive Reasoning
: `Reasoning` from an incomplete set of information to the likeliest explanation.

```eton
"AbductiveReasoning" := Information ⇒ Opinion
```

---

Abstractive Reasoning
: `Reasoning` by cutting off details, slicing dimensions, and reducing the qualities considered.

```eton
"AbstractiveReasoning" := Frame ⇒ Frame
```

---

Analytic Reasoning
: `Reasoning` by narrowing context, or splitting it into particular contexts.

```eton
"AnalyticReasoning" := Context ⇒ {Context}
```

---

Synthetic Reasoning
: `Reasoning` by extending context, or gathering correlated contexts.

```eton
"SyntheticReasoning" := {Context} ⇒ Context
```

---

Analogical Reasoning
: `Reasoning` by partial mapping of phenomena between different contexts.

```eton
"AnalogicalReasoning" := Context ⇒ Context
```

---

Model-based Reasoning
: `Reasoning` by constructing an abstract model of the phenomena, mapped to some extent.

```eton
"ModelBasedReasoning" := System ⇒ DataModel
```

## The Bounds of Logic

All logics are bounded along three axes. Each bound has a cost, and they trade against one another.

Completeness
: ability to prove all truths.

```eton
"Completeness" :: <Truths> Truths ⊆ Completeness
```

*NOTE*: having it costs consistency: a system with a listable set of axioms, strong enough to prove every truth about arithmetic, cannot also be consistent. Lacking it leaves some true statements unprovable inside the system: they can only be reached by strengthening it.

---

Consistency
: not proving both true and false.

```eton
"Consistency" :: { f ➔ ![f ∈ Consistency ∧ ![f] ∈ Consistency] }
```

*NOTE*: guaranteeing it limits what the system may assert about itself. Lacking it, a system proves everything, so it distinguishes nothing.

---

Decidability
: proving belonging to a theory.

```eton
"Decidability" :: <T> { f ➔ Decidability[f] IS (f ∈ T) }
```

*NOTE*: having it, a procedure that always terminates restricts what the system can express. Lacking it, no general procedure decides membership, and some questions run forever.

No logic strong enough to express arithmetic escapes all three at once, and decidability fails independently of the other two.
