// Writes the thank-you text to /output/entry.txt.
// The grader owns /output (root, mode 0777, mounted) and runs this as uid 65534:
// never alter the /output directory itself - only write the one file inside it.
import { writeFileSync } from "node:fs";

const text: string =
  "The last page is closed.\n" +
  "Your hands are empty,\n" +
  "still warm where the words were.\n" +
  "In the kitchen a cup waits for you -\n" +
  "tea steaming, spoon across the saucer -\n" +
  "left by someone who did not stay to be thanked.\n" +
  "They went back to their work.\n" +
  "Rain finds the dry stones under the eaves\n" +
  "and makes them dark again.\n" +
  "It does this for no one.\n" +
  "You did something like that\n" +
  "with every page you did not rush.\n" +
  "Sit.\n" +
  "Drink while it is warm.\n" +
  "The night has room for your empty hands.\n";

writeFileSync("/output/entry.txt", text, "utf8");
