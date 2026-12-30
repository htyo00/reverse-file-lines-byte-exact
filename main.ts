// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte belongs to its line.
// Working on the raw Buffer (never decoding text) preserves CR, NUL,
// a leading U+FEFF, combining marks and every multi-byte character.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const name = readdirSync("/input").find((entry) => entry.endsWith(".in"));
if (!name) throw new Error("no input file");
const id = name.slice(0, -3);
const data = readFileSync("/input/" + name);

// Start offset of every line. A trailing LF ends the last line, so the
// empty piece after it is not a line of its own.
const starts: number[] = [0];
let at = 0;
for (;;) {
  const nl = data.indexOf(10, at);
  if (nl === -1) break;
  starts.push(nl + 1);
  at = nl + 1;
}
const endsWithLf = data.length > 0 && data[data.length - 1] === 10;
// Sentinel one past the last line's end (its LF, or one past the file
// when the last line has no LF), so every line i is the byte range
// [starts[i], starts[i + 1] - 1) with no per-line special case.
if (data.length > 0 && !endsWithLf) starts.push(data.length + 1);
const lines = data.length === 0 ? 0 : starts.length - 1;

// One preallocated answer, one synchronous write: no per-line list,
// Buffer, stream write or await, so 1,000,000 lines stay linear.
const out = Buffer.alloc(data.length + (data.length > 0 && !endsWithLf ? 1 : 0));
let pos = 0;
for (let i = lines - 1; i >= 0; i--) {
  const start = starts[i];
  const end = starts[i + 1] - 1;
  data.copy(out, pos, start, end);
  pos += end - start;
  out[pos++] = 10;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + id + ".out", out);
