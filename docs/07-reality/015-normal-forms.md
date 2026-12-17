---
title: "Normal Forms"
description: "The relational normal forms 1NF, 2NF, 3NF and BCNF of a Frame, stated over its Attributes, KeyMask and Reference."
keywords: [reality, frame, normal forms]
---

The relational normal forms 1NF to BCNF, stated over `Frame`, `Attribute`, `KeyMask` and `Reference`.

1NF
: atomic values; no repeating groups.

```aton
"1NF" :: <n, Basis, Palette> 1NF ∈ Frame[n][Basis][Palette]
```

*NOTE*: an `Attribution` `{ i -> M[i][E] }` gives each `Attribute` one `Spond` from its `Codomain`, atomic by construction.

---

2NF
: 1NF and every non-key attribute depends on the whole `Key`.

```aton
"2NF" :: <K> K: KeyMask[2NF] ; ∀S ∈ PowerSet[K]: ∀T ∈ U: (![S == K] ∧ T ∩ K == Z) ⟹ Dependency[2NF][S][T] == Z
```

*NOTE*: a `Frame` whose non-key `Attributes` depend on the full key only; a partial dependency splits it into separate `Frames` linked by a `Reference`.

---

3NF
: 2NF and no transitive dependency between non-key attributes.

```aton
"3NF" :: <K> K: KeyMask[3NF] ; ∀S, T ∈ U: (S ∩ K == Z ∧ T ∩ K == Z) ⟹ Dependency[3NF][S][T] == Z
```

*NOTE*: non-key `Attributes` depend on the key directly, not through another non-key `Attribute`; a transitive chain is factored into its own `Frame`.

---

BCNF
: every functional determinant is a `Key`.

```aton
"BCNF" :: ∀S, T ∈ U: ![Dependency[BCNF][S][T] == Z] ⟹ S ∈ KeyMask[BCNF]
```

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
