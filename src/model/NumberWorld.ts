import { type Aton, DOM, dot, extEq, HASH, literal, NOT, PLUS, ton, truth, tuple, U, Z } from "./functions";

/** An Integer by its two Numbers: `(p, q)` stands for `Integer[p][q]`. */
export type Integer = readonly [Aton, Aton];

/**
 * The Numbers of 04-numerals.md as Atons: `n` is `Plus` composed `n` times, `0` is `U`. Two
 * Compositions of one length answer alike but are two Atons, so the world reads a numeral by its
 * value, as the page's notes give it: no two `Numerals` are the same, and `Plus^n IS n`.
 */
export class NumberWorld {
  private readonly numerals: Aton[] = [U];
  private readonly probe: Aton = () => this.probe;
  private readonly ids = new Map<Aton, number>();
  private readonly tuples = new Map<string, Aton>();

  /** `limit`: the largest value the world reads. */
  constructor(readonly limit: number) {}

  /** `Plus^k`, one Aton per `k`. */
  num(k: number): Aton {
    while (this.numerals.length <= k) this.numerals.push(dot(PLUS, this.numerals[this.numerals.length - 1]));
    return this.numerals[k];
  }

  /** `0` to `n − 1`. */
  nums(n = this.limit + 1): Aton[] {
    return Array.from({ length: n }, (_, k) => this.num(k));
  }

  /** The `k` with `A` answering both probes as `Plus^k` does, or `-1`. */
  value(A: Aton): number {
    const zero = A(U);
    let step = U;
    for (let k = 0; k <= this.limit; k++, step = PLUS(step)) {
      if (zero !== step) continue;
      let p = this.probe;
      for (let i = 0; i < k; i++) p = PLUS(p);
      return A(this.probe) === p ? k : -1;
    }
    return -1;
  }

  /** The numeral `A` reads as, or `A` itself. */
  canon(A: Aton): Aton {
    const k = this.value(A);
    return k < 0 ? A : this.num(k);
  }

  /** The numeral of a Number `A`; past the limit it throws, as a check would read it as no Number. */
  private numeral(A: Aton): Aton {
    const k = this.value(A);
    if (k < 0) throw new Error(`a Number past the world's limit ${this.limit}`);
    return this.num(k);
  }

  /** `IS` for Numbers: one value. */
  same(a: Aton, b: Aton): boolean {
    return this.canon(a) === this.canon(b);
  }

  /** Add: `n + m := Plus^n.Plus^m`. */
  add(n: Aton, m: Aton): Aton {
    return dot(n, m);
  }

  /** Power: `A^U = U, A^(Plus.n) = A.A^n`. */
  power(A: Aton, n: Aton): Aton {
    const k = this.value(n);
    return k <= 0 ? U : dot(A, this.power(A, this.num(k - 1)));
  }

  /** Times: `n · m := (Plus^n)^m`. */
  times(n: Aton, m: Aton): Aton {
    return this.power(n, m);
  }

  /** less than: `a < b ⟺ b ∈ COD[{ c -> a.c }.(Numerals ∖ @[U])]`. */
  lt(a: Aton, b: Aton): boolean {
    return this.nums()
      .slice(1)
      .some((c) => this.same(dot(a, c), b));
  }

  /** `a − b` as a Number, or `Z` below `0`. */
  minus(a: Aton, b: Aton): Aton {
    const k = this.value(a) - this.value(b);
    return k < 0 || this.value(a) < 0 ? Z : this.num(k);
  }

  /** Integer: `Integer <p,q> { (r, s) -> (p + s IS r + q)[(r, s)] }`. */
  integer(p: Aton, q: Aton): Aton {
    return (t) => truth(this.same(this.add(p, t(PLUS)), this.add(t(U), q)))(t);
  }

  /** Integer Arithmetic: `Integer[p][q] + Integer[r][s] := Integer[p + r][q + s]`, an Integer as its `(p, q)`. */
  integerAdd([p, q]: Integer, [r, s]: Integer): Integer {
    return [this.numeral(this.add(p, r)), this.numeral(this.add(q, s))];
  }

  /** Integer Arithmetic: `Integer[p][q] · Integer[r][s] := Integer[p · r + q · s][p · s + q · r]`. */
  integerTimes([p, q]: Integer, [r, s]: Integer): Integer {
    return [
      this.numeral(this.add(this.times(p, r), this.times(q, s))),
      this.numeral(this.add(this.times(p, s), this.times(q, r))),
    ];
  }

  /** `IS` for Integers: `Integer[p][q]` holds `(r, s)`. */
  integerSame([p, q]: Integer, [r, s]: Integer): boolean {
    return this.integer(p, q)(tuple(r, s)) !== Z;
  }

  /** The order of Integers: `Integer[p][q] < Integer[r][s] ⟺ p + s < r + q`. */
  integerLt([p, q]: Integer, [r, s]: Integer): boolean {
    return this.lt(this.add(p, s), this.add(r, q));
  }

  /** Interval: `Interval <N> { n -> (n < N)[n] }`. */
  interval(N: Aton): Aton {
    return (n) => truth(this.lt(n, N))(n);
  }

  /** Ray: `Ray <N> { n -> (n ≥ N)[n] }`. */
  ray(N: Aton): Aton {
    return (n) => NOT(truth(this.lt(n, N)))(n);
  }

  /** Range: `Range <N, M> { n -> (N < n ≤ M)[n] }`. */
  range(N: Aton, M: Aton): Aton {
    return (n) => truth(this.lt(N, n) && !this.lt(M, n))(n);
  }

  /** The Tuple of `xs`: `{ 0 | 1 | … | * -> x₀ | x₁ | … | Z }`, one Aton per entry list; `()` is `Z`, the only empty Aton. */
  seq(...xs: Aton[]): Aton {
    if (!xs.length) return Z;
    const key = xs.map((x) => this.ids.get(x) ?? this.ids.set(x, this.ids.size).size - 1).join();
    const known = this.tuples.get(key);
    if (known) return known;
    const T = literal(...xs.map((x, i) => [this.num(i), () => x] as const), ["*", () => Z]);
    this.tuples.set(key, T);
    return T;
  }

  /** The Tuple that `T` is entry by entry, as `seq` builds it: a Slice `T.M` read as one Aton. */
  entries(T: Aton): Aton {
    return this.seq(...this.nums(this.length(T)).map((i) => T(i)));
  }

  /** `x ∈ Tuple[n]`: a Tuple whose `Domain` is `Interval[n]`. */
  isTuple(x: Aton, n: number): boolean {
    return extEq(DOM(x), this.interval(this.num(n)), this.nums());
  }

  /** `|DOM[T]|`: how many Numbers `T` answers. */
  length(T: Aton): number {
    return this.nums().filter((i) => T(i) !== Z).length;
  }

  /** Codomain over the Numbers: `COD <A> { y -> #[DOM[@[y].A]][y] }`, empty as `Z`. */
  cod(T: Aton): Aton {
    return (y) => {
      const args = DOM(dot(ton(y), T));
      return HASH(this.nums().every((i) => args(i) === Z) ? Z : args)(y);
    };
  }

  /** Concatenation: `⧺ <a,b> { i -> { U | Z -> a[i] | b[i − |DOM[a]|] }[i < |DOM[a]|] }`. */
  concat(a: Aton, b: Aton): Aton {
    const n = this.num(this.length(a));
    return (i) => literal([U, () => a(i)], [Z, () => b(this.minus(i, n))])(truth(this.lt(i, n)));
  }
}
