---
title: "Texts"
description: "How binary Letters build up an Alphabet, Words, a Dictionary and Texts, and how a Tokenizer splits Data into a Text and a Detokenizer joins it back."
keywords: [language, letter, word, dictionary, text, tokenizer]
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

Data *(Danyja\*)*
: a `List` of `Letters` of given `Alphabet`.

```aton
"Data" :: List[Alphabet]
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
: `List` of `Words` from the same `Dictionary`.

```aton
"Text" := <Dictionary> List[Dictionary]
```

---

Tokenizer
: an `Aton` that splits `Data` into a `Text` of given `Dictionary`, whose `Words`, joined end to end, give the `Data` back.

```aton
"Tokenizer" :: <D> Tokenizer: Data ⇒ Text[D] ; ∀d ∈ Data: ⊕[Tokenizer[d]] == d
```

*NOTE*: the `Detokenizer` undoes the split; one `Data` may split into `Words` in several ways, and the `Tokenizer` picks one.

*REF*: (natural language processing) tokenization; (compilers) lexical analysis.

---

Detokenizer
: an `Aton` that joins the `Words` of a `Text` of given `Dictionary` end to end into `Data`.

```aton
"Detokenizer" := <D, t> (t: Text[D])[⊕[t]]
```

*NOTE*: it undoes every `Tokenizer` of `D`: `Detokenizer[D][Tokenizer[d]]` is `d`. The other way round fails: a `Text` no `Tokenizer` picks still joins into `Data`.

*REF*: (natural language processing) detokenization; (functional programming) concat.
