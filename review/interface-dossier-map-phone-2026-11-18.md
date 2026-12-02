# Interface: the dossier map on phones (2026-11-18)

Backlog I4 and I5 (`docs/backlog.md`), from `review/map-prebuilt-layouts-2026-10-31.md` § Open questions 1–3. Branch `claude/dossier-map-phone-4fe877` from `main` at 7112b6de. Code only: no record was added, changed or removed, no release was cut, no page budget was raised, and nothing was deployed.

## I4. A slice for the dossier map

### Cause

`/dossier/<id>?view=map` had no slice. `dataNeeds` sends any query other than `inspect` to the whole records, so the map address loaded the relation core and the content module (538 KB and 2,425 KB gzip-9 on this build; the address transferred 2.6–2.7 MB in all) before it answered. The browser then took over the built page at the path, which is the dossier, and switched to the map. The dossier's HTML also preloaded the dossier's own slice (OpenAI: 109 KB gzip), which the map does not use. The "about 11 s" in the backlog was measured on 2026-10-31; the records have grown since, and the same measurement now gives 26–29 s.

### Fix

- **Traced from its address.** The build draws each dossier's map address (`sliceAddresses` in `src/prerender/render.tsx`) as it draws a page: as built and as the browser draws it at 1,440 and 390 px. The slice is the records read beyond the relation core, and the build checks the address drawn from the slice alone against the whole dataset, as for every page slice. All 266 map slices passed alone; none needed the relation core. The renderer gives Sigma an empty stand-in for the WebGL constants it reads when its modules load; the canvas itself is drawn only in the browser.
- **What the effects read.** The map's canvas and drawing layer are drawn in effects, which the renderer does not run, so a field read only there would be missing from the slice. One was: the hover text of a line of one claim (its statement). It is now computed with the drawing (`claimTexts` in `src/ui/Network.tsx`). A browser test points at such lines on a map drawn from its slice and checks the text.
- **No new file.** The slice is written into the file of the map's stored layout (`/slices/map/dossier/<id>.json`, `mapSlicePath`), beside its `layouts`. `dist/` keeps 14,940 files. A first version with a file of its own gave 15,206 files, over the 15,000-file budget. The map reads its layouts from the same fetch (`src/ui/fetched-parts.ts`). A map opened from the whole records (the Map button) fetches the same file and reads only the layouts; that costs OpenAI's map about 66 KB gzip more than before, beside the 3 MB of records already held.
- **Drawn afresh.** At a map address the browser does not hydrate the built dossier (`drawnApart` in `src/domain/slices.ts`). It loads the workspace, the map's code and the slice, then draws the address with `createRoot` (`src/main.tsx`); the built dossier stays in view until then. A link or a step back to a map address mounts the workspace at the whole address (`src/ui/page-visits.ts`).
- **Preload.** A dossier's HTML now chooses its preload with a short script in the head: the map file at `?view=map`, the dossier's slice otherwise. This changes the HTML of the 266 dossier pages and nothing else. Measured on the same build, the dossier page loads in the same time with the script as with the written link (below).
- **Input.** Zoom in, Zoom out and Fit act at once (`data-in-page`). Any other input (the filters, the claim groups, Claims, Timeline, Dossier) loads the whole records first, as on other pages drawn from slices.
- `docs/data-loading-design-c.md` § 3c describes the design.

### Sizes and timings

Measured with `scripts/measure-load.ts --map` (Playwright driving installed Edge, cold cache, 390 × 844, 4× CPU slowdown, DevTools "Fast 3G": 562.5 ms round trip, 1.44 Mbit/s; `dist/` served with brotli 5; median of 3 runs). "Interactive" is when the page answers input (`html[data-selekoa-ready]`); "Map drawn" is when the drawing layer holds the symbols.

| Map                           | Before: interactive | Before: map drawn | Before: transferred | After: interactive | After: map drawn | After: transferred |
| ----------------------------- | ------------------: | ----------------: | ------------------: | -----------------: | ---------------: | -----------------: |
| `/dossier/openai?view=map`    |              26,728 |            27,889 |            2,699 KB |              6,342 |            6,342 |             369 KB |
| `/dossier/anthropic?view=map` |              29,007 |            30,171 |            2,671 KB |              6,089 |            6,089 |             347 KB |
| `/dossier/deepseek?view=map`  |              25,761 |            26,469 |            2,601 KB |              5,621 |            5,621 |             294 KB |

Times in milliseconds. "Before" is a build of `main` at 7112b6de, "after" the build of this branch's last code commit, both measured on this machine. After the change the map is drawn in the same render that makes the page answer, so the two times are equal; the blocking time between the page answering and the map being drawn went from 452–1,084 ms to none.

Map files, slice and layouts together (gzip-9, as written): OpenAI 68.0 KB, Anthropic 48.8 KB, DeepSeek 10.6 KB. About a fifth of each is collection-index entries, which every slice carries for its records.

The dossier page itself, same build, median of 5 runs, interactive with the scripted preload against the written link: OpenAI 5,897 against 5,929 ms, DeepSeek 5,188 against 5,151 ms; within run-to-run variation.

Bundle budget (`src/site/bundle-budget.ts`, gzip-9 of the code and data a page loads before it answers): a new entry **Dossier map** (`/dossier/openai?view=map`) measured 355.3 KB and is limited at 385 KB, about 8% above. No limit was raised. The start page rose from 114.6 to 114.8 KB of 115 (the map's address handling in the entry script); a first version split React into a chunk of its own and reached 115.0, over the limit, until the map's layout code stopped importing the records store.

## I5. Stars at phone width

At 390 px a star of 90 or more records drew 28 px symbols over a stage about 230 px across (Sigma's 65 px margin on each side), so the symbols covered each other.

**Built: smaller symbols where records crowd.** `symbolScale` in `src/ui/mapDrawing.ts` sizes the symbols from the spacing of the records on the screen (the quarter-point of each record's distance to its nearest neighbour): full size where they stand apart, down to 60% where they crowd. Zooming in spaces them out and the symbols grow back. Labels keep their 12 px size; their offsets, the line ends and the hit areas follow the symbol (hit areas never below 24 px across). On a map narrower than 600 px the margin round the records is 28 px instead of 65. A note under the map says so: "On a crowded map, such as a large dossier on a phone, the symbols are drawn smaller until you zoom in."

Seen in the app (`pnpm preview` of this build, in-app browser):

| Map       | Width | Records | Symbols   | Labels |
| --------- | ----: | ------: | --------- | -----: |
| OpenAI    | 1,440 |     155 | 72%       |     29 |
| OpenAI    |   390 |     155 | 60%       |      4 |
| Anthropic | 1,440 |      90 | full size |     22 |
| Anthropic |   390 |      90 | 72%       |      6 |
| DeepSeek  |   390 |       9 | full size |      8 |

OpenAI's dossier map now draws 155 records (94 in the record of 2026-10-31). At 390 px, zoomed in twice, OpenAI's symbols return to about 93%. No horizontal scroll at 390 px on any of the three. Each map loaded only its map file; pointing at a line of one claim showed its relation and statement; Zoom in and Fit loaded nothing more. The plain dossier page still loads only its own slice, through the scripted preload. `/explore` at 390 px opens with "The map is drawn for a search, a topic or an institution". Console: no errors apart from the Cloudflare Web Analytics beacon, which a localhost origin cannot reach (configured in `site.config.json`, unrelated).

Why this over opening zoomed: the reader sees the whole star, its size and its line families at once, and every symbol shows its type; zooming then works as on every other map. Opened zoomed, the reader would see a legible part of the star with no sign of how much lies outside it, and Fit would bring back the illegible whole. Labels remain few: in a star of 90 or more they still appear mainly as the reader zooms in, and the "Records in this view" list names every record by keyboard.

## Decisions for the maintainer

Each recommendation is applied as the default on this branch.

1. **Phone-width stars: smaller symbols or open zoomed.** Applied: symbols drawn smaller where records crowd, down to 60%, at every width. A desktop map changes only when it is as crowded: OpenAI's 155 records at 1,440 px are drawn at 72%, Anthropic's 90 at full size. Alternative: open a map of 90 or more records zoomed on its centre on narrow screens. Recommended: keep the smaller symbols.
2. **The explorer's default view on phones.** `/explore` draws no map until a search, a topic or an institution is chosen ("The map is drawn for a search, a topic or an institution"), at every width. Drawing the whole dataset (2,460 entities) is unreadable at any width, and a phone makes it worse; a selection by connection count would read as importance, which the legend disclaims. Recommended: keep "no map" as the default on phones and elsewhere. Not changed.
3. **The new "Dossier map" budget.** 385 KB, about 8% above the measured 355.3 KB. Recommended: accept.

## Noticed, not changed

- `dist/` holds 14,940 files against the build's 15,000-file budget (host limit 20,000). An admission that adds about 60 more files (pages or slices) exceeds it. Worth a separate task: raising the budget towards the host limit, or packing more files.
- The start page is at 114.8 of 115 KB.
- The collection-index entries are about a fifth of a map slice; the map does not show collection membership. Whether a map slice could carry fewer is a question for the slice machinery, not this task.

## Checks

| Check                                                     | Result                                                                                                                                                                                                                                                                                                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm check` (format, lint, typecheck, unit tests, build) | Passed on the final code: 1,096 tests in 99 files, none timed out; build: 10,585 pages, 266 map slices, none refused, none needing the relation core; 14,940 files; every budget met (start page 114.8 of 115 KB, Dossier map 355.3 of 385 KB). New unit tests: the map's data needs (`src/ui/records.test.ts`), `symbolScale` (`src/ui/mapGrammar.test.ts`) |
| `pnpm test:browser`                                       | 396 passed, once, on the final code (installed Edge, production preview), after the last UI change. New: `per-page-data.spec.ts` ("a dossier's map is drawn from its own slice, and returned to from it")                                                                                                                                                    |
| `pnpm check:privacy`                                      | Passed on the staged files of each commit                                                                                                                                                                                                                                                                                                                    |
| `pnpm release 0.38.0 --check`                             | "v0.38.0 reproduces byte for byte from the data"                                                                                                                                                                                                                                                                                                             |
| Load measurement                                          | `scripts/measure-load.ts --map`, as above, before and after                                                                                                                                                                                                                                                                                                  |
| App inspection                                            | OpenAI, Anthropic and DeepSeek maps at 1,440 and 390 px, as above                                                                                                                                                                                                                                                                                            |
