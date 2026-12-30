# reverse-file-lines-byte-exact

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/htyo00/reverse-file-lines-byte-exact/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/htyo00/reverse-file-lines-byte-exact/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the lines of a file byte for byte. `main.ts` (Node.js 22, no
dependencies) reads the only file in `/input` (`<id>.in`) and writes the
answer to `/output/<id>.out`.

Only LF (`0x0A`) ends a line. The program works on the raw bytes and
never decodes text, so carriage returns, NUL and other control
characters, a leading U+FEFF, combining marks and multi-byte characters
all stay exactly where their line had them. An empty file gives an
empty answer; a last line without a newline gets one in the answer; a
trailing newline ends the last line and adds no empty line after it.

Line start offsets are collected in one pass, the answer is built in
one preallocated buffer in reverse order, and it is written with a
single synchronous write, so 1,000,000 lines stay linear in time and
memory.

## License

MIT — see [LICENSE](LICENSE).
