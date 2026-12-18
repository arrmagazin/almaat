# Almaat

A book in markdown under `docs/`: eight numbered sections (`01-aton` … `08-intellect`), one page per file. The markdown is the source of truth for the site and for the EPUB and PDF.

Sections `09-human` … `15-meta` continue in `../gumanitarium`. Its pages use the terms defined here, so a term renamed here is renamed there in the same turn.

## Quality criteria

🔒 The two books share one standard. The criteria, the page shape, the file rules and the checks are in [../gumanitarium/.claude/CLAUDE.md](../../gumanitarium/.claude/CLAUDE.md), from `Quality criteria` down: they hold here unchanged.

@../../gumanitarium/.claude/CLAUDE.md

## What differs here

| Part | Rule |
| --- | --- |
| Formula | Every definition carries one, `Aton` aside: a formula in an `aton` fence, in the notation of [000-notation.md](../docs/01-aton/000-notation.md): a blank line ends it, `//` starts a comment, no line holds a `{…}` inside another or opens two Matches, and a Match of several arms over 60 characters puts each arm on a line of its own, led by `|`. It has a head (`"Name" := …` or `"Name" :: …`). `check:formula` reads each with the model and refuses a formula with no head, or with nested braces, two Matches on one line, a long Match on one line, or a split arm not led by `|`, or a formula that names a definition placed later in reading order (self-use aside); `check:laws` refuses a law with a free variable. |
| Definition | It starts in lowercase unless its first word is a defined term: `: a Set of …`, but `: Predicate over …`. |
| Sources | A page has no `Sources` section: its sources go under its title in [sources.md](../docs/sources.md). A `[^n]` footnote stays on its page. |
| Model | `src/aton/` reads the formulas from the fences (`formulasOf.ts`), parses them and converts them (α, β, η, `IS`), and computes `Numbers` as chains of `Next` (`rule` in `Converter.ts`); `check:model` runs its tests: cases from the core pages (`CORE` in `src/aton/test/Aton.test.ts`: `01-aton` and the `02-sets` pages before `020-collections.md`), and every formula of the book printed and parsed back. |

## Gotchas

The lessons from past work on this book are in [rules/gotchas.md](rules/gotchas.md), which loads on its own.
