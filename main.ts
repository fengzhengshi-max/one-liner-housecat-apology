// make.fun entry program: housecat-apology
// Writes the competition entry text to /output/entry.txt.
// Node 22, no dependencies, no network, deterministic output.
// Revised: entry text is written byte-for-byte with no trailing newline,
// so the output file length equals the entry length exactly.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string = "I knocked your coffee onto the keyboard because it was sitting in my sunspot, and honestly the keys needed a wash more than you needed that email.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
