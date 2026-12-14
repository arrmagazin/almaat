import { ARITHMETIC_CLAIMS } from "./arithmetic";
import { ATON_CLAIMS } from "./aton";
import { COLLECTIONS_CLAIMS } from "./collections";
import { COMPOSITION_CLAIMS } from "./composition";
import { GRAPHS_CLAIMS } from "./graphs";
import { LANGUAGE_CLAIMS } from "./language";
import { NUMERALS_CLAIMS } from "./numerals";
import { PROBABILITY_CLAIMS } from "./probability";
import { RANDOMNESS_CLAIMS } from "./randomness";
import { SEQUENCES_CLAIMS } from "./sequences";
import { SETS_CLAIMS } from "./sets";
import { SPACES_CLAIMS } from "./spaces";
import { STRUCTURES_CLAIMS } from "./structures";

// What the 01-math pages claim, each tied to its `Term` and checked on the model. A check runs over
// a finite universe, so a failure is a counterexample and a pass is evidence, not proof.

export type Claim = {
  /** The `Term` the claim belongs to, by its name on the page. */
  readonly term: string;
  readonly says: string;
  readonly holds: () => boolean;
};

export const CLAIMS: readonly Claim[] = [
  ...ATON_CLAIMS,
  ...SETS_CLAIMS,
  ...COLLECTIONS_CLAIMS,
  ...COMPOSITION_CLAIMS,
  ...NUMERALS_CLAIMS,
  ...SEQUENCES_CLAIMS,
  ...ARITHMETIC_CLAIMS,
  ...GRAPHS_CLAIMS,
  ...SPACES_CLAIMS,
  ...STRUCTURES_CLAIMS,
  ...LANGUAGE_CLAIMS,
  ...PROBABILITY_CLAIMS,
  ...RANDOMNESS_CLAIMS,
];
