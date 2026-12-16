# Almaat

A book in markdown under `docs/`: three numbered sections (`01-math` … `03-mind`), one page per file. The markdown is the source of truth for the site and for the EPUB and PDF.

Sections 04–08 continue in `../gumanitarium`. Its pages use the terms defined here, so a term renamed here is renamed there in the same turn.

## Quality criteria

🔒 The two books share one standard. The criteria, the page shape, the file rules and the checks are in [../gumanitarium/.claude/CLAUDE.md](../../gumanitarium/.claude/CLAUDE.md), from `Quality criteria` down: they hold here unchanged.

@../../gumanitarium/.claude/CLAUDE.md

## What differs here

| Part | Rule |
| --- | --- |
| Formula | Most definitions carry one: a `> formula` line in the Aton notation of [00-aton.md](../docs/01-math/00-aton.md#aton). In `01-math` and `02-reality` every definition does, `Aton` aside, and `check:formula` reads each with the model. |
| Definition | It starts in lowercase unless its first word is a defined term: `: a Set of …`, but `: Predicate over …`. |
| `_references` | A folder the book leaves out. The index inside it and the index of its section list its pages; the root index does not. |
| Sources | A page has no `Sources` section: its sources go under its title in [_references/sources.md](../docs/01-math/_references/sources.md). A `[^n]` footnote stays on its page. |
| Model | `src/aton/` parses the formula lines and converts them (α, β, η, `IS`); `check:model` runs its tests: cases from `00`–`03`, and every parsed formula of both books printed and parsed back. A line with no head is a statement (`P: 2^S ⇒ Probability`, `L := R`). |

## Gotchas

The lessons from past work on this book are in [rules/gotchas.md](rules/gotchas.md), which loads on its own.
