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
| Model | [src/model](../src/model) holds the book as code. `functions.ts` runs the formulas, where an `Aton` is a function; `SetWorld` the ones that test a `Set` for emptiness, `NumberWorld` the Numbers, Integers and Tuples, `GraphWorld` the Graphs over a few points; `claims/`, one file per page, ties each claim a page makes to its `Term` and checks it on a finite universe (`npm run model:report` lists the terms still unchecked; `FLOOR` in `claims.test.ts` keeps the count from dropping, so raise it with each new claim); `page.ts` holds a page as entities (`Page`, `Term`, `Formula`, `Note`), which `parsePage` reads and `toString()` writes back. `npm run check:model`, in the gates, fails on a refuted claim or a `01-math` page off the page shape. |

## Gotchas

The lessons from past work on this book are in [rules/gotchas.md](rules/gotchas.md), which loads on its own.
