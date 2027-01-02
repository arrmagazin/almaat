---
title: "Proof"
description: "A Conclusion that yields Thesis under a Formalism — the six moves of a Proof, its standards by field, the classic methods, what makes a proof sound, and the five pitfalls that break one."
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

*NOTE*: so `Add` commutes for every two `Numbers` (`AddCommutes`): the law holds for `U`, and passes from each `Number` to its `Successor`. Each such law stands with its `Proof` in [Composition Proofs](../01-eton/proofs.md), [Number Proofs](../03-numbers/proofs.md) and [Total Order Proofs](../03-numbers/total-order-proofs.md).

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
- **Counterexample** — one case that fails disproves a claim about all cases, as `n = 40` does in [Proof by Example](060-proof.md#proof-by-example).

Direct proof and contradiction are the **Suppose** move of this page, and induction is **Conclude for all**.

## Sound Proofs

A true conclusion is not enough: the way to it must hold too.

- **Valid** — the conclusion follows from the premises, whether they are true or not.
- **Sound** — valid, and each premise is true. Every `Proof` aims at it.
- **Fallacy** — a step that does not follow. "If `P`, then `Q`" does not give "if `Q`, then `P`": `x² = 4` does not give `x = 2`.

## Proof Pitfalls

Five flaws break a proof that looks right. Each comes with a broken proof and its fix.

### Circular Reasoning

The proof takes its own claim as given: it starts from the claim and reaches a true line. That proves nothing, as a false claim does it too: `−1 = 1`, squared, gives `1 = 1`. A broken proof of `√(a × b) ≤ (a + b) / 2`, for `a ≥ 0` and `b ≥ 0`:

- Start with `√(a × b) ≤ (a + b) / 2`: the claim, written as a fact.
- Square both sides and multiply by 4: `4 × a × b ≤ (a + b)²`.
- Subtract `4 × a × b`: `0 ≤ (a − b)²`, which is true.

The fix: start from the given fact `(a − b)² ≥ 0`, and take the same steps in reverse.

### Missing Base Case

The step from `k` to `k + 1` says only that one falling domino takes the next. With no first case, no domino falls. A broken proof that `n = n + 1` for each `n` from 1 up:

- Suppose `k = k + 1` for some `k`.
- Add 1 to both sides: `k + 1 = (k + 1) + 1`.
- The step holds, but the claim is false: the first case, `1 = 2`, never holds.

The fix: prove the first case on its own, without the supposed case. The law `NextMoves` says the opposite, and its first step is its first case: `![Next.U IS U]`.

### Proof by Example

Testing cases can disprove a claim about all cases, and can never prove it. The cases that hold show `∃`, and the claim says `∀`. `n² + n + 41` gives a prime 40 times in a row, for each `n` from 0 to 39. Then `40² + 40 + 41` is `40 × 41 + 41`, that is `41²`.

The fix: prove the claim for a name that stands for any case. Examples build intuition, not a proof.

### Hidden Division by Zero

A step may be illegal in an edge case: a divisor that is 0, or a root of a negative number. A broken proof that `2 = 1`:

- Let `a = b`, both other than 0.
- Multiply by `a`: `a² = a × b`.
- Subtract `b²`: `a² − b² = a × b − b²`.
- Factor both sides: `(a − b) × (a + b) = b × (a − b)`.
- Cancel `a − b`: `a + b = b`.
- Put `b` for `a`: `2 × b = b`, so `2 = 1`.

The flaw is the cancel step: it divides by `a − b`, which is 0. The fix: ask of each divisor whether it can be 0.

### Reused Name

A definition used twice needs a name for each use. One name for both makes the two things one, and proves a special case only. A broken start on "the sum of two odd numbers is even":

- **Wrong** — `x = 2 × k + 1` and `y = 2 × k + 1`: this shows only that `x + x` is even.
- **Right** — `x = 2 × k + 1` and `y = 2 × m + 1`: then `x + y` is `2 × (k + m + 1)`, even.

The names `k` and `m` differ, but they may still stand for one number.
