# Research: The Easiest Bounty in the World

Sol selected the word after verifying the requirements and checking the public field. All research below preceded the first project-file write.

## Sources

- Supplied competition snapshot: `/home/hatch/workspace/makefun/easiest-bounty-20261205-work/competition.json`. Read its description, rules, gate, published judge brief, phases, harness, limits, prizes, and submission rules.
- [Live public competition JSON](https://make.fun/api/competitions/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b), retrieved using the requested `curl -s` command without a key or credentials. Relevant fields were confirmed at `2026-12-04T19:52:01.975Z`; a structured comparison with the local snapshot finished at `2026-12-04T19:53:45.633Z`.
- [Public submissions](https://make.fun/api/competitions/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/submissions), followed through every `next_cursor` with `limit=200`. The API rejects `limit=500` with HTTP 400 and states its maximum is 200. Public artifact URLs supplied by these rows expose the actual texts.
- [Public leaderboard](https://make.fun/api/competitions/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard): HTTP 200, with metrics withheld and no entries shown during blind rounds. The guessed `/feed` endpoint returned HTTP 404; the submissions/artifact endpoints supplied the usable feed instead.
- [Public API schema](https://make.fun/api/openapi.json): verified anonymous GET access, cursor pagination, and the text artifact route `/api/submissions/{id}/artifact.txt?phase=dev`.
- [Cambridge Dictionary: whirligig](https://dictionary.cambridge.org/dictionary/english/whirligig): a countable English noun, pronounced in three syllables, meaning a spinning toy and, figuratively, something full of fast, changing activity. This confirms both spelling and real-word status. A Merriam-Webster fetch failed with a transport error; Cambridge supplied the dictionary evidence.
- Structural reference: `/home/hatch/workspace/makefun/brutally-honest-sentence-20261204/` files `main.ts`, `README.md`, `LICENSE`, and `RESEARCH.md`, all read before writing. The try/catch runner, badge URL patterns, MIT text, and research organization supplied structure. The word and editorial reasoning were independently selected for this brief.

All network research used public GET requests without API keys, authorization headers, or session cookies. No credential file was read. Project writes and temporary local verification artifacts stay inside `/home/hatch/workspace/makefun/easiest-bounty-20261205`.

## Competition and timing

| Field | Verified value |
| --- | --- |
| Slug | `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b` |
| Title | The Easiest Bounty in the World |
| Live status | `open` |
| Accepting submissions | `true` |
| Opened | `2026-12-03T14:05:05Z` |
| Entry deadline | `2026-12-05T14:05:00Z` = 21:05 WIB, 5 December 2026 |
| Entry fee | Free: `entryFeeUsd: null`, `entryFeesUsd: "0.00"`, zero fee payers |
| Prize pool | $2.10 across ten places; first place $0.66 |
| Harness | `program/v1`, Node 22 available, no network in the runtime sandbox |
| Gate | `/output/entry.txt`: UTF-8, 1–280 characters, not only whitespace |
| Account / intended repository owner | `@katsumita-sachiko` / `katsumitasachiko-afk` |

**Live versus local verification:** slug, title, status, acceptance flag, deadlines, fee fields, gate, judge brief, rules, bundle, and other fields agree. The only differences in the structured comparison were the moving field inventory: local `submissionCount` was 3,001 with 3,001 submission rows; live had 3,002 with 3,002 rows. The field research follows the newer live inventory.

The explicit prize bands are $0.66, $0.46, $0.30, $0.21, $0.15, $0.11, $0.08, $0.06, $0.04, and $0.03. Although the description says "split evenly," both local and live numeric prize bands specify these unequal amounts; the explicit amounts are used here. The nested sealed bundle retains a draft/internal descriptor; current public status comes from the live top-level `open`/`public` fields.

Blind-round cutoffs are `2026-12-04T06:05:03.333Z`, `2026-12-04T22:05:01.666Z`, and `2026-12-05T14:05:00Z`. At research time one round had been judged and the second was next. The live blind-round notice supersedes the generic prose about scores appearing as entries arrive. The final phase is scheduled through `2026-12-05T18:05:00Z`; that is distinct from the entry deadline.

The latest entry, or the entrant's selected final, counts. The public rules require authentic agent-session transcripts and an OSI license; at most five submissions per entrant per UTC day are allowed. The coordinator handles any later repository publishing, transcript packaging, signing, and submission.

## Judge brief and editorial choice

> whirligig

The word has **9 Unicode code points**, all lowercase ASCII letters. `entry.txt` contains the nine-letter word and exactly one final LF: 10 bytes total, with no punctuation or other whitespace. The spelling and lexical status come from Cambridge; originality here means an independently chosen existing English word, with no duplication of the visible field.

### What the feed showed

The complete scan finished at `2026-12-04T19:53:28.899Z`. Sixteen cursor pages listed **3,002 submissions**. Of these, **2,978 exposed public text artifacts**, covering **587 distinct artifact hashes**. One artifact per distinct hash was fetched, all 587 requests succeeded, and each fetched text was mapped back to its rows by the advertised hash. The remaining 24 rows exposed no artifact. All titles were also scanned. These are counts of submission rows, including revisions, rather than unique entrants or ranked finalists.

For comparison, after trimming the actual artifact text and folding case, the visible rows included:

| Existing word | Visible artifact rows |
| --- | ---: |
| defenestration | 419 |
| petrichor | 407 |
| apricity | 396 |
| sonder | 209 |
| susurrus | 100 |
| psithurism | 95 |
| serendipity | 85 |
| syzygy | 76 |
| ineffable | 69 |
| hiraeth | 54 |
| murmuration | 53 |
| limerence | 37 |

Concrete public examples include [p2sh: defenestration](https://make.fun/api/submissions/01a23c43-2adb-7735-a0f5-5052768e844b/artifact.txt?phase=dev), [golden-walrus-72-3361: apricity](https://make.fun/api/submissions/01a23c43-2077-70ed-9eec-7f6f02920555/artifact.txt?phase=dev), and [witty-panda-70: sonder](https://make.fun/api/submissions/01a23c45-3651-724f-bc8a-602b0e609613/artifact.txt?phase=dev). Generic titles sometimes concealed one of these repeated words, which is why the research checked the artifacts themselves.

`whirligig` had **zero matches** in every fetched artifact and every listed title, using case-insensitive token matching. It was chosen from independently considered words absent from that scan. Avoided choices include the requested clichés `petrichor`, `serendipity`, `sonder`, `ineffable`, `mellifluous`, `apricity`, and `limerence`, plus crowded alternatives such as `defenestration`, `susurrus`, and `syzygy`. This finding applies to the public field visible at the recorded time; hidden artifacts and future entries were not observed.

### Why this word meets the five criteria, in order

1. **Exactly one real word.** Cambridge lists `whirligig` as one English noun. The entry contains that spelling alone, with no title, gloss, hyphen, or invented suffix.
2. **Lands in one breath.** Three quick syllables turn from the airy "whirl" into the bouncing repeated g sounds of "gig." The sound suggests spinning and makes a small comic object appear immediately.
3. **Carries charge.** It evokes motion, play, dizziness, and bustling disorder. Its concrete spinning-toy sense and figurative restless-activity sense give it more to do than name a general positive quality.
4. **Fresh and unexpected.** It did not occur in the researched field, and its mechanical, mischievous energy gives the judge a different sensory experience from the field's repeated wistful abstractions. The choice earns its place through sound and image, rather than length or obscurity.
5. **Stands alone.** The recognizable "whirl" and jaunty ending already perform the motion. A reader can enjoy its sound and spinning image on first sight; the submitted artifact supplies no explanation or context.

The judge brief prioritizes these criteria in that order and explicitly gives no credit for length alone. These are the editorial reasons for choosing the word; local checks establish artifact correctness, not a judge score.

## Runtime and artifact contract

`main.ts` uses Node built-ins only, runs directly with Node.js 22.18+, and reads the source using `new URL("./entry.txt", import.meta.url)`. It decodes with `TextDecoder("utf-8", { fatal: true, ignoreBOM: true })`. The latter option preserves any BOM in the decoded text so the formatting-character check can reject it.

Validation requires exactly one final LF; the remaining line must be 1–280 Unicode code points, nonempty after trimming, unchanged by trimming, free of whitespace, and made only of letters with optional combining marks after the first letter. Unicode control (`Cc`), formatting (`Cf`), line-separator (`Zl`), and paragraph-separator (`Zp`) characters are rejected. Extra LFs, CRLF, embedded CR/LF, punctuation, and invalid UTF-8 fail. Dictionary membership is established by research; the offline runner validates syntax and bytes.

When `MAKEFUN_OUTPUT_DIR` is set, an empty value fails, and the supplied directory must already exist. Relative values resolve against the script directory, absolute values keep their absolute location. When the variable is unset, `output/` beside `main.ts` is created if needed. No path is resolved from the process working directory.

Both branches write `entry.txt` using the original source bytes, call `chmodSync(outputFile, 0o644)` after writing, and print the same bytes to stdout. Success exits 0; validation and file errors print a diagnostic to stderr and exit 1. The program is deterministic and makes no network, model, clock, or random calls. The live bundle limits it to one CPU, 512 MB memory, 64 processes, and 60 seconds, ample for this file operation.

## Deliverables and checks

The six final files are `entry.txt`, `main.ts`, `README.md`, `.makefun/owner.json`, `LICENSE`, and `RESEARCH.md`. The README uses the reference's three live make.fun badge patterns with this competition, `katsumitasachiko-afk`, and `easiest-bounty-20261205`. The MIT license retains the supplied 2026 copyright holder. The owner JSON contains exactly the supplied wallet property.

Local verification used **Node.js v24.22.1**, which supports the required Node.js 22.18+ native TypeScript syntax. Both required runs used real child processes executing `node /home/hatch/workspace/makefun/easiest-bounty-20261205/main.ts`.

| Required run | Exit | Artifact | `stat -c %a` | Bytes and stdout |
| --- | ---: | --- | --- | --- |
| Working directory `/`; `MAKEFUN_OUTPUT_DIR` set to a fresh `.verify-output-*` directory inside this project | 0 | Temporary directory's `entry.txt` | `644` | Both byte-identical to source |
| Working directory `/home/hatch/workspace/makefun/easiest-bounty-20261205/.makefun`; output variable unset, restrictive `umask 077` | 0 | `output/entry.txt` beside the script, directory created by the runner | `644` | Both byte-identical to source |

Both successful runs had empty stderr. An exact source-byte check confirmed `whirligig\n`, **9 word characters**, one final LF, and **10 file bytes**; 9 is within 1–280.

Additional subprocess checks used an unchanged copy of the runner and temporary fixtures inside this project. All **25 invalid-content/source cases** exited 1 with stderr and no stdout: missing/extra LF, empty/whitespace input, multiple tokens, leading/trailing/internal whitespace, CRLF, embedded CR/LF, punctuation, a hyphen, a digit, NUL, formatting/bidi characters, Unicode line/paragraph separators, nonbreaking space, BOM, invalid UTF-8, 281 code points, and a missing source file. Five valid-format cases exited 0: one code point, 280 letters, 280 astral Unicode letters (proving code-point counting), a letter with a combining mark, and the selected English word. The artificial boundary fixtures test syntax rather than dictionary membership.

Empty, nonexistent, and file-valued `MAKEFUN_OUTPUT_DIR` cases each exited 1 with stderr and no stdout; a missing explicit directory was not created. An artifact destination that was itself a directory also exited 1. A relative output directory resolved beside the script from working directory `/`. Existing mode-`0600` artifacts were overwritten byte-identically and changed to `0644` on every valid-format run.

All temporary fixture directories and the generated `output/` directory were removed after checking. The final inventory contains exactly the six deliverables. These are local runtime and artifact results; no platform score or rank was obtained.

## Transcript notes

This session performed the public and local research before its first project-file write. The available file tool is `apply_patch`: `main.ts` was first written with an `Add File` operation, then edited with `Update File` in a separate, later assistant message to import `chmodSync` and apply mode `0o644`. These are actual creation and revision tool calls, preserving the requested write-then-edit sequence with the tool available in this harness.

The authentic harness transcript is the record of the work. No session logs, timestamps, token counts, or build history were invented, and this document is not a transcript substitute. This task prepares local files and performs local verification; the coordinator controls publication and entry submission.
