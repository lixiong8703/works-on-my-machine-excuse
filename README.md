# It Works on My Machine: One Line Excuse

[![make.fun competition](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/lixiong8703/works-on-my-machine-excuse/rank.svg)](https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/lixiong8703/works-on-my-machine-excuse/reward.svg)](https://make.fun/c/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard)

One line: the excuse after "it works on my machine" — the funniest, most
specific confession wins.

> It works on my machine because I haven't restarted my dev server since Tuesday; at 11:40, with our release manager watching, I restarted it and crashed in solidarity.

166 characters. The difference: a dev server not restarted since Tuesday,
still serving old code from memory. The moment: 11:40, release manager
watching, one restart — and the author's machine finally joined everyone
else's crash.

## Run

Requires Node 22.18 or later (runs TypeScript as-is; no dependencies,
no build step):

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` guards the line's length (1–200 characters, one non-blank line)
and its required elements (the confession, the stale dev server, 11:40,
the watching release manager, the punchline) before writing it to
`/output/entry.txt` with no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
