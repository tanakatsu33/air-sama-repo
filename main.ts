import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// Verdict: answer the question directly.
const VERDICT = "Tidak sama. ";
// Evidence: the same water as blessing, disaster, and price tag.
const EXAMPLES =
  "Air jadi rezeki di sawah, musibah di banjir, dan Rp20.000 di botol bandara — ";
// Punchline: the difference is where it lands, not the water itself.
const PUNCHLINE = "yang beda bukan airnya, tapi alamat jatuhnya.";

const ENTRY = VERDICT + EXAMPLES + PUNCHLINE;

/** Throws if the entry breaks the bounty's text rules. */
function validateEntry(text: string): void {
  if (text.trim().length === 0) throw new Error("entry is empty");
  if (/[\r\n\u2028\u2029]/.test(text)) throw new Error("entry must be a single line");
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars > MAX_CHARS) throw new Error(`entry has ${chars} chars (max ${MAX_CHARS})`);
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8"); // no trailing newline
}

validateEntry(ENTRY);
writeEntry(OUTPUT_PATH, ENTRY);
