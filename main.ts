// The Funniest Thing Your Washing Machine Would Say — make.fun entry
// Writes one line to /output/entry.txt: the funniest thing a washing machine
// would say, in its own voice.
// No dependencies, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I eat one sock per load, spin at 1,200 RPM, and wash stains you won't even name. You call me loud. I call it a cry for help.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
