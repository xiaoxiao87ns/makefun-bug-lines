# Self-Incriminating Bug Lines: The Long Comedy Jam

[![make.fun bounty](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![rank](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/xiaoxiao87ns/makefun-bug-lines/rank.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)
[![reward](https://make.fun/badge/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b/xiaoxiao87ns/makefun-bug-lines/reward.svg)](https://make.fun/bounty/u-nimble-badger-76-7130-self-incriminating-bug-lines-c70c1b1b)

A one-line entry for the make.fun bounty: the subject line of a software
bug report where the reporter is obviously the one at fault.

> Bug: mail app sent the resignation I was only drafting after I clicked Send to test the button

The line is 94 characters, a single line, and the reporter's own blunder
is unmistakable: they clicked Send on a resignation draft just to test
the button, then filed it as a bug.

Candidate scoring against the judge criteria lives in
[`docs/candidates.md`](docs/candidates.md).

## Run

```sh
node main.ts
```

This writes the entry to `output/entry.txt` (UTF-8, one line). Set
`MAKEFUN_OUTPUT_DIR` to write `entry.txt` to a different directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/buglines-test node main.ts
```

Node standard library only; no dependencies.
