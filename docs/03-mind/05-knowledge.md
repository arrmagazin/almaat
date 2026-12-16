---
title: "Knowledge"
description: "The atomic units of belief — Opinion, Doubt, Thesis, Theory, Name, Concept — and the forms Knowledge is organized into."
keywords: [mind, knowledge]
---
## Units of Belief

Opinion *(Merkovanne)*
: an `Expression` of `Language` associated with an evaluation of whether a `View` belongs to `Place`.

> `"Opinion" :: Opinion: Expression ⇒ View ⨉ Place ⇒ {U, Z}`

---

Doubt *(Sumlev\*)*
: a suspended `Opinion` — the recognition that current `Knowledge` is insufficient to evaluate membership of a `View` in a `Place`.

> `"Doubt" :: Doubt ∈ Opinion ; Doubt[View][Place] IS Z`

---

Thesis *(Domysl)*
: any `Set` of `Opinion` in Logic.

> `"Thesis" :: Thesis ⊆ Opinion`

*NOTE*: `Knowledge` derived from pure reason alone — a heuristic conjecture awaiting `Validation`.

---

`Theory` is the `Dictionary` of `Expressions` derivable within a `Grammar`. A `Mind` holds one interpreted: its `Names` and `Concepts` are `Expressions` of that `Language`, which is a `Logic`, and they range over a `Frame` — the `Reality` the `Theory` is about. That pairing is what lets `Opinion` combine into `Thesis`.

## Naming

Name *(Jmia)*
: any `Expression` of `Language` associated with `Views` (Entities) of the `Frame`.

> `"Name" :: Name: Expression ⇒ View`

*NOTE*: picks out particular instances. Complement: `Concept`.

---

Concept *(Paniatte)*
: any `Expression` of `Language` associated with `Place` (regions) of the `Frame`.

> `"Concept" :: Concept: Expression ⇒ Place`

*NOTE*: denotes categories rather than instances.

## Knowledge Organization

Knowledge *(Veda)*
: a `Set` of `Opinions` that a `Mind` uses to predict and act upon `Reality`.

> `"Knowledge" :: Knowledge ⊆ Opinion`

*NOTE*: `Knowledge` is not Being itself — only its representation. Well-formed `Knowledge` has four properties:

- **adequate** — matches observed `View`
- **accessible** — retrievable from `Memory`
- **coherent** — internally non-contradictory
- **predictive** — allows anticipation of future `State`

### Forms of Knowledge

`Knowledge` is organized into five forms.

Taxonomy
: hierarchical is-a relations between concepts, grouped by shared characteristics.

> `"Taxonomy" :: Taxonomy: Concept ⇒ Concept`

*NOTE*: answers "What are the types of things?"

---

Ontology
: a formal declarative description of a domain: concepts, properties, restrictions.

> `"Ontology" :: Ontology: Concept ⇒ Attribute ⨉ Predicate`

*NOTE*: answers "What is there, and how does it relate?"

---

Knowledge Base
: an `Ontology` with individual instances of its classes.

> `"KnowledgeBase" :: KnowledgeBase: Ontology ⨉ Concept ⇒ {View}`

*NOTE*: answers "Which particular things are there?"

---

Data Model
: equations describing the behavioral relationships of a physical system.

> `"DataModel" :: DataModel: System ⇒ {Predicate}`

*NOTE*: answers "How does it behave?"

---

Domain-Specific Language
: a `Language` tailored to one domain's operations and configurations.

> `"DomainSpecificLanguage" :: <Axioms, Grammar> DomainSpecificLanguage == Language[Axioms][Grammar]`

*NOTE*: answers "How is it expressed?"
