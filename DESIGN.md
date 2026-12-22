---
themes: [treatise]   # the only theme, light
colors:
  page: "oklch(97.5% 0.007 85)"        # the paper, body and --root-bg
  base-100: "oklch(99% 0.005 85)"      # panel
  base-200: "oklch(95.5% 0.009 85)"    # zone: sidebar, code block, hovered section bar
  base-300: "oklch(90.5% 0.012 85)"    # hairlines, borders
  base-content: "oklch(23% 0.01 70)"   # ink
  primary: "oklch(42% 0.11 255)"       # ink blue: links, the current page, actions
  secondary: "oklch(47% 0.09 225)"     # cyan: Eton text, term code spans
  error: "oklch(50% 0.18 22)"          # rose: Eton heads
  warning: "oklch(52% 0.12 75)"        # ochre: Eton brackets
  accent: "oklch(50% 0.17 350)"        # pink: Eton symbols
fonts: { display: Crimson Pro, text: Atkinson Hyperlegible, code: JetBrains Mono }
radius: { box: 0.375rem, field: 0.25rem }
depth: 0
---

# Almaat design

Tokens live in `index.css` (the `treatise` DaisyUI theme and `@theme`); keep the frontmatter above in step with them. The fonts load from `<link>` tags in `www/index.html`.

## Overview

The Treatise: the book reads like a printed work of philosophy. Ink on a near-white paper, a book serif for terms and headings, one ink-blue accent, hairline rules in place of boxes. It fits the book's purpose, a theory of human thinking built term by term: the definition is the content, and nothing competes with it. The Eton formulas are the one coloured element on the page.

## Layout

The layout comes from `arrmatura-books`, shared with the other books; almaat changes only its look.

| Region | Holds |
| --- | --- |
| Header | Sidebar toggle, logo, the page title in the display serif, reading time and the expand controls |
| Sidebar (`base-200`) | The section tree, the current page in `primary` |
| Content (paper) | The page's sections, each a bar over a hairline rule that opens and closes |
| Outline (wide screens) | "On this page" |

## Surfaces and elevation

- Paper → panel `base-100` → zone `base-200`. No texture, no gradient.
- Flat: `--depth: 0`, no resting shadows. Only what floats (popover, modal, dropdown) casts `--shadow-overlay`: a hairline edge, a contact shadow and a soft drop.
- Corners square-ish: `0.25rem` fields, `0.375rem` boxes.

## Typography

| Role | Face | Where |
| --- | --- | --- |
| Display | Crimson Pro | Site title, markdown headings, section bars, definition terms (`dt`, 1.5rem, ink) |
| Text | Atkinson Hyperlegible | Running text, definitions at 1rem, the sidebar |
| Code | JetBrains Mono | Eton fences, term code spans |

A gloss `*(Name)*` after a term sets in the display italic. No tracking on headings.

## Colour

- Ink for every heading and term; `primary` marks links, the current page and actions only.
- The Eton fences keep the hues of the old dark theme, each deepened to read on paper. They come from theme roles (`SCOPE_CLASSES` in `arrmatura-markdown/src/utils/highlight.ts`), so a new theme must keep them:

| Token | Role | Hue |
| --- | --- | --- |
| Text, punctuation | `secondary` | Cyan |
| `"Name"` head | `error` | Rose |
| Bracket | `warning` | Ochre |
| Other symbol | `accent` | Pink |
| `//` comment | `base-content/60` | Muted ink |

## Do's and don'ts

- ✅ Theme tokens only; a look change goes into `index.css`, never into the shared libs' templates.
- ✅ Hairlines (`base-300`) between sections; one surface grade per level.
- ⛔ Side stripes on section bars, glass, glows, gradients, wide letter-spacing on serif headings.
- ⛔ A second accent: the formula hues stay inside the Eton fences and term code spans.

## Responsive

At phone width the sidebar opens over the page on a dimmed backdrop, and long formula lines wrap with their indent. The page never scrolls sideways at 390px.

## Known gaps

- The long page title is cut off in the header on a phone (`arrmatura-books` header).
- Margin notes, numbered definitions and a derivation path need template changes in `arrmatura-markdown` or `arrmatura-books`.
