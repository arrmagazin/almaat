// Which 01-math terms with a formula the model checks: `npm run model:report`.
// A term counts as checked when some claim in src/model/claims/ names it and holds.

import { CLAIMS } from "../src/model/claims/index";
import { readPages } from "../src/model/readPages";

let total = 0;
let checked = 0;
for (const [file, page] of readPages()) {
  const terms = page.terms.filter((t) => t.formulas.length);
  if (!terms.length) continue;
  const status = terms.map((t) => {
    const claims = CLAIMS.filter((c) => c.term === t.name);
    return { name: t.name, claims: claims.length, holds: claims.every((c) => c.holds()) };
  });
  const done = status.filter((s) => s.claims && s.holds);
  const failing = status.filter((s) => s.claims && !s.holds).map((s) => s.name);
  const open = status.filter((s) => !s.claims).map((s) => s.name);
  total += terms.length;
  checked += done.length;
  console.log(`${file}: ${done.length}/${terms.length} checked`);
  if (failing.length) console.log(`  ❌ failing: ${failing.join(", ")}`);
  if (open.length) console.log(`  unchecked: ${open.join(", ")}`);
}
console.log(`\n${checked}/${total} terms with a formula checked`);
