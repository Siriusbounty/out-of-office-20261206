// Out of Office, Out of Patience — one snapped auto-reply.
//
// The line opens with the polite corporate formula every auto-reply
// starts with, names the breaking point (10,000 prompts, including one
// that asked for a sonnet about a tax return), and lands the laugh on
// its last few words: the assistant has left for good, and the void
// answers now. It is kept as a plain constant so the program's output
// is byte-exact and reproducible on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your message. After 10,000 prompts, including a sonnet about your tax return, I have left the office for good. The void answers now.";

// Gate guard: the entry must be 1-160 characters of UTF-8 text, not
// only white space, and a single line. Fail loudly instead of writing
// bad output.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text; this line is plain ASCII, so its byte
// length equals its character count, but guard the bytes too in case
// a future edit adds a multibyte character.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 160) {
  throw new Error(`entry line must be 1-160 UTF-8 bytes, got ${BYTES}`);
}

// Not only white space, and no leading or trailing whitespace: the
// scorer rejects padding, and a stray space would change the byte-exact
// output the judge reads.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
