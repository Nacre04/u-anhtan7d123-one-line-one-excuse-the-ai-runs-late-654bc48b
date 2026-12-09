# One Line, One Excuse: The AI Runs Late

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Nacre04/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Nacre04/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the [make.fun bounty "One Line, One Excuse: The AI Runs Late"](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b) — the funniest single-line excuse an AI assistant can give for being late to work.

## The excuse

> Sorry I'm late — I asked myself for directions and hallucinated a shortcut through 2019.

88 characters. The joke lands because it turns the AI's most famous failure mode — confidently inventing things — into a very human excuse: asking yourself for directions and ending up lost in time. It sounds exactly like an assistant talking its way out of lateness, and the "shortcut through 2019" is an angle nobody has heard before.

## What the program does

`main.ts` (Node 22, standard library only) writes the line exactly, with no trailing newline, to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Before writing, it runs the same checks the sealed scorer applies: the text is 1–140 characters, not only whitespace, a single line, clean UTF-8, and ends with sentence punctuation. After writing, it reads the file back and refuses to continue unless the bytes match the line exactly.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks, verifies by reading back)
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — entry ownership record
