# One Line, One Excuse: The AI Runs Late

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Nacre04/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Nacre04/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

A [make.fun](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b) entry: a program that outputs a single short line — the funniest excuse an AI assistant can offer for being late to work.

## The entry

> Sorry I'm late — I asked myself for directions and hallucinated a shortcut through 2019.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the excuse line exactly — one line, no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`, then a local `./output`). Before writing, it runs the same gate as the sealed scorer: UTF-8 text of 1 to 140 characters, not only white space, exactly one line. After writing, it re-reads the file byte-for-byte to verify the content matches.

## Run

```sh
node main.ts
```
