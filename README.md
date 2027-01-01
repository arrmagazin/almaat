# ALMAAT

A theory of human thinking, built as one layered ontology from a single primitive.

## Purpose

Model how a human thinks on one formal base. Each term is defined from earlier ones, from logic up to intellect.

## What It Is

A book in markdown under [docs/](docs/index.md). It builds every term from the `Eton`, a function in the most basic sense, as in the λ-calculus. The sections follow that order:

| Section | Builds |
| --- | --- |
| **01 Eton** | The primitive, composition, truth values |
| **02 Sets** | Sets, subsets, domains, collections |
| **03 Numbers** | Numerals, sequences, counting, integers to complex numbers |
| **04 Structures** | Graphs, categories, spaces, laws, algebras, data structures |
| **05 Language** | Letters, words, grammars, theories |
| **06 Chance** | Events, probability, random variables, limit laws |
| **07 Reality** | Frames, processes, circuits, systems, the whole |
| **08 Intellect** | Knowledge, reasoning, computation, types |
| **09 Teleos** | Evolution, value, agency, the agent, free will |

## How It Works

- **One source.** The markdown builds the site, the EPUB and the PDF.
- **One term, one definition.** Each term has a definition line and a formula in the [Eton notation](docs/01-eton/000-notation.md). A `*REF*` line names the matching concept of an established theory.
- **Checked formulas.** `src/eton/` parses every formula, runs the core pages as tests, and proves every law of the `proofs.md` pages, by induction where it holds for every `Number`. `npm run gates` runs these checks with the link, index and term checks.

## Goals

- Provide a browsable reference web app for the core concepts.
- Serve as the terminology base for parlang and related projects.
