// Parser for the Aton notation: a formula line (`"Name" := …`, `"Name" :: …`, a statement with no head) or a bare
// expression.

import type { Def, Expr, Match, Pattern } from "./types";

type Token = { kind: "name" | "op" | "punct" | "string"; text: string; at: number };

const NAME = /^(?:[@⊤⊥]|[\p{L}\p{N}][\p{L}\p{N}\p{M}'⁻¹₋₊]*(?:-[\p{L}][\p{L}\p{N}]*)*)/u;
const MULTI = ["===", "==", ":=", "::", "->", "⁻¹"];
const PUNCT = "()[]{}<>|,*";
const OPEN = new Set(["(", "[", "{"]);
const CLOSE = new Set([")", "]", "}"]);

/** Infix levels, loosest first: `L := R` in a statement, `;`, the signature `X: T`, then the rest. `⟹`, `⇒` and `⟺`
 * group to the right; a chain of relations reads as `;`. */
const RELATIONS = new Set(["IS", "==", "===", "=", "∈", "∉", "∋", "⊆", "⊄", "<", "≤", ">", "≥", "→", "∣"]);
const LEVELS: string[][] = [
  [":="],
  [";"],
  [":"],
  ["⟹", "⇒", "⟺"],
  ["∨"],
  ["∧"],
  [...RELATIONS],
  ["∪", "∖", "+", "−", "⧺"],
  ["∩", "×", "⨉", "/"],
  ["."],
  ["^", "↑"],
];
const RIGHT = new Set(["⟹", "⇒", "⟺"]);
const INFIX = new Set(LEVELS.flat());
/** How tightly an infix operator binds: 0 is the loosest. */
const levelOf = (op: string): number => LEVELS.findIndex((l) => l.includes(op));
/** Operators whose short form puts the Arg on the left: `x ∈ S` is `∈[S][x]` (010-sets.md, OneOf). */
const ARG_LEFT = new Set(["∈", "∉", "∋", "⊆", "⊄"]);
/** Index binders: `Σi ∈ S: body`, `max j: body`; the body runs to the end of its group. */
const BINDERS = new Set(["Σ", "Π", "max", "min", "argmax", "argmin", "∃", "∀"]);
/** One-character punctuation that composes with what follows: `#P` is `#.P`. */
const PREFIX = new Set(["#", "!"]);

class ParseError extends Error {}

export class Parser {
  /** The infix operators. */
  static readonly INFIX: ReadonlySet<string> = INFIX;
  /** How tightly an infix operator binds: 0 is the loosest. */
  static readonly levelOf = levelOf;
  /** `L op R` is `op[R][L]` for these, `op[L][R]` for the rest. */
  static readonly ARG_LEFT: ReadonlySet<string> = ARG_LEFT;
  /** The relations: a chain of them reads as `;`, and `{i < N}` is the Set of the `i` they hold for. */
  static readonly RELATIONS: ReadonlySet<string> = RELATIONS;
  static readonly BINDERS: ReadonlySet<string> = BINDERS;

  /** A formula line: `"Name" := Formula`, `"Name" :: <arg…> Expr`, `Name { Match }`, or a statement. */
  static def(src: string): Def {
    const p = new Parser(tokenize(src));
    const def = p.def();
    p.end();
    return def;
  }

  /** A bare expression: `U[x]`, `{ a -> a }`, `A IS B`. */
  static expr(src: string): Expr {
    const p = new Parser(tokenize(src));
    const e = p.expr();
    p.end();
    return e;
  }

  private i = 0;
  private constructor(private readonly tokens: Token[]) {}

  private peek(ahead = 0): Token | undefined {
    return this.tokens[this.i + ahead];
  }
  private is(text: string, ahead = 0): boolean {
    return this.peek(ahead)?.text === text;
  }
  private next(): Token {
    const t = this.tokens[this.i++];
    if (!t) throw new ParseError("unexpected end");
    return t;
  }
  private expect(text: string): void {
    const t = this.next();
    if (t.text !== text) throw new ParseError(`expected '${text}' at ${t.at}, got '${t.text}'`);
  }
  private end(): void {
    const t = this.peek();
    if (t) throw new ParseError(`unexpected '${t.text}' at ${t.at}`);
  }

  private def(): Def {
    const head = this.peek();
    if (head?.kind === "name" && this.is("{", 1) && this.hasArrow(2)) {
      this.next();
      return { kind: "define", name: head.text, formula: { args: [], body: this.body() } };
    }
    if (head?.kind !== "string") return { kind: "statement", expr: this.body() };
    this.next();
    const sign = this.next().text;
    if (sign !== ":=" && sign !== "::") throw new ParseError(`expected ':=' or '::' after "${head.text}"`);
    const { names: args, typings } = this.args();
    const guard = typings.reduceRight<Expr | undefined>(
      (rest, t) => (rest ? { kind: "infix", op: ";", left: t, right: rest } : t),
      undefined
    );
    if (sign === ":=") {
      const body = this.body();
      return {
        kind: "define",
        name: head.text,
        formula: { args, body: guard ? { kind: "apply", fn: guard, arg: body } : body },
      };
    }
    const law = this.peek() || !guard ? this.body() : undefined;
    return {
      kind: "law",
      name: head.text,
      args,
      law: guard && law ? { kind: "infix", op: ";", left: guard, right: law } : ((law ?? guard) as Expr),
    };
  }

  /** A formula body: top-level commas join their parts as `;` does (`Reflexive[O][S], Symmetric[O][S]`). */
  private body(): Expr {
    let e = this.expr();
    while (this.is(",")) {
      this.next();
      e = { kind: "infix", op: ";", left: e, right: this.expr() };
    }
    return e;
  }

  /** `<a, b: T>`: the arg names, and the typing `b: T` of each typed arg. */
  private args(): { names: string[]; typings: Expr[] } {
    const names: string[] = [];
    const typings: Expr[] = [];
    if (!this.is("<")) return { names, typings };
    this.next();
    while (!this.is(">")) {
      const t = this.next();
      if (t.kind !== "name") throw new ParseError(`expected an arg name at ${t.at}`);
      names.push(t.text);
      if (this.is(":")) {
        this.next();
        typings.push({ kind: "infix", op: ":", left: { kind: "name", name: t.text }, right: this.argType() });
      }
      if (!this.is(">")) this.expect(",");
    }
    this.next();
    return { names, typings };
  }

  /** An arg's type: the tokens up to the next `,` or `>` outside brackets. */
  private argType(): Expr {
    let depth = 0;
    let j = this.i;
    for (; j < this.tokens.length; j++) {
      const text = this.tokens[j].text;
      if (depth === 0 && (text === "," || text === ">")) break;
      if (OPEN.has(text)) depth++;
      else if (CLOSE.has(text)) depth--;
    }
    const p = new Parser(this.tokens.slice(this.i, j));
    const type = p.expr();
    p.end();
    this.i = j;
    return type;
  }

  private expr(level = 0): Expr {
    if (level === LEVELS.length) return this.postfix();
    let left = this.expr(level + 1);
    let lastRight: Expr | undefined;
    while (LEVELS[level].includes(this.peek()?.text ?? "")) {
      const op = this.next().text;
      const right = this.expr(RIGHT.has(op) ? level : level + 1);
      const step: Expr = { kind: "infix", op, left: lastRight ?? left, right };
      left = lastRight && RELATIONS.has(op) ? { kind: "infix", op: ";", left, right: step } : step;
      lastRight = RELATIONS.has(op) ? right : undefined;
    }
    return left;
  }

  private postfix(): Expr {
    let e = this.prefix();
    for (;;) {
      if (this.is("[")) {
        this.next();
        const arg = this.expr();
        this.expect("]");
        e = { kind: "apply", fn: e, arg };
      } else if (this.is("²")) {
        this.next();
        e = { kind: "infix", op: "↑", left: e, right: { kind: "name", name: "2" } };
      } else if (this.is("⁻¹")) {
        this.next();
        e = { kind: "apply", fn: { kind: "name", name: "⁻¹" }, arg: e };
      } else return e;
    }
  }

  private prefix(): Expr {
    const t = this.peek();
    if (t?.text === "√" && this.startsOperand(1)) {
      this.next();
      return { kind: "apply", fn: { kind: "name", name: "√" }, arg: this.postfix() };
    }
    if (t?.text === "−" && this.startsOperand(1)) {
      this.next();
      return { kind: "infix", op: "−", left: { kind: "name", name: "0" }, right: this.prefix() };
    }
    if (t && PREFIX.has(t.text) && this.startsOperand(1)) {
      this.next();
      return { kind: "prefix", op: t.text, operand: this.prefix() };
    }
    return this.primary();
  }

  private startsOperand(ahead: number): boolean {
    const t = this.peek(ahead);
    if (!t) return false;
    if (t.kind === "name") return !INFIX.has(t.text);
    if (t.kind === "op") return !INFIX.has(t.text) && !MULTI.includes(t.text);
    return t.text === "(" || t.text === "{";
  }

  private primary(): Expr {
    const t = this.next();
    if (t.text === "*") return { kind: "star" };
    if (t.text === "(") {
      const items = this.list(")");
      return items.length === 1 ? items[0] : { kind: "tuple", items };
    }
    if (t.text === "{")
      return this.hasArrow() ? { kind: "match", match: this.match() } : { kind: "set", items: this.list("}") };
    if (t.text === "|") {
      const of = this.expr();
      this.expect("|");
      return { kind: "size", of };
    }
    if (BINDERS.has(t.text) && this.peek()?.kind === "name" && (this.is("∈", 1) || this.is(":", 1))) {
      const name = this.next().text;
      let over: Expr | undefined;
      if (this.is("∈")) {
        this.next();
        over = this.expr(levelOf(":") + 1);
      }
      this.expect(":");
      return { kind: "bind", op: t.text, name, over, body: this.expr() };
    }
    if (t.kind === "name" || t.text === "<" || t.text === ">" || (t.kind === "op" && t.text !== "->"))
      return { kind: "name", name: t.text };
    throw new ParseError(`unexpected '${t.text}' at ${t.at}`);
  }

  private list(close: string): Expr[] {
    const items: Expr[] = [];
    while (!this.is(close)) {
      items.push(this.expr());
      if (!this.is(close)) this.expect(",");
    }
    this.next();
    return items;
  }

  /** Whether the group opened just before `from` holds a `->` at its own depth. */
  private hasArrow(from = 0): boolean {
    let depth = 0;
    for (let k = this.i + from; k < this.tokens.length; k++) {
      const text = this.tokens[k].text;
      if ("([{".includes(text)) depth++;
      else if (")]}".includes(text) && depth-- === 0) return false;
      else if (depth === 0 && text === "->") return true;
    }
    return false;
  }

  private match(): Match {
    const patterns: Pattern[] = [this.pattern()];
    while (this.is("|")) {
      this.next();
      patterns.push(this.pattern());
    }
    this.expect("->");
    const responses: Expr[] = [this.expr()];
    while (this.is("|")) {
      this.next();
      responses.push(this.expr());
    }
    this.expect("}");
    if (patterns.length !== responses.length)
      throw new ParseError(`${patterns.length} patterns, ${responses.length} responses`);
    return { patterns, responses };
  }

  /** A name, a `Tuple` of names, `*`, or an `Expr` the Arg must be. */
  private pattern(): Pattern {
    const e = this.expr();
    if (e.kind === "star") return { kind: "star" };
    if (e.kind === "name") return { kind: "name", name: e.name };
    if (e.kind === "tuple" && e.items.every((x) => x.kind === "name"))
      return { kind: "tuple", names: e.items.map((x) => (x as { name: string }).name) };
    return { kind: "expr", expr: e };
  }
}

function tokenize(src: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < src.length) {
    if (/\s/.test(src[i])) {
      i++;
      continue;
    }
    const rest = src.slice(i);
    const name = NAME.exec(rest);
    const multi = MULTI.find((m) => rest.startsWith(m));
    let token: Token;
    if (src[i] === '"') {
      const end = src.indexOf('"', i + 1);
      if (end < 0) throw new ParseError(`unclosed string at ${i}`);
      token = { kind: "string", text: src.slice(i + 1, end), at: i };
      i = end + 1;
      tokens.push(token);
      continue;
    }
    if (multi) token = { kind: "op", text: multi, at: i };
    else if (name) token = { kind: "name", text: /^[ΣΠ]./u.test(name[0]) ? name[0][0] : name[0], at: i };
    else token = { kind: PUNCT.includes(src[i]) ? "punct" : "op", text: [...rest][0], at: i };
    tokens.push(token);
    i += token.text.length;
  }
  return tokens;
}
