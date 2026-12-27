# Changelog

All notable changes to burnish. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## 1.3.1 (2026-12-27)

- A template look read on a scanned page is printed with its page path, element selector and note all inside the `<page-data>` fence, with `<`, `>` and backticks replaced. In 1.3.0 the path and the selector were printed outside the fence, so a page could put text of its own choosing (in an element id, for one) into the profile and redteam packets as if the engine had written it. The report keeps the fence too; 1.3.0 removed it there. The selector is clipped to 160 characters. Only scans of a page someone else controls were exposed. Found by an automated review of the 1.3.0 commit; a test now feeds a hostile id, path and note and checks nothing lands outside the fence.

## 1.3.0 (2026-12-27)

From a fifth owner recording of eleven design reels (`research/01` section E, 91 items) and a sixth of one reel (section F, ten items). Every source was opened on 2026-12-27 and every quotation checked against the page.

- **Laws, with their limits.** `rules/laws.json` holds twenty named laws (Hick, Fitts, Jakob, Miller and chunking, Doherty, proximity, similarity, common region, visual hierarchy, progressive disclosure, recognition over recall, Von Restorff, peak-end, goal-gradient, serial position, Tesler, Postel, Occam, visibility of system status). Each entry gives what the finding says, its source, where it stops, and the blocks that apply it. A law is never evidence for a proposal. Its limit is printed with every candidate block that applies it, in the redteam packet beside each proposal whose block or reasoning leans on one, and in the refute packet, where a proposal falls when the case sits outside the limit. `burnish laws` prints them; `burnish lookup <name>` and the MCP `lookup` tool find one. The limits correct the common readings: Miller's seven is not a cap on menu items, the Doherty paper does not name 400 ms, Hick's law does not describe scanning a known list or justify hidden navigation, and the thumb-zone chart is disowned by its author.
- **Sixteen template tells** added to `rules/trends.json` (24 in all): an arrow on every button, one italic word, sparkles, eyebrow labels, a "Now in beta" pill, three icons over three cards, a coloured side stripe, a blinking status dot, 01/02/03 numerals, dot-separated words, everything fading in on scroll, a card inside a card, decorative monospace, squeezed headline tracking, unsourced round figures, and stock copy. An entry can name the blocks that produce its look; a live proposal for one is called out in the redteam packet. `burnish brief` and the MCP `brief` tool now end with the list, and `burnish tells` prints it with reasons.
- **14 new pattern blocks, 259 in all.** `form.label-above` (P1), `form.grouped-digits`, `list.row-actions-visible`, `identity.avatar-fallback`, `identity.avatar-group`, `trust.price-at-choice`, `choice.few-then-more`, `choice.one-primary`, `choice.progressive-disclosure`, `layout.primary-in-reach`, `layout.single-boundary`, `type.measure`, `motion.stagger-entrance`. Where a reel's numbers have no source beyond the reel (avatar overlap, ring and dot sizes; the times in the Fitts and Hick demos), the block says so.
- **One new measured fact.** `label_shown` reads whether a text field's label is on screen at readable size or the placeholder stands in for it. A label clipped for screen readers counts as a placeholder; a floating label and an `aria-labelledby` target count as visible. `form.label-above` is P1 on it, with an operator and a decoy; 37 blocks are now P1. Code-only scans do not read it.
- **Template looks are read on the scanned product.** The page scanner reads twenty of the 24 looks from the rendered page (trailing arrows on most buttons, sparkles, one italic word in a heading, dot-separated headings, eyebrow labels, a launch pill above the h1, stock copy, glass on content, gradient text, aurora backgrounds, coloured glows, three icon cards, a coloured side stripe, a blinking dot, 01/02/03 numerals, a row of round figures, decorative monospace, sections held at opacity 0 below the fold, bento grids, a card in a card). Each is a lead with the page and element that showed it, not a verdict. `burnish scan` lists them, the profile and redteam packets print them (a proposal that adds to one names its motive; removing one answers the subtraction question), and the report lists them under Worth checking. Scrambled text, bouncy springs, the cream-serif-sage palette and squeezed tracking are not read. Code-only scans read none.
- **The sixth recording** ("10 High Craft Transitions AI Won't Do Unless You Ask") was already in the catalogue through loupe's digest: nine of its ten items are existing blocks. The tenth, text decode, was a tell with no block; `fl.text-decode` now states the one case where it fits (a value the person asked to reveal, once, with the final string in the document from the first frame), and the `scramble` tell names that block, so a proposal for it is flagged in the redteam packet. `feedback.confirm-on-control` gains the ring-then-tick order and the `pathLength` build for the draw; `list.reorder-live-slot` notes the growing shadow.

Left out, with reasons, in the digest: four animation-craft principles (anticipation, follow-through, arcs, solid drawing), "30 to 50% empty" and "twice the gap around the main element". A twelfth reel (text on photos) is cut off after its title.

Not re-evaluated: every held-out case is spent, so this release is checked by the test suite, the mutation check and the corpus check only.

## 1.2.4 (2026-12-25)

- An image, script, stylesheet, font or media request is let through unchecked only when its address ends in a static file extension. In 1.2.3 the type alone was enough, so `new Image().src = '/logout'` on a probed button was requested.

Known limits of the network check, both needing a server built to defeat it:

- A `fetch` or `XMLHttpRequest` GET to a harmless-looking address that the server redirects to a sign-out address is not stopped (as in 1.2.3).
- After a redirect chain is walked and found safe, the browser requests the last address again. A server that answers that same address differently the second time is not caught.

## 1.2.3 (2026-12-25)

- A redirect chain is walked to its end before the browser follows it. In 1.2.2 only the first hop was checked, and a second hop to a sign-out address was requested (demonstrated, and now a test).
- The check covers requests a script makes (`fetch('/api/session/revoke')`), not only navigations, and applies on every origin. Static files (images, styles, scripts, fonts, media) are let through by name.
- A probe value built into a path by script (`/invite/<the probe's email>`) is recognised, not only one in a query.

Known limit: a `fetch` or `XMLHttpRequest` GET to a harmless-looking address that the server redirects to a sign-out address is not stopped. Those responses are passed through unread so that streamed answers still stream.

## 1.2.2 (2026-12-25)

- The network check added in 1.2.1 covers what it missed. A navigation is fetched one hop at a time, so a harmless-looking address that redirects to a sign-out, payment or removal address stops at the redirect. The check applies in every frame, not only the top one, and a navigation whose frame cannot be read is treated as the top frame. An address with a malformed escape is still read for the words around it. Every value a probe types into a field is recognised in a query, not only the email and text ones.
- A navigation the scan refused is listed under "Held and aborted" even when the page it belonged to did not load.

## 1.2.1 (2026-12-25)

- The sign-out, payment and removal check now also sits at the network layer. In 1.2.0 it read the page (a control's label, a form's action, a link's text), which a `formaction` or `formmethod` attribute, a button inside a link, a script-driven `location` change or a camel-case path (`/signOut`) could get past. Every browser context now refuses a top-frame navigation to such an address, and one that carries the probe's form values, whatever started it. Only the address the scan was asked to open is exempt.
- Pages the crawl takes from source file names pass the same check as linked pages.
- An off-catalogue proposal sent in the signature step is held to the signature rules: a core-verb surface, and the emphasis budget.
- `reinstated` is refused unless the block was ruled out by profile in that step. Before, a block of another tier left the "Ruled out by profile" list without ever getting a verdict.
- Report: an off-catalogue row shows the surfaces the red team kept and, for a product-wide one, its file and line. A merged row is marked as resting on a reviewer-stated fact when any merged proposal does.
- A `null` entry in `landscape`, `live` or `changed` is refused with a message, not a crash.

## 1.2.0 (2026-12-25)

- 27 new pattern blocks, 245 in all. They come from a fourth owner recording of fifteen design reels (`research/01` section D), each tip checked against primary sources opened on 2026-12-25. Where no design system or standard states the tip, the block says so and is graded S. New families: file upload (drop zone signals, checks before sending, real progress that resumes, a preview, early start), layout shift (fallback font metrics, late banners that overlay or fill a saved slot, new items behind a pill), spacing and proportion (a spacing scale, button proportions, icon stroke weight, alignment to the edge that stays still), surfaces (one light source, continuous corners, perceptual gradient interpolation, blended product photos), type (fluid scale that still zooms, optical sizes, hanging punctuation, real quotes and dashes, sentence case), plus toast lifetime, easing by role, complete button states, streamed results and automatic retry with a countdown. Seven reel tips were left out as visual direction; the digest lists them.
- Five new measured product facts. `shadow_light` reads whether offset drop shadows fall one way or several. `spacing_scale` and `spacing_off` read how much of the padding, margin and gap written in the stylesheets sits off a 4 px scale. `vh_units` reads a `100vh` height, on a rule some element on the page takes, with no `dvh` or `svh` value for the same selector (`lvh` counts as neither). `font_fallback` reads whether a loaded web font has a metric-matched fallback face. Three of the new blocks are P1 on these facts (`surface.one-light`, `layout.dynamic-viewport`, `type.fallback-metrics`), each with an operator and a decoy; 36 blocks are now P1. The spacing reading is evidence for a P2 block and never decides present or absent alone.
- File inputs are a surface of their own (`input.file`), kept in the inventory when the native control is hidden behind a styled button, with whether they carry `accept` and sit in a drop zone.
- Product facts that are not yes-or-no now merge across screens by the worst reading, so one page off the rule shows.

Fixed, from an adversarial review of the engine (each has a test that fails on 1.1.0):

- Probes could send a real request. A form with method GET that the page does not handle in script was submitted with the probe's values, and a submit control was clicked without the sign-out and payment check. Native GET submissions are now cancelled on probe pages, and every click goes through one check that reads the control's label, value, title, image alt text and its form's action.
- The crawl followed a link whose address signs out or deletes when its text did not say so (an icon link to `/logout`). The address and the accessible name are now checked, and addresses with delete, remove, destroy, unsubscribe, deactivate or revoke are not followed.
- A scan where no page loaded went on and reviewed nothing; it now fails with the reason. Pages that failed while others loaded are listed in the scan summary, the survey packet and the report's coverage.
- A URL given without its trailing slash was reported as sent elsewhere and its home page was crawled twice.
- Stylesheets brought in with `@import`, and adopted stylesheets, were not read, which could print a false "no prefers-reduced-motion" defect. When any stylesheet cannot be read, a missing reduced-motion rule is now unknown, not absent.
- A nested `&:active` rule marked every button as having press feedback.
- A "promo code" field read as a one-time code, and any field whose id or name ended in "name" read as personal data with no autocomplete token.
- The destructive probe counted a Restore button or a dialog that was on screen before the click.
- `present` was accepted with any string as evidence. It now takes a fact id that resolves, and a reason when the engine measured the pattern absent on that surface.
- `depends_on` given as a string was accepted and then crashed the report. A red-team `narrow` could name any surface; each must now exist, be a kind the block applies to and pass the frequency gate.
- `refute` and `report` ran before the last step was answered.
- Loopback was tested by prefix, so `127.example.com` counted as local and would have been driven.
- Code-only scans: a `text-size-adjust` reset read as a matched font fallback, an icon font read as a web font, one `100dvh` anywhere hid every `100vh`, and a file input past the sixth input in a repo was never seen.
- A block heading typed with a hyphen in place of the middle dot dropped the block without an error.

Not re-evaluated: every held-out case is spent, so this release is checked by the test suite, the mutation check and the corpus check only. The 1.0.0 evaluation describes the engine before 1.1.0 and 1.2.0.

Known limits:

- The spacing reading counts 6, 10 and 14 px as off the scale, and counts bundled vendor CSS with the product's own.
- A drop zone bound in script leaves no mark the scan can read, so `file_drop` is recorded only when a class, attribute or inline handler shows it.
- Styles inside shadow roots are not read.

## 1.1.0 (2026-12-21)

- `review start` and `scan` take `--storage <state.json>`, a Playwright storage state applied to every browser context, so a first-run, setup or sign-in gate no longer confines the scan to one page. A page that lands somewhere other than where it was asked is recorded, the survey packet says so and suggests `--storage`, and the report's coverage names where each page landed.
- An off-catalogue survey item can no longer drop without a verdict. The first flow packet is refused until each one is proposed off catalogue with `"survey": "<id>"` or listed under `set_aside` with a reason, which is recorded among the rejected items.

Not re-evaluated: every held-out case is spent, so these two changes are checked by the test suite only. The 1.0.0 evaluation describes the engine before them.

## 1.0.0 (2026-12-21)

- A survey step opens the review. The reviewer first lists every change it would make from the source, the screenshots and the running app, and each catalogue block the survey names becomes a candidate even when retrieval missed it. The profile packet lists named blocks with no surface so the reviewer can add one. A named block that still has no surface is recorded as rejected, with that reason.
- The refute pass is required: `review report` refuses until it has run. The refute packet carries each block's Is, Fit and Avoid lines, the product's purpose and what is already present. When at least 80% of matched patterns are present, a proposal stands only if it fixes a problem people meet in ordinary use of a core task, or a defect.
- Reject reasons are checked. `register` is accepted only on signature blocks. `frequency` is refused while a moving form passes the gate on that surface. A red-team withdrawal names the question it failed in `fails`.
- Detection reaches more of the catalogue. A test fails when a pattern names a qualifier that no fixture instance carries. New detectors read name and select inputs, menu buttons, nested cards, split one-character code boxes (hidden ones too), sticky bars below the site header, banners, AI surfaces named by their submit button or a generate verb, dark-only pages and authorship lines ("edited by", "run by"), which mark a product multi-user. Confirmed traits set their product qualifiers.
- Report: a red-team summary that the refute pass made stale is marked, with what fell. A run whose only survivors are off catalogue offers them first and no longer says "Nothing to build". Product-wide rows name the file and line where the change goes.

The 1.0 ship rule holds. On heldout8, the held-out case, burnish found 70% of planted opportunities against the plain agent's 27% by the pinned scorer, and 80% against 50% by a blind judge. Neither arm adopted a heldout8 decoy. On polished it kept 1, 2 and 1 items, within the limit of 3. Over the four keyed cases the margin is smaller (77% against 63% pinned, 79% against 65% judged), and it used 2.43 times the baseline's tokens. Details in `evals/results/2026-12-21-full-1.0.0.md`.

Known limits:

- A first-run setup gate can confine the crawl to one page. The reviewer then states the other surfaces from source, and they carry no measured facts.
- An off-catalogue survey item that the reviewer never proposes is dropped without a verdict.
- On cabin, `fl.like-pop`, a decoy, was adopted in two of three runs.

## 0.2.0 (2026-12-20)

- Retrieval reaches more of the catalogue. 36 new qualifier detectors (each with a positive and a decoy fixture), and blocks whose qualifier no detector reads are screened in one-line packets before foundation, where the model says which apply and why.
- P1 blocks the engine measures as present are recorded as present without asking the model; `disputes` reopens one.
- Packets are split by size as well as count, and show only the facts each block's fit depends on.
- The inventory marks a bare "Cancel" in a row as destructive and a filtered table as filtered. Probes check whether filters reach the URL. The crawl follows `.html` paths named in source, and the slow-load probe runs in a fresh browser context.
- The refute packet carries each block's Is and Avoid lines, the product's purpose and the patterns already present.
- Report: a merged row keeps every merged proposal's reasoning and check, and screened-out patterns are listed once.

Released as 0.x because the 1.0 ship rule failed again. On heldout3, the held-out case, burnish found 20% of planted opportunities against the plain agent's 0% by the pinned scorer, and 33% against 20% by a blind judge (the rule needs 20 points under both). On polished it proposed 14, 7 and 5 changes where the limit is 3. Decoys: 3%. Tokens: 2.17 times the baseline. Details in `evals/results/2026-12-20-full-0.2.0.md`.

Known limits:

- AI detection keys on a few words, so an AI feature named in other words (heldout3's "Description writer") gets no `ai` surface and no AI pattern. Five listed qualifiers (`answers`, `native`, `refused`, `setup`, `touch`) had no detector, so their patterns could never be retrieved.
- The refute pass is optional, and most runs skip it.
- A dark-only page can read as having no dark theme.

## 0.1.0 (2026-12-20)

First release. A CLI, an MCP server and a skill for Claude Code.

- A catalogue of 218 pattern blocks in 18 files, each with when it fits, when to avoid it, the facts its fit rests on, its forms with motion tags, costs, support and sources. 33 are P1: the engine measures whether they are present.
- `burnish review`: a seven-step loop (profile, scout, foundation, feel, flow, signature, redteam) with checked submissions, an optional refute pass, and a report with house rules, a roadmap, the rejected list and coverage.
- Probes on loopback pages that hold every non-GET request for 600 ms before aborting it, and read pending states, optimistic updates, skeletons, error and empty states, validation timing, menu origins and more.
- `burnish lookup`, `brief`, `scan`, `corpus check`, `corpus add` (user and project pattern layers) and `mcp`.

Released as 0.x because the ship rule failed. On the agent evaluation burnish found 74% of planted opportunities against a plain agent's 77% (70% against 90% on the held-out fixture), proposed 8 changes on an app with nothing planted where the limit was 3, and used 2.15 times the tokens. It adopted 1 of 24 judgement decoys and every citation resolved. Details in `evals/results/2026-12-20-eval.md`.

Known limits:

- On the held-out fixture the inventory missed a "Cancel" button in a row as destructive and a catalogue filter as a filtered list, so two planted patterns never reached the model.
- A crawl that follows links does not reach pages that need an id in the URL unless a link carries one.
- Code-only reviews leave most P1 facts unknown; they need the browser.
- One eval run per arm, so run-to-run variance is not measured.
