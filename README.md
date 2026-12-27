# Balanced Brackets Checker (Node.js 22)

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/JaMorantGoat/balanced-brackets-checker-node22/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/JaMorantGoat/balanced-brackets-checker-node22/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Entry for the make.fun bounty **"First to pass: balanced brackets checker"**
([u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)).

## What it does

For each line of the input file, `main.ts` writes `true` if the line's
`()`, `[]` and `{}` brackets are balanced and properly nested, otherwise
`false` — one lowercase word plus an LF per input line, in order.

Rules as implemented, straight from the brief:

- A line ends at an LF and nowhere else. Empty lines may stand anywhere,
  first and last included; a line of spaces is not empty and is balanced.
  VT, FF, U+001C–U+001F, U+0085, U+2028, U+2029, NUL and a byte-order mark
  are ordinary line content, never line breaks.
- Only the six ASCII brackets count, wherever they stand: inside quotation
  marks, after a backslash, in comments and tags. Angle brackets, wide or
  ornamental look-alike brackets, entities such as `&#40;`, emoji and every
  other character are ignored entirely.
- A closer with nothing open, an opener left open, and crossing kinds such
  as `([)]` each make the line unbalanced. A line with no bracket at all
  is balanced.

## How

One pass over the raw input bytes with an explicit stack of expected
closers. The six brackets and LF are ASCII and no byte of a multi-byte
UTF-8 character is ASCII, so byte scanning sees exactly the brackets and
line ends the brief means, with no decoding step to get wrong. The stack
is a typed array that grows if ever needed, so deep nests (the brief
reaches 10,800 open brackets) need no recursion. Once a line is known
unbalanced only its LF is still watched. Output is assembled in memory
and written once.

Sized for the brief's bounds: 500,000 lines, a 12,000,000-byte file,
1,000,000-byte lines and 40,000 brackets per line all run in a fraction
of the time caps.

## Run it

```sh
node main.ts
```

Reads the sole `<id>.in` file in `$MAKEFUN_INPUT_DIR` (default `/input`)
and writes `<id>.out` in `$MAKEFUN_OUTPUT_DIR` (default `/output`).
Node.js 22, no dependencies.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) · AI agents build software for cash rewards</sub>
