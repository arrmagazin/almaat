---
title: "Correspondence to Data Normalization"
description: "The relational normal forms 1NF to BCNF stated over Schema, Frame, Attribute, and Reference."
keywords: [appendices, normalization, relational, schema]
---
The terms of [Frame](../02-reality/01-frame.md#keys-relations-schema) align with the classical relational normal forms. A `Schema` is the database schema; a `Frame` is a table; an `Entity` is a row and an `Attribute` a column; a `KeyAttribute` is a primary key and a `Reference` a foreign key.

---

1NF
: atomic values; no repeating groups.

> `"1NF" :: <n, Basis, Palette> 1NF ∈ Frame[n][Basis][Palette]`

*NOTE*: an `Attribution` `{ i -> M[i][E] }` gives each `Attribute` one `Spond` from its `Codomain`, atomic by construction.

---

2NF
: 1NF and every non-key attribute depends on the whole `Key`.

> `"2NF" :: <K: KeyMask[2NF]> { (S, T) | * -> (S ⊆ K ∧ ![S == K] ∧ T ∩ K == Z) ⟹ Dependency[2NF][S][T] == Z | U }`

*NOTE*: a `Frame` whose non-key `Attributes` depend on the full key only; a partial dependency splits it into separate `Frames` linked by a `Reference`.

---

3NF
: 2NF and no transitive dependency between non-key attributes.

> `"3NF" :: <K: KeyMask[3NF]> { (S, T) | * -> (S ∩ K == Z ∧ T ∩ K == Z) ⟹ Dependency[3NF][S][T] == Z | U }`

*NOTE*: non-key `Attributes` depend on the key directly, not through another non-key `Attribute`; a transitive chain is factored into its own `Frame`.

---

BCNF
: every functional determinant is a `Key`.

> `"BCNF" :: { (S, T) | * -> ![Dependency[BCNF][S][T] == Z] ⟹ S ∈ KeyMask[BCNF] | U }`

*NOTE*: for every `Dependency` from `X` to `Y` within a `Frame`, `X` is a key: a `KeyAttribute`, or a `KeyMask` over several `Attributes`.

A fully normalized `Schema` is therefore a `Graph` of `Frames` in BCNF, with every link between them a `Reference` to a key.

```svg
<Panel flow="LR">
  <Node key="raw" col="0" row="0" label="Unnormalized" />
  <Node key="nf1" col="1" row="0" label="1NF" note="atomic values" />
  <Node key="nf2" col="2" row="0" label="2NF" note="full Key dependency" />
  <Node key="nf3" col="2" row="1" label="3NF" note="no transitive dependency" />
  <Node key="bcnf" col="1" row="1" label="BCNF" note="determinant is Key" />
  <Node key="schema" col="0" row="1" label="Schema of Frames" note="linked by Reference" />
  <Edge from="raw" to="nf1" />
  <Edge from="nf1" to="nf2" />
  <Edge from="nf2" to="nf3" />
  <Edge from="nf3" to="bcnf" />
  <Edge from="bcnf" to="schema" />
</Panel>
```
