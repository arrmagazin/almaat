---
title: "Frame"
description: "Frame as a static Tuple of Attributes over a common Basis, and the Attribution, Entity, Form, Content, Keys, Schema, and Quality built on it, and the relational normal forms of a Frame."
keywords: [reality, frame, attribute, schema]
---
## Definitions

Attribute *(Ulastivost)*
: any `Aton` *from* a (`Set` =: **`Basis`** *(Baza)*) *into* a `Fragment` of (`Cluster` =: **`Palette`**).

> `"Attribute" :: <Basis, Palette> DOM[Attribute] == Basis ; COD[Attribute] ∈ Palette`

*REF*: column (relational model).

---

Frame *(Kadr)*
: any `Tuple` of `Attributes` with the same `Basis` and `Palette`.

> `"Frame" :: <n, Basis, Palette> { i -> DOM[Frame] == Interval[n] ; i ∈ Interval[n] ⟹ Frame[i] ∈ Attribute[Basis][Palette] }`

*NOTE*: as in a data frame, the `Attributes` are its columns and the `Basis` its index. It holds no `Time`: a changing picture is a `Flow` of `Frames`.

*REF*: table (relational model).

---

Field
: `Volume` of the `Signature` whose `Axes` are the `Codomains` of the `Attributes` of the `Frame`.

> `"Field" := <M> Volume[{ i -> COD[M[i]] }]`

---

Attribution
: `Aton` *from* `Basis` *into* the `Field` of the `Frame`.

> `"Attribution" := <M> { E -> { i -> M[i][E] } }`

---

Entity *(Asobnik)*
: any `Element` of the `Basis` of the `Frame`.

> `"Entity" :: <Basis> Entity ∈ Basis`

*REF*: row (relational model).

---

Form *(Forma)*
: any `Sub` of the `Field` of the `Frame`: the `Attributions` an `Entity` may have.

> `"Form" :: <M> Form ⊆ Field[M]`

---

Content *(Zmest)*
: `Set` of every `Entity` whose `Attribution` `Spond` falls within the `Form`.

> `"Content" := <M, Form> { E -> (Attribution[M][E] ∈ Form)[E] }`

*NOTE*: a `Form` *covers* its `Content`.

## Keys, Relations, Schema

KeyAttribute (primary key) *(Prykmeta Kliuchow\*)*
: any `Injective` `Attribute` — its singleton `Mask` is a `KeyMask` of the `Frame`.

> `"KeyAttribute" :: <Basis, Palette> { (a, b) | * -> KeyAttribute ∈ Attribute[Basis][Palette] ; ({a, b} ⊆ Basis ∧ KeyAttribute[a] IS KeyAttribute[b]) ⟹ a IS b | U }`

---

Reference (foreign key) *(Spasylka\*)*
: `Attribute` who are `KeyAttribute` of other `Frames`.

> `"Reference" :: <Basis, Palette, K> Reference ∈ Attribute[Basis][Palette] ; COD[Reference] ⊆ COD[K]`

*NOTE*: `K` is the `KeyAttribute` of the other `Frame`: each value of a `Reference` is one of its keys.

---

Schema *(Skema)*
: `Graph` of `References` between `Frames`.

> `"Schema" := <T, R> (T, R)`

*NOTE*: `T` is the `Set` of `Frames`, `R` the `Set` of `References` between them.

*REF*: database schema (relational model).

---

Quality<Frame>
: any `Aton` *from* `Field` of `Frame`.

> `"Quality" :: <M> DOM[Quality] == Field[M]`

---

Sigma<n> *(Jadro<n>\*)*
: smallest `Form` containing an `(n − 1) / n` proportion of the `Basis`.

> `"Sigma" := <n, M, Basis> argmin F ∈ { Q -> (|Content[M][Q]| ≥ ((n − 1) / n) × |Basis|)[Q] }: |F|`

*NOTE*: `|X|` is the count of `Elements` in `X`; `argmin F ∈ S: e` selects the `Element` of `S` that minimizes `e`.

## Normal Forms

The relational normal forms 1NF to BCNF, stated over `Frame`, `Attribute`, `KeyMask` and `Reference`.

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

*NOTE*: a fully normalized `Schema` is therefore a `Graph` of `Frames` in BCNF, with every link between them a `Reference` to a key.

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
