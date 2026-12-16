# Almaat

A book in markdown under `docs/`: eight numbered sections (`01-aton` … `08-mind`), one page per file. The markdown is the source of truth for the site and for the EPUB and PDF.

Sections 09–13 continue in `../gumanitarium`. Its pages use the terms defined here, so a term renamed here is renamed there in the same turn.

## Quality criteria

🔒 The two books share one standard. The criteria, the page shape, the file rules and the checks are in [../gumanitarium/.claude/CLAUDE.md](../../gumanitarium/.claude/CLAUDE.md), from `Quality criteria` down: they hold here unchanged.

@../../gumanitarium/.claude/CLAUDE.md

## What differs here

| Part | Rule |
| --- | --- |
| Formula | Every definition carries one, `Aton` aside: a `> formula` line in the notation of [00-grammar.md](../docs/01-aton/00-grammar.md). `check:formula` reads each with the model. |
| Definition | It starts in lowercase unless its first word is a defined term: `: a Set of …`, but `: Predicate over …`. |
| Reference | `*REF*: concept (theory).` names the matching concept of another theory (`*REF*: setoid (abstract algebra).`), several joined by `;`, in plain words; it comes last in its definition. A name other text cites in code style is bold (`**`Morphism`**`), so it stays defined. A gloss (`KeyAttribute (primary key)`) or an existing `*NOTE*` that names the theory needs none. |
| `_references` | A folder the book leaves out. Its own index lists every page, and the index of the part each one recovers from lists it again (`08-science-branches` in `08-mind`); the root index does not. |
| Sources | A page has no `Sources` section: its sources go under its title in [sources.md](../docs/sources.md). A `[^n]` footnote stays on its page. |
| Model | `src/aton/` parses the formula lines and converts them (α, β, η, `IS`); `check:model` runs its tests: cases from the core pages (`01-aton` and `02-sets/01-sets.md`), and every parsed formula of both books printed and parsed back. A line with no head is a statement (`P: 2^S ⇒ Probability`, `L := R`). |

## Gotchas

The lessons from past work on this book are in [rules/gotchas.md](rules/gotchas.md), which loads on its own.
