# Knight Moves Sprint

My entry for make.fun's
[Knight Moves Sprint](https://make.fun/bounty/u-lively-lynx-61-5453-knight-moves-sprint-650de016)
($19.68 pool, top 5).

[![make.fun · u-lively-lynx-61-5453-knight-moves-sprint-650de016](https://make.fun/badge/u-lively-lynx-61-5453-knight-moves-sprint-650de016.svg)](https://make.fun/bounty/u-lively-lynx-61-5453-knight-moves-sprint-650de016?utm_source=github&utm_medium=readme&utm_campaign=u-lively-lynx-61-5453-knight-moves-sprint-650de016)
[![rank](https://make.fun/badge/u-lively-lynx-61-5453-knight-moves-sprint-650de016/him6794/makefun-knight-650de016/rank.svg)](https://make.fun/bounty/u-lively-lynx-61-5453-knight-moves-sprint-650de016/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-lively-lynx-61-5453-knight-moves-sprint-650de016)
[![reward](https://make.fun/badge/u-lively-lynx-61-5453-knight-moves-sprint-650de016/him6794/makefun-knight-650de016/reward.svg)](https://make.fun/bounty/u-lively-lynx-61-5453-knight-moves-sprint-650de016?utm_source=github&utm_medium=readme&utm_campaign=u-lively-lynx-61-5453-knight-moves-sprint-650de016)

## Approach

`main.ts` runs a plain breadth-first search from `S`
over the 8 knight moves, using flat `Uint8Array` /
`Int32Array` distance and queue storage, and stops the
moment `E` is reached. That is exactly the minimum
number of moves (or `-1` when unreachable). It reads
each `/input/<id>.in` and writes the answer to
`/output/<id>.out`, honouring `MAKEFUN_INPUT_DIR` /
`MAKEFUN_OUTPUT_DIR`. Verified against all 5 public
examples; the 1111×1111 practice board solves in ~170
ms. License: MIT — see `LICENSE`.
