# burnish

burnish finds the UI and UX upgrades that fit your product, and says no to the rest. It inventories the surfaces of a running web app and its source, measures what is already there (pending states, skeletons, undo, validation timing, reduced motion, shadow direction, spacing off the scale, font fallbacks and more), and walks a coding agent through a catalogue of 259 patterns, one verdict per candidate: adopt, adapt, already present, reject or defer. The engine refuses a verdict that does not cite the facts its pattern depends on. The result is a roadmap, house rules for the product, and the list of what was rejected and why.

It is not a defect finder. For accessibility, contrast, broken layouts and other bugs, use [loupe](https://github.com/AshwinSathian/loupe).

**Status: 1.2.4.** On the agent evaluation of 1.0.0, burnish found more planted opportunities than a plain agent on a held-out case it had never seen: 70% against 27% by the pinned scorer, and 80% against 50% by a blind judge. On an app with little left to fix, it proposed 1 or 2 changes per run. It uses about 2.4 times the tokens. What 1.1.0 and 1.2.0 added (27 blocks, five measured facts) has not been through that evaluation; the test suite and the mutation check cover it. See [How it was tested](#how-it-was-tested).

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

If every page redirects to a setup or sign-in screen, the survey packet says so; `--storage <state.json>` (a Playwright storage state with the cookies or localStorage the app keeps after setup) gets the scan past it. Without a URL, `burnish review start --source .` reviews from code alone; facts only a browser can read stay unknown instead of being guessed.

Other commands:

```bash
burnish lookup undo.instead-of-confirm
burnish brief "form, table"
burnish laws                 # the named laws, what each says and where it stops
burnish tells                # looks that read as a template (a scan reports the twenty it can read on your pages)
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

`npm test` covers the catalogue parser, the inventory against a fixture with every surface kind and a decoy for each, the probes (including a test that fails if any non-GET request, sign-out or payment reaches a recording server), the review loop end to end with a scripted reviewer, the scorer and the MCP server. `npm run eval:mutation` removes each of the 37 P1 patterns from a fixture and checks the engine reads it as absent, then checks 36 decoys are not.

The agent evaluation for 1.0.0 ([write-up](evals/results/2026-12-21-full-1.0.0.md), [scores](evals/results/full.json), [judge](evals/results/judge/)) ran burnish and a plain agent, same model, three runs each on five fixtures, all new, with keys pinned before any run. The held-out case, heldout8, was written by an agent that never saw the catalogue. A blind judge, which did not know which arm wrote which list, also scored every run. On heldout8 burnish found 70% of planted opportunities against 27% by the pinned scorer, and 80% against 50% by the judge. Neither arm adopted a heldout8 decoy. Over all four keyed cases the judge gave 79% against 65%, and burnish adopted 3% of decoys. On an app with little left to fix it proposed 1, 2 and 1 changes, where the limit is 3 (the plain agent gave 10, 14 and 9). It used 2.43 times the tokens. Every file and line it cited existed. Earlier evaluations: [0.2.0](evals/results/2026-12-20-full-0.2.0.md) ([scores](evals/results/full-0.2.0.json)) and [0.1.0](evals/results/2026-12-20-eval.md) ([scores](evals/results/full-0.1.0.json)).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). A new detector needs a fixture and a decoy; a change to the loop needs an eval case.

## License

MIT
