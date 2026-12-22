// The Eton as a class, over the named Etons of its `Book`.

import type { Book } from "./Book";
import { Divergent } from "./Divergent";
import { Fuel } from "./Fuel";
import { app } from "./impl/app";
import { key } from "./impl/key";
import { print } from "./impl/print";
import type { Same, Term } from "./types";

export class Eton {
  constructor(
    readonly book: Book,
    readonly term: Term
  ) {}

  /** `A[x]`. */
  at(x: Eton): Eton {
    return this.book.of(app(this.term, x.term));
  }

  /** `A.B`. */
  dot(b: Eton): Eton {
    return this.book.of(app({ t: "ref", name: "." }, this.term, b.term));
  }

  /** The normal form after β and η, or `undefined` when none is reached within the fuel (`divergent`). */
  normal(fuel = 20_000): Eton | undefined {
    try {
      return this.book.of(this.book.convert.nf(this.term, new Fuel(fuel)));
    } catch (e) {
      if (e instanceof Divergent) return undefined;
      throw e;
    }
  }

  /** `A IS x`: `true` (`U`), `false` (`Z`) or `undefined` (not decided). */
  is(x: Eton): Same {
    return this.book.convert.same(this.term, x.term);
  }

  get key(): string {
    return key(this.term);
  }

  toString(): string {
    return print(this.term);
  }
}
