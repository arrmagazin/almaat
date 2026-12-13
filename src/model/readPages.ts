import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Page } from "./page";
import { parsePage } from "./parsePage";

/** The folder of the 01-math pages. */
export const MATH_DIR = join(import.meta.dir, "../../docs/01-math");

/** Every 01-math page, by its path under `docs/01-math`, as entities. */
export function readPages(): (readonly [string, Page])[] {
  return readdirSync(MATH_DIR, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => [f, parsePage(readFileSync(join(MATH_DIR, f), "utf8"))] as const);
}
