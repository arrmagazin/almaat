---
title: "Texts"
description: "How binary Letters build up an Alphabet, Words, a Dictionary and Texts."
keywords: [language, letter, word, dictionary, text]
---

Letter *(Bukva)*
: finite `Tuple` of `0` and `1`.

```aton
"Letter" := <N> {i < N} ⇒ {0, 1}
```

---

Alphabet *(Bukvar)*
: finite `Set` of all `Letters` of same length.

```aton
"Alphabet" := <N> Letter[N]
```

---

Word *(Slogva)*
: `Tuple` of `Letters` of given `Alphabet`.

```aton
"Word" := <A> List[A]
```

*NOTE*: a `List` over the `Alphabet`: the `Union` of its `Signatures` of every length, with `Letters` in place of `Axes`.

---

Dictionary *(Slogvar)*
: `Set` of `Words` of the same `Alphabet`.

```aton
"Dictionary" :: <A> Dictionary ⊆ Word[A]
```

---

Text<Dictionary>
: `Tuple` of `Words` from the same `Dictionary`.

```aton
"Text" := <Dictionary> Word[Dictionary]
```
