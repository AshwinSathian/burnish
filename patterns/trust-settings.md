# Trust and settings
Contents: notif.granular, notif.panel, trust.export, trust.cancel-easy, trust.all-in-price, trust.price-at-choice

### notif.granular · Notification settings per event and channel
Tier: flow · Grade: V · P2
Surfaces: product.settings-notifications
Platforms: web, ios, android, desktop
Is: An in-app notification settings screen lets people turn each kind of notification on or off per channel (push, email, in-app), with non-urgent kinds off or batched by default and marketing off until opted in.
Fit: Any product that sends more than one kind of notification. Apple HIG: "Make sure people can manage their notification settings within your app"; marketing needs "explicit permission" through an interface that "gives people a clear way to opt in or out"; "Use the Time Sensitive interruption level only for notifications that are relevant in the moment" and "Never use the Time Sensitive interruption level to send a marketing notification." Without granular controls the only exit from one noisy kind is the OS switch that silences everything, including what matters.
Avoid: Products that send one kind of message (a single receipt, a password reset): one switch is the honest control. A matrix of every event times every channel for a product with a handful of events, which turns a setting into a chore: group by what the user cares about (mentions, assignments, billing). Making security and legal notices switchable (sign-in from a new device, terms changes): they stay on and the screen says why.
Fit-facts: count_in_container, toast_count, p.frequency, p.traits
Forms:
- by-category [none]: a short list of categories in the user's terms, each with channel switches; quiet defaults for digest-like categories.
- by-level [none]: categories mapped to interruption level on Apple platforms (passive for recommendations, active by default, time sensitive only for events now or within an hour, critical only for health and safety).
- digest [none]: a daily or weekly summary option for low-urgency categories instead of each event.
Costs: a11y 4.1.2 (switch role and state), 1.3.1 (channel columns labelled for screen readers), 2.2.1 if any snooze has a timeout · effort M · every send path must read the preference, which is the real work
Build: Model preferences as category × channel with server-side defaults; route every send through one preference check; use `role="switch"` or native toggles saved per control (form.autosave-vs-explicit); link the settings from every notification email footer and push payload; set iOS `interruptionLevel` per category.
Verify: Turn off one category's email and trigger that event: no email arrives, the in-app item still appears, and other categories still send.
Sources: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/managing-notifications.json · research/03 X67
Verified: 2026-12-20

### notif.panel · A notification panel that keeps what toasts said
Tier: flow · Grade: V · P2
Surfaces: product.notifications
Platforms: web, ios, android, desktop
Is: Every async event the app announces with a toast or push is also stored in an in-app panel or inbox, in time order, where it can be read later.
Fit: Products with background or multi-user events: jobs finishing, mentions, approvals, imports, failed syncs. Carbon: panels serve users who "may need to reference their notifications later" and work "in conjunction with toasts". WCAG Understanding 2.2.1: a message that disappears after a few seconds does not fail the criterion when the information can be found elsewhere, its example being new mail still in the Inbox, so a durable panel is what makes short toasts defensible.
Avoid: Products whose only events are the direct results of the user's own action on the screen in front of them (a saved form): the result on screen is the record and a panel would be empty noise. Single-user tools with no background work. Do not let the panel become a second inbox that duplicates email and is never read: send each event once per channel and do not repeat unread ones (Carbon: "Don't send the same notification multiple times").
Fit-facts: toast_count, toast_errors, p.traits, p.frequency
Forms:
- bell-panel [none]: a header control with an unread count opening a panel, newest first, grouped by source or urgency, each item linking to its object.
- inbox-page [none]: a full page with filters and read/unread for products where notifications are work items (reviews, approvals).
- activity-feed [none]: a per-record history in place of a global panel, where events belong to one object (status.activity-history covers the full log).
Costs: a11y 4.1.3 (new item announced once, politely), 2.4.3 (focus moves into the panel and returns to the bell), 2.2.1 (panel is the alternative to timed toasts), 1.4.1 (unread not by colour alone) · effort M · storage, unread state per user, and push-to-panel sync
Build: Persist an event row per user with read state; push new items over the app's existing realtime channel or poll; the bell shows a count with an accessible name ("Notifications, 3 unread"); opening the panel marks visible items read only when the user acts or after they are shown, per the product's rule; link each item to its object.
Verify: Trigger a background event, let the toast expire, then open the panel: the same message is there with a link to its object and an unread mark.
Sources: https://carbondesignsystem.com/patterns/notification-pattern/ · https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html · research/03 X68
Verified: 2026-12-20

### trust.export · Export your data
Tier: flow · Grade: LAW · P2
Surfaces: product.records
Platforms: web, ios, android, desktop
Requires: trait:records
Is: People can download the data they put into the product, from settings and without contacting support, in a structured, machine-readable format.
Fit: Any product that holds user-created records (notes, contacts, transactions, projects). Law, EU and UK: GDPR Article 20(1) gives the data subject the right to receive personal data "which he or she has provided to a controller, in a structured, commonly used and machine-readable format" and to transmit it "without hindrance", where processing is based on consent or contract and is automated; 20(2) adds direct transfer "where technically feasible". Beyond the law, an export path is the answer to the lock-in question users ask before trusting a tool with their work.
Avoid: Exports that include other people's personal data without their consent: Article 20(4) says the right "shall not adversely affect the rights and freedoms of others" (a team member's private messages in a shared workspace). PDF-only or screenshot-style exports presented as the export: they are not machine-readable. Products that store no user-provided data (a calculator, a read-only content site).
Fit-facts: p.traits, p.audience, p.purpose
Forms:
- self-serve-file [none]: a settings action that builds a JSON or CSV archive (attachments alongside) and emails or offers a download link when ready.
- per-view-csv [none]: CSV export of the current table or filtered list, for everyday use, alongside the full archive.
- direct-transfer [none]: an API or import into a named competitor or open format (Art. 20(2)), for products where migration is common.
Costs: a11y 4.1.3 (export progress and completion announced), 2.2.1 if download links expire before a user can act · effort M · background job, archive size, link expiry, rate limits, and a decision on what counts as "provided by" the user
Build: Queue an export job per user, write documented JSON (stable field names, ISO dates, IDs that link records) plus CSV for tabular data, store it behind a signed, expiring URL, and notify when ready; include attachments in their original format; log exports for security review.
Verify: From settings, request an export without contacting anyone: a file arrives that opens in a text editor or spreadsheet and contains every record the user created.
Sources: https://gdpr-info.eu/art-20-gdpr/ · research/03 X70
Verified: 2026-12-20

### trust.cancel-easy · Cancel the way you signed up
Tier: flow · Grade: LAW · P2
Surfaces: product.subscription
Platforms: web, ios, android, desktop
Requires: trait:subscription
Is: A subscription signed up for online can be cancelled online, from account settings, in a few steps with no required call, chat or retention maze.
Fit: Any recurring paid plan. Law: California Bus. & Prof. Code §17602(d), for subscriptions accepted online, requires termination "exclusively online, at will, and without engaging any further steps that obstruct or delay", by "A prominently located direct link or button" or an immediate termination email; §17602(e)(2) allows a retention offer only alongside a continuously visible "click to cancel" link or button. Germany, BGB §312k: a button labelled "Verträge hier kündigen" leading to a confirmation page with a "jetzt kündigen" button, both permanently available and directly and easily reachable; without it the consumer may cancel at any time without notice. EU, DSA Art. 25(3)(c) names "making the procedure for terminating a service more difficult than subscribing to it" as a deceptive design example for online platforms. US federal: the FTC's 2024 click-to-cancel rule was vacated in July 2025 (research/03, secondary sources; not re-checked here).
Avoid: In-app purchases billed by Apple or Google: cancellation is in the store's subscription settings, so the product's job is a direct link there, not its own flow. Do not apply this to one-off purchases or free accounts (account deletion is a separate flow). Retention offers are not banned, but an offer that must be declined before the cancel control appears is the obstruction the laws describe.
Fit-facts: p.traits, p.platforms, p.audience
Forms:
- settings-cancel [none]: "Cancel subscription" in billing settings, one confirmation stating the end date and what is lost, then a confirmation email.
- offer-beside-cancel [none]: a pause or discount offer shown with the cancel control visible and working at the same time (§17602(e)(2)).
- statutory-button [none]: for German consumers, the labelled two-step button pair of §312k, reachable without signing in only where the law requires.
Costs: a11y 3.3.4 (confirm before a financial change), 2.4.4 and 2.4.6 (the cancel link named plainly), 3.2.3 (same place in navigation as billing) · effort S-M · business pushback on retention, and per-jurisdiction legal review the catalogue cannot replace
Build: Put cancel in the same settings area as the plan, one click from the plan name; confirm with the end-of-term date and keep access until then; send a confirmation email; for store-billed plans deep-link to the App Store or Play subscription page. Count signup steps and make cancel no longer.
Verify: Starting from a signed-in session, cancel the subscription without a phone call, chat or email exchange, in no more steps than signing up took, and receive a confirmation.
Sources: https://codes.findlaw.com/ca/business-and-professions-code/bpc-sect-17602/ · https://www.gesetze-im-internet.de/bgb/__312k.html · https://www.eu-digital-services-act.com/Digital_Services_Act_Article_25.html · research/03 X71
Verified: 2026-12-20

### trust.all-in-price · Show the total price from the first price
Tier: flow · Grade: LAW · P2
Surfaces: product.checkout
Platforms: web, ios, android, desktop
Is: The first price a buyer sees includes every mandatory fee and charge, with any breakdown below it, instead of fees appearing at the last step.
Fit: E-commerce, ticketing, travel and lodging, marketplaces with service fees, SaaS with mandatory per-seat or platform fees. Law, UK: the CMA's guidance under the Digital Markets, Competition and Consumers Act 2024 says "In the invitation to purchase, you must give the customer the total price of the product" and "It's illegal to hide additional fees, taxes or other charges that the customer will have to pay until later". US: the FTC fees rule (16 CFR 464, effective 12 May 2025) covers live-event tickets and short-term lodging: "A business must display the total price more prominently than other pricing information." Research: Baymard's abandonment list puts "Extra costs too high (shipping, tax, fees)" first at 40%, and "couldn't see / calculate total order cost up-front" at 12%.
Avoid: Truly optional extras (insurance, priority delivery) should stay out of the total and be shown as options (CMA; the FTC rule also excludes optional add-ons, government charges and shipping, which must still be disclosed before payment). Tax that cannot be known before the address is given: show an estimate labelled as one, not a bare pre-tax price. B2B pricing quoted before tax by convention, where showing tax-inclusive prices would mislead.
Fit-facts: p.purpose, p.audience, p.platforms
Forms:
- total-first [none]: the headline price is the all-in total; a "Price breakdown" disclosure lists components and never outweighs the total (FTC FAQ: itemisation "must not overshadow the total price").
- estimate-with-location [none]: an estimated total using the visitor's region, updated when the address is entered, labelled as an estimate.
- cheapest-delivery-shown [none]: where delivery is mandatory, the cheapest option is included until another is chosen (CMA).
Costs: a11y 1.3.1 (breakdown associated with the total), 4.1.3 (total change announced when options change) · effort M · tax and shipping estimation before checkout, and per-jurisdiction legal review
Build: Compute mandatory fees in the pricing service, not in the last checkout component; render the total on listing, product and cart pages from the same function; show components in a `<details>` breakdown; announce total changes with a polite live region.
Verify: Compare the first price shown on a listing with the amount on the payment step for the same item and default options: they match, or the difference is a labelled optional extra or an estimate made exact by the address.
Sources: https://www.gov.uk/government/publications/price-transparency-cma209/providing-clear-and-accurate-information-about-prices-summary · https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions · https://baymard.com/lists/cart-abandonment-rate · research/03 X72
Verified: 2026-12-20

### trust.price-at-choice · An option's price beside the option
Tier: flow · Grade: R · P2
Surfaces: input.radio, input.select, input.checkbox
Platforms: web, ios, android, desktop
Requires: trait:subscription
Is: Where a choice changes what the buyer pays (delivery speed, a plan, an add-on), each option shows its price or price difference beside its label, and options with no charge say so.
Fit: Delivery, plan and add-on pickers where the cost of a choice first appears in the order summary (research/01 E5#3). Baymard: the delivery estimate "should appear prominently alongside the cost of each option", and 40% of US shoppers who abandoned gave "Extra costs too high (shipping, tax, fees)" as a reason, 12% that they could not see or work out the total up front. The UK CMA names "subsequently introducing additional mandatory charges" after a headline price as drip pricing. GOV.UK radios take a short hint per item, which is where the price goes.
Avoid: A price that cannot be known yet (shipping before the address): say that a charge applies and when it will be shown, not a figure that later changes; Baymard found shoppers read a shown date "as a clear promise", and a price is the same. A paid option selected by default (GOV.UK: "Do not pre-select radio options"). Mandatory fees: those belong in the first price, which is trust.all-in-price.
Fit-facts: count_in_container, p.traits, p.purpose
Forms:
- price-in-label [none]: the amount at the end of each option's row, "Included" or "Free" on the ones that cost nothing.
- delta-from-selected [none]: each option shows the difference from the one now chosen ("+$3"), with the running total visible near the choice.
Costs: a11y 1.3.1 (the price is part of the option's label or description), 3.2.2 (a total that updates must not move focus) · effort S · prices must come from the same source as the summary
Build: Render the amount from the data the order total is computed from, never a copy. Put it inside the `<label>` or tie it with `aria-describedby`. Format with the reader's locale (i18n.locale-format).
Verify: Change the option and compare: the amount beside it equals the change in the order total, and no charge appears in the summary that was not shown beside a choice or in the first price.
Sources: https://baymard.com/research-articles/shipping-speed-vs-delivery-date · https://baymard.com/lists/cart-abandonment-rate · https://www.gov.uk/government/publications/unfair-commercial-practices-cma207/unfair-commercial-practices · https://design-system.service.gov.uk/components/radios/ · research/01 E5#3
Verified: 2026-12-27
