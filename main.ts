// One Word From Your Ex — make.fun entry (u-brave-eagle-12-one-word-from-your-ex-cfd97ba2)
// Writes exactly one word, the word the ex would use, to /output/entry.txt.
// The word: "Ghoster" — present for the good parts, vanished the
// moment anything got real. Funny because it stings, true because it did.
// One word, no explanation: the sting is the whole entry.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Ghoster";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
