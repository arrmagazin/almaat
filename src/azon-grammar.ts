import { arrayJoin } from "ultimus";
import type { ID, Pattern, Sponse } from "./primitives";

class AtomParams {

    constructor(readonly names: ID[]) { }

    toString() {
        return this.names.length ? ` <${arrayJoin(this.names, ",")}>` : "";
    }
}

class Bind {
    constructor(
        readonly pattern: Pattern,
        readonly response: Sponse,
    ) { }

    toString() {
        return `{ ${this.pattern} -> ${this.response} }`;
    }
}

class AtomBody {
    constructor(
        readonly literals: Bind[],
    ) { }

    toString() {
        return `{ ${arrayJoin(this.literals.map(({ pattern }) => pattern), " | ")} -> ${arrayJoin(this.literals.map(({ response }) => response), " | ")} }`;
    }
}

export class Atom {
    constructor(
        readonly id: ID,
        readonly body: AtomBody,
        readonly params?: AtomParams,
    ) { }

    toString() {
        const head = `${this.id}${this.params ?? ''}`;
        return `${head} ${this.body}`;
    }
}