# Data display and internationalisation
Contents: viz.length-position, viz.comparison-context, viz.table-access, i18n.locale-format, i18n.language-switch

### viz.length-position · Encode quantities as length and position
Tier: flow · Grade: R · P2
Surfaces: chart
Platforms: web, ios, android, desktop
Is: Quantities people must compare are drawn as bars, lines or dots on a common scale rather than as pie slices, donut arcs, gauges, bubble areas or 3D, and colour groups categories instead of carrying magnitude.
Fit: Dashboards and reports read to compare values. Heer and Bostock (CHI 2010) replicated Cleveland and McGill's proportional-judgement study with N=50 participants per chart: "the rough shape and ranking of judgment types by accuracy … are preserved", and "position encoding still significantly outperformed length encoding"; they added angle (pie) and circular area (bubble) as new judgement types. NN/g, from the same research line: pie charts are "notoriously poor at most information-communication tasks", gauges are "harder to interpret than linear graphs", and colour "should not be used to communicate information about quantitative values or magnitude".
Avoid: Part-to-whole with one share far larger than the rest, the exception NN/g names for pies. Two or three slices where the message is "about half" (research/03 judgement, not sourced). Maps, where position is taken by geography and colour or size must carry the value (then use a legend with classed steps and a table). Brand or marketing pages where the chart is illustration, not a reading task. Replacing a chart people have learned to read in a daily tool without the owner's call: familiarity has value the study does not measure.
Fit-facts: p.purpose, p.audience, p.register
Forms:
- sorted-bars [none]: horizontal bars sorted by value with direct labels; replaces pies, donuts and bubble charts for comparing categories.
- bullet [none]: a linear bar with a target marker and qualitative bands; replaces a gauge (NN/g suggests bullet charts).
- dot-plot [none]: dots on a shared axis for many categories or two periods side by side, where bars would be heavy.
Costs: a11y 1.4.1 (series distinguished by more than colour: direct labels or patterns), 1.4.11 (marks at 3:1 against the background) · effort S per chart · charting library changes; stakeholders may be attached to existing donuts
Build: Swap the chart type in the existing library (bar and line types exist in all mainstream ones). Start the value axis at zero for bars (length must be honest); lines may zoom. Label bars directly at their ends instead of with a legend; sort by value unless the categories have a natural order (time, rank). Use one hue for one measure and reserve a second for the item being highlighted. Use the app's own data-vis palette tokens where they exist.
Verify: Ask someone which of two adjacent categories is larger and by roughly how much: they can answer from the chart without reading the numbers, and no pie, donut, gauge or 3D chart is used to compare more than three values.
Sources: https://homes.cs.washington.edu/~jheer/files/2010-MTurk-CHI.pdf · https://www.nngroup.com/articles/dashboards-preattentive/ · research/03 X101
Verified: 2026-12-20

### viz.comparison-context · Numbers shown with what they compare to
Tier: flow · Grade: V · P2
Surfaces: number.kpi
Platforms: web, ios, android, desktop
Is: Each headline number states its time range, its comparison (previous period, target or benchmark) with a direction that says whether up is good, and when the data was last updated.
Fit: Dashboards and summary tiles where a number is meant to prompt a decision. Microsoft's Power BI defines a KPI as a cue for "progress made toward a measurable goal" and requires "a base measure …, a target measure or value, and a threshold or goal"; it also asks for a direction, since "some KPIs [are] better for higher values and … some better for lower values" (earnings versus wait time). NN/g: a dashboard should answer questions like "Are sales up?" at a glance, which a bare number cannot.
Avoid: Counters that are inventories, not performance (items in a folder, seats used of a plan: a "of 10" suffix is the context, a delta is noise). Real-time operational numbers where the comparison is a threshold alarm, not a previous period. Deltas over windows too small to be meaningful (comparing today's three orders with yesterday's two as "+50%"). Colouring every rise green: for cost, latency and churn, up is bad.
Fit-facts: live, tabular, p.purpose, p.audience
Forms:
- delta-vs-period [none]: the value, a signed delta with the period named ("+4.2% vs previous 30 days"), and the time range in the tile header.
- vs-target [none]: the value with its target and distance to goal, drawn as a bullet bar where space allows.
- sparkline-context [none]: a small trend line of the same range under the value, with the comparison period shaded.
- as-of [none]: a "Updated 10:42" or "as of 1 Dec" line on every tile whose data is not live; stale beyond the expected refresh shows a warning.
Costs: a11y 1.4.1 (direction shown by sign and arrow, not colour alone), 1.1.1 (sparklines need a text summary) · effort S to M · needs the comparison value and polarity per metric in the data model
Build: Give each metric a definition with `{period, comparison: previous|target|benchmark, polarity: higher-is-better|lower-is-better, refreshedAt}`. Format the delta with `Intl.NumberFormat` and `signDisplay: "exceptZero"` so the sign is always explicit; use tabular figures for the value. Colour by polarity, not by sign. Hide the delta when the comparison window has no data rather than showing ∞ or 0%.
Verify: For every tile on the dashboard, a reader can say "compared to what, over which period, as of when", and a metric where lower is better shows a fall as good.
Sources: https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-kpi · https://www.nngroup.com/articles/dashboards-preattentive/ · research/03 X102
Verified: 2026-12-20

### viz.table-access · Charts with a data table and a text summary
Tier: flow · Grade: V · P2
Surfaces: chart
Platforms: web, ios, android, desktop
Is: Every informative chart has a short text alternative naming what it shows and its main finding, plus a long description or data table reachable by everyone.
Fit: Any chart that carries information someone needs. The W3C WAI images tutorial treats charts as complex images needing "a two-part text alternative": a short description that identifies the chart and points to the long one, and a long description covering scales, values and trends, ideally visible to everyone. A table toggle also serves sighted people who want exact values or to copy data out.
Avoid: Purely decorative charts (a background sparkline in a hero), which take `alt=""` instead. Using `aria-describedby` to point at a data table: WAI warns the referenced element "is treated as one continuous paragraph", so the table structure is lost; use `<figure>` and `<figcaption>` or a linked section. Huge datasets (thousands of points) dumped as a table: give a summary table of aggregates and a download.
Fit-facts: p.purpose, p.audience
Forms:
- figure-with-table [none]: the chart and a "Show data" disclosure containing a real `<table>` sit inside `<figure role="group">` with a `<figcaption>` stating the finding.
- summary-alt [none]: `role="img"` with an `aria-label` naming the chart type, range and main finding ("Bar chart: sign-ups by month, Jan–Jun 2026, peaking in March"), plus a link to the data.
- focusable-points [none]: data points in the tab order or arrow-key navigable with their values announced; for interactive charts where people explore points.
Costs: a11y 1.1.1, 1.3.1 (the data table has headers), 2.1.1 (interactive charts and their tooltips reachable by keyboard), 1.4.13 (tooltips dismissable and hoverable) · effort M · keep the table and chart fed from the same data so they cannot drift
Build: Render the table from the same series array the chart uses; put it in a `<details>` or behind a "Table" view toggle next to the chart. For SVG charts give the root `role="img"` and an `aria-label`, and hide decorative marks with `aria-hidden="true"`; for `<canvas>` the fallback content inside the element or the adjacent table carries the data. Write the caption as the finding, not the title ("Refunds doubled after the March release").
Verify: With a screen reader, reach each chart and hear its type and main finding, then open its data table and navigate by row and column headers to an exact value.
Sources: https://www.w3.org/WAI/tutorials/images/complex/ · research/03 X103
Verified: 2026-12-20

### i18n.locale-format · Dates, numbers and money formatted for the reader's locale
Tier: foundation · Grade: V · P2
Surfaces: number, product.date
Platforms: web, ios, android, desktop
Is: Dates, times, numbers, currency, units, lists and relative times are formatted by the platform's locale APIs (`Intl.*` on the web) from one app-wide locale, never by string concatenation or a hard-coded pattern.
Fit: Any product read by people in more than one locale, including English-only products used outside the US, where "03/04" means two different days. Vercel: "Format dates, times, numbers, delimiters, & currencies for the user's locale", and "display currency with either 0 or 2 decimal places, never mix both". MDN shows the stakes: the same number is "123.456,789" in de-DE and "1,23,456.789" in en-IN.
Avoid: Machine-facing values (IDs, version numbers, ISO timestamps in logs, codes people copy into other systems), which must stay locale-independent. Mixing locales in one view: format with the app's chosen UI locale, not the browser default in one component and en-US in another. Server-rendered pages formatted with the server's locale and hydrated with the client's: a mismatch flickers and breaks hydration; pass the locale explicitly.
Fit-facts: tabular, live, p.audience, p.traits
Forms:
- intl-formatters [none]: shared, memoised `Intl.NumberFormat`, `DateTimeFormat`, `RelativeTimeFormat` and `ListFormat` instances created from the app locale, used everywhere.
- unambiguous-dates [none]: where the locale is unknown or mixed (shared links, exports), dates spell the month ("3 Apr 2026") and times show the zone.
- formatted-parts [none]: `formatToParts` where the design styles part of a number (a smaller currency symbol, muted decimals) without hand-splitting strings.
Costs: a11y 3.1.1 (page language declared so screen readers pronounce formatted values correctly) · effort S to M · replacing hand-built formatting across a codebase; tests that assert en-US strings need a fixed test locale
Build: Grep for `toFixed(`, `toLocaleString()` with no locale, `'en-US'` literals, manual `${m}/${d}/${y}` and `moment().format('MM/DD`; replace with formatters keyed on one locale value (the user's setting, else `navigator.languages[0]`). Currency comes from the record, not the locale (a euro price stays in euros for a US reader). Use `style: "unit"` for units and `signDisplay: "exceptZero"` for deltas. Combine with `font-variant-numeric: tabular-nums` in tables.
Verify: Switch the browser language to de-DE and then ar-EG, reload, and confirm every date, number and price on a data-heavy screen changes format, while IDs and codes do not.
Sources: https://vercel.com/design/guidelines · https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat · research/03 X104
Verified: 2026-12-20

### i18n.language-switch · Language from the browser, with a visible switcher
Tier: flow · Grade: V · P2
Surfaces: product.multi-locale
Platforms: web, ios, android, desktop
Requires: trait:multi-locale
Is: The first visit picks the language from the browser's preferences, a switcher labelled in each language's own name lets people override it, the choice is remembered, and brand and code tokens are marked not to be translated.
Fit: Products offered in more than one language. W3C i18n: "Be wary about using IP addresses or other location services to guess the language", give "some way to indicate that they want to stay in their preferred language", and remember the choice. Vercel: "Detect language via Accept-Language header & navigator.languages. Never rely on IP/GPS for language", and wrap brand names and code tokens in `translate="no"`, which MDN says is "respected by automatic translation systems such as Google Translate".
Avoid: Flags as language labels: W3C says they "are not appropriate for linking to pages that are simply translations". Redirecting on every visit by Accept-Language once a person has chosen otherwise. Hiding the switcher in a settings page when there are only a few languages (W3C: keep them visible). Region and language merged into one control when they vary independently (a French speaker in Canada pricing in CAD).
Fit-facts: state_in_url, is_anchor, p.traits, p.audience
Forms:
- negotiated-default [none]: the server or first render chooses from `Accept-Language`/`navigator.languages` against the supported list, then stops guessing once a choice exists.
- own-name-switcher [none]: a visible control listing "English, Deutsch, 日本語" each with `lang` and `hreflang` set, linking to the same page in that language.
- locale-in-url [none]: the language lives in the path (`/de/…`) so links, caches and search engines carry it, with `<link rel="alternate" hreflang>`.
Costs: a11y 3.1.1 and 3.1.2 (`lang` on the page and on each language name in the switcher, so screen readers pronounce them) · effort S to M · storing the choice (cookie or account setting); cache keys must vary by language
Build: On first request without a saved choice, match `Accept-Language` against supported locales (with fallbacks such as pt-BR → pt); after a choice, store it in a cookie or the account and always honour it over the header. Render switcher items as real links (`<a href="/de/pricing" hreflang="de" lang="de">Deutsch</a>`). Add `translate="no"` to brand names, product names, code and identifiers. Keep region (currency, formats) a separate setting where it can differ.
Verify: With the browser set to German, a first visit opens in German; switching to English via the switcher and reloading keeps English, a VPN in another country changes nothing, and the brand name is untouched by Chrome's page translation.
Sources: https://www.w3.org/International/questions/qa-site-conneg · https://vercel.com/design/guidelines · https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/translate · research/03 X105
Verified: 2026-12-20
