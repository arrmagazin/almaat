---
title: "Correspondence to Data Normalization"
description: "The relational normal forms 1NF to BCNF stated over Schema, Matter, Attribute, and Reference."
keywords: [appendices, normalization, relational, schema]
---
The terms of [Matter](../../02-reality/01-matter.md#keys-relations-schema) align with the classical relational normal forms. A `Schema` is the database schema; a `Matter` is a table; an `Entity` is a row and an `Attribute` a column; a `KeyAttribute` is a primary key and a `Reference` a foreign key.

---

1NF
: atomic values; no repeating groups.

*NOTE*: an `Attribution` `{ i -> M[i][(E, t)] }` gives each `Attribute` one `Spond` from its `Codomain`, atomic by construction.

---

2NF
: 1NF and every non-key attribute depends on the whole `Key`.

*NOTE*: a `Matter` whose non-key `Attributes` depend on the full key only; a partial dependency splits it into separate `Matters` linked by a `Reference`.

---

3NF
: 2NF and no transitive dependency between non-key attributes.

*NOTE*: non-key `Attributes` depend on the key directly, not through another non-key `Attribute`; a transitive chain is factored into its own `Matter`.

---

BCNF
: every functional determinant is a `Key`.

*NOTE*: for every `Dependency` from `X` to `Y` within a `Matter`, `X` is a key: a `KeyAttribute`, or a `KeyMask` over several `Attributes`.

A fully normalized `Schema` is therefore a `Graph` of `Matters` in BCNF, with every link between them a `Reference` to a key.

```svg
<Panel flow="LR">
  <Node key="raw" col="0" row="0" label="Unnormalized" />
  <Node key="nf1" col="1" row="0" label="1NF" note="atomic values" />
  <Node key="nf2" col="2" row="0" label="2NF" note="full Key dependency" />
  <Node key="nf3" col="2" row="1" label="3NF" note="no transitive dependency" />
  <Node key="bcnf" col="1" row="1" label="BCNF" note="determinant is Key" />
  <Node key="schema" col="0" row="1" label="Schema of Matters" note="linked by Reference" />
  <Edge from="raw" to="nf1" />
  <Edge from="nf1" to="nf2" />
  <Edge from="nf2" to="nf3" />
  <Edge from="nf3" to="bcnf" />
  <Edge from="bcnf" to="schema" />
</Panel>
```
