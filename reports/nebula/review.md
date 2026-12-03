# Nebula project tab review

Branch: `office/review-fdfd0d`. Starting point: committed main `8f083b19893b27a3325e21bed685b669c08b621f`.

## Changes

- `site/index.html`: independently adds the fallback header anchor and accessible tab; adds the full Gemma Nebula panel and Home product card; updates Home and footer product counts/listing and metadata. Original four product panel contents are unchanged.
- `site/styles.css`: adds only Nebula-scoped palette, logo presentation and section styles, using existing typography, hero, feature and responsive grids.
- `site/main.js`: updates the introductory comment to account for more project views. The existing navigation implementation already supports the added tab without behavior changes.
- `site/assets/logos/nebula-wordmark.png`: unchanged copy of the supplied original transparent wordmark (414 × 112). Source and destination SHA-256: `0d2c24edcbdfa0cb4897102a6b647950ce113e6d6ff866c321a98f7a72fb5d4c`.
- `reports/nebula/run-tests.cjs`: adapts the existing `reports/recheck/run-tests.cjs` browser harness to six views, adds metadata, Home Explore, logo identity, no-JavaScript direct-link and original-panel preservation checks. Writes generated artifacts under ignored `.local-artifacts/nebula/`.
- `reports/nebula/review.md`: this review record.

## Content evidence

Read the local Gemma Harness `README.md`, plus relevant excerpts from `workflow.mjs`, `desktop-office.mjs` and `phone-bridge.mjs`. The README substantiates Windows, Ollama/Gemma 4, Fast/Smart selection, project memory, file tools, PowerShell approval controls, browser, skills, checked workflows, voice transcription and optional local ComfyUI. Agent Office provider descriptions and quota/off-device qualifications follow the supplied verified brief, with the README additionally substantiating Claude/Codex delegation and review branches. No credentials or sessions were accessed. No external CTA or download/release promise was added. The optional Android companion is omitted from this introductory panel.

## Verification

Run `node reports/nebula/run-tests.cjs` using the existing Agent Office Playwright installation; no dependency installation. The fixture binds an ephemeral loopback port, serves only this review branch's `site/` directory, blocks external browser requests and launches headless Chromium.

Final expanded run: **451 assertions passed, zero failures** at 320/390/768/1440. `node --check` also passes for the harness and `site/main.js`.

Checks cover all six views at 320, 390, 768 and 1440 CSS pixels: direct hash loads, selected-tab and visible-panel state, reciprocal ARIA labels, title/description updates, arrows and wraparound, Home/End, Enter/Space, keyboard tab order, hidden-panel exclusion, browser history, image loading, horizontal overflow, focus outlines, touch targets, reduced motion, and console/network errors. No-JavaScript checks cover direct `#nebula`, the Home Explore link and all six fallback navigation links. Original four product panel contents are compared with the starting commit.

Evidence: `.local-artifacts/nebula/test-pass.md`, `results.json`, `requests.json`, `environment.json`, and full-page/focus screenshots. Nebula and Home full-page headless captures were visually inspected at all four requested widths for spacing, typography, logo presentation, clipping and navigation wrapping.

`git diff --check` passes. No actual main working-tree files, release/settings/credential files, or existing report artifacts were changed. No merge, push, deployment or release command was run.

## Limits

Agent Office manages committing this review worktree. No Git staging or commit is attempted during this revision.

Chromium only; no Firefox/WebKit, physical device or screen-reader session. Local content and portfolio navigation were tested, not the Nebula application runtime or external provider availability. External links were inspected but not followed. No formal contrast audit was performed.

## Independent review corrections

Updated `brief/FACTS.md`, `brief/LOGOS.md`, `design/direction.md` and `content/copy.md` to establish five projects/six views, full and short naming, original wordmark provenance and built-in Agent Office. Confirmed provider routing from the bundled Agent Office README: DeepSeek uses its own integration; Gemini Neon uses OpenRouter. Product names describe integrations without suggesting endorsement.

Added Nebula-scoped main skip-target focus colour and forced-colours Highlight override. The new harness asserts the actual `main` outline after keyboard skip activation, including computed background/gradient-stop contrast and forced-colours behavior; it preserves the prior colours on other views. `PLAYWRIGHT_MODULE` selects an installed module; otherwise normal module resolution and the existing Agent Office install are tried. Historical harnesses remain unchanged. The script ends with one newline.

Expanded Chromium run passed all 451 assertions, including 24 main skip-target focus assertions and four Nebula forced-colours assertions. Nebula's cyan ring has a conservative minimum 5.60:1 contrast against all computed opaque background colours and gradient stops in its panel (3:1 required). This bounds the CSS backgrounds; it is not a full-page contrast audit. The run explicitly selected the existing install with `PLAYWRIGHT_MODULE`. The Home copy list and metadata were reconciled with the rendered site after the browser run; no site code changed after that run.
