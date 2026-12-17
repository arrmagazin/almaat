# ALMAAT

A theory of human thinking, built as one layered ontology from a single primitive.

## Purpose

Model how a human thinks on one formal base. Each term is defined from earlier ones, from logic up to intellect.

## What It Is

A book in markdown under [docs/](docs/index.md). It builds every term from the `Aton`, a function in the most basic sense, as in the λ-calculus. The sections follow that order:

| Section | Builds |
| --- | --- |
| **01 Aton** | The primitive, composition, truth values |
| **02 Sets** | Sets, subsets, domains, collections |
| **03 Numbers** | Numerals, sequences, counting, integers to complex numbers |
| **04 Structures** | Graphs, categories, signatures, laws, algebras, data structures |
| **05 Language** | Letters, words, grammars, theories |
| **06 Chance** | Events, probability, random variables, limit laws |
| **07 Reality** | Frames, processes, systems, agency, free will, evolution |
| **08 Intellect** | Knowledge, reasoning, proof, computation, types |

[Gumanitarium](../gumanitarium) continues it with sections 09–15, on the human, society and meta topics. It uses ALMAAT's terms and never redefines them.

## How It Works

- **One source.** The markdown builds the site, the EPUB and the PDF.
- **One term, one definition.** Each term has a definition line and a formula in the [Aton notation](docs/01-aton/000-notation.md). A `*REF*` line names the matching concept of an established theory.
- **Checked formulas.** `src/aton/` parses every formula and runs the core pages as tests. `npm run gates` runs these checks with the link, index and term checks.

## Goals

- Provide a browsable reference web app for the core concepts.
- Serve as the terminology base for parlang and related projects.
