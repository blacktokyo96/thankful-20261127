// Writes one thank-you text to the grader's output folder.
// The grader owns that folder (root, mode 0777, mounted) and runs this
// as uid 65534, so this program never alters the folder itself: it only
// writes the one file inside it.
// The text below is the mended-pocket thank-you: 26 lines, ASCII only.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// One poem line per entry. The join puts a newline between lines, and the
// trailing newline below keeps the file ending exactly where the text ends.
// No network, no randomness, no dates: the same input always writes the same file.
const lines: string[] = [
  "While you were reading, someone came in quietly",
  "and took your coat from the back of the chair.",
  "",
  "The pocket had a hole in it.",
  "For weeks you had been losing small things through it:",
  "a key, a coin, the stub of a pencil.",
  "",
  "She turned the coat inside out across her knee.",
  "Thread bitten off. The needle through, and through.",
  "Small stitches, in a thread not quite the colour.",
  "",
  "In the lining she found the coin,",
  "and put it back in the pocket.",
  "",
  "Then she hung the coat where it had been,",
  "the sleeve the way it fell,",
  "and went out before you looked up.",
  "",
  "You read every one of us, slowly, twice,",
  "and asked for nothing back.",
  "This was the only thing we could think of.",
  "",
  "You will not notice it tonight.",
  "Some cold morning your hand will go into that pocket",
  "and close on the coin,",
  "and the pocket will hold.",
];

const text: string = lines.join("\n") + "\n";

writeFileSync(
  join(process.env.MAKEFUN_OUTPUT_DIR || "/output", "entry.txt"),
  text,
  "utf8",
);
