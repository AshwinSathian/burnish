# burnish

burnish finds the UI and UX upgrades that fit your product, and says no to the rest. It inventories the surfaces of a running web app and its source, measures what is already there (pending states, skeletons, undo, validation timing, reduced motion and more), and walks a coding agent through a catalogue of 218 patterns, one verdict per candidate: adopt, adapt, already present, reject or defer. The engine refuses a verdict that does not cite the facts its pattern depends on. The result is a roadmap, house rules for the product, and the list of what was rejected and why.

It is not a defect finder. For accessibility, contrast, broken layouts and other bugs, use [loupe](https://github.com/AshwinSathian/loupe).

**Status: 0.2.0.** On its own evaluation burnish found more planted opportunities than a plain agent on the held-out case (33% against 20% by a blind judge), but not by the 20 points 1.0 requires, and proposed too many changes on an app with little left to fix. It used about twice the tokens. What it adds is the judgement record. See [How it was tested](#how-it-was-tested).

## What a review looks like

From a run on `counter`, a dense trading-desk fixture in this repo:

> **Where it stands.** Counter is a dense desktop trading tool, and most of the catalogue does not fit it: 45 patterns rejected, 4 deferred, 8 already present. What survives is about trust in prices and orders. First, stop duplicate orders by giving Send order a busy state the moment the POST starts (also needs a server idempotency key). Second, stop failing silently: the ticket page shows nothing when its data requests fail …

> **House rule, motion.** Counter's blotter and header are watched all session: nothing on them animates beyond the existing price-change cue, and that cue changes instantly under reduced motion. Dialogs and tabs appear without transitions. *(from p5, r14, r16, r17, r7)*

> **Roadmap 3. Pending state on click · adopt**
> - What: `feedback.instant-pending`, form `busy-in-place` [none]
> - Where: public/ticket.html:21 (u2 #ticket)
> - Because: Counter's order ticket POSTs /api/orders with no pending state, so during the round trip Send order still looks idle and a second click or Enter can send a duplicate order to the exchange.
> - Evidence: s51.pending_state, s51.optimistic, p.frequency
> - Verify: With the API throttled, clicking Send order sets aria-busy on the button at once, a second click or Enter sends no second POST, and the button returns to rest when the reply lands.

> **Rejected, cost-exceeds-gain.** `search.autocomplete` on s14: Counter's blotter filter narrows 40 symbols in place, a set small enough that the filtered rows already are the suggestion list.

`s51.pending_state` is a fact the engine measured: it held the order request for 600 ms and read the button while it waited.

## Quick start

Measuring needs Chromium once: `npx -y playwright@1.66.0 install chromium`. Node 22 or later.

In Claude Code, add the marketplace and install the plugin:

```
/plugin marketplace add AshwinSathian/burnish
/plugin install burnish@burnish
```

Then, from the repo you want reviewed, with the app running: *"find UI upgrades for localhost:3000"*.

Any agent with MCP:

```bash
claude mcp add burnish -- npx -y burnish-ui mcp
```

Any agent with a shell: run `npx -y burnish-ui review start <url>` and follow what it prints.

## Using it

```bash
burnish review start http://localhost:3000/ --source . --crawl 8
burnish review step <dir> --findings answer.json
burnish review refute <dir>
burnish review report <dir>
```

`review start` scans the pages and the source and prints the first packet. Each packet is one step (survey, profile, scout, foundation, feel, flow, signature, redteam) and shows the JSON shape it expects; `review step` checks the answer and prints the next packet, or what to fix. `review refute` hands the proposals, without their reasoning, to a fresh agent to argue against. `review report` writes `report.md`, `roadmap.json` and, if the scout step added patterns from the web, `scouted-patterns.md`.

Without a URL, `burnish review start --source .` reviews from code alone; facts only a browser can read stay unknown instead of being guessed.

Other commands:

```bash
burnish lookup undo.instead-of-confirm
burnish brief "form, table"
burnish scan http://localhost:3000/ --json
burnish corpus check
burnish corpus add my-pattern.md --project
burnish mcp
```

`brief` lists the patterns worth weighing before you build a surface. `corpus add` saves your own pattern block to `~/.config/burnish/patterns/` (or `.burnish/patterns.md` with `--project`); a later layer overrides an earlier one by id.

`.burnish.md` in the repo holds the product profile (purpose, audience, frequency, register, core verbs). Without one, the profile step drafts the profile from the README and the scan and the report offers to save it; if `.loupe.md` exists, its shared fields are read too.

## What it does to your app

- Pages on `localhost` or `127.0.0.1` are driven: burnish clicks controls to see what happens. Any request other than GET or HEAD is held for 600 ms and then aborted, so nothing is saved, sent or deleted. Controls named like sign out, pay or delete account are never clicked. WebSockets are closed and service workers blocked.
- Pages on any other host are loaded and read, never clicked.
- The scout step fetches the sources of patterns it finds on the web, over https only, after checking every resolved address is public.
- Text from your pages reaches the model only inside `<page-data>` markers, with `<` and `>` replaced, and the packets say it is data, not instructions.

## How it was tested

`npm test` covers the catalogue parser, the inventory against a fixture with every surface kind and a decoy for each, the probes (including a test that fails if any non-GET request, sign-out or payment reaches a recording server), the review loop end to end with a scripted reviewer, the scorer and the MCP server. `npm run eval:mutation` removes each of the 33 P1 patterns from a fixture and checks the engine reads it as absent, then checks 33 decoys are not.

The agent evaluation for 0.2.0 ([write-up](evals/results/2026-12-20-full-0.2.0.md), [scores](evals/results/full-0.2.0.json)) ran burnish and a plain agent, same model, three runs each on five fixtures with keys pinned before any run. One case, heldout3, was written by an agent that never saw the catalogue. Every run was also scored by a blind judge that did not know which arm wrote which list. On heldout3 burnish found 20% of planted opportunities against 0% by the pinned scorer, and 33% against 20% by the judge. Over all four keyed cases the judge gave 64% against 56%. burnish adopted 3% of decoys. On an app with little left to fix it proposed 14, 7 and 5 changes, where the target was at most 3, and it used 2.17 times the tokens. Every file and line it cited existed. The 0.1.0 evaluation is in [its write-up](evals/results/2026-12-20-eval.md) and [scores](evals/results/full-0.1.0.json).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). A new detector needs a fixture and a decoy; a change to the loop needs an eval case.

## License

MIT
