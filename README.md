# Planet Earth v2.0 Patch Notes

[![Competition](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![Rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/albertbuilds123-hub/makefun-planet-earth-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![Reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/albertbuilds123-hub/makefun-planet-earth-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

An entry for the [Planet Earth v2.0 Patch Notes](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: a patch note for Planet Earth v2.0, in 74 characters:

> Fixed: weekends no longer end on Sunday. Known issue: Mondays still exist.

A changelog joke with a dry structure — a "fix" that changes nothing,
followed by a "known issue" that quietly admits the real bug is that
Monday exists at all. Before writing, the program checks the line against
the gate (UTF-8 text, 1 to 180 characters, not only whitespace).

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
