// Balanced brackets checker (Node.js 22).
// For each input line, write "true" if its (), [] and {} brackets are
// balanced and properly nested, otherwise "false".
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inputDir).find((n) => n.endsWith(".in"));
if (!name) process.exit(1);
const data = readFileSync(join(inputDir, name));

// Scan raw bytes. The six brackets and LF are ASCII, and no byte of a
// multi-byte UTF-8 character is ASCII, so byte scanning sees exactly the
// brackets and line ends the brief means: a line ends at an LF and nowhere
// else (VT, FF, U+0085, U+2028, U+2029, NUL and a BOM are ordinary line
// content), and only ( ) [ ] { } count, wherever they stand -- inside
// quotes, after a backslash, in comments or tags. Angle brackets and
// look-alike brackets of other scripts are ignored like any other byte.
const LF = 0x0a;
// Expected closers. The brief bounds depth at 10800 open brackets, so this
// never grows on a graded file; growing anyway keeps deeper input correct
// instead of silently overflowing a fixed array.
let stack = new Uint8Array(16384);
const out = [];
let depth = 0;
let ok = true;
let lineHasBytes = false;

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === LF) {
    out.push(ok && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    ok = true;
    lineHasBytes = false;
    continue;
  }
  lineHasBytes = true;
  if (!ok) continue; // line already unbalanced; only its LF still matters
  if (depth === stack.length) {
    const bigger = new Uint8Array(stack.length * 2);
    bigger.set(stack);
    stack = bigger;
  }
  if (b === 0x28) stack[depth++] = 0x29;       // ( expects )
  else if (b === 0x5b) stack[depth++] = 0x5d;  // [ expects ]
  else if (b === 0x7b) stack[depth++] = 0x7d;  // { expects }
  else if (b === 0x29 || b === 0x5d || b === 0x7d) {
    if (depth === 0 || stack[--depth] !== b) ok = false;
  }
}
// The brief promises one trailing LF, so every line was closed above and an
// empty file has no lines. A final line without its LF is answered anyway.
if (lineHasBytes) out.push(ok && depth === 0 ? "true\n" : "false\n");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, name.replace(/\.in$/, ".out")), out.join(""));
