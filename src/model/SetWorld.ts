import { type Aton, containing, DOM, dot, HASH, setOf, ton, U, Z } from "./functions";

/**
 * A finite world of Atons where an Aton that answers `Z` to every Aton of the world *is* `Z`
 * (empty is Puston). `COD` and `⋃` test a Set for emptiness by applying `#` or `!` to the
 * Set itself, so they hold only under this assumption, the note on `Puston` in 00-aton.md.
 * The world builds each Set literal and each `∋[x]` once, so a literal's Sameness is its members'.
 */
export class SetWorld {
  private readonly atons: Aton[] = [];
  private readonly literals = new Map<string, Aton>();
  private readonly members = new Map<Aton, Aton[]>();
  private readonly holders = new Map<Aton, Aton>();

  constructor(points: Aton[]) {
    for (const p of points) this.add(p);
  }

  /** Every Aton of the world: its points, Set literals and `∋[x]`s. */
  get universe(): readonly Aton[] {
    return this.atons;
  }

  private add(A: Aton): Aton {
    if (!this.atons.includes(A)) this.atons.push(A);
    return A;
  }

  /** The Set literal `{a, b}`, one Aton per member list; `{}` is `Z`, the only empty Aton. */
  set(...members: Aton[]): Aton {
    if (!members.length) return Z;
    for (const m of members) this.add(m);
    const key = [...new Set(members.map((m) => this.atons.indexOf(m)))].sort((p, q) => p - q).join(",");
    const known = this.literals.get(key);
    if (known) return known;
    const S = setOf(...members);
    this.literals.set(key, S);
    this.members.set(S, members);
    return this.add(S);
  }

  /** `∋[x]`, the Set of the Sets holding `x`, one Aton per `x`. */
  holding(x: Aton): Aton {
    const known = this.holders.get(x);
    if (known) return known;
    const H = containing(x);
    this.holders.set(x, H);
    return this.add(H);
  }

  /** `A`, or `Z` when `A` answers `Z` to every Aton `within`: by default the world, for a part of a literal its members. */
  normal(A: Aton, within: readonly Aton[] = this.atons): Aton {
    return within.every((x) => A(x) === Z) ? Z : A;
  }

  /** Where `K` can answer: its members if the world built it, else the whole world. */
  private within(K: Aton): readonly Aton[] {
    return this.members.get(K) ?? this.atons;
  }

  /** Codomain: `COD <A> { y -> #[DOM[@[y].A]][y] }`. */
  COD(A: Aton): Aton {
    return (y) => HASH(this.normal(DOM(dot(ton(y), A))))(y);
  }

  /** Intersection: `⋂ <K> := S₁.S₂.….Sₙ`, the Composition of the Sets of a listed `K`; `⋂[{}]` is `U`. */
  meet(K: Aton): Aton {
    const sets = K === Z ? [] : this.members.get(K);
    if (!sets) throw new Error("⋂ composes the Sets of a Collection the world listed");
    return sets.reduce((acc, S) => dot(acc, S), U);
  }

  /** Union: `⋃ <K> { x -> #[K ∩ ∋[x]][x] }`. */
  join(K: Aton): Aton {
    return (x) => HASH(this.normal(this.intersect(K, this.holding(x)), this.within(K)))(x);
  }

  /** `∩ <A,B> := A.B`. */
  intersect(A: Aton, B: Aton): Aton {
    return dot(A, B);
  }

  /** `∪ <A,B> := ⋃[{A, B}]`. */
  union(A: Aton, B: Aton): Aton {
    return this.join(this.set(A, B));
  }
}
