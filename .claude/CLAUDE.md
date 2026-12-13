# Almaat

A book in markdown under `docs/`: three numbered sections (`01-math` … `03-mind`), one page per file. The markdown is the source of truth for the site and for the EPUB and PDF. How the site and the book are built is in [README.md](../README.md).

Sections 04–08 continue in `../gumanitarium`. Its pages use the terms defined here, so a term renamed here is renamed there in the same turn.

## Quality criteria

🔒 The two books share one standard. The criteria, the page shape, the file rules and the checks are in [../gumanitarium/.claude/CLAUDE.md](../../gumanitarium/.claude/CLAUDE.md), from `Quality criteria` down: they hold here unchanged.

@../../gumanitarium/.claude/CLAUDE.md

## What differs here

| Part | Rule |
| --- | --- |
| Formula | Most definitions carry one: a `> formula` line in the Aton notation of [09-aton-notation.md](../docs/01-math/_references/09-aton-notation.md). |
| Definition | It starts in lowercase unless its first word is a defined term: `: a Set of …`, but `: Predicate over …`. |
| `_references` | A folder the book leaves out. The index inside it and the index of its section list its pages; the root index does not. |
| Sources | A formal page states no statistics, so most pages have no `Sources` section. |
| Model | [src/model](../src/model) runs the formulas in TypeScript, where an `Aton` is a function: `npm run check:model` tests each claim on a finite universe. A claim the model refutes does not ship. |

## Gotchas

The lessons from past work on this book are in [rules/gotchas.md](rules/gotchas.md), which loads on its own.
