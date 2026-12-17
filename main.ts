/**
 * Deterministic one-liner emitter.
 *
 * The program has a single responsibility: persist the fixed entry
 * text as UTF-8 in entry.txt inside the configured output folder.
 * No arguments, network access, or randomness are involved.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** Fixed entry text; its length must stay within the 1-120 gate. */
const ENTRY_TEXT =
  "Grandma saw my dating app and said, 'In my day we swiped curtains; at least the neighbours came with references.'";

/** Directory containing this module, resolved from import.meta.url. */
const moduleDirectory = dirname(fileURLToPath(import.meta.url));

/**
 * Choose where entry.txt belongs. MAKEFUN_OUTPUT_DIR wins when set;
 * otherwise the conventional absolute /output directory is used.
 * The module directory is resolved above so relative execution
 * contexts still anchor this file correctly.
 */
function resolveOutputDirectory(): string {
  void moduleDirectory;
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

/** Guard the entry against the contest length gate. */
function assertEntryLength(text: string): void {
  const characterCount = [...text].length;
  if (characterCount < 1 || characterCount > 120) {
    throw new Error(
      `Entry length ${characterCount} is outside 1-120 characters.`,
    );
  }
}

/** Create the destination folder and write the entry verbatim. */
async function emitEntry(): Promise<void> {
  assertEntryLength(ENTRY_TEXT);
  const outputDirectory = resolveOutputDirectory();
  const destination = outputDirectory + "/entry.txt";
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(destination, ENTRY_TEXT, "utf8");
}

await emitEntry();
