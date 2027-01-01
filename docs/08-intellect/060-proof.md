---
title: "Proof"
description: "A Conclusion that yields Thesis under a Formalism — the six moves of a Proof, and how the Eton notation writes them."
keywords: [intellect, proof]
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
