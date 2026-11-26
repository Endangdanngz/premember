// Invent a Word We Need — make.fun entry
// Prints the coined word "premember" with its one-line definition to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "premember (verb): to start missing a moment while you are still inside it, because you can already feel it ending.";

const outPath = "output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// Gate: entry.txt is one UTF-8 line of 1–140 characters, newline-terminated.
const text = LINE + "\n";
writeFileSync(outPath, text, "utf8");
console.log(LINE);
