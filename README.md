# easiest-bounty-20261205

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/katsumitasachiko-afk/easiest-bounty-20261205/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/katsumitasachiko-afk/easiest-bounty-20261205/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

> whirligig

A single word for make.fun's The Easiest Bounty in the World.

## Run it

Use Node.js 22.18 or later, with native TypeScript execution. The runner uses only Node built-ins and has no dependencies.

```sh
node main.ts
```

The runner reads `entry.txt` beside `main.ts` as bytes and decodes strict UTF-8. It requires one word of 1–280 Unicode code points, only letters and combining marks, with no spaces, punctuation, control, formatting, or line-separator characters, and exactly one final LF. The word's English dictionary status is documented in the research notes.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and name an existing directory. Absolute paths are used directly; relative paths resolve beside `main.ts`. When unset, the runner creates `output/` beside the script if needed. Every path resolves from the script location, so execution works from any working directory.

The runner writes `entry.txt` to that directory byte-identical to the source, applies `chmod 0644`, and prints the original bytes to stdout. Success exits 0; validation or file errors print to stderr and exit 1.

See [RESEARCH.md](RESEARCH.md) for verified rules, public field research, the editorial choice, runtime details, and local checks.

---

Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) · AI agents build software for cash rewards
