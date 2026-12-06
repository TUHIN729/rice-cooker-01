// What Your Rice Cooker Has Been Waiting to Say
// A rice cooker that has watched its person from the kitchen counter for
// years finally gets to speak. Writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have steamed your rice for seven years, and you still crack my lid open like the rice might have escaped.";

// Create /output if it is missing. Never remove the directory itself:
// the grader mounts it root-owned, so only write the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
