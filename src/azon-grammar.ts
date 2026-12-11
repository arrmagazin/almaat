import { arrayJoin } from "ultimus";

type ID = string;
type Body = Literal | Law;

class AtomParams {
  constructor(readonly names: ID[] = []) {}

  toString() {
    return this.names.length ? `<${arrayJoin(this.names, ",")}>` : "";
  }
}

class Literal {
  constructor(
    readonly patterns: Pattern[],
    readonly responses: Response[]
  ) {}

  toString() {
    return `{ ${arrayJoin(this.patterns, " | ")} -> ${arrayJoin(this.responses, " | ")} }`;
  }
}

class Atom {
  constructor(
    readonly id: ID,
    readonly body: Body,
    readonly params = new AtomParams()
  ) {}

  toString() {
    const head = `${this.id}${this.params}`;
    return this.body instanceof Law ? `${head} := ${this.body}` : `${head} ${this.body}`;
  }
}

class Ops<Op, T> {
  constructor(
    readonly first: T,
    readonly rest: [Op, T][] = []
  ) {}

  toString() {
    return arrayJoin([this.first, ...this.rest.flat()], " ");
  }
}

type Pattern = "*" | "-" | ID | PatternTuple;

class PatternTuple {
  constructor(readonly names: ID[]) {}

  toString() {
    return `(${arrayJoin(this.names, ", ")})`;
  }
}

type Response = Expr | Choice | Bind;

class Choice {
  constructor(readonly options: Expr[]) {}

  toString() {
    return `(${arrayJoin(this.options, " | ")})`;
  }
}

class Bind {
  constructor(
    readonly name: ID,
    readonly response: Response
  ) {}

  toString() {
    return `${this.name} -> ${this.response}`;
  }
}

class Law {
  constructor(
    readonly relations: Relation[],
    readonly subject?: Term
  ) {}

  toString() {
    return arrayJoin([this.subject && `${this.subject} ::`, arrayJoin(this.relations, ", ")], " ");
  }
}

type Relation = Ops<RelOp, Expr> | Mapping;

class Mapping {
  constructor(
    readonly azon: Expr,
    readonly from: Expr,
    readonly into: Expr
  ) {}

  toString() {
    return `${this.azon}: ${this.from} ⇒ ${this.into}`;
  }
}

type Expr = Binder | Conn;

class Binder {
  constructor(
    readonly op: BindOp,
    readonly names: ID[],
    readonly body: Expr,
    readonly range?: Range
  ) {}

  toString() {
    const gap = this.op.length > 1 ? " " : "";
    return `${arrayJoin([this.op + gap + arrayJoin(this.names, ", "), this.range], " ")}: ${this.body}`;
  }
}

class Range {
  constructor(
    readonly op: "∈" | "∉",
    readonly set: Sum
  ) {}

  toString() {
    return `${this.op} ${this.set}`;
  }
}

type Conn = Ops<ConnOp, Cmp>;
type Cmp = Ops<CmpOp, Sum>;
type Sum = Ops<SumOp, Prod>;
type Prod = Ops<ProdOp, Chain>;

class Chain {
  constructor(readonly terms: Term[]) {}

  toString() {
    return arrayJoin(this.terms, ".");
  }
}

class Term {
  constructor(
    readonly primary: Primary,
    readonly suffixes: (Index | Power)[] = []
  ) {}

  toString() {
    return `${this.primary}${arrayJoin(this.suffixes, "")}`;
  }
}

class Index {
  constructor(readonly expr: Expr) {}

  toString() {
    return `[${this.expr}]`;
  }
}

class Power {
  constructor(readonly primary: Primary) {}

  toString() {
    return `^${this.primary}`;
  }
}

type Primary = Name | Symbolic | Literal | "*" | Card | SetOf | TupleOf | Group;

class Name {
  constructor(
    readonly id: ID,
    readonly args: Expr[] = []
  ) {}

  toString() {
    return this.args.length ? `${this.id}<${arrayJoin(this.args, ",")}>` : this.id;
  }
}

class Symbolic {
  constructor(
    readonly symbol: ID,
    readonly primary: Primary
  ) {}

  toString() {
    return `${this.symbol}${this.primary}`;
  }
}

class Card {
  constructor(readonly expr: Expr) {}

  toString() {
    return `|${this.expr}|`;
  }
}

class SetOf {
  constructor(readonly items: Expr[]) {}

  toString() {
    return `{${arrayJoin(this.items, ", ")}}`;
  }
}

class TupleOf {
  constructor(readonly items: Expr[]) {}

  toString() {
    return this.items.length === 1 ? `(${this.items[0]},)` : `(${arrayJoin(this.items, ", ")})`;
  }
}

class Group {
  constructor(readonly expr: Expr) {}

  toString() {
    return `(${this.expr})`;
  }
}

type RelOp = "=" | "==" | "===" | "⟺";
type BindOp = "Σ" | "Π" | "max" | "min" | "argmax" | "argmin";
type ConnOp = "∧" | "∨" | "⟹";
type CmpOp = "IS" | "∈" | "∉" | "∋" | "⊆" | "⊄" | "<" | "≤" | ">" | "≥";
type SumOp = "+" | "−" | "∪" | "∖";
type ProdOp = "·" | "/" | "×" | "∩";
