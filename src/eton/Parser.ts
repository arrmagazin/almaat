// Parser for the Eton notation: a formula (`"Name" := …` or `"Name" :: …`) or a bare expression.

import type { Def, Expr, Match, Pattern, Proof } from "./types";

type Token = { kind: "name" | "op" | "punct" | "string"; text: string; at: number };

const NAME = /^(?:[@⊤⊥]|[\p{L}\p{N}][\p{L}\p{N}\p{M}'₋₊]*(?:-[\p{L}][\p{L}\p{N}]*)*)/u;
/** An operator head, the operator with its operand: `A⁻¹`. */
const OPERATOR_HEAD = /^([\p{L}][\p{L}\p{N}]*)(⁻¹)$/u;
const MULTI = ["===", "==", ":=", "::", "➔", "⁻¹"];
const PUNCT = "()[]{}<>|,*";

/** Infix levels, loosest first: `;`, the signature `X: T`, the Conditional
 * `C ? A : B`, then the rest. `⟹`, `⇒` and `⟺` group to the right; a chain of relations reads as `;`. */
const RELATIONS = new Set(["IS", "==", "===", "=", "∈", "∉", "∋", "⊆", "⊄", "<", "≤", ">", "≥", "→", "∣"]);
const LEVELS: string[][] = [
  [";"],
  [":"],
  ["?"],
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
/** Operators that are the short form of a named Eton: `A^n` is `Iterate[A][n]` (010-numerals.md, Iterate). */
const NAMED = new Map([["^", "Iterate"]]);
/** The laws an arg may carry: `<a ∈ T>` (000-notation.md, arg). */
const ARG_LAWS = new Set(["::", "∈", "∉", "∋", "⊆"]);
/** Index binders: `Σi ∈ S: body`, always over a Set; the body runs to the end of its group. `∀a, b ∈ S: body` is
 * `∀a ∈ S: ∀b ∈ S: body`. */
const BINDERS = new Set(["Σ", "Π", "max", "min", "argmax", "argmin", "∃", "∀"]);
/** One-character punctuation that composes with what follows: `#P` is `#.P`. */
const PREFIX = new Set(["#", "!"]);
/** Leads each Reason of a Proof: `"Name" :: law ∵ "Law" ∵ step` (000-notation.md, Reason). */
const BECAUSE = "∵";

class ParseError extends Error {}

export class Parser {
  /** The infix operators. */
  static readonly INFIX: ReadonlySet<string> = INFIX;
  /** How tightly an infix operator binds: 0 is the loosest. */
  static readonly levelOf = levelOf;
  /** `L op R` is `op[R][L]` for these, `op[L][R]` for the rest. */
  static readonly ARG_LEFT: ReadonlySet<string> = ARG_LEFT;
  /** The name each of these operators calls: `A^n` is `Iterate[A][n]`; the rest call themselves. */
  static readonly NAMED: ReadonlyMap<string, string> = NAMED;
  /** The relations: a chain of them reads as `;`, and `{i < N}` is the Set of the `i` they hold for. */
  static readonly RELATIONS: ReadonlySet<string> = RELATIONS;
  static readonly BINDERS: ReadonlySet<string> = BINDERS;

  /** A formula: `"Name" := Formula`, `"Name" :: <arg…> Expr`, a law with its Proof (`"Name" :: Expr ∵ Reason…`) or
   * `Name { Match }`; a line with no head is refused. An operator head (`"A⁻¹"`) names the operator and takes its
   * operand as the first arg. */
  static def(src: string): Def {
    const p = new Parser(tokenize(src), src);
    const def = p.def();
    p.end();
    return def;
  }

  /** A bare expression: `U[x]`, `{ a ➔ a }`, `A IS B`. */
  static expr(src: string): Expr {
    const p = new Parser(tokenize(src));
    const e = p.expr();
    p.end();
    return e;
  }

  private i = 0;
  /** `src` is the text that the tokens came from: a step of a Proof keeps its own part of it. */
  private constructor(
    private readonly tokens: Token[],
    private readonly src = ""
  ) {}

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
    if (head?.kind !== "string") throw new ParseError('no head: a formula starts with "Name" := or "Name" ::');
    this.next();
    const sign = this.next().text;
    if (sign !== ":=" && sign !== "::") throw new ParseError(`expected ':=' or '::' after "${head.text}"`);
    const [, operand, operator] = OPERATOR_HEAD.exec(head.text) ?? [];
    const name = operator ?? head.text;
    const { names, laws } = this.args();
    const args = [...(operand ? [operand] : []), ...names];
    const law = laws.reduce<Expr | undefined>(
      (a, b) => (a ? { kind: "infix", op: ";", left: a, right: b } : b),
      undefined
    );
    if (sign === ":=") {
      const body = this.body();
      return { kind: "define", name, formula: { args, body: law ? { kind: "apply", fn: law, arg: body } : body } };
    }
    if (operand) this.bindOperand(operand, operator);
    const body = this.body();
    const proof = this.proof();
    if ((operand || law) && proof.laws.length + proof.steps.length > 0)
      throw new ParseError(
        `"${name}" carries a Proof, so each arg is a bare name: for one with a law, write '∀n ∈ S:'`
      );
    const whole: Expr = law ? { kind: "infix", op: ";", left: law, right: body } : body;
    return { kind: "law", name, args, guarded: law !== undefined, law: whole, proof };
  }

  /** The Proof after a law, each Reason led by `∵`: first the laws it reuses, by name, then its steps. A step ends
   * at the next `∵`: no binder inside it runs past that mark. */
  private proof(): Proof {
    const proof: Proof = { laws: [], steps: [] };
    for (let first = true; this.is(BECAUSE); first = false) {
      const mark = this.next();
      const from = this.peek();
      if (from?.kind !== "string") {
        const law = this.expr();
        const text = this.src.slice(from?.at, this.peek()?.at).trim().replace(/\s+/g, " ");
        proof.steps.push({ law, text });
        continue;
      }
      if (!first)
        throw new ParseError(
          `the laws that a Proof reuses lead it, in one Reason: '${BECAUSE} "Law", "Law"' at ${mark.at}`
        );
      for (;;) {
        const t = this.next();
        if (t.kind !== "string")
          throw new ParseError(`expected the name of a law in quotes at ${t.at}, got '${t.text}'`);
        proof.laws.push(t.text);
        if (!this.is(",")) break;
        this.next();
      }
    }
    return proof;
  }

  /** In the law of an operator head, the operator on its operand is the bound name: `"A⁻¹" :: law` is
   * `"⁻¹" :: <A> law`, where `A⁻¹` reads as the bare `⁻¹`. */
  private bindOperand(operand: string, operator: string): void {
    for (let k = this.i; k < this.tokens.length - 1; k++)
      if (this.tokens[k].text === operand && this.tokens[k + 1].text === operator) this.tokens.splice(k, 1);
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

  /** `<a, b ∈ T>`: the arg names, and the law `b ∈ T` of each arg that carries one (`::`, `∈`, `∉`, `∋` or `⊆`, then an Expr). */
  private args(): { names: string[]; laws: Expr[] } {
    const names: string[] = [];
    const laws: Expr[] = [];
    const later: [string[], number][] = [];
    if (!this.is("<")) return { names, laws };
    this.next();
    while (!this.is(">")) {
      const t = this.next();
      if (t.kind !== "name") throw new ParseError(`expected an arg name at ${t.at}`);
      names.push(t.text);
      if (ARG_LAWS.has(this.peek()?.text ?? "")) {
        const op = this.next().text;
        const arg: Expr = { kind: "name", name: t.text };
        const other = this.argLaw(later, names.length);
        // `S ∋ x` gives `S`, not `U`: as a guard it reads `x ∈ S`; `a :: P` is `a` passing `P` (030-predicates.md, Hold)
        const hold: Expr = { kind: "apply", fn: { kind: "name", name: "Hold" }, arg: other };
        laws.push(
          op === "::"
            ? { kind: "apply", fn: hold, arg }
            : op === "∋"
              ? { kind: "infix", op: "∈", left: other, right: arg }
              : { kind: "infix", op, left: arg, right: other }
        );
      }
      if (!this.is(">")) this.expect(",");
    }
    this.next();
    for (const [used, after] of later)
      for (const name of names.slice(after))
        if (used.includes(name)) throw new ParseError(`an arg's law names '${name}', an arg after it`);
    return { names, laws };
  }

  /** The Expr of an arg's law: the tokens up to the next `,` or `>` outside brackets, so a `>` in it takes brackets.
   * Its names go to `later`, with the count of args before them: a law names no arg after its own. */
  private argLaw(later: [string[], number][], after: number): Expr {
    let depth = 0;
    let j = this.i;
    for (; j < this.tokens.length; j++) {
      const text = this.tokens[j].text;
      if (depth === 0 && (text === "," || text === ">")) break;
      if ("([{".includes(text)) depth++;
      else if (")]}".includes(text)) depth--;
    }
    const tokens = this.tokens.slice(this.i, j);
    later.push([tokens.flatMap((tk) => (tk.kind === "name" ? [tk.text] : [])), after]);
    const p = new Parser(tokens);
    const e = p.expr();
    p.end();
    this.i = j;
    return e;
  }

  private expr(level = 0): Expr {
    if (level === LEVELS.length) return this.postfix();
    let left = this.expr(level + 1);
    let lastRight: Expr | undefined;
    while (LEVELS[level].includes(this.peek()?.text ?? "")) {
      const op = this.next().text;
      if (op === "?") {
        const then = this.expr(level + 1);
        this.expect(":");
        const ternary = (fn: Expr, arg: Expr): Expr => ({ kind: "apply", fn, arg });
        return ternary(ternary(ternary({ kind: "name", name: "?:" }, left), then), this.expr(level));
      }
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
    if (BINDERS.has(t.text) && this.bindsNames()) {
      const names = [this.next().text];
      while (this.is(",")) {
        this.next();
        names.push(this.next().text);
      }
      if (!this.is("∈"))
        throw new ParseError(`'${t.text}' at ${t.at} binds over no Set: write '${t.text} name ∈ S: …'`);
      this.next();
      const over = this.expr(levelOf(":") + 1);
      this.expect(":");
      const body = this.expr();
      return names.reduceRight<Expr>((inner, name) => ({ kind: "bind", op: t.text, name, over, body: inner }), body);
    }
    if (
      t.kind === "name" ||
      t.text === "<" ||
      t.text === ">" ||
      (t.kind === "op" && t.text !== "➔" && t.text !== BECAUSE)
    )
      return { kind: "name", name: t.text };
    throw new ParseError(`unexpected '${t.text}' at ${t.at}`);
  }

  /** Whether a binder's names come next: `a, b ∈` or `j:`. */
  private bindsNames(): boolean {
    let k = 0;
    while (this.peek(k)?.kind === "name" && this.is(",", k + 1)) k += 2;
    return this.peek(k)?.kind === "name" && (this.is("∈", k + 1) || this.is(":", k + 1));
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

  /** Whether the group opened just before `from` holds a `➔` at its own depth. */
  private hasArrow(from = 0): boolean {
    let depth = 0;
    for (let k = this.i + from; k < this.tokens.length; k++) {
      const text = this.tokens[k].text;
      if ("([{".includes(text)) depth++;
      else if (")]}".includes(text) && depth-- === 0) return false;
      else if (depth === 0 && text === "➔") return true;
    }
    return false;
  }

  /** Arms `Pattern ➔ Expr` joined by `|`; a split Match leads its first arm with `|` too. */
  private match(): Match {
    const patterns: Pattern[] = [];
    const responses: Expr[] = [];
    if (this.is("|")) this.next();
    for (;;) {
      patterns.push(this.pattern());
      this.expect("➔");
      responses.push(this.expr());
      if (!this.is("|")) break;
      this.next();
    }
    this.expect("}");
    return { patterns, responses };
  }

  /** A name, a `Tuple` of names, a `Ton` of a name `@[a]`, `*`, or an `Expr` the Arg must be. */
  private pattern(): Pattern {
    const e = this.expr();
    if (e.kind === "star") return { kind: "star" };
    if (e.kind === "name") return { kind: "name", name: e.name };
    if (e.kind === "tuple" && e.items.every((x) => x.kind === "name"))
      return { kind: "tuple", names: e.items.map((x) => (x as { name: string }).name) };
    if (e.kind === "apply" && e.fn.kind === "name" && e.fn.name === "@" && e.arg.kind === "name")
      return { kind: "ton", name: e.arg.name };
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
