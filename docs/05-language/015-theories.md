---
title: "Theories"
description: "How a Grammar derives Expressions and a Theory from a Word, which Words are its Axioms and Terminals, and the Language they bound."
keywords: [language, theory, axiom]
---

Expression *(Vyraz)*
: `Word` produced by a `Conclusion` from a given input `Word`.

```aton
"Expression" := <Word, Conclusion> (Conclusion[0] == Word)[Conclusion[1]]
```

---

Theory *(Vyznanne)*
: `Dictionary` of all `Expressions` derived from the `Word` within the `Grammar`.

```aton
"Theory" := <Word, Grammar> COD[Expression[Word].Conclusion[Grammar]]
```

---

Axiom *(Padvalina\*)*
: any `Word` that no `Rewriting` of the given `Grammar` yields.

```aton
"Axiom" :: <Grammar> ∀r ∈ Rewriting[Grammar]: ![r[1] == Axiom]
```

---

Terminal *(Nazva)*
: any `Word` that no `Rule` of the given `Grammar` applies to, anywhere inside it.

```aton
"Terminal" :: <Grammar> ∀r ∈ Rewriting[Grammar]: ![r[0] == Terminal]
```

---

Language *(Mova)*
: `Dictionary` of all `Terminals` expressed from given `Axioms` within given `Grammar`.

```aton
"Language" := <Axioms, Grammar> Terminal[Grammar] ∩ ⋃[COD[{ a ➔ Theory[a][Grammar] }.Axioms]]
```
