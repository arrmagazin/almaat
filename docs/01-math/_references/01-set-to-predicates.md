---
title: "Correspondence from Sets to Logic of Predicates"
description: "Predicate logic recovered from Set: a Predicate as a truth-test, and the connectives and quantifiers as Set operations."
keywords: [appendices, predicates, logic, quantifiers]
---
Predicate logic is recovered from `Set`. A [`Predicate`](../00-aton.md#binary-predicates) answers `Proston` or `Puston`; the `Set` `{ x -> (P)[x] }` passes the `Args` where it holds and absorbs the rest. Truth is the *survival* of the `Arg` and falsity its *erasure*, so no separate Boolean type is needed.

Below, `W` is the `Universe` of discourse, and a `Predicate` stands for its `Set`.

| Logic | Framework | Formula |
| --- | --- | --- |
| **Predicate** | the `Set` of the `Args` where it holds | `{ x -> (P)[x] }` |
| **Tautology** | the `Universe` itself | `W` |
| **Contradiction** | `Puston` | `Z` |
| **Conjunction** | `Intersection` | `A ∩ B` |
| **Disjunction** | `Union` | `A ∪ B` |
| **Negation** | `Complement` in `W` | `∁<W,A>` |
| **Implication** | `Subset` | `A ⊆ B` |
| **Biconditional** | `Extensional Equality` | `A == B` |
| **Universal** | the `Set` lies inside the `Predicate` | `A ⊆ P` |
| **Existential** | the `Set` meets the `Predicate` | `\|A ∩ P\| > 0` |

```svg
<Panel>
  <Node key="predicate" col="2" row="1" rowspan="3" label="Predicate" shape="circle" tone="primary" />
  <Node key="constants" col="1" row="0" label="Constants" shape="round" />
  <Node key="tautology" col="0" row="0" label="Tautology&#10;W" shape="pill" />
  <Node key="contradiction" col="0" row="1" label="Contradiction&#10;Z" shape="pill" />
  <Node key="connectives" col="1" row="3" label="Connectives" shape="round" />
  <Node key="conjunction" col="0" row="2" label="Conjunction&#10;A ∩ B" shape="pill" />
  <Node key="disjunction" col="0" row="3" label="Disjunction&#10;A ∪ B" shape="pill" />
  <Node key="negation" col="0" row="4" label="Negation&#10;∁ A" shape="pill" />
  <Node key="relations" col="3" row="0" label="Relations" shape="round" />
  <Node key="implication" col="4" row="0" label="Implication&#10;A ⊆ B" shape="pill" />
  <Node key="biconditional" col="4" row="1" label="Biconditional&#10;A == B" shape="pill" />
  <Node key="quantifiers" col="3" row="3" label="Quantifiers" shape="round" />
  <Node key="universal" col="4" row="3" label="Universal&#10;A ⊆ P" shape="pill" />
  <Node key="existential" col="4" row="4" label="Existential&#10;|A ∩ P| > 0" shape="pill" />
  <Edge from="predicate" to="constants" arrow="none" />
  <Edge from="predicate" to="connectives" arrow="none" />
  <Edge from="predicate" to="relations" arrow="none" />
  <Edge from="predicate" to="quantifiers" arrow="none" />
  <Edge from="constants" to="tautology" arrow="none" />
  <Edge from="constants" to="contradiction" arrow="none" />
  <Edge from="connectives" to="conjunction" arrow="none" />
  <Edge from="connectives" to="disjunction" arrow="none" />
  <Edge from="connectives" to="negation" arrow="none" />
  <Edge from="relations" to="implication" arrow="none" />
  <Edge from="relations" to="biconditional" arrow="none" />
  <Edge from="quantifiers" to="universal" arrow="none" />
  <Edge from="quantifiers" to="existential" arrow="none" />
</Panel>
```

*NOTES*:

- `Predicates` on `W` form a **Boolean algebra** under `∩`, `∪` and `∁<W,·>`, with `W` as top and `Z` as bottom.
- **De Morgan:** `∁<W, A ∩ B> = ∁<W,A> ∪ ∁<W,B>` and `∁<W, A ∪ B> = ∁<W,A> ∩ ∁<W,B>`.
- **Excluded middle (within `W`):** `A ∪ ∁<W,A> = W` and `A ∩ ∁<W,A> = Z`.
- **Double negation:** `∁<W, ∁<W,A>> = A`.
- **Quantifier duality:** `A ⊆ P ⟺ |A ∩ ∁<W,P>| < 1`.
- **Filter composition equals conjunction:** for `Sets` `A` and `B`, `A.B = A ∩ B`: `x` survives both filters exactly when it belongs to both. *This is unique to the filter semantics: it does not hold for the 0/1 indicator function.*
- **Commutativity from intersection:** since `∩` is commutative, so is filter composition: `A.B = B.A`.

*SEE ALSO*:

- [First-order logic (Wikipedia)](https://en.wikipedia.org/wiki/First-order_logic) — predicate logic in the classical sense.
- [Algebra of sets (Wikipedia)](https://en.wikipedia.org/wiki/Algebra_of_sets) — operations mirrored above.
- [Boolean algebra (Wikipedia)](https://en.wikipedia.org/wiki/Boolean_algebra) — structure formed by predicates on a fixed `Universe`.
- [De Morgan's laws (Wikipedia)](https://en.wikipedia.org/wiki/De_Morgan%27s_laws) — duality of `∧`/`∨` under negation.
- [Universal quantification (Wikipedia)](https://en.wikipedia.org/wiki/Universal_quantification) and [Existential quantification (Wikipedia)](https://en.wikipedia.org/wiki/Existential_quantification) — quantifier semantics.
