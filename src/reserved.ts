// Reserved names: one type per Aton, named after it.
type PUSTON = "Z";
type PROSTON = "U";
type INDICATOR = "#";
type INVERTOR = "!";
type VERUM = "⊤";
type TVOR = ".";
type CONJUNCTION = "∧";
type DISJUNCTION = "∨";
type IMPLICATION = "⟹";
type TON = "@";
type INTENSIONAL_EQUALITY = "===";
type EXTENSIONAL_EQUALITY = "==";
type EQUALITY = "=";
type LAW = "::";
type DEFINITION = ":=";
type MEMBERSHIP = "∈";
type NON_MEMBERSHIP = "∉";
type CONTAINMENT = "∋";
type SUBSET = "⊆";
type DOMAIN = "DOM";
type CODOMAIN = "COD";
type INTERSECTION = "∩" | "⋂";
type UNION = "∪" | "⋃";
type COMPLEMENT = "∁";
type DIFFERENCE = "∖";
type ADDITION = "+";
type SUBTRACTION = "−";
type MULTIPLICATION = "·";
type DIVISION = "/";
type CONCATENATION = "⧺";
type LESS = "<";
type LESS_OR_EQUAL = "≤";
type GREATER = ">";
type GREATER_OR_EQUAL = "≥";

export type RESERVED_WORD =
    | PUSTON
    | PROSTON
    | INDICATOR
    | INVERTOR
    | VERUM
    | TVOR
    | CONJUNCTION
    | DISJUNCTION
    | IMPLICATION
    | TON
    | INTENSIONAL_EQUALITY
    | EXTENSIONAL_EQUALITY
    | EQUALITY
    | LAW
    | DEFINITION
    | MEMBERSHIP
    | NON_MEMBERSHIP
    | CONTAINMENT
    | SUBSET
    | DOMAIN
    | CODOMAIN
    | INTERSECTION
    | UNION
    | COMPLEMENT
    | DIFFERENCE
    | ADDITION
    | SUBTRACTION
    | MULTIPLICATION
    | DIVISION
    | CONCATENATION
    | LESS
    | LESS_OR_EQUAL
    | GREATER
    | GREATER_OR_EQUAL;

export const RESERVED_WORDS = new Set<RESERVED_WORD>([
    "Z", "U", "#", "!", "⊤", ".", "∧", "∨", "⟹", "@",
    "===", "==", "=", "::", ":=", "∈", "∉", "∋", "⊆", "DOM", "COD",
    "∩", "⋂", "∪", "⋃", "∁", "∖", "+", "−", "·", "/", "⧺", "<", "≤", ">", "≥",
]);

export type NONSENSE_PATTERN = "-";
export type CATCH_ALL_PATTERN = "*";
