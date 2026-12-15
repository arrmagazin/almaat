import { Divergent } from "./Divergent";

/** A step budget: it stands in for "reached in finitely many steps". */
export class Fuel {
  constructor(public left: number) {}
  tick(): void {
    if (--this.left < 0) throw new Divergent("out of fuel");
  }
}
