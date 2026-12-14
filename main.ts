import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Oversleeping excuse under 120 chars: the dream had a loading screen
// and closing the tab on your own subconscious felt rude.
const reason = "I overslept because my dream had a loading screen,";
const punch = "and I was too polite to close the tab on my own subconscious.";
const entry = `${reason} ${punch}`;

// Structural checks: oversleeping named, fresh image, tight length.
for (const word of ["overslept", "dream", "loading screen", "subconscious"])
  if (!entry.includes(word)) throw new Error(`gate: missing ${word}`);
if (!entry.startsWith("I overslept")) throw new Error("gate: excuse first");
if (entry.includes("\n")) throw new Error("gate: entry must be one line");
if (entry.length < 1 || entry.length > 120)
  throw new Error(`gate: ${entry.length} chars outside 1-120`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`wrote ${entry.length} chars to ${out}`);
