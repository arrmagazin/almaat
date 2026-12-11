import { arrayJoin } from "ultimus";
import type { CATCH_ALL_PATTERN, NONSENSE_PATTERN, RESERVED_WORD } from "./reserved";

export type ID = Exclude<string, RESERVED_WORD | NONSENSE_PATTERN | CATCH_ALL_PATTERN>;
export type Pattern = NONSENSE_PATTERN | Tuple<ID> | CATCH_ALL_PATTERN;
type Apply = `${ID}[${ID | CATCH_ALL_PATTERN}]`;
export type Sponse = NONSENSE_PATTERN | ID | Apply;

export class Tuple<T extends ID = ID> {
    constructor(readonly names: T[], readonly brackets = "()") { }

    toString() {
        return !this.names.length ? '' : this.names.length == 1 ? this.names[0]
            : `${this.brackets[0]}${arrayJoin(this.names, ", ")}${this.brackets[1]}`;
    }
}
