# Almaat

A book in markdown under `docs/`: nine numbered sections (`01-eton` … `09-teleos`), one page per file. The markdown is the source of truth for the site and for the EPUB and PDF. The book stands alone: every term in `code style` is defined on one of its pages.

## Quality criteria

🔒 The general criteria for docs live in the user prompt, under `Docs`. This file holds what they mean in this book, and adds `Publishable`.

| Criterion | In this book | Check |
| --- | --- | --- |
| Sourced | A statistic carries a `[^n]` footnote, or an in-text citation such as `(Milgram, 1963)`. | Every number in a claim has one. |
| One term | A term is defined once, in a definition list. | A grep for `^Term \*(` finds one page. |
| Stands alone | The page does not show its `description`, so the opening never leans on it. | The first line is a definition, a lead that names the subject, or a `##`. |
| Uniform | Every page follows [Page shape](#page-shape). Spelling is American. | The page matches the shape, part by part. |
| Indexed | Both indexes list every page as `- [title](path) — description`. | `npm run check:index` passes. |
| Publishable | No private link, no draft note, no template metadata. | `npm run gates` and `npm run book -- --markdown` pass. |

## Page shape

````markdown
---
title: "Title in Title Case"
description: "One plain sentence: what the page covers. No markdown."
keywords: [section, topic, topic]
---

Term *(Name)*
: lowercase definition, ending with a period.

```eton
"Term" := …
```

## Section in Title Case
````

| Part | Rule |
| --- | --- |
| Frontmatter | `title`, `description`, `keywords`, in this order. The section name is the first keyword. One blank line, then the body. |
| Heading | No `#`: the title is the heading. Sections are `##`, at most `###` below. Title Case. |
| Opening | A definition, a lead paragraph or a `##`. Never a pronoun, never a bare list. |
| Definition | `Term *(Name)*`, then `: definition`, ending with a period, or with a colon when its list follows. It starts in lowercase unless its first word is a defined term: `: a Set of …`, but `: Predicate over …`. One `:` line per term. After it, in this order: an `eton` formula fence (see Formula), then, all optional, a `*NOTE*: lowercase note`, a list, a `*REF*` line. `---` between two definitions in a row. |
| Formula | Every definition carries one, `Eton` aside: a formula in an `eton` fence, in the notation of [000-notation.md](../docs/01-eton/000-notation.md): a blank line ends it, `//` starts a comment, no line holds a `{…}` inside another or opens two Matches, a Match of several arms over 60 characters puts each arm on a line of its own, led by `\|`, and a Reason of a `Proof` takes a line of its own, led by `∵`. It has a head (`"Name" := …` or `"Name" :: …`). `check:formula` reads each with the model and refuses a formula with no head, or with nested braces, two Matches on one line, a long Match on one line, a split arm not led by `\|`, or a Reason that does not lead its line, or a formula that names a definition placed later in reading order, in its `Proof` too (self-use aside); `check:laws` refuses a law with a free variable, in a step too. |
| Proof | A proofs page holds laws only: a chapter's `proofs.md`, or a `<topic>-proofs.md` beside it, named to sort after the pages whose laws it reuses. Each definition carries `"Name" :: law`, built of `IS`, `∈` and `<` with `∀`, `∃`, `;`, `∧`, `∨`, `![…]` and `⟹`, and its name is one word (`AddCommutes`). Its `Proof` follows in the same fence, one Reason per line, one indent deeper and led by `∵`: first `∵ "Iterate", "NextIterate"`, the laws it reuses, if any; then one `∵ step` per step. A law for any `Eton` names it as a bare arg (`<A> Z.A IS Z`), and a law for the `Elements` of a `Set` takes a `∀` (`∀n ∈ Numerals:`). A step is a law of its own, under the args and the `∀`s at the head of its law: it states what the words would say (`∵ Next^U IS U`). A reused law is a `::` law of another page, or stands above on a proofs page in reading order; an arg of it takes any `Eton`, and an arg with a law (`<n ∈ S>`) keeps it out of reuse. In a law with args, its name stands for the `Eton` that the args give: `"Iterate" :: <A> Iterate[U] IS U` is said of `Iterate[A]`. `check:proofs` proves each step by the reused laws and the steps above it, with no induction of its own, then the law by its steps alone: a step states what each reused law gives (`∵ a.b ∈ Numerals`). It refuses a reused law that every step follows without: a row names only what a step needs. No other page holds a `∵`. Words that no step can say go into a `*NOTE*`. A page that argues the law names it in code style. |
| Theory reference | `*REF*: (theory) concept.` names the matching concept of another theory (`*REF*: (abstract algebra) setoid.`), several joined by `;` (`*REF*: (category theory) composition of morphisms; (mathematics) function composition.`), in plain words; a gloss follows the concept (`*REF*: (combinatorics) Latin square: the operation table of a finite quasi-group.`). A name other text cites in code style is bold (`**`Morphism`**`), so it stays defined. A gloss (`KeyAttribute (primary key)`) or a `*NOTE*` that already names the theory needs none. |
| Term reference | `Term` in code style, never a link: the site links each defined term itself. |
| Link | `file.md#anchor`, also inside the same page. Never a bare `#anchor`. A standalone "see" reference to a section of another page reads `[Page → Section](file.md#section)`; a link inside a sentence keeps the sentence's words. |
| Table | For a comparison or a list of moves. `\| --- \|` separators, the first column bold. One row → write a definition instead. |
| List | One lead form per list, never a mix: a rule with its reason (`- **Rule.** Reason.`), a name with its gloss (`- **Name** — what it is.`), or plain sentences. |
| Paragraph | One paragraph, one line. No hard wraps. |
| Sources | A page has no `Sources` section: its sources go under its title in [sources.md](../docs/sources.md), as `- Author, "Title" — what it gave. (year)`. A study named in passing: `(Author, year)` in the text. A paper behind a number: a `[^n]` footnote that stays on its page, numbered in reading order, `[^n]: Author — [Title](url) (year) · from [video mm:ss](url)`; `corrects` in place of `from` when the page departs from the video. |
| Disclaimer | A page on health, law or force carries a `*NOTE*` that it is not treatment, legal advice or instruction. |

## Files

- Folder and file names are numbered and kebab-case. The number is the reading order.
- A file name is a public URL. Do not rename or renumber a page without a reason.
- Other repos name this book's terms, pages and notation: `../gumanitarium`, whose `check:terms` reads these docs, and, for the `eton` fence, `../../libs/arrmatura-markdown` and `../../libs/arrmatura-books`. A rename here → `rg` the old name there and run the gates of each. No gate checks gumanitarium's links to almaat.web.app. Then rebuild `www/`: `npm run glossary`, `npm run build:index` and `npm run build:sitemap`.
- Each folder's `index.md` and the root `docs/index.md` list every page, with the title and the description copied from the page's frontmatter.
- `www/index.html` repeats the description and the author of `package.json`: change both.

## Model

`src/eton/` reads the formulas from the fences (`formulasOf.ts`), parses them and converts them (α, β, η, `IS`), and computes `Numbers` as chains of `Next` (`rule` in `Converter.ts`); `check:model` runs its tests: cases from the core pages (`CORE` in `src/eton/test/Eton.test.ts`: `01-eton` and the `02-sets` pages before `020-collections.md`), and every formula of the book printed and parsed back. `Prover.ts` proves an `IS`, `∈` or `<` law for every `Element` of a `Closure`, such as `Numerals`: it supposes the law for a fresh name, reuses the laws it is given, and concludes by induction (`src/eton/test/Prover.test.ts`). Under `P ⟹ Q` it supposes `P`; it reads `a < b` as `b IS a + Next.j`, and finds the `Number` `j`. A reused law under `⟹` is a step: a law follows through it once its `P` holds. Once its `P` is supposed, what it ends in is a rule too, and a chain `A IS B IS C` at its end also says `A IS C`. For `∃x ∈ S: A IS B` it finds an `Eton` for `x`. It shows `![P]` by supposing `P`, up to what a law denies, and a law by cases, once a law `A ∨ B` is given. The parser reads the `Proof` after a law, and `Book.proof` gives each step as a term, under each `∀` at the head of its law that the step needs; an arg of the law is a free name there (`A$`), which stands for any `Eton`. `check:proofs` proves every law of the proofs pages with it, step by step: a step through `follows`, which takes no induction of its own, then the law by its steps alone, then the steps once more with each reused law left out, which must fail.

The model tests are the executable spec of [000-notation.md](../docs/01-eton/000-notation.md): settle what a notation form means in `src/eton/test/`, not by assumption.

## Checks

| Command | What it checks |
| --- | --- |
| `npm run gates` | Dependencies, every relative link and `#anchor`, every index line, every term in code style (defined on some page), every formula, law and diagram, the model, and the `Proof` of every law of a proofs page |
| `npm run book -- --markdown` | The book assembles and every heading and link target resolves |

## Gotchas

The lessons from past work on this book are in `../../.claude/rules/lessons/books/almaat.md`, which loads when a file of the book is read.
