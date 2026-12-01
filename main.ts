import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at 1 Percent — the funniest last words a phone could say
// as its battery hits 1% (gate: 1-200 characters, single line).
// The phone's dying confession: three years of quietly softening its
// owner's "on my way" texts — a specific, phone-voiced punchline with
// no charger begging and no recycled joke.
const LINE =
  "Before I go dark, one confession: I've been autocorrecting your 'on my way' texts to 'on my way-ish' for three years, and you were never once on your way.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
