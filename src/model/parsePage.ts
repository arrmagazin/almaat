import { type Block, Formula, Formulas, Heading, NOTE, Note, Page, type Part, Rule, Term, Text } from "./page";

const FRONTMATTER_RE = /^---\ntitle: (".*")\ndescription: (".*")\nkeywords: \[(.*)\]\n---\n/;
const FORMULA_RE = /^> `([^`]*)`(.*)$/;
const HEADING_RE = /^(#{1,6}) (.+)$/;
const GLOSS_RE = /^(.*?)((?:\s*\*\([^)]*\)\*|\s*\([^)]*\))*)$/;

function partOf(chunk: string): Part {
  const lines = chunk.split("\n");
  if (lines.every((line) => line.startsWith(">"))) {
    return new Formulas(
      lines
        .map((line) => FORMULA_RE.exec(line)?.slice(1, 3) ?? line)
        .map((l) => (typeof l === "string" ? l : new Formula(l[0], l[1])))
    );
  }
  if (chunk.startsWith(NOTE) && lines.length === 1) return new Note(chunk.slice(NOTE.length));
  return new Text(chunk);
}

function termOf(chunk: string): Term | undefined {
  const lines = chunk.split("\n");
  if (lines.length !== 2 || !lines[1].startsWith(": ") || lines[0].startsWith(">")) return undefined;
  const [, name, gloss] = GLOSS_RE.exec(lines[0]) ?? [];
  return new Term(name, gloss, lines[1].slice(2));
}

export function parsePage(markdown: string): Page {
  const front = FRONTMATTER_RE.exec(markdown);
  if (!front) throw new Error("no frontmatter in the page shape");
  const body = markdown.slice(front[0].length).replace(/\n$/, "");
  const blocks: Block[] = [];
  let term: Term | undefined;
  for (const chunk of body.split("\n\n")) {
    const heading = HEADING_RE.exec(chunk);
    const next = termOf(chunk);
    if (chunk === "---") blocks.push(new Rule());
    else if (heading && !chunk.includes("\n")) blocks.push(new Heading(heading[1].length, heading[2]));
    else if (next) blocks.push(next);
    else if (term) term.parts.push(partOf(chunk));
    else blocks.push(new Text(chunk));
    term = next ?? (term && blocks.at(-1) === term ? term : undefined);
  }
  return new Page(JSON.parse(front[1]), JSON.parse(front[2]), front[3].split(", "), blocks);
}
