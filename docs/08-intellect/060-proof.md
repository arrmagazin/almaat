---
title: "Proof"
description: "A Conclusion that yields Thesis under a Formalism — the six moves of a Proof, its standards by field, the classic methods, and the checks of a sound proof."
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

## Standards of Proof

What proves a claim depends on the field:

- **Mathematics and formal logic** — rules of inference: where the axioms hold, the claim must hold.
- **Science** — evidence from experiments that others can repeat.
- **Writing and debate** — a claim, the evidence for it, and the reasoning that joins them.
- **Law** — evidence that meets a set standard, such as "beyond a reasonable doubt".

Only the first is a `Proof` as this page defines it. The other three weigh evidence, so their claim is likely, not certain.

## Proof Methods

A `Proof` starts from axioms and definitions, and each step to its claim follows a rule of inference. The claim is strictly true or false, and most often reads "if `P`, then `Q`".

- **Direct** — suppose `P`, and reach `Q` step by step. An odd `n` is `2 × k + 1`, so `n²` is `2 × (2 × k² + 2 × k) + 1`, odd too.
- **Contrapositive** — prove "if not `Q`, then not `P`": it holds exactly where "if `P`, then `Q`" holds. So an even `n²` has an even `n`.
- **Contradiction** — suppose that the claim is false, and reach an impossible result. `√2` is no fraction `a / b` in lowest terms: both `a` and `b` would be even.
- **Induction** — prove the first case, then that each case gives the next. So the first `n` odd numbers add up to `n²`.
- **Counterexample** — one case that fails disproves a claim about all cases. `n² + n + 41` is prime for each `n` from 0 to 39, but is `41²` at 40.

Direct proof and contradiction are the **Suppose** move of this page, and induction is **Conclude for all**.

## Sound Proofs

A true conclusion is not enough: the way to it must hold too.

- **Valid** — the conclusion follows from the premises, whether they are true or not.
- **Sound** — valid, and each premise is true. Every `Proof` aims at it.
- **Fallacy** — a step that does not follow. "If `P`, then `Q`" does not give "if `Q`, then `P`": `x² = 4` does not give `x = 2`.

These checks catch the common flaws:

- **Start from the given facts.** A chain that starts from the claim and reaches a true line proves nothing. A false claim does that too: `−1 = 1`, squared, gives `1 = 1`.
- **Prove the first case.** The step from `k` to `k + 1` alone lets no case hold: `n = n + 1` passes that step.
- **Prove for any case.** Cases that hold prove no claim about all cases: the polynomial above holds 40 times, then fails.
- **Check the edge cases.** A divisor may be 0: dividing by `a − b` where `a = b` "proves" `2 = 1`.
- **Give each thing its own name.** `x = 2 × k + 1` and `y = 2 × k + 1` make `x` and `y` one number: write `y = 2 × m + 1`.
