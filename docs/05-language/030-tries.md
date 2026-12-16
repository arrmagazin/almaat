---
title: "Tries"
description: "The Trie, a Tree labeled by Letters that stores Words, and the Suffix Tree that holds every suffix of one Word."
keywords: [language, tries]
---

A `Tree` labeled by `Letters` stores `Words`, a shared prefix in a shared `Path`.

Trie
: any `Tree` whose `Pairs` are labeled by `Letters` of an `Alphabet`, so each `Path` from the `Root` spells a `Word`.

> `"Trie" :: <Alphabet> { P -> Trie ∈ Tree ; label: Trie ⇒ Alphabet ; P ∈ Path[Trie][{Root}][Vertex[Trie]] ⟹ label.P ∈ Word[Alphabet] }`

*NOTE*: lookup cost follows `Word` length, not the count of stored `Words`, and a shared prefix is a shared `Path`. String matching, spell checkers, IP routing tables.

---

Suffix Tree
: any `Trie` holding every suffix of one `Word`.

> `"SuffixTree" :: <w> SuffixTree ∈ Trie[Alphabet] ; COD[{ P -> label.P }.Path[SuffixTree][{Root}][Leaf]] = COD[suffix[w].Interval[|w|]]`

*NOTE*: every substring of `w` is a prefix of some suffix, hence a `Path` from the `Root` — so substring search reduces to one descent. Longest repeated substring, occurrence counting.
