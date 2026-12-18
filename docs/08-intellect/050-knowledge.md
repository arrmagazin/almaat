---
title: "Knowledge"
description: "The atomic units of knowing — Interpretation and Information, Opinion, Knowledge and Thesis, Name and Concept."
keywords: [intellect, knowledge]
---

Interpretation *(Tlum)*
: any predefined mapping from each formula of a given theory into an external structure.

```aton
"Interpretation" :: <Theory> ∀f ∈ Theory: Interpretation[f] ∈ Entity ∨ Interpretation[f] ⊆ Predicate
```

A formula maps either to one corresponding entity — *denotation*: extension, referent, example — or to a set of predicates over such entities — *logic*: intension, meaning, sense.

**Formula qualities.** A formula is **satisfied** in a given logic if its corresponding predicate is true. An `Interpretation` that satisfies every formula of a theory is called a **model** of it. A formula is:

- **Logically consistent** if it has at least one satisfied interpretation.
- **Logically valid (logical truth)** if it is satisfied by every interpretation.
- **Logical consequence** of ψ if it is satisfied in every interpretation that satisfies ψ.

---

Information *(Infa)*
: a `Message` encoded in `Data` that has precise influence on a receiver.

```aton
"Information" := Data ⇒ Message
```

---

Opinion *(Merkovanne)*
: an `Expression` of `Language` associated with an evaluation of whether a `View` belongs to `Place`.

```aton
"Opinion" := Expression ⇒ View ⨉ Place ⇒ {U, Z}
```

---

Knowledge *(Veda)*
: any `Set` of `Opinions` accepted as valid.

```aton
"Knowledge" :: Knowledge ⊆ Opinion
```

*NOTE*: `Information` becomes `Knowledge` once its `Message` is held as an `Opinion`. `Reasoning` maps `Knowledge` to new `Knowledge`.

---

Thesis *(Domysl)*
: any `Set` of `Opinion` in Logic.

```aton
"Thesis" :: Thesis ⊆ Knowledge
```

*NOTE*: `Knowledge` derived from pure reason alone — a heuristic conjecture awaiting `Validation`.

## Naming

Name *(Jmia)*
: any `Expression` of `Language` associated with `Views` (Entities) of the `Frame`.

```aton
"Name" := Expression ⇒ View
```

*NOTE*: picks out particular instances. Complement: `Concept`.

---

Concept *(Paniatte)*
: any `Expression` of `Language` associated with `Place` (regions) of the `Frame`.

```aton
"Concept" := Expression ⇒ Place
```

*NOTE*: denotes categories rather than instances.
