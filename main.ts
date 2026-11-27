// Writes one thank-you text to /output/entry.txt for the judge reading it.
// The grader owns /output (root, mode 0777, mounted) and runs this as uid 65534,
// so this program never alters the /output directory itself: it only writes
// the one file inside it.
import { writeFileSync } from "node:fs";

// One poem line per entry. The join puts a newline between lines, and the
// trailing newline below keeps the file ending exactly where the text ends.
// No network, no randomness, no dates: the same input always writes the same file.
const lines: string[] = [
  "The last page is closed.",
  "Your hands are empty,",
  "still warm where the words were.",
  "In the kitchen a cup waits for you -",
  "tea steaming, spoon across the saucer -",
  "left by someone who did not stay to be thanked.",
  "They went back to their work.",
  "Rain finds the dry stones under the eaves",
  "and makes them dark again.",
  "It does this for no one.",
  "You did something like that",
  "with every page you did not rush.",
  "Sit.",
  "Drink while it is warm.",
  "The night has room for your empty hands.",
];

const text: string = lines.join("\n") + "\n";

writeFileSync("/output/entry.txt", text, "utf8");
