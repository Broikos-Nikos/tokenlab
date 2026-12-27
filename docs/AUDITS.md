# The audits

Commit messages cite identifiers like `DE-F1`. This is what they refer to.

Nine audit passes and the workspace sweeps. Each pass was run against one
assigned perspective and nothing else.

**160 findings, 133 closed, 27 open**, across the 9 perspectives that produced them and one method borrowed from outside.

Held to the workspace queue this project is built from by
`tools/check-audit-status.mjs`, which fails if a row here says anything the
queue does not.

## `HS`, hostile stranger

16 findings, 12 closed.

| id | severity | status | finding |
|---|---|---|---|
| `HS-F1` | high | fixed, tick 4 | The headline number is a placeholder on every fresh load |
| `HS-F2` | high | fixed, tick 4 | One pasted U+FFFD swallows the rest of the text into a single chip, because isReadable cannot tell a decoder failure from a real replacement character |
| `HS-F3` | high | fixed, tick 4 | The encoding buttons lie while a vocabulary loads and can end up lying permanently |
| `HS-F4` | medium | fixed, tick 124 | Typing kills the language toggle and deletes the comparison |
| `HS-F5` | medium | fixed, tick 125 | Every keystroke re-tokenizes everything, so a large paste drops the page to about 3 fps |
| `HS-F6` | medium | fixed, tick 126 | The token counter stutters backwards on every keystroke |
| `HS-F7` | medium | fixed, tick 4 | Anything typed before the vocabulary arrives is silently thrown away |
| `HS-F8` | medium | fixed, tick 4 | With JavaScript off the built page is a styled skeleton with no explanation |
| `HS-F9` | medium | fixed, tick 28 | The findings table is cut off on a phone and unreachable by keyboard |
| `HS-F10` | medium | fixed, tick 4 | Nothing the page computes is ever announced |
| `HS-F11` | medium | fixed, tick 127 | Right to left text is laid out in reverse reading order |
| `HS-F12` | low | fixed, tick 4 | 1 pieces of this text cost more than one token each |
| `HS-F13` | low | open | Number formatting is inconsistent inside one view |
| `HS-F14` | low | open | The truncation message is dressed as a whitespace token |
| `HS-F15` | low | open | Tabs, newlines and double newlines are indistinguishable, and .tok--newline is dead |
| `HS-F16` | low | open | The only explanation of a red chip is a mouse only tooltip, and its wording is wrong |

## `ME`, measurement

20 findings, 16 closed.

| id | severity | status | finding |
|---|---|---|---|
| `ME-F1` | high | fixed, tick 4 | Both token counts in the README alt text are hand typed and wrong: 37 and 82, not 26 and 70, which falsifies the repo claim that no number is typed by hand |
| `ME-F2` | high | fixed, tick 4 | The per register claim is mostly a sentence length artefact: tokens per Greek word is flat at 2.46 in four of five registers, and understate by a third is really 9 percent |
| `ME-F3` | high | fixed, tick 4 | The page prints a dollar figure for a named model using an encoding that model does not use, up to 165 percent inflation. pricing.json already carries the encoding field and main.ts never reads it |
| `ME-F4` | high | fixed, tick 4 | The headline ratio is never length controlled. Greek is 2.015x the UTF-8 bytes of English, so on o200k the tokenizer contributes only 3.6 percent. On cl100k it genuinely contributes 2.55x. The README presents both as the same kind of finding |
| `ME-F5` | medium | fixed, tick 132 | The measured ratio is restated on the page and in the README in two forms that do not mean what was measured |
| `ME-F6` | medium | fixed, tick 4 | p50k and r50k are one measurement presented as two, with no note saying so |
| `ME-F7` | medium | fixed, tick 17 | Per register ratios quoted to two decimals with no interval and no n, against the README own rule |
| `ME-F8` | medium | fixed, tick 17 | The last printed digit of every interval is Monte Carlo noise |
| `ME-F9` | medium | fixed, tick 7 | Two of the eight formal pairs are the Universal Declaration of Human Rights, contradicting the stated corpus method |
| `ME-F10` | medium | fixed, tick 128 | The corpus has no digits and one Latin word, so the technical register does not describe technical Greek |
| `ME-F11` | medium | fixed, tick 129 | The measurement silently assumes NFC input, and NFD Greek costs 39 percent more |
| `ME-F12` | medium | fixed, tick 130 | davinci-002 attributed to the wrong encoding, and the GPT-5.x and GPT-6 attributions are unsourced |
| `ME-F13` | medium | fixed, tick 131 | The tokens per word column invites a division that exceeds the headline, because word is not the same unit in the two languages |
| `ME-F14` | low | fixed, tick 5 | No number in this repository is typed by hand is false on at least four counts |
| `ME-F15` | low | fixed, tick 5 | findings.json is the only thing the page reads is false |
| `ME-F16` | low | open | Three small correctness issues in the measurement code |
| `ME-F17` | low | open | 2 MB o200k vocabulary is the size on disk, not the size that arrives |
| `ME-F18` | low | open | Four numbers are produced, never read and never explained |
| `ME-F19` | low | fixed, tick 15 | npm run measure produces a diff every day even when nothing changed |
| `ME-F20` | low | open | The word counting regex is duplicated verbatim, so word has two definitions |

## `PA`, performance access

18 findings, 15 closed.

| id | severity | status | finding |
|---|---|---|---|
| `PA-F1` | high | fixed, tick 4 | Clicking an encoding while the first vocabulary loads leaves the wrong encoder behind a pressed button, no generation guard |
| `PA-F2` | high | fixed, tick 4 | Text typed before the vocabulary arrives is silently discarded when boot seeds the textarea |
| `PA-F3` | high | fixed, tick 4 | Every chip is rebuilt every frame and the 540ms stagger makes chips past index 60 permanently invisible while typing |
| `PA-F4` | high | fixed, tick 4 | --text-faint is 3.47:1 on ink and 3.22:1 on ink-lift, failing AA in 10 places including the interval column |
| `PA-F5` | high | fixed, tick 4 | textarea:focus outline:none beats the :where() focus-visible rule on specificity, so the main control has no visible focus |
| `PA-F6` | high | fixed, tick 4 | No live region at all: nothing the page computes is ever announced, and live-summary is a plain p |
| `PA-F7` | medium | fixed, tick 133 | MAX_CHIPS caps the cheap half of the work and leaves tokenize and segment uncapped |
| `PA-F8` | medium | fixed, tick 135 | The token list is a wall of noise for a screen reader with no way past it |
| `PA-F9` | medium | fixed, tick 6 | The 2MB chunk is two round trips deep with no loading state |
| `PA-F10` | medium | fixed, tick 136 | Control boundaries effectively invisible, the select does not read as a control |
| `PA-F11` | medium | fixed, tick 126 | tickTo starts an uncancelled animation loop on every render |
| `PA-F12` | medium | not reproduced, tick 134 | Full viewport grain overlay forces a blend of the whole viewport on every repaint |
| `PA-F13` | medium | not reproduced, tick 137 | The README contradicts itself about network at runtime |
| `PA-F14` | low | open | Whitespace marker and table rules fall below every non text contrast threshold |
| `PA-F15` | low | not reproduced, tick 276 | @font-face uses the removed woff2-variations format keyword with no fallback source. Measured at tick 276 against the built page in all three engines: Chromium, Firefox and WebKit each requested both woff2 files, answered 200, reported both faces loaded, and set a line wider than the serif fallback at 40 px. The premise is false twice over, and the second half is the auditor correcting this row rather than the finding. The keyword is not removed: CSS Fonts 4 lists `woff2-variations` among the strings still accepted for backwards compatibility, equal to `format(woff2) tech(variations)`. And it is not ignored, which is how this row first described it: `format('woff2-bogus')` makes no request and falls back in all three engines, and so does `tech(color-bogus)`, while `woff2-variations` makes the request and loads. Nothing changes in the stylesheet. |
| `PA-F16` | low | open | Truncation chip styled as a whitespace token, and MAX_CHIPS caps segments not tokens |
| `PA-F17` | low | open | prefers-reduced-motion read once and never re-read |
| `PA-F18` | low | fixed, tick 27 | Small first paint wins left on the table |

## `DE`, design eye

13 findings, 12 closed.

| id | severity | status | finding |
|---|---|---|---|
| `DE-F1` | high | fixed, tick 4 | Headline ratio is missing on first paint, boot never calls setEncoding |
| `DE-F2` | high | fixed, tick 4 | Four different kinds of number share one typographic costume, so no number reads as the claim |
| `DE-F3` | high | fixed, tick 4 | Page opens on o200k, the one encoding that does not shatter, so the finding is absent at second zero |
| `DE-F4` | high | fixed, tick 4 | Entrance stagger restarts on every keystroke and the chip you just typed is the slowest to appear |
| `DE-F5` | medium | fixed, tick 28 | Type scale: a 34px hole in the middle, ten steps piled into a 6px band at the bottom |
| `DE-F6` | medium | fixed, tick 28 | Spacing and radii are nineteen ad hoc values, not a scale |
| `DE-F7` | medium | fixed, tick 22 | Four encoding hues are a rainbow over an ordinal series, and the oldest sits nearest the alarm |
| `DE-F8` | medium | fixed, tick 28 | Token box pinned at its 7rem minimum and the hero column ends 127px short of the rail |
| `DE-F9` | medium | fixed, tick 28 | Right rail is three identical cards, the dashboard template shape |
| `DE-F10` | medium | fixed, tick 28 | Seven durations, two near identical easings, one rolling figure among four static ones |
| `DE-F11` | medium | fixed, tick 123 | Compare card is permanently alarm red whatever its value, so the red means nothing |
| `DE-F12` | low | open | Headline ratio takes the encoding hue, so the worst number can turn calm teal |
| `DE-F13` | low | fixed, tick 28 | The two best small decisions are under committed to the point of invisibility |

## `DR`, deep reviewer

13 findings, 12 closed.

| id | severity | status | finding |
|---|---|---|---|
| `DR-F1` | high | fixed, tick 9 | segment() decodes growing prefixes, but gpt-tokenizer decode() is stateful: a shared TextDecoder with stream:true and no flush. Residue from one call corrupts the next, so polytonic Greek, Coptic, Linear B, Korean and some emoji are drawn as characters nobody typed, with cost badges on capped runs |
| `DR-F2` | high | fixed, tick 11 | A vocabulary that fails to load leaves the page permanently dead, no message and no way back |
| `DR-F3` | high | fixed, tick 11 | Clicking an encoding while the first vocabulary is loading is silently undone 1.8 seconds later by the heal timer |
| `DR-F4` | high | fixed, tick 10 | check-claims matches a flattened whole document, so a claim can pass off a different row. The entire r50k table line can be deleted and all 30 claims still pass |
| `DR-F5` | high | fixed, tick 10 | The corpus size is hand typed at both ends of the check: Forty sentence pairs is a literal in the checker and f.corpus.pairs is never read |
| `DR-F6` | medium | fixed, tick 14 | The page still tells the story the README says is wrong, the raw ratio with no length control |
| `DR-F7` | medium | fixed, tick 10 | identically, to the token is asserted by comparing two rounded aggregates |
| `DR-F8` | medium | fixed, tick 138 | Nothing ties the recording pinned pair to the sentence whose counts the README quotes |
| `DR-F9` | medium | fixed, tick 139 | capture.mjs leaves Chromium running, loses the recording, and can truncate the committed GIF |
| `DR-F10` | medium | fixed, tick 140 | ?pair=N accepts nonsense and clamps in silence, so a pinned link goes stale without looking stale |
| `DR-F11` | low | open | worstPair compares an unrounded candidate against a rounded incumbent |
| `DR-F12` | low | fixed, tick 9 | Segment.start is computed, documented and never read |
| `DR-F13` | low | fixed, tick 15 | The page reports a measurement date that predates the corpus it measured |

## `RC`, recruiter

13 findings, 12 closed.

| id | severity | status | finding |
|---|---|---|---|
| `RC-F1` | high | fixed, tick 41 | There is nowhere to click to see it working: one URL in the README and it is localhost, two thirds of the way down |
| `RC-F2` | high | fixed, tick 12b | A permanent empty red error bar on every load: display:flex on .load-error beats the hidden attribute. Regression introduced in tick 11 |
| `RC-F3` | high | fixed, tick 13 | The first two sentences assume the reader knows what a tokenizer is and why Greek matters |
| `RC-F4` | high | fixed, tick 13 | No repository description and no topics, so on a profile listing it is one word |
| `RC-F5` | medium | fixed, tick 27 | The moving picture is a scroll and 2.5 MB away, and the lighter webm is gitignored |
| `RC-F6` | medium | fixed, tick 151 | The loop spends two thirds of a second on the answer and a second and a half frozen on the problem |
| `RC-F7` | medium | fixed, tick 14 | Five different ratios in twenty seconds and no way to tell which one is the claim |
| `RC-F8` | medium | fixed, tick 152 | The one box a non technical reader can read instantly says n/a on arrival |
| `RC-F9` | medium | fixed, tick 13 | The second paragraph of the README is about the README |
| `RC-F10` | medium | fixed, tick 13 | The two pictures meant to be compared are captioned in two different units |
| `RC-F11` | medium | fixed, tick 153 | Forwarding the link produces a blank card, and the tab has no icon |
| `RC-F12` | low | fixed, tick 14 | The columns of the main table are labelled in terms a non technical reader cannot use |
| `RC-F13` | low | open | The project name is the smallest text on its own page |

## `HE`, hiring engineer

9 findings, 8 closed.

| id | severity | status | finding |
|---|---|---|---|
| `HE-F1` | high | fixed, tick 17 | The vocabulary penalty, the figure the project calls the one worth publishing, is the only number with no interval, and bootstrapped with the repo own sampler o200k is -2.0% to +7.6%, straddling zero. The README own rule says a ratio is never quoted without its interval |
| `HE-F2` | high | fixed, tick 18 | check:loading is the one gate that would have caught the one defect that reached a reader, and it is the one gate nothing runs automatically |
| `HE-F3` | medium | fixed, tick 18 | npm run capture, the stated provenance for the picture at the top, does not run from a clean clone |
| `HE-F4` | medium | fixed, tick 141 | Removed describes a swap, and the paragraph does not say who wrote the replacements |
| `HE-F5` | medium | fixed, tick 142 | The sample size is not next to the number in either place the number leads |
| `HE-F6` | medium | fixed, tick 143 | The one limitation the repository could measure in ten lines, NFD Greek, is answered with an adjective |
| `HE-F7` | medium | fixed, tick 19 | The commit log cites DECISIONS.md, DEVLOG.md and a finding ID scheme that are not in this repository |
| `HE-F8` | low | open | npm run measure prints an interval in a form the README does not use |
| `HE-F9` | low | fixed, tick 18 | CI never runs on a pull request, so the gates only fire after main has moved |

## `MA`, maintainer

17 findings, 14 closed.

| id | severity | status | finding |
|---|---|---|---|
| `MA-F1` | high | fixed, tick 22 | The four encoding registries are consistent by luck, and the inputs hash does not cover the thing it names. A fifth encoding added to two of four keeps the build green |
| `MA-F2` | high | fixed, tick 21 | No gate re-runs the measurement, so the README is checked against a committed findings.json rather than against the code that claims to produce it |
| `MA-F3` | high | fixed, tick 23 | Nothing anywhere asserts that a single fractured chip is ever drawn, so the entire visual payload could vanish silently |
| `MA-F4` | high | fixed, tick 21 | Three reader visible numbers on the shipped page are typed by hand, under a footer saying none are. No gate reads src/main.ts or index.html |
| `MA-F5` | medium | fixed, tick 138 | The two still images have no producer in the repository while their captions are gated |
| `MA-F6` | medium | fixed, tick 144 | A typo in data/pricing.json takes the page down, and neither the type system nor any gate catches it |
| `MA-F7` | medium | fixed, tick 145 | Two tool headers tell the next maintainer Playwright is not a dependency. It is, and pinning it was a fix |
| `MA-F8` | medium | fixed, tick 146 | Two array indices into data files are load bearing and undocumented as choices |
| `MA-F8b` | medium | not reproduced, tick 146 | Inserting a pair before index 17 silently re-points the recording, the stills and the caption |
| `MA-F9` | medium | not reproduced, tick 147 | package.json carries configuration for a tool that is not installed, and it is already wrong |
| `MA-F9b` | medium | fixed, tick 147 | The install script allowlist has drifted from the tree it describes, in both directions |
| `MA-F10` | medium | fixed, tick 148 | docs/AUDITS.md holds nine hand maintained counts over a table that changes on every fix |
| `MA-F11` | medium | fixed, tick 22 | README states a derived number with no claim behind it |
| `MA-F12` | low | fixed, tick 276 | No Node version is declared anywhere. Before: no `engines` field, and the workflow asked for node-version 22 while the lockfile and every local gate run came out of 24.18.0. Both say 24.18.0 now, the same pair the seven projects in this workspace that already declare one carry: actionlayer, gamebait, logs-to-evals, measurelayer, semcache, sqlguard and sqltune, counted at their GitHub heads by the auditor after this row said six. |
| `MA-F13` | low | open | The repository topics exist in two hand maintained copies and have already diverged |
| `MA-F14` | low | open | One dependency range floats, and the README tells contributors to use the command that can move it |
| `MA-F15` | low | open | The 1800 ms heal delay is a cross file timing contract that nothing states |

## `SC`, supply chain

10 findings, 7 closed.

| id | severity | status | finding |
|---|---|---|---|
| `SC-F1` | high | fixed, tick 25 | The Roboto Mono licence shipped is bare Apache 2.0 with the copyright template unfilled, naming no font and no holder, while the README says both fonts are SIL OFL. Both cannot be true and neither licence is satisfied |
| `SC-F2` | high | fixed, tick 26 | The workflow grants pages:write and id-token:write at workflow level, so the build and loading jobs, which run dependency and pull request code, inherit deployment credentials |
| `SC-F3` | medium | fixed, tick 26 | Every action in the workflow is pinned to a mutable major tag |
| `SC-F4` | medium | fixed, tick 154 | dist ships 3.94 MB of MIT licensed third party code with every copyright notice stripped |
| `SC-F5` | medium | fixed, tick 155 | wait-on costs 39 transitive packages and 18.7 MB for one line of CI, and the repository already contains the twelve line replacement |
| `SC-F6` | medium | fixed, tick 25 | Both fonts are subsets whose embedded licence records were stripped, and nothing records how they were made |
| `SC-F7` | medium | fixed, tick 156 | The one security claim in the repository, that no request leaves for a third party, is the only claim with no gate |
| `SC-F8` | low | open | The visitor text is written verbatim into sessionStorage on an origin shared with every other page the author publishes |
| `SC-F9` | low | open | Three innerHTML sinks, all safe today, none of them guarded |
| `SC-F10` | low | open | Nothing in the repository or in CI watches the dependency tree |

## `self`, swept from elsewhere (not an audit pass)

Not a perspective and not an agent. Findings raised against this project while
a class found somewhere else in the workspace was being swept across all eight,
kept here because commit messages cite them like any other. `TLMIN-F1` is one of
those: chunkline drew 19 rules in the wrong place from the decoder statefulness
this project had already named, and sweeping that class across the workspace is
what asked whether anything here held the word "smallest".

14 findings, 9 closed.

| id | severity | status | finding |
|---|---|---|---|
| `TCLAIM-F1` | medium | open | Every number in the README is held to the measurement and the sentence around them is held by nothing |
| `TFOLD-F1` | medium | open | The picture the page is built on is below the fold at both widths |
| `TGRP-F1` | medium | fixed, tick 182 | serve.mjs kills a process group the spawn never creates, so cleanup off Windows leaves the server running |
| `TLANG-F1` | medium | fixed, tick 177 | Every token chip of the Greek corpus sentence was declared English, and the box claimed a language for text somebody else typed |
| `TRAW-F1` | medium | open | Three browser gates and not one of them recomputes a token count, on the page whose subject is token counts |
| `TREL-F1` | medium | fixed, tick 195 | The publish document has named USERNAME.github.io since the day the repository went public |
| `TLANG-F2` | medium | fixed, tick 183 | check:lang judged a token chip as a block of text, so it failed one run in five on correct markup |
| `TCAP-F1` | low | open | check:capture caps the gif at 4 MB and the gif is 2.77 MB, so the ceiling permits silent growth |
| `TFOR-F1` | low | open | Whether a fractured token chip survives forced colours has not been measured |
| `TPRE-F1` | low | fixed, tick 165 | npm run verify started a server and handed the same missing browser to every gate in turn |
| `TFF-F1` | low | fixed, tick 226 | npm run capture resolves ffmpeg off PATH and asks for it only after the browser has launched |
| `TLSW-F1` | low | fixed, tick 256 | The recorder's memory floor was a switch named nowhere a reader looks. `CAPTURE_FREE_GB` went into `tools/capture.mjs` at tick 253 and was documented only inside the file that reads it, which is the class `TFF-F1` closed for `FFMPEG`. It shipped undocumented in two pushes, because preflight runs this project's gates and the switch gate lives in the workspace. The table now carries it with its default and why the floor is 0.6 above the owner's 5 GB, and the heading that said four over a table of five says six. Control: `check-switches` named this project and only this project before the edit. |
| `TSRC-F1` | medium | fixed, tick 269 | The live page has no link to the repository it is about. Measured on all sixteen live pages at tick 258, after the auditor corrected an eleven that was the number of published audit lists rather than of live pages: five have no link to the repository, and four of those five carry no anchor at all. agentscope, chunkline, evalkit and watch-it-think have none; tokenlab has one anchor and it is not to GitHub. A visitor who arrives from a card or a search result cannot reach the code the page is an argument about. Fixed tick 269: the link is written into index.html rather than by the script, because this page has no script that touches the footer at all and a reader without JavaScript needs the link most. Measured at 1280, 390 and 360, the same at all three: the anchor is 236.58 by 17 inline and 236.58 by 26.59 with 0.3rem of vertical padding, which is what carries it over the 24 by 24 of WCAG 2.5.8 AA. Inline and not inline-block, which is semcache's BH3-A2: with the rule stripped inside the page every line of the footer sits exactly where it sits with it, 0 of 7, 11 and 11 moved, and the footer is the same height either way. Held by `tools/check-repo-link.mjs` from tick 269. It reads the page's markup with comments, `script`, `noscript` and `template` taken out, and walks the tags from there, so it asks where an anchor sits rather than whether a string is present. It refuses one inside `script`, `noscript` or `template`, inside an element carrying `hidden`, or inside an element whose `data-` hook that project's own source overwrites with `textContent`, `innerHTML` or `replaceChildren`. Nine breaks fail it: the anchor deleted, commented out, emptied of text, reduced to `&nbsp;`, moved into the paragraph the script rewrites, moved into a different one the same script rewrites, left only in `noscript`, left only inside a `script` string, and nested two deep inside `hidden`. Five pages that are fine pass it: `aria-hidden="false"` on the paragraph, `data-footer-note` on the footer, a `title` with the word hidden in it, an icon link with no text before a good one, and the link inside a `data-` element no script writes to. The first version of the gate got the last five wrong, because matching text answers a question about structure badly. What it reads is markup and not a built page in a browser, so a link hidden by CSS, or removed by a script that does not use a `data-` hook, is outside what it can see. |
| `TTAP-F1` | medium | fixed, tick 270 | The notices link at the foot of the page is under the tap target rule where it stands on one line, and the sweep that should have caught it measured the wrong box. Inline, it is one line of 17 at 1280 and two lines of 17 at 390 and 360. The earlier sweep read `getBoundingClientRect`, which at 390 and 360 returns the union of the two lines, 35.59, and called that a pass: a wrapped inline link is measured line by line, not by the rectangle around them, and that is the class rather than the one link. Fixed with 0.3rem of vertical padding on `footer a`, which moves no text: at 1280 the link is 26.59 and a press reaches it across 26 rows. Not fixed, and closed as not applicable, where it wraps: at 390 and 360 the two fragments press 22 and 23 rows, because the next line of the sentence paints over the padding below the first. That is WCAG 2.5.8's own inline exception, a target in a sentence whose size is constrained by the line height of the text around it, and the honest close is to say so rather than to raise the line height of a paragraph to satisfy a rule that exempts it. The repository link, which is not in a sentence, presses 26 rows at all three widths. |

## Borrowed method, 2026-12-22: the word "smallest" was not held by anything

1 finding, 1 closed.

`segment` is documented as returning the smallest runs of tokens whose bytes form whole characters, and the fracture count this page leads with is the number of runs longer than one token. Nothing asserted the word "smallest". `check:segments` pins the fracture count per encoding against a table of 16 chosen strings, which catches any non-minimality those strings reach; `check:minimal` asserts the definition itself, over text nobody chose, by trying every shorter prefix of every multi-token run with a strict decoder.

| id | severity | status | what |
|---|---|---|---|
| `TLMIN-F1` | low | fixed, tick 246 | Minimality was checked only as a pinned count on a fixed table, so a non-minimality confined to a script that table does not contain would pass. Demonstrated rather than argued: a segmentation made non-minimal **only** for a Latin letter followed by a combining mark passes `check:segments` and `check:decode` with zero failures and fails `check:minimal` 1,153 times. Latin NFD is not in that table; Greek NFD is. An inflated run length makes the fracture count smaller and each fracture look worse than the tokenizer made it, which is the figure on the first screen. |

No defect was found in `segment` itself. 200 generated texts, 63,911 characters, 48,375 segments and 30,106 fractures across four encodings, longest run 3 tokens, every property holding. That is the honest result and the reason the determinism property is in the file: `src/lib/segment.ts` already assembles bytes with a decoder it owns, so it cannot have chunkline's bug, and the property that cannot fail today is the regression test for whoever next finds the byte walk slow and reaches for the library's `decode`.

### The generator was wrong before the code was

The first run failed 50 of 200 cases, every one on `r50k_base` and at the last token, each a replacement character on a page whose whole job is showing what happened to your text. None was a bug. The generator ended with `slice(0, chars)`, which counts UTF-16 units, so it cut emoji in half and left an unpaired surrogate: not well-formed text, impossible from any document, and replacement bytes are the only honest answer a tokenizer can give for it. The two strings even printed identically in the failure message, because the difference was U+FFFD against a lone surrogate and a terminal draws neither.

## Auditor, 2026-12-24: a page with no h1, and a clone nobody on Windows could build

2 findings, 2 closed.

| id | severity | status | what |
|---|---|---|---|
| `TLH-F1` | **medium** | fixed, tick 247 | The page had no `h1` at all. Its first heading was the `h2` "The measurement" far down the page, so a screen reader navigating by headings, a crawler and a link preview met a document whose outline starts at the second level. The standfirst was already the headline sentence and is the `h1` now; the class carries the size, the weight, the margin and the line height, so nothing moves by a pixel. The workspace gate could not see it: `check-headline` matched `data-headline` with a word boundary, and the hyphen in `data-headline-ratio` is one, so it had been reading the ratio span inside a paragraph as this page's headline and reporting four characters. |
| `TLCRLF-F1` | **high** | fixed, tick 247 | `T1`. `check:measurement` regenerates `findings.json` and compares it with the committed one as text. A checkout with `core.autocrlf=true`, which is the default on Windows, turns the committed one into CRLF, so the comparison fails and names line after line as different while printing them identically, because the difference is a character nobody can see. Reproduced on a fresh clone: `npm run build` red, and the advice it prints, "Run npm run measure", is wrong. The runner is Linux so nothing ever went red. `.gitattributes` with `text=auto eol=lf` fixes it, and every text file in the index was already LF so no stored content changed. Ten of the sixteen public repositories had no `.gitattributes`; all ten have one now. |

## Debug pass, 2026-12-24: the loop gate decided on encoder noise

1 finding, 1 closed.

| id | severity | status | what |
|---|---|---|---|
| `TLLOOP-F1` | **medium** | fixed, tick 249 | `check:loop` refused a good film, and would have passed the same film on a different evening. It read the encoded size of each frame and called anything at or above 60 percent of the largest frame a redraw. Two films of this page, this code and these beats, twenty minutes apart: the committed one has its shatter at 83 percent and its loudest other frame at 59, green; the 20:05 one has 73 and 62, red. The auditor settled the cause by re-encoding the refused film's own frames unchanged, which passes, so the verdict was coming off the encoder: dithering a lossy screencast rewrites pixels everywhere, and a frame's size measures the dither as much as the page. The first fix, in 78746cb, took the two largest changes as the transitions and printed the rest as a note. That was wrong twice and is reversed in `TL5-1` and `TL5-2`. The gate decodes the GIF in JavaScript now and measures the mean change between frames, which is RC-F6's own measure: the two transitions come out 5.1x the loudest frame that is not one, against 1.19x on bytes. |

## Auditor round five, 2026-12-24: the gate was measuring the encoder, and so was its replacement

6 findings, 5 closed.

The whole round is one mistake with five consequences: `check:loop` judged a film by how many bytes each frame cost, and a frame's cost in an optimised GIF is the dither as much as the picture. Decoding the file settles every question it asked. `tools/gif-pixels.mjs` is the decoder, written for this: LZW, the frame rects, transparency and the three disposal methods, no dependency and no ffmpeg, because the runner has none and `preflight-runner.mjs` takes it out of PATH on purpose. It agrees with ffmpeg's own decode of this film to within one grey level on every pixel of every frame.

| id | severity | status | what |
|---|---|---|---|
| `TL5-1` | **medium** | fixed, tick 249 | The replacement gate in 78746cb passed a flicker the old one refused. Dropping "exactly two transitions" for "the two largest are the transitions" means a state can change back and forth inside a beat and break no rule: the committed frames with a 0.33 s glimpse of the calm state inside the red wall read as green, 2.25s then 1.00s then 1.91s, with the real shatter demoted to a note. Reproduced here on a flicker built the same way out of this film's own frames, and the gate on pixels refuses it: three transitions, at 1.25s, 2.08s and 3.00s. "Exactly two" is back, now that the measure can tell a transition from noise. |
| `TL5-2` | **medium** | fixed, tick 249 | The cause written into `TLLOOP-F1` is not in the pixels. The frame the old gate called a third redraw, at 62 percent of the peak, changes the picture by 0.52 grey levels on average and moves no pixel by more than 31 of 255; the shatter changes it by 14.00. Frames 3 to 14 are all of that kind, and the chips have finished arriving by frame 2, so "each state draws itself in", which the gate printed as a note on every green run, states a cause that is not there. "Frame size is the only signal the file has" was wrong as well: the mean change between decoded frames separates the same two populations by 5.1x where bytes give 1.19x, and under the byte gate the one way break was refused for the wrong reason, a noise frame read as a transition. |
| `TL5-3` | **medium** | fixed, tick 249 | The freeze rule was passing on noise. It refused a held picture of 0.9 s or more, which no real film ever reached on that measure, because a held picture still costs bytes: both films read 0.75 s of stillness on the bytes and hold for 1.16 s and 1.08 s on the pixels. Ported unchanged to pixels it would have turned both films red. I first re-derived it from the two numbers the complaint was measured in, RC-F6's 1.49 s held at the end and 30 percent of the loop, at 1.45 s and 30 percent. `TL6-1` then made the stretch cyclic and showed that pair to be a description of one recording rather than of a defect: the calm state of this page is static, the loop meets itself inside it, and a correct film with its numbers right holds 2.08 s across the seam, while two calm beats at this gate's own 0.9 s floor already meet as 1.8 s. The line is 2.5 s now, which is the gate's own existing sentence about a held state, and the 30 percent rule is gone. What RC-F6 reported is held by the rules that name it: the loop ended frozen on the red wall, which the seam check and the calm share refuse together, and the calm state got 0.67 s, which the beat floor refuses. |
| `TL5-4` | **medium** | fixed, tick 251 | The poster frame carried a number the page had already corrected. `settle()` watched the chip stage and the fractured count, not the three figures beside them, so the 420 ms count-up on `[data-token-count]` was never waited out: the film replaced earlier that day opens on "38 tokens" and ticks 36, 36, 35 beside a readout that says 35, once per cycle for ever. It waits for all three figures now. That alone made the film worse, which is the useful part of this row: the wait takes `settle()` from about 0.35 s to 0.82 s against a chip entrance of about 0.86 s, so the window opened on a page already at rest and `check:loop` refused it for 1.57 s of held picture across the seam, exactly what `TL6-1` was written to catch. The cut is taken 300 ms earlier on purpose now, a `LEAD_IN` that opens the loop on the token row re-forming, after the counting has finished and before the entrance has; the encoder trims the tail to the last beat, which used to run on into whatever the recording ended with; and `alarm` came down from 1400 to 1200 so the loop still fits. The film in the README is that one: 1.58 s then 2.09 s then 1.08 s, 56 percent of it the calm state, nothing moving in its opening beat at all, which is the proof that no frame of it shows a number being counted. |
| `TL5-5` | low | fixed, tick 249 | Stale and unreproduced text. `capture.mjs` still called the 5.02 GB film's refusal "the gate working", which `TLLOOP-F1` reverses; that paragraph now says what was actually measured. The claim that the GIF's own changed region is "the whole frame in 55 of 57 frames" does not reproduce either: it is the exact whole frame in 25 and 26 of 57, at least 90 percent of the area in 41 and 42, and at least half in 52. The sentence it was supporting, that the rect cannot separate a transition from noise, is true either way, and it is the decoder that makes the point moot. |
| `TL5-6` | low | open | The machine stamp was taken after the filming and after both ffmpeg passes, so "what the machine was doing while this was filmed" was the second after the encoder finished, which is the busiest second of the run. `capture.mjs` samples over the first second of the beats now, with the camera running: the film in the README says 51.1 percent busy and 4.65 GB free, which is the recording rather than the encode. `stills.mjs:148` has the same fault and is untouched, because proving it means running the stills, which re-takes three committed screenshots and wants 5 GB free. It goes with the card recordings. |

## Auditor round six, 2026-12-24: the held picture nobody was measuring

2 findings, 2 closed.

| id | severity | status | what |
|---|---|---|---|
| `TL6-1` | **medium** | fixed, tick 250 | The held picture rule measured along the file and not around the loop, so a film still at both ends read as still for one of them. The auditor built it: the 20:05 film with its opening beat replaced by its own still frames, which is what waiting out the entrance would produce, and whose seam moves no pixel by more than 33 levels. The gate passed it at "1.17 s" while a reader sees one picture held for 2.41 s, 50 percent of the loop, past both of RC-F6's figures. Rebuilt here from the same film's frames and reproduced exactly. The run is measured cyclically now, with the first frame compared against the last, and the message says when a stretch crosses the seam. Both real films keep their 1.16 s, because the chips arriving in their first frames break the run, which is why this never showed on a film anyone had made. The built one is refused on both halves at once, 2.41 s and 50 percent. |
| `TL6-2` | low | fixed, tick 250 | "Nothing visible moved" was one pixel away from meaning nothing. The rule asked only for the largest change in a frame, and a stray pixel of the encoder's lands well past 40 grey levels on its own: two frames of the shipped film carry one pixel at 54, seven frames of the September film carry one at 40 to 42, and the oldest reach 73 on 25 pixels. Each of those ended a still run and hid up to 0.08 s. It now takes 30 pixels of 290,400 at 40 levels or more, and the header no longer claims that the quietest stretch's 31 levels is true of every still frame. The floor changes one number on one film, the September one from 1.08 s to 1.16 s, and no verdict on any film in this repository: a real change is four figures of pixels and noise is one. |

## Auditor round seven, 2026-12-24: the gate never looked at the colour

4 findings, 4 closed.

The round that cost me an argument. I had defended a 2.5 s held picture line by saying that a film ending frozen on the red wall is still refused, by the seam check and by the calm share. Neither of those could see the state: the seam compared `capture.json`'s `opensOn` with `FINAL_ENCODING`, which `capture.mjs` writes from the same constant, and the calm share called the first and last beats calm because of where they sat. The auditor rotated the shipped film's own frames into a loop that opens on the red wall, heals, shatters and ends on the red wall. It passed, green, reporting that 51 percent of it was "the state this page argues for".

| id | severity | status | what |
|---|---|---|---|
| `TL7-1` | **medium** | fixed, tick 252 | Every state in this gate was taken on trust. Reproduced by rotating the shipped film's frames into the same red at both ends: 1.17 s then 2.16 s then 1.08 s, "51 percent of it is the state this page argues for", every frame of that 51 percent red. The warm pixels decide it now, and there is no threshold in the rule: the alarm beat is whichever of the three carries the most warm pixels, and it has to be the middle one, while both frames either side of the seam have to be on the calm side of the gap. Measured on the film in the README, 1,623 warm pixels in the red wall against 44 and 30 in the two calm beats, a margin of thirty seven times. `capture.mjs` had the same blind spot a step earlier, taking `marks[1]` and `marks[2]` out of any list of three or more: with the first paint counted as a mark it read the heal as the shatter and the shatter as the back, and cut a film that opens on the boot `cl100k` state. My first guard against that, a check that the kept window holds two marks, does not catch it, because the window is computed from the same misread marks and holds exactly those two. The guard is a count of three now, and the film the misread produces was rebuilt from its own footage to prove `check:loop` refuses it: "the first beat is the red wall and the middle one is the calm state". |
| `TL7-2` | **medium** | fixed, tick 252 | The film shipped in `ded7691` was made under the owner's 5 GB floor. The stamp says it, which is `TL5-6` working, and my report of it did not: 4.65 GB free at 51.1 percent CPU. The gate was on free RAM at the moment I started the run, and the run itself takes 0.5 to 0.6 GB, measured twice that evening, 5.14 against 4.65 and 5.24 against 4.65. `capture.mjs` refuses to start below 5.6 GB now, the owner's rule plus what the recording costs, with `CAPTURE_FREE_GB` for a machine with different headroom; the refusal was proved at 4.51 GB. The film in the README was filmed at 5.76 GB free and 70.2 percent CPU. |
| `TL7-3` | low | fixed, tick 252 | The commit title of `ded7691` says the loop opens "on the row arriving", and nothing visible arrives in it. The `LEAD_IN` of 300 ms was put there to catch the chip entrance; the entrance animation runs 860 ms but its visible part is over about 0.5 s after the heal, and `settle()` does not return until 0.82 s, so no cut that waits for the counting can reach it. The constant is gone and its 300 ms is in `calm`, where it is honest about being a hold. The file now says what the loop actually is: a held calm state at both ends of the seam, 2.2 s of one picture, held to 2.5 s by the rule in `check:loop` and to the calm state by `TL7-1`. |
| `TL7-4` | low | fixed, tick 252 | The held run left out the frame the held picture first appears on, so it reported the stretch between the first still frame and the next change rather than how long the picture is on screen. The shipped film read 2.08 s where it holds 2.16 s. It counts the painting frame's delay now, and that correction moves the auditor's settled build from 2.41 s to 2.50 s, which refuses it on the 2.5 s line, so the film I argued about is refused after all and the argument below stands on narrower ground. |

### What I did not do

The auditor asked for the alarm to be held to RC-F6's own 1.49 s and 30 percent, with the calm state on my 2.5 s. I did not, and the reason is a measurement rather than a preference.

With `TL7-1` in place, what those numbers were protecting is checked directly: RC-F6 was a loop that ended frozen on the red wall with a calm beat of 0.67 s, and a film like that now fails twice on the state, once for holding the alarm at its ends and once for the beat floor, with the state read off the pixels rather than assumed.

What a second line could still catch is a red wall that is frozen for most of a legal beat, and the room for that is small enough to measure. The red wall cannot outlast the beat ceiling of 2.5 s, and the page is not still for the first part of it: after the shatter, 11 frames carry visible change, 1.00 s on the film in the README, while the chips land and the counter runs. So the longest frozen red wall this loop can legally hold is the ceiling minus that settle, **1.50 s**, against RC-F6's 1.49 s. A 1.45 s line would refuse a band five hundredths of a second wide. The film in the README holds its red wall frozen for 1.00 s.

Those two figures are not typed here from a one off measurement: `check:loop` prints them on every green run, as the settle it measures in the file in front of it and the beat ceiling minus that settle. `TL9-1` is why. The sentence that stood here said the bound moves on its own if `BEATS`, `settle()` or the entrance animation change, and nothing was printing it, so it moved only if somebody came back and re-typed it. A longer hold or a quicker settle now widens the band in the gate's own output, and the day the band is wide enough to be worth a rule, the rule will have a number behind it. The auditor measured the same bound at 1.58 s from a settle of 0.92 s, the difference being whether the frame that finishes the settle is counted inside it.

If the alarm ever needs a shorter line than the calm state, the evidence for it has to be about readers, and neither of us has that.

## Auditor round nine, 2026-12-24: a bound written in prose does not move

1 finding, 1 closed.

| id | severity | status | what |
|---|---|---|---|
| `TL9-1` | low | fixed, tick 254 | The refusal under round seven said its bound moves on its own if `BEATS`, `settle()` or the entrance animation change, and nothing moved it. The 1.50 s and the 1.00 s were typed into this file from one evening's measurement, and the 2.5 s they are derived from is a literal in `check-loop.mjs`, so the sentence was false in the way that matters: no run would have shown the band widening. `check:loop` prints both figures on every green run now, the settle it measures in the film in front of it and the beat ceiling minus that settle, and the ceiling is a named constant the message reads. Proved by running the same film against a ceiling of 2.00 s, where the printed room for a frozen red wall falls from 1.50 s to 1.00 s. |
