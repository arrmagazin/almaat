// A book page as typed entities: `parsePage` reads the markdown, `toString()` writes it back.
// The page shape is in ../gumanitarium/.claude/CLAUDE.md: frontmatter, then blocks one blank
// line apart. A block the entities do not model stays a `Text`, so every page round-trips.

export const NOTE = "*NOTE*: ";

/** One `> formula` line: its code span and what follows it (` — infix …`). */
export class Formula {
  constructor(
    readonly code: string,
    readonly tail = ""
  ) {}

  toString() {
    return `> \`${this.code}\`${this.tail}`;
  }
}

/** A block of `>` lines; a line with no code span stays a string. */
export class Formulas {
  constructor(readonly lines: (Formula | string)[]) {}

  toString() {
    return this.lines.join("\n");
  }
}

export class Note {
  constructor(readonly text: string) {}

  toString() {
    return `${NOTE}${this.text}`;
  }
}

/** Any block the entities do not model: a paragraph, a table, a list, a fence. */
export class Text {
  constructor(readonly raw: string) {}

  toString() {
    return this.raw;
  }
}

export class Heading {
  constructor(
    readonly level: number,
    readonly text: string
  ) {}

  toString() {
    return `${"#".repeat(this.level)} ${this.text}`;
  }
}

export class Rule {
  toString() {
    return "---";
  }
}

export type Part = Formulas | Note | Text;

/** A definition: `Name *(Gloss)*`, `: definition`, then its formulas, notes and other blocks. */
export class Term {
  constructor(
    readonly name: string,
    readonly gloss: string,
    readonly definition: string,
    readonly parts: Part[] = []
  ) {}

  get formulas(): Formula[] {
    return this.parts.flatMap((p) => (p instanceof Formulas ? p.lines.filter((l) => l instanceof Formula) : []));
  }

  get notes(): string[] {
    return this.parts.flatMap((p) => (p instanceof Note ? [p.text] : []));
  }

  toString() {
    return [`${this.name}${this.gloss}\n: ${this.definition}`, ...this.parts].join("\n\n");
  }
}

export type Block = Heading | Rule | Term | Text;

export class Page {
  constructor(
    readonly title: string,
    readonly description: string,
    readonly keywords: string[],
    readonly blocks: Block[]
  ) {}

  get terms(): Term[] {
    return this.blocks.filter((b) => b instanceof Term);
  }

  toString() {
    const front = `---\ntitle: ${JSON.stringify(this.title)}\ndescription: ${JSON.stringify(this.description)}\nkeywords: [${this.keywords.join(", ")}]\n---\n`;
    return `${front}${this.blocks.join("\n\n")}\n`;
  }
}
