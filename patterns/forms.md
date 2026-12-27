# Forms
Contents: form.validation-timing, form.focus-first-error, form.submit-stays-enabled, form.autosave-vs-explicit, form.save-status, form.draft-recovery-guard, form.paste-friendly, form.forgiving-formats, form.typeable-dates, form.otp, form.passkey-autofill, form.autocomplete-tokens, form.address-lookup, form.name-fields, form.one-thing-per-page, form.no-redundant-entry, form.smart-defaults, form.field-sizing, form.customizable-select, form.textarea-submit, form.label-above, form.grouped-digits

### form.validation-timing · Validate on leave, clear on fix
Tier: flow · Grade: R · P1
Surfaces: form
Platforms: web, ios, android, desktop
Is: A field is checked when the user leaves it (or when a fixed-length field reaches its length), and an error already shown clears on the keystroke that fixes it.
Fit: Any form with fields that can be wrong in a checkable way: email, card, postcode, username. Wroblewski's test with Etre (22 users, six variants) found the best inline variant against submit-only validation gave "+22%" success, "−22%" errors, "+31%" satisfaction and "−42%" completion time; validating after the field beat validating while typing by 7–10 s, and "before and while" had the worst error rate and satisfaction. Baymard: "31% of sites fail to provide inline validation", and once shown "the error message must live update on a keystroke level".
Avoid: Empty required fields on a first pass through a long form: blur on an untouched field is premature, leave "required" to submit. Open-ended text (bios, comments) where there is no wrong answer to check. Async checks that cost a request per blur on a metered or rate-limited API without a debounce. Do not apply blur timing to fields with strict, visible rules the user is building toward (new password rules, username availability): Wroblewski used the "while" method with a short delay there, which is feedback.live-requirements, not this.
Fit-facts: validates_on, p.frequency, p.input
Forms:
- blur-then-live [none]: validate on blur once the field has had input; after the first error, re-validate per keystroke so the message clears the moment it is fixed. The default.
- length-complete [none]: fixed-length fields (OTP, card number, CVC, postcode of a known country) validate when the length is reached, not on blur (Baymard).
- positive-confirm [none]: a quiet valid mark on fields users often get wrong (email, card). Baymard: positive inline validation "removes some cognitive load". Skip it on trivially valid fields, where it is noise.
Costs: a11y 3.3.1 (error identified in text), 3.3.3 (suggestion), 1.4.1 (not colour alone), 4.1.3 or aria-describedby so the message is read; never move focus on blur · effort S-M · form libraries often default to onSubmit or onChange and need a touched/dirty gate
Present-when: validates_on=blur
Absent-when: validates_on=submit or validates_on=input or validates_on=none
Build: Track touched per field; on blur of a touched, non-empty field run the check and set `aria-invalid="true"` plus an `aria-describedby` message next to the field; once a field is invalid, run the check on `input` and clear as soon as it passes. In react-hook-form the nearest mode is `mode: 'onTouched'` (first check on blur, then on every change); it also flags an empty required field on blur, so in long forms leave the required rule to submit. Elsewhere use the library's equivalent. Server checks (username taken) debounce and show nothing until the reply. Keep the submit-time pass (form.focus-first-error) for the fields never visited.
Verify: Type one character into an email field and tab away: an error appears; type the rest: it clears before you leave the field; an untouched required field shows nothing until submit.
Sources: https://alistapart.com/article/inline-validation-in-web-forms/ · https://baymard.com/blog/inline-form-validation · research/03 X33 · research/02 M4.1
Verified: 2026-12-20

### form.focus-first-error · Focus the first error on submit
Tier: flow · Grade: V · P2
Surfaces: form
Platforms: web, ios, android, desktop
Is: A submit that fails validation moves keyboard focus to the first invalid field, or to an error summary that links to each one, instead of leaving focus on the button.
Fit: Every form with more than a couple of fields, and above all long forms where the first error is off screen. Vercel: "Show errors next to their fields; on submit, focus the first error." GOV.UK: "Always show an error summary when there is a validation error, even if there's only one", move focus to it, and prefix the page title with "Error: " so screen readers announce it first.
Avoid: Moving focus on blur or while typing (that is form.validation-timing's job, and stealing focus mid-entry is disorienting). A summary on a one- or two-field inline form (search, a single rename field) where the error sits beside the only field. Scrolling the field under a sticky header without a scroll offset.
Fit-facts: validates_on, count_in_container, p.input
Forms:
- focus-field [none]: focus the first invalid field in DOM order; its inline message is read via aria-describedby. Suits short and medium forms.
- error-summary [none]: a "There is a problem" box at the top of main, focused on failure, each item a link to its field (first sub-field for dates, first option for radios), wording identical to the inline messages (GOV.UK). Suits long forms and server-side validation on page reload.
Costs: a11y 3.3.1, 2.4.3 (focus order), 4.1.3; summary links must move focus, not only scroll · effort S · page-title prefix needs router access in SPAs
Build: On failed submit, collect invalid fields in DOM order and call `.focus()` on the first (or on the summary with `tabindex="-1"`); rely on `scroll-margin-top` from the app's sticky-header height so the field is not hidden (layout.anchor-offset). For server round trips, render the summary and set `document.title = "Error: " + title`.
Verify: Submit a form with errors in the 1st and 4th fields using only the keyboard: focus lands on the first error (or the summary), and the screen reader announces the message.
Sources: https://vercel.com/design/guidelines · https://design-system.service.gov.uk/components/error-summary/ · research/03 X34
Verified: 2026-12-20

### form.submit-stays-enabled · Submit stays enabled until the request starts
Tier: flow · Grade: V · P1
Surfaces: form.submit
Platforms: web, ios, android, desktop
Is: The submit button is never disabled for an invalid or incomplete form; pressing it reveals the errors, and it disables only while the request is in flight.
Fit: Every data-entry form. Vercel: "Keep submit enabled until submission starts" and "Allow submitting incomplete forms to surface validation feedback." GOV.UK: "Disabled buttons have poor contrast and can confuse some users, so avoid them if possible." A dead button gives no reason and no focus target, so keyboard and screen-reader users cannot find what is missing.
Avoid: Non-form unavailability (no permission, item locked, plan limit): there the action really is unavailable and feedback.disabled-says-why applies. Single-field confirm-by-typing guards (type the repo name) where the disabled state is the safety mechanism. Do not drop the in-flight disable: double submits from slow networks, OS double-click habits and tremor are GOV.UK's named reasons to block repeat presses.
Fit-facts: disabled_until_valid, pending_state, p.input
Forms:
- enabled-then-pending [none]: enabled while idle; on press with errors, run form.focus-first-error; on a valid press, set aria-busy and block repeats until the reply.
- aria-disabled-inflight [none]: in flight, use `aria-disabled="true"` and ignore clicks instead of the `disabled` attribute so focus stays on the button (MWG preference noted in research/02).
Costs: a11y 3.3.1, 4.1.2 (busy state exposed), 2.4.3 (focus not lost when the button disables) · effort S · server must still dedupe: an idempotency key per submission
Conflicts: feedback.disabled-says-why
Present-when: disabled_until_valid=false
Absent-when: disabled_until_valid=true
Build: Remove `disabled={!isValid}`-style bindings. On submit: if invalid, show errors and focus the first; else set a submitting flag that blocks re-entry, show progress on the button using the app's own spinner, send an `Idempotency-Key` header (Vercel), and re-enable on any reply. GOV.UK's `data-prevent-double-click` is the no-framework version.
Verify: Open the form empty and press submit: the button responds and focus lands on the first error; fill it and double-click submit with the network throttled: one request is sent.
Sources: https://vercel.com/design/guidelines · https://design-system.service.gov.uk/components/button/ · https://github.com/raunofreiberg/interfaces · research/03 X47 · research/02 M4.2
Verified: 2026-12-20

### form.autosave-vs-explicit · Save model by control type
Tier: flow · Grade: V · P2
Surfaces: form.settings
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: Imperative controls (switches, segmented controls, custom single-selects) save the moment they change, declarative ones (text, checkbox and radio groups, native selects) save on an explicit Save, and one form never mixes the two.
Fit: Settings pages and preference panels. Primer's rule, from the product that has the most settings surfaces of any web app most developers use: explicit save "in declarative controls", automatic for toggles and segmented controls, and "never mix save patterns in a single form". A switch that waits for a Save button lies about its state; a text field that saves per keystroke saves half-typed values.
Avoid: Anything with billing, security or access consequences (plan change, 2FA, visibility to the public, member removal): those need an explicit confirm whatever the control. Multi-field settings that are only valid together (SMTP host plus port plus password): save them as one explicit form. Native apps on iOS, where Settings-style toggles always apply at once: the explicit half rarely applies there.
Fit-facts: pending_state, optimistic, p.platforms
Forms:
- per-control-auto [none]: each switch or segment writes on change, with form.save-status near it. Suits a page of independent toggles.
- section-explicit [none]: one Save per form, bottom left of the form, or bottom right in a dialog with Cancel to its left (Primer); only one save button on a page.
- inline-edit-explicit [none]: a single field edited in place with its own Save and Cancel right beside it (Primer), for a name or a description inside an otherwise read-only page.
Costs: a11y 4.1.3 (a saved state is announced), 3.3.4 for legal or financial settings (reversible, checked or confirmed) · effort S-M · autosaved controls need a failure path that reverts the control
Build: Classify each control; give toggle and segment handlers their own mutation with optimistic state and revert on failure; wrap text and grouped inputs in a `<form>` with one submit; split a mixed page into separate sections with their own headings. Keep user input in the form after an explicit save fails (Primer: "the user's data should be preserved in the form").
Verify: Change a switch and reload: it persisted; type in a text field and reload without saving: the guard or the unchanged value shows it did not; no form on the page has both a Save button and a control that saved without it.
Sources: https://primer.style/product/ui-patterns/saving/ · research/03 X35
Verified: 2026-12-20

### form.save-status · Save status near what was saved
Tier: flow · Grade: V · P2
Surfaces: form.autosave
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: An autosaving form or editor shows a persistent, small status (Saving, Saved, Offline, Couldn't save with a retry) next to the content it describes.
Fit: Autosaving editors, documents, canvas tools and settings toggles where no button press marks the moment of saving. Primer: for automatic saves "it should be obvious whether the field saved", with an inline message when the change is out of view.
Avoid: Explicit-save forms, where the button's own pending and done state is the status. A save tick that sits beside a field and reads as validation: Primer warns a saved indicator "could be mistaken as a validation status". Showing save confirmation as a toast on every keystroke-driven save (Primer: "avoid using a toast"; it also floods a live region).
Fit-facts: pending_state, toast_count, error_retry, p.frequency
Forms:
- document-status [none]: one status line in the editor chrome ("Saved", "Saving…", "Offline, changes kept on this device", "Couldn't save · Retry"). Suits editors.
- per-control-status [none]: a short "Saved" beside the switch that just changed, fading to nothing after a few seconds, with errors persisting until resolved. Suits settings pages.
- status-fade [micro]: the Saved word fades in and out with opacity inside the app's short-duration token; errors never fade.
Costs: a11y 4.1.3 (role="status", polite; error with role="alert"), 1.4.1, 2.2.1 when an error message would time out, 2.3.3 for the fade · effort S
Conflicts: overlay.toast-stack
Build: A `role="status"` element holding one of four states driven by the save mutation; debounce announcements so a burst of edits produces one "Saved"; on failure keep the content, show the error with a Retry control and keep it until a save succeeds; offline state from `navigator.onLine` and the failed request, not from one alone.
Verify: Edit, then block the save request in DevTools: the status changes to an error with Retry and stays; unblock and press Retry: it returns to Saved and a screen reader hears it once.
Sources: https://primer.style/product/ui-patterns/saving/ · https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html · research/03 X9
Verified: 2026-12-20

### form.draft-recovery-guard · Keep drafts, warn before losing them
Tier: flow · Grade: V · P2
Surfaces: form.long
Platforms: web, ios, android, desktop
Is: Text typed into a long form or composer survives a reload, crash or accidental navigation, and leaving with unsaved changes asks first.
Fit: Composers, long applications, comment and review boxes, anything where minutes of typing can be lost to a stray swipe-back or tab close. Vercel: "Warn before navigation when data could be lost." Primer suggests `beforeunload` for unsaved changes.
Avoid: Untouched or unchanged forms: a guard that fires on every exit is a false alarm users learn to dismiss. Autosaving editors, where nothing is unsaved and form.save-status is the answer. Shared or public machines and secrets: never persist passwords, card numbers or one-time codes to local storage. Relying on `beforeunload` on mobile: MDN says it "is not reliably fired, especially on mobile platforms".
Fit-facts: state_in_url, p.input, p.frequency
Forms:
- leave-guard [none]: a browser `beforeunload` prompt plus an in-app router blocker while the form is dirty. The browser shows only a generic string.
- local-draft [none]: the draft is written to localStorage or IndexedDB on change, keyed by form and record, restored with a visible "Restored your draft · Discard" line, expiring after the app's chosen window.
- server-draft [none]: drafts saved to the account so they follow the user across devices. Suits mail and long applications.
Costs: a11y 3.3.4 for submissions with legal or financial weight, 3.3.7 within one process · effort S (guard) to M (draft store with expiry and discard) · privacy review for what is stored locally
Conflicts: form.autosave-vs-explicit
Build: Add the `beforeunload` listener only while the form is dirty and remove it on save (MDN and web.dev: an always-on listener is discouraged; `unload` must never be used, it costs bfcache); block in-app route changes with the router's blocker; write drafts on `input` with a debounce and also on `visibilitychange` to hidden, which MDN calls the reliable signal on mobile.
Verify: Type a paragraph, then reload: it comes back with a Discard option; type again and click a nav link: a prompt appears; save, then leave: no prompt.
Sources: https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event · https://web.dev/articles/bfcache · https://vercel.com/design/guidelines · research/03 X36 · research/02 M4.8
Verified: 2026-12-20

### form.paste-friendly · Paste always works and is cleaned up
Tier: flow · Grade: V · P2
Surfaces: input
Platforms: web, ios, android, desktop
Is: Every field accepts paste, and pasted values are normalised (spaces in card numbers, a whole code into split boxes, a formatted phone number) instead of rejected.
Fit: Authentication and payment above all, then any field whose value usually comes from elsewhere (IBAN, tracking number, API key, address). WCAG 2.2 Understanding 3.3.8 lists "Blocking people from pasting into authentication fields" as a failure, says of codes "it must be possible for a user to at least paste the code", and names password managers as the expected aid. Vercel: "Never disable paste in `<input>` or `<textarea>`."
Avoid: There is no product where blocking paste is right; the trade-offs are in normalisation. Do not silently strip characters that matter (a leading +, letters in a postcode, case in an API key or password). Do not reformat a pasted password or secret at all.
Fit-facts: autocomplete_missing, otp_ready, p.audience
Forms:
- allow [none]: remove every `onpaste` preventDefault and `autocomplete="off"` on credential fields.
- normalise-on-paste [none]: strip spaces, dashes and brackets from numeric identifiers on paste and show the cleaned value, keeping the caret at the end.
- distribute-code [none]: a pasted six-digit code fills all boxes of a split OTP and submits or moves to the button.
Costs: a11y 3.3.8 (AA), 1.3.5 · effort S · security teams sometimes asked for paste blocking; WCAG 3.3.8 is the answer to cite
Build: Grep for `onPaste`/`paste` handlers calling `preventDefault` and delete them; for normalisation read `event.clipboardData.getData('text')`, clean it, set the value and dispatch `input` so validation and frameworks see it; leave password and secret fields untouched.
Verify: Paste a password, a code with a space in it, and "4242 4242 4242 4242" into their fields: all are accepted, and the card and code arrive without spaces.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html · https://vercel.com/design/guidelines · research/03 X37
Verified: 2026-12-20

### form.forgiving-formats · Accept any reasonable format
Tier: flow · Grade: V · P2
Surfaces: input.formatted
Platforms: web, ios, android, desktop
Is: Phone numbers, dates, IDs and amounts accept whatever separators, spacing and leading zeros people type, and the app normalises them, instead of a mask or pattern that rejects keystrokes.
Fit: Phones, dates, card numbers, sort codes, IBANs, currency amounts, product codes. GOV.UK: "Let users enter phone numbers in whatever format is familiar to them" and allow "additional spaces, hyphens, dashes and brackets"; it advises against input masking because it makes it harder to "type a number in their preferred way". NN/g on dates: "Do not require users to enter special characters to format dates."
Avoid: Display-only formatting is fine (a total rendered with grouping); the pattern is about input. Live as-you-type grouping on amounts is a craft choice with a cost: only where the team will test caret position, delete-across-separator and screen-reader readout (research/02 M4.7). Fields where the separator carries meaning (a version number, a time with seconds) must not have it stripped.
Fit-facts: autocomplete_missing, p.audience, p.input
Forms:
- normalise-on-blur [none]: accept anything, normalise to the canonical form on blur and show it, validate the normalised value. The default.
- format-as-you-type [none]: grouping separators inserted while typing a number, only with tested caret handling and the raw value exposed to assistive tech (research/02 M4.7, Family's amount input).
- server-normalise [none]: the field is free text and the server parses it (libphonenumber for phones, as GOV.UK recommends).
Costs: a11y 3.3.1, 3.3.3, 1.3.5 · effort S · masks often break paste and autofill (research/03, practitioner claim, not measured)
Build: Remove mask libraries (`react-input-mask`, `IMask`, `cleave`) and strict `pattern=` that rejects punctuation; parse with a library suited to the type (libphonenumber for phones); use `type="tel"` or `inputmode="numeric"` for the keyboard, never `type="number"` for identifiers; tell users the country expectation in the hint, not by rejecting.
Verify: Enter "+44 (0)20 7946-0000", "020 7946 0000" and "02079460000": all are accepted and stored as the same number.
Sources: https://design-system.service.gov.uk/patterns/telephone-numbers/ · https://www.nngroup.com/articles/date-input/ · research/03 X38 · research/02 M4.7
Verified: 2026-12-20

### form.typeable-dates · Dates can always be typed
Tier: flow · Grade: V · P2
Surfaces: input.date
Platforms: web, ios, android, desktop
Is: A date field accepts typed input in every case; a calendar picker is an addition for near dates, never the only way in.
Fit: Birth dates, expiry dates, historic dates, and any date further than a few weeks away. NN/g: typing is "the most efficient one, especially when the date is further away in the past (e.g., birthdate)"; "We recommend that you allow users to type the date even if other input methods are available"; split month/day/year dropdowns "require a lot of unnecessary steps" and "We advise against using this pattern."
Avoid: Pure picker-only flows are wrong, but a picker-first layout is right for near-term scheduling (bookings, due dates this month), where the weekday and availability matter more than speed (NN/g: calendars for dates "close to the present time"). GOV.UK's three-field date input is for dates "they'll already know"; do not use it when users are unlikely to know the exact date. Numeric-only display of ambiguous dates (03/04) for an international audience.
Fit-facts: autocomplete_missing, p.audience, p.purpose
Forms:
- three-fields [none]: day, month, year text inputs with `inputmode="numeric"`, never auto-tabbing between them, accepting month names ("jan", "january") (GOV.UK). For known dates such as a birth date.
- single-field-parsed [none]: one text field that parses many formats and echoes the parsed date with the month spelled out ("4 March 2027"), resolving day/month order ambiguity (NN/g: "Spell out the name of the month").
- typed-plus-picker [none]: either text form with a calendar button beside it for near dates.
Costs: a11y 1.3.5 (`bday-day`, `bday-month`, `bday-year` on birth dates), 3.3.1, 3.3.3 · effort S · native `type="date"` renders differently per browser and is not typeable in every mobile browser
Build: Replace read-only or picker-only fields and `<select>` triples with text inputs; on birth dates set `autocomplete` to `bday-day`/`bday-month`/`bday-year` (GOV.UK); parse leniently (leading zeros, any separator), show errors in GOV.UK's priority order (missing, impossible, other) highlighting only the faulty part.
Verify: Type a birth date 40 years back without touching a calendar, using "/", "-" and a month name in turn: all are accepted.
Sources: https://www.nngroup.com/articles/date-input/ · https://design-system.service.gov.uk/components/date-input/ · research/03 X39
Verified: 2026-12-20

### form.otp · One-field one-time code
Tier: flow · Grade: V · P1
Surfaces: input.code
Platforms: web, ios, android
Is: A one-time code is a single input with `type="text" inputmode="numeric" autocomplete="one-time-code"`, so the OS offers the code from SMS or mail and paste works.
Fit: Any SMS, email or authenticator code step. web.dev's checklist gives exactly those attributes, and says `type="number"` is "not recommended" (spinners, dropped leading zeros). WCAG 3.3.8 Understanding: "A service that requires manual transcription of a verification code is not compliant" unless paste or autofill works.
Avoid: Split boxes are acceptable only if paste into any box and OS autofill still fill all of them; they are the usual way this breaks. Do not auto-submit on the last digit when the code might be wrong-length or when submit triggers a costly action (payment approval), and never auto-submit a code into a different account context.
Fit-facts: otp_ready, autocomplete_missing, p.platforms
Forms:
- single-field [none]: one input, numeric keyboard, `pattern="\d{6}"` for the expected length, auto-submit when complete where the step does nothing irreversible.
- split-visual [none]: one real input styled as separate cells (cells drawn with CSS or overlays), so paste, autofill and the caret behave as one field.
- web-otp [none]: on Android Chrome, also call `navigator.credentials.get({otp: {transport: ['sms']}})` behind `'OTPCredential' in window`, with the SMS ending `@example.com #123456`.
Costs: a11y 3.3.8 (AA), 1.3.5, 3.3.1 · effort S · SMS needs the origin-bound last line for WebOTP
Present-when: otp_ready=true
Absent-when: otp_ready=false
Support: WebOTP limited (Chrome 93, Chrome Android 84, Edge 93, Safari 27 listed), checked 2026-12-20 on webstatus.dev; fallback: `autocomplete="one-time-code"` and paste, which need no API.
Build: Replace six `maxlength=1` inputs with one input carrying the three attributes; on iOS native set `textContentType = .oneTimeCode`, on Android rely on the SMS User Consent or Retriever API; end the SMS with `@<domain> #<code>`; feature-detect WebOTP and abort its request when the user types.
Verify: On a phone, request a code: the keyboard is numeric and offers the code from the message; paste "012345" on desktop: the leading zero is kept.
Sources: https://web.dev/articles/sms-otp-form · https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html · https://developer.mozilla.org/en-US/docs/Web/API/CredentialsContainer/get · research/03 X40 · research/02 M4.4
Verified: 2026-12-20

### form.passkey-autofill · Passkeys in the username autofill
Tier: flow · Grade: V · P2
Surfaces: form.sign-in
Platforms: web, ios, android, desktop
Requires: trait:sign-up
Is: The sign-in page starts a conditional WebAuthn request on load so saved passkeys appear in the username field's autofill list beside saved passwords.
Fit: Products with accounts that already support, or are adding, passkeys. web.dev: mark the field `autocomplete="username webauthn"` and "make a conditional WebAuthn `get` call when the sign-in page loads"; a user who picks a password continues the normal flow, so one form serves both. Passkeys also satisfy WCAG 3.3.8 without a memory test.
Avoid: Products with no account recovery path that works without the passkey: users who lose a device are locked out. Shared-device products (kiosks, family tablets). Any build that removes the password or other route before passkey adoption is broad. Third-party embedded sign-in frames where the relying-party id differs.
Fit-facts: autocomplete_missing, p.traits, p.audience
Forms:
- conditional-ui [none]: the conditional `get` on load, with passkeys mixed into autofill. The default.
- explicit-button [none]: a "Sign in with a passkey" button for browsers without conditional mediation and for users who skip autofill.
- upgrade-after-password [none]: after a password sign-in, offer to create a passkey (web.dev mentions conditional create).
Costs: a11y 3.3.8 (helps meet), 1.3.5 · effort M-L (WebAuthn server: fresh challenge per attempt, rpId match, user-verification flag check) · a pending promise that never resolves when the user picks a password, which code must tolerate
Support: WebAuthn widely available; conditional mediation is not tracked as its own feature on webstatus.dev, checked 2026-12-20; gate on `PublicKeyCredential.getClientCapabilities()` with `conditionalGet` (Chrome 133 per web.dev); fallback: the explicit passkey button and the password form.
Build: Add `webauthn` to the username field's autocomplete; on load, if `conditionalGet`, call `navigator.credentials.get({publicKey: {challenge, allowCredentials: [], userVerification: 'preferred'}, mediation: 'conditional', signal})`; abort it with the AbortController before any modal WebAuthn call; handle `NotAllowedError` and `AbortError` silently; verify the UV flag server-side (web.dev).
Verify: With a passkey saved for the site, focus the username field: the passkey is offered in the autofill list and signs in without typing.
Sources: https://web.dev/articles/passkey-form-autofill · https://developer.mozilla.org/en-US/docs/Web/API/CredentialsContainer/get · research/03 X41
Verified: 2026-12-20

### form.autocomplete-tokens · Correct autocomplete, type and inputmode
Tier: flow · Grade: V · P1
Surfaces: input
Platforms: web, ios, android
Is: Every field of a known purpose carries the right `autocomplete` token, `type` and `inputmode`, so browsers and password managers fill it and phones show the right keyboard.
Fit: Sign-up, sign-in, checkout, profile and address forms. WCAG 1.3.5 (AA) requires the purpose of fields "collecting information about the user" to be programmatically determinable, with `autocomplete` as the HTML technique. Vercel: "Set `autocomplete` & meaningful `name` values to enable autofill" and "Use the right `type` & `inputmode`."
Avoid: Fields about someone other than the user (a gift recipient, a patient being registered by staff): 1.3.5 does not cover them and autofill would fill the wrong person's data, so use `section-` or shipping tokens deliberately or none. Search boxes and in-app command fields, where browser history suggestions get in the way. Counter-evidence: Rauno's list says inputs "should disable spellcheck and autocomplete attributes most of the time"; that holds for app-internal fields (filters, rename), never for personal-data fields.
Fit-facts: autocomplete_missing, otp_ready, p.platforms
Forms:
- tokens [none]: `name`, `email`, `tel`, `street-address` or `address-line1`, `postal-code`, `cc-number`, `cc-exp`, `username`, `current-password`, `new-password`, `one-time-code`, `bday`.
- keyboard [none]: `type="email"`, `type="tel"`, `inputmode="numeric"` or `decimal`; `spellcheck="false"` and `autocapitalize="off"` on emails, codes and usernames (Vercel).
- native [none]: iOS `textContentType` and Android `autofillHints` with the same purposes.
Costs: a11y 1.3.5 (AA) · effort S
Present-when: autocomplete_missing=0
Absent-when: autocomplete_missing!=0
Build: Audit each input against the HTML autofill token list; prefer `new-password` on sign-up and change-password so managers generate and save; keep font-size at or above 16px on mobile inputs so iOS Safari does not zoom (Vercel, Rauno); give each field a stable `name`.
Verify: On a browser with saved data, autofill the sign-up and checkout forms: every personal field fills, and on a phone email shows the @ keyboard and codes show digits.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html · https://vercel.com/design/guidelines · https://github.com/raunofreiberg/interfaces · research/03 X42 · research/02 M4.6
Verified: 2026-12-20

### form.address-lookup · Address lookup with manual entry beside it
Tier: flow · Grade: R · P2
Surfaces: input.address
Platforms: web, ios, android
Is: Typing the start of an address offers matches that fill every address field on selection, while the ordinary fields stay visible for manual entry.
Fit: Checkout, delivery, sign-up and KYC forms where addresses are typed. Baymard: "55% of sites don't provide such a feature", "9% of manually entered addresses contained typos or misspellings", yet "69% of participants in testing opted to complete their address manually" when suggestions failed, so "conventional address fields should be displayed by default". GOV.UK: "Use an address lookup to collect UK addresses where possible."
Avoid: Lookup-only forms that hide the fields until a match is picked (Baymard saw "severe issues"). International products where the lookup covers only some countries: offer a textarea for the rest (GOV.UK). Rare-use internal tools where the per-lookup API cost outweighs typing. Requiring selection from the list to proceed.
Fit-facts: autocomplete_missing, p.audience, p.frequency
Forms:
- inline-typeahead [none]: suggestions under the first address line, selection fills the other fields, all fields stay editable.
- postcode-first [none]: postcode then a list of addresses at it, with "Enter address manually" (GOV.UK style, UK-heavy audiences).
- browser-autofill-only [none]: no third-party lookup, correct `address-*` tokens so saved addresses fill. The no-cost baseline.
Costs: a11y 4.1.2 and 1.3.1 for the combobox (aria-expanded, active option), 4.1.3 for the result count, 1.3.5 · effort M · a paid lookup API and its privacy terms
Build: Use an accessible combobox (ARIA APG pattern) on `address-line1`; on selection fill `address-line2`, `address-level2`, `address-level1`, `postal-code`, `country`; keep `autocomplete` tokens so browser autofill still wins when present; make postcode shorter than street fields and county optional (GOV.UK).
Verify: Type part of a real street: choosing a match fills all fields; type a made-up address: the fields accept it and the form submits.
Sources: https://baymard.com/blog/automatic-address-lookup · https://design-system.service.gov.uk/patterns/addresses/ · research/03 X43
Verified: 2026-12-20

### form.name-fields · Name fields that fit every name
Tier: flow · Grade: V · P2
Surfaces: input.name
Platforms: web, ios, android, desktop
Is: A name is asked as one full-name field where possible, accepts any characters and length, keeps the case typed, and never requires a family name.
Fit: Any product with users from more than one culture, and any sign-up. W3C i18n: "just use the full name as the user provides it", "don't require that people supply a family name", allow "hyphens, apostrophes, etc.", "Forms should preserve the case the user enters", and ask separately how to address the person. GOV.UK: "A single name field can accommodate the broadest range of name types."
Avoid: Where a downstream system legally needs parts (passport, airline, bank KYC): then use labelled parts (GOV.UK: "Given names" and "Family name" for international users) and say why. Do not generate a greeting by splitting a full name on spaces; ask for a preferred name instead.
Fit-facts: autocomplete_missing, p.audience, p.purpose
Forms:
- full-name [none]: one field, `autocomplete="name"`, plus an optional "What should we call you?" field.
- labelled-parts [none]: `given-name` and `family-name` when parts are required, family name optional unless the law needs it.
Costs: a11y 1.3.5, 3.3.2 (labels) · effort S, but the schema migration from first/last columns can be M
Build: Remove `^[A-Za-z]+$`-style validators and first-letter capitalisation; store UTF-8 with no short length cap; drop the title field (GOV.UK: "Avoid asking users for their title"), or make it an optional text input.
Verify: Enter "O'Brien-Núñez", "José María de la Cruz" and the single name "Suharto": all are accepted and shown back exactly as typed.
Sources: https://www.w3.org/International/questions/qa-personal-names · https://design-system.service.gov.uk/patterns/names/ · research/03 X44
Verified: 2026-12-20

### form.one-thing-per-page · One question per page, then check answers
Tier: flow · Grade: V · P2
Surfaces: form.long
Platforms: web, ios, android
Is: A long, infrequent form asks one question (or one tight group) per page and ends with a check-your-answers page whose Change links return to it.
Fit: High-stakes forms people fill once or rarely: applications, claims, insurance, KYC, onboarding questionnaires with branching. GOV.UK: "asking just one question per question page helps users understand what you're asking them to do"; show "a single check answers page immediately before the confirmation screen"; after a change, "the 'Continue' button should return them to the check answers page".
Avoid: Expert, daily data entry (CRM records, admin tools, order entry): a dense single page is faster and scannable (research/03 X45). Short forms of three or four related fields. Flows where users need to see related answers side by side to decide (budgets, schedules). Breaking the browser Back button (GOV.UK: "do not break the browser back button").
Fit-facts: state_in_url, p.frequency, p.audience
Forms:
- question-pages [none]: each step its own URL, a Back link at the top, a left-aligned "Continue" button, and a heading that names what this page asks.
- grouped-steps [none]: related fields grouped on one page with a statement heading when research shows they belong together (GOV.UK).
- check-answers [none]: a summary list of every answer with a Change link each (hidden text naming the field), optional unanswered items shown as "Not provided", and a submit button that names the action ("Send your claim").
Costs: a11y 2.4.2 (titles per step), 2.4.6, 3.3.4 (review before a legal or financial submit), 3.3.7 · effort M · each step needs its own URL and server-side state
Build: Route per question with state held server-side or in a store keyed to the session so Back restores answers; branch by answer; on Change, pass a return-to flag so Continue goes back to the check page; never re-ask answered questions (form.no-redundant-entry).
Verify: Complete the flow, use the browser Back button twice: earlier answers are still filled; on the check page press Change on one answer, edit it, Continue: you return to the check page, not the next question.
Sources: https://design-system.service.gov.uk/patterns/question-pages/ · https://design-system.service.gov.uk/patterns/check-answers/ · research/03 X45
Verified: 2026-12-20

### form.no-redundant-entry · Never ask for the same thing twice
Tier: flow · Grade: V · P2
Surfaces: form.multi-step
Platforms: web, ios, android, desktop
Is: Information given earlier in a process is prefilled or offered for selection when it is needed again ("Same as delivery address").
Fit: Checkout (billing vs delivery), multi-step applications, onboarding that asks for an email then a contact email. WCAG 3.3.7 (Level A): information "previously entered by or provided to the user that is required to be entered again in the same process" must be auto-populated or selectable. Browser autofill alone is not sufficient.
Avoid: Re-entry that is essential or a security check: password confirmation on creation, re-typing a destination account number, re-authentication before a sensitive change (3.3.7's exceptions). Information that is no longer valid. 3.3.7 does not cover a new session, but remembered input across sessions is form.smart-defaults.
Fit-facts: autocomplete_missing, p.purpose
Forms:
- same-as-checkbox [none]: a checked-by-default "Billing address same as delivery" that hides the duplicate set.
- prefill [none]: later fields filled from earlier answers and editable.
- pick-previous [none]: a short list of values given earlier in the process to choose from.
Costs: a11y 3.3.7 (A) · effort S
Build: Hold earlier answers in the flow's state; when a later step needs the same data, default it from that state or render a choice of earlier values; when the same-as box is unchecked, show the fields prefilled with a copy, not blank.
Verify: Walk the flow once: no field asks for something already typed in an earlier step, except a password confirmation.
Sources: https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html · research/03 X46
Verified: 2026-12-20

### form.smart-defaults · Defaults chosen for the user
Tier: flow · Grade: V · P2
Surfaces: form
Platforms: web, ios, android, desktop
Is: Fields are prefilled with the most likely answer from context (locale, the account, the last value used), and the defaults chosen are ones that serve the user.
Fit: Repeat-use forms (new invoice, new issue, booking again), country and currency selectors, any field with a dominant answer. NN/g: a default works as "instant instruction" and shows the common answer; prefill when "you can predict the most common answer in advance". The same article shows how strong default bias is: in a Cornell study, when the top two search results were secretly swapped, "The top link's click rate dropped from 42% to 34%", still far above the second slot, which is why a careless default gets accepted.
Avoid: Pre-ticked consent, marketing or paid add-on boxes (a dark pattern; NN/g: always defaulting to the most expensive option costs "credibility"). Defaults on answers with no dominant value (gender, date of birth), where any default plants errors that look like answers. Alphabetical-first defaults, which are arbitrary. Sensitive or high-stakes fields where an unexamined default is costly (dosage, transfer amount).
Fit-facts: count_in_container, p.frequency, p.purpose
Forms:
- context-default [none]: country, currency, language, time zone from locale or account.
- last-used [none]: the value chosen last time for this user (project, assignee, payment method), so repeat tasks get shorter.
- typical-value [none]: a common value as a starting point for numeric fields (quantity 1, the standard plan) where most people keep it.
Costs: a11y 3.3.2 (a prefilled field still has a visible label), 3.3.4 when a default affects money · effort S · last-used needs per-user storage
Conflicts: start.defaults-postpone
Build: Set `defaultValue` from locale (`Intl` and the Accept-Language header), the account record or a per-user last-used store; never default a checkbox that gives consent or adds cost; make every default visible and editable, not hidden in a collapsed section.
Verify: Do the same task twice: the second time the fields a user would repeat are already filled, and no consent or paid add-on box starts checked.
Sources: https://www.nngroup.com/articles/the-power-of-defaults/ · research/03 X48 · research/03 X26
Verified: 2026-12-20

### form.field-sizing · Fields that grow with their content
Tier: foundation · Grade: V · P2
Surfaces: input.textarea
Platforms: web
Is: A textarea grows taller as text is entered, up to a cap, using `field-sizing: content` instead of a JavaScript resize script.
Fit: Comment boxes, chat and prompt composers, descriptions: where people type anything from one line to several paragraphs and a fixed three-row box either wastes space or hides most of what they wrote. MDN: with `field-sizing: content` a textarea "grows vertically to show more rows" until a height constraint, then scrolls.
Avoid: Fields that sit in a fixed layout where growth pushes primary actions off screen on mobile (cap it low there). Code editors and long documents, which need a real editor. Single-line inputs that would shrink to the cursor: MDN notes "without a minimum width, the control is only as wide as the text cursor".
Fit-facts: transition, p.platforms, p.traits
Forms:
- grow-capped [none]: `field-sizing: content` with `min-block-size` of about two lines and a `max-block-size` from the app's tokens, then internal scroll.
- js-fallback [none]: on browsers without support, keep the fixed `rows` height with manual resize; skip a JS autosize library unless the product targets older browsers in volume.
Costs: a11y 1.4.10 (reflow at narrow widths), 1.4.4 (cap in rem so it scales with text) · effort S
Support: newly available (Chrome 123, Firefox 152, Safari 26.2; Baseline since 2026-06-16), checked 2026-12-20 on webstatus.dev; fallback: a fixed `rows` textarea with `resize: vertical`.
Build: `textarea { field-sizing: content; min-block-size: <2 lines>; max-block-size: <app token>; }`; `rows` and `cols` have no effect once it applies (MDN); do not animate the height growth.
Verify: Type ten lines into the textarea: it grows to the cap, then scrolls; on an older browser it keeps its fixed size and still works.
Sources: https://developer.mozilla.org/en-US/docs/Web/CSS/field-sizing · research/02 M4.3
Verified: 2026-12-20

### form.customizable-select · Styled native select
Tier: foundation · Grade: V · P2
Surfaces: input.select
Platforms: web
Is: A real `<select>` opted into `appearance: base-select` so the button, the picker and the options take the app's own styling and rich content (icons, swatches) while keeping native semantics and keyboard behaviour.
Fit: Products that today replace `<select>` with a custom listbox component only to style it: the native element keeps form submission, keyboard and accessibility for free. Chrome's guide: rich content in options was previously ignored, and in browsers without support "the SVG ... won't" appear, so it degrades to a normal select.
Avoid: Mobile-first forms: with base-select the select "doesn't trigger built-in mobile operating system components", losing the OS picker people know (research/02 counter-evidence). Long option lists that need search or virtualisation (use a combobox). Multi-select with chips. Products whose audience is mostly Firefox, where nothing changes.
Fit-facts: count_in_container, p.input, p.platforms
Forms:
- desktop-only [none]: opt in under `@media (pointer: fine)` so touch devices keep the OS picker.
- everywhere [none]: opt in on every device, accepting the lost OS picker, for selects whose rich option content carries meaning (colour, status).
- leave-native [none]: no change; plain `<select>` with app colours via `accent-color` and borders. The answer where the select is styled well enough already.
Costs: a11y 2.1.1, 4.1.2 (keep native roles; do not put interactive elements inside options), 1.4.11 for the picker border · effort S-M · the picker is in the top layer and anchored, so z-index hacks no longer apply
Support: limited (Chrome 135, Edge 135, Safari 27; no Firefox), checked 2026-12-20 on webstatus.dev; fallback: the ordinary native select, rich content dropped.
Build: `select, ::picker(select) { appearance: base-select; }` inside `@supports (appearance: base-select)`; style the options with the app's tokens; keep the option text meaningful on its own since unsupported browsers show only text.
Verify: Open the select in Chrome with the keyboard: arrow keys move, type-ahead works, the styled picker appears; in Firefox the same form submits the same value from a plain select.
Sources: https://developer.chrome.com/blog/a-customizable-select · research/02 M4.5
Verified: 2026-12-20

### form.textarea-submit · Enter submits, multi-line uses Cmd/Ctrl+Enter
Tier: flow · Grade: C · P2
Surfaces: input.textarea
Platforms: web, desktop
Is: A single-field form submits on Enter; in a textarea Enter inserts a newline and Cmd+Enter (Ctrl+Enter elsewhere) submits, and Enter pressed while an IME is composing never submits.
Fit: Comment boxes, review replies, chat and prompt composers used from a keyboard. Vercel: "In `<textarea>`, ⌘/⌃+Enter submits; Enter inserts a new line", and Enter submits a text input "if it's the only control". Rauno: "Inputs should be wrapped with a `<form>` to submit by pressing Enter."
Avoid: Chat products whose users expect Enter to send (messaging, AI chat): there Enter sends and Shift+Enter adds a line, and the hint must say so. Touch-only use, where the keyboard's return key is the newline and a visible Send button is the only submit. Forms with many fields, where Enter in a middle field should not submit half a form.
Fit-facts: shortcut, shortcuts, p.input, p.core_verbs
Forms:
- cmd-enter [none]: Enter newline, Cmd/Ctrl+Enter submits, hint "⌘↵ to send" beside the button. For comments and long text.
- enter-sends [none]: Enter sends, Shift+Enter newline. For chat-like composers.
- form-enter [none]: a real `<form>` around single inputs so Enter submits natively.
Costs: a11y 2.1.1, 3.2.2 (no surprise submit on input), 2.1.4 not triggered (modifier combos) · effort S · IME users (Japanese, Chinese, Korean) lose text if composition is not checked
Build: On `keydown` in the textarea: if `event.isComposing` (or keyCode 229) return; if Enter with `metaKey` or `ctrlKey`, call `form.requestSubmit()` so validation and the submit handler run; show the shortcut in the button's tooltip or hint text using the platform's modifier.
Verify: Type two lines with Enter, then press Cmd/Ctrl+Enter: the form submits once with both lines; type with a Japanese IME and press Enter to confirm a conversion: nothing is sent.
Sources: https://vercel.com/design/guidelines · https://github.com/raunofreiberg/interfaces · https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/isComposing · research/02 M4.8
Verified: 2026-12-20

### upload.drop-zone-signals · A drop zone that answers, with other ways in
Tier: flow · Grade: V · P2
Surfaces: input.file
Platforms: web, desktop
Is: The upload area is visible before any drag, changes its border and text while a file is held over it, and takes the same file from a Browse button, from paste and from the keyboard.
Fit: Any upload people reach by dragging from the desktop: attachments, imports, media (research/01 D14#1, #6). GOV.UK's improved component makes the drop zone bigger and visible at all times "to make it easier for users to drag and drop files". Carbon changes the zone's border colour and thickness on drag-over, and its drop zone "is also a button that responds to standard keyboard interaction". Polaris asks for a file upload button so people can select files the traditional way.
Avoid: Drag as the only route: touch, keyboard, switch and speech users cannot drag from a desktop (GOV.UK notes Dragon users cannot even activate native file inputs, so test the button with speech too). A firm "wrong type" while the file is still held: names and sizes cannot be read until drop (MDN, `DataTransfer.files`), and the type the browser reports during the drag can be empty, so a hover-time warning is a hint and the verdict comes on drop. A whole-window drop target on a page with several upload fields. A paste handler that swallows text paste in nearby fields. Asking for a file at all when the service can do without it (GOV.UK).
Fit-facts: file_drop, file_accept, p.input, p.core_verbs
Forms:
- zone-and-button [none]: a bordered, labelled area holding a real Browse button; the border and label change on `dragenter` and reset on `dragleave` and `drop`.
- paste-too [none]: the same area takes files from the `paste` event's `clipboardData`, for screenshots.
- button-only [none]: the native input with a clear label; right for touch-first products and single small files.
Costs: a11y 2.1.1, 2.5.7 (a pointer path that is not a drag), 4.1.2 (the zone is a labelled button), 1.4.1 (the active state is not colour alone) · effort M
Build: Keep the native `<input type="file">` in the DOM as the control the button opens, so the label, required state and form submission work without script. Count `dragenter` and `dragleave` (or test `relatedTarget`) so the highlight does not flicker over child elements. Accept drops on the zone only, and also cancel `dragover` and `drop` on the window, so a file dropped just outside the zone does not make the browser navigate to it and lose the form. On drop, assign the files to the input so the form submits them. Announce the accepted files in a status region. Use the app's own focus and border tokens for the active state.
Verify: Hold a file over the zone: its border and text change and reset on leaving. Tab to it and press Enter: the file picker opens. Paste a screenshot: it is taken.
Sources: https://design-system.service.gov.uk/components/file-upload/ · https://carbondesignsystem.com/components/file-uploader/usage/ · https://carbondesignsystem.com/components/file-uploader/accessibility/ · https://developer.mozilla.org/en-US/docs/Web/API/DataTransfer/files · https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html · research/01 D14#1
Verified: 2026-12-25

### upload.check-before-send · Check the file before it uploads
Tier: flow · Grade: V · P2
Surfaces: input.file
Platforms: web, ios, android, desktop
Is: The limits on type, size and count are stated beside the control and checked in the browser the moment a file is chosen, so a refused file is named with its reason before any bytes are sent.
Fit: Uploads with a size or type limit, where today the refusal arrives from the server after the wait (research/01 D14#2: "Too big. Max 25 MB."). GOV.UK writes the messages: "The selected file must be smaller than [largest file size]", "The selected file must be a [list of file types]". Carbon puts size and format limits in the description, and Polaris asks for validation errors that explain size limits and accepted types.
Avoid: Treating the browser check as the control: MDN says `accept` "doesn't validate the types of the selected files; it provides hints", and the requirement must be validated server-side. An `accept` list so narrow that it hides valid files (HEIC photos from a phone, a CSV saved as `.txt`). Clearing the other chosen files when one fails. A generic "Upload failed" for a cause the page could have named.
Fit-facts: file_accept, error_generic, validates_on
Forms:
- stated-and-checked [none]: limits in the hint text, `accept` on the input, and a check of `File.size` and type on `change` and on drop, with the message by the control.
- per-file [none]: in a multi-file list each refused file shows its own reason and the accepted ones continue.
Costs: a11y 3.3.1, 3.3.3 (the message says how to fix it), 4.1.3 (errors are exposed to assistive technology, Carbon) · effort S
Build: Read `file.size` and `file.type` (and the extension, since type can be empty) in the `change` and `drop` handlers. Message form: what is wrong, the limit, what to do ("Compress it, or pick a smaller file", as in the recording). Tie the message to the input with `aria-describedby`. Keep the server check and map its errors to the same messages.
Verify: Choose a file over the limit: the reason and the limit appear by the control at once and no upload request is made. Choose a valid file with it: the valid one proceeds.
Sources: https://design-system.service.gov.uk/components/file-upload/ · https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept · https://developer.mozilla.org/en-US/docs/Web/API/Blob/size · https://carbondesignsystem.com/components/file-uploader/usage/ · https://shopify.dev/docs/api/app-home/polaris-web-components/forms/dropzone · research/01 D14#2
Verified: 2026-12-25

### upload.progress-resume · Real upload progress that resumes
Tier: flow · Grade: V · P2
Surfaces: input.file
Platforms: web, ios, android, desktop
Requires: trait:mutations
Is: A large upload shows a determinate bar with percent done and time left, and after a dropped connection continues from the bytes already received instead of starting again.
Fit: Video, archives, imports and any upload that can run past about ten seconds or over a mobile connection (research/01 D14#3, #4). NN/g: percent-done indicators are for processes of ten seconds or more, with a time estimate. The tus protocol "describes how to resume an interrupted upload"; with S3 multipart "you only need to retry uploading the parts that are interrupted", and AWS calls multipart "a best practice" from 100 MB.
Avoid: Small files that finish in a second or two, where a bar flashes and chunking adds requests. A percentage with nothing behind it: `fetch` gives no upload progress, so a bar on a fetch upload is invented (Jake Archibald: "If you want progress events today, the best way is to use XHR"). A time estimate from the first second's speed, which swings wildly. Resumable sessions left open for ever: unfinished S3 multipart uploads have "no expiry" and are billed until stopped. Retrying a non-idempotent single-shot upload automatically. Smoothing the reported percentage: load.progress-perception shapes how the bar looks, never the number.
Fit-facts: load_ms, error_retry, p.core_verbs, p.platforms
Forms:
- determinate [none]: a progress bar fed by `XMLHttpRequest.upload` progress events, with percent and, after a few seconds, time left.
- resumable [none]: chunked or offset-based upload (tus, S3 multipart, a provider's resumable session); a failure shows "Paused at 90%" with Retry, which sends only what is missing.
- spinner [none]: an indeterminate indicator; only for uploads that end within a couple of seconds.
Costs: a11y 4.1.3 (progress and failure announced, not every percent), 2.2.1 (a paused upload's session lasts over 20 hours, or the person is told when it expires), 4.1.2 (the bar is a `progress` element or a named `progressbar` with a value) · effort L · server support for sessions or parts, and cleanup of abandoned ones
Build: Register `upload.onprogress` before `send()` (MDN: otherwise no events), and expect a CORS preflight cross-origin. Smooth the estimate over a window of several seconds. For resume, ask the server for the received offset (tus: a `HEAD` request) and continue from there. Expire unfinished sessions (tus servers may remove them; add an abort rule for multipart). Keep the file chosen across a failure. Use the app's own progress component.
Verify: Start a large upload, cut the network at about half, restore it and press Retry: the bar continues from where it stopped and the request log shows only the remaining bytes sent.
Sources: https://tus.io/protocols/resumable-upload · https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html · https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/upload · https://jakearchibald.com/2025/fetch-streams-not-for-progress/ · https://www.nngroup.com/articles/progress-indicators/ · https://datatracker.ietf.org/doc/draft-ietf-httpbis-resumable-upload/ · research/01 D14#3
Verified: 2026-12-25

### upload.preview-proof · A preview that proves it is the right file
Tier: flow · Grade: S · P2
Surfaces: input.file
Platforms: web, ios, android, desktop
Is: A chosen file is shown back as a thumbnail (or its name, type and size where no image exists) with Replace and Remove, before and after it uploads.
Fit: Photos, avatars, documents and receipts, where a filename such as IMG_4032.jpg does not tell the person which file they picked (research/01 D14#5: "A thumbnail proves it's the right file"). Carbon gives an uploaded file a row of its own with states and a remove control; the recording adds the image itself.
Avoid: Shared or public devices where the file is sensitive: GOV.UK says to "consider users on public devices before choosing to make the file available to preview or download". Large or many files, where decoding every image stalls the page: cap the preview count and size. Files with no visual form, where a generated icon pretends to be a preview: show name, type and size. A preview as the only confirmation that the upload succeeded: that is a status, shown separately.
Fit-facts: file_accept, count_in_container, p.audience
Forms:
- thumbnail [none]: an image preview from an object URL, with the name, size, Replace and Remove beside it.
- file-row [none]: name, type and size with Remove; for documents and for sensitive contexts.
Costs: a11y 1.1.1 (the preview has the file name as its text alternative), 2.4.3 (focus moves to a sensible place after Remove) · effort S
Build: `URL.createObjectURL(file)` for the image, revoked on removal or unload. Give the preview box a fixed aspect ratio so the form does not jump (load.reserve-space). Remove clears the input's value too. Hold the chosen `File` in state, not only in the input, so cancelling the picker opened by Replace cannot lose it whatever the browser does to the input. If the image fails to decode (a HEIC photo in a browser without support), fall back to the file row.
Verify: Choose an image: its thumbnail, name and size appear with Replace and Remove; Remove returns the control to empty and the form submits without the file.
Sources: https://carbondesignsystem.com/components/file-uploader/usage/ · https://design-system.service.gov.uk/components/file-upload/ · research/01 D14#5
Verified: 2026-12-25

### upload.start-early · Upload starts while the form is still being filled in
Tier: flow · Grade: S · P2
Surfaces: input.file
Platforms: web, ios, android
Requires: trait:mutations
Is: A chosen file begins uploading at once, while the person writes the caption or fills the other fields, and the final submit only attaches what has already arrived.
Fit: Compose flows where a heavy file is picked first and text follows: posts, listings, support tickets with attachments (research/01 D9#5). Mike Krieger on Instagram's upload: "most apps upload here we start uploading here", "send data/info as soon as part of it's ready to go; match up later", "worth it even if you throw out the data on cancel".
Avoid: Flows where choosing a file is not consent to send it: private documents, anything the person may still crop, redact or deselect, and regulated data. Metered or slow connections with large files the person may yet discard. Forms with no server-side place for orphans: Krieger names the cost, "2 requests, 2 round-trips + latency need to match up", and abandoned uploads need cleanup. Hiding the upload: progress still shows, and submit waits visibly if it wins the race.
Fit-facts: load_ms, pending_state, p.core_verbs, p.audience
Forms:
- background-on-select [none]: upload to a temporary object on selection, show progress on the preview, and send its id with the form.
- on-submit [none]: upload with the form; the right form for sensitive files and small ones.
Costs: a11y 4.1.3 (upload state announced) · effort L · temporary storage, expiry of orphans, and a privacy note where files are personal
Build: Return an id for the temporary upload and submit that id with the form. Expire unclaimed uploads on the server within hours. If the person submits before the upload ends, keep the button in its pending state and finish both. Removing the file cancels the request and deletes the temporary object. Combine with upload.progress-resume for large files.
Verify: Choose a large file and type in another field: the network log shows the upload running before submit, and submitting after it completes sends only a small request. Remove the file: the temporary object is deleted.
Sources: https://speakerdeck.com/mikeyk/secrets-to-lightning-fast-mobile-design · research/01 D9#5
Verified: 2026-12-25

### form.label-above · A label that stays, above its field
Tier: foundation · Grade: R · P1
Surfaces: input
Platforms: web, ios, android, desktop
Is: Every text field has a visible label above it that stays while the field holds text; the placeholder is empty or an example, never the name of the field.
Fit: Forms of three or more fields, and any form a person may have to correct. NN/g: "Disappearing placeholder text strains users' short-term memory" and "Without labels, users cannot check their work before submitting a form". Baymard's mobile checkout tests: "on validation errors the users often deleted their entire input just to see the label again". Two short filled fields side by side (house number and flat) cannot be told apart once the placeholders are gone (research/01 E6#2). GOV.UK: "align labels above the text input they refer to" and "Do not use placeholder text in place of a label, or for hints or examples".
Avoid: A lone search box or a one- or two-field form whose purpose the page already states (Baymard allows inline labels at "1–2 fields"; NN/g says simple familiar forms strain memory less). Very long desktop data-entry forms, where NN/g allows labels beside the field. A floating label is not a failure of this block: NN/g says "floating labels do offer a better user experience than the label as a placeholder", but outside the field "is still the best way to go" when there is room. The reel's "17%" (E6) is Baymard's share of US shoppers who gave "Too long / complicated checkout process" as a reason to abandon; it is not a measurement of placeholder labels.
Fit-facts: label_shown, count_in_container, p.platforms
Forms:
- label-above [none]: a `<label for>` on its own line above the field, with the label-to-field gap the smallest gap in the form (NN/g: avoid "labels … equidistant from multiple fields"; the reel shows 8 px to its field and 24 px to the next).
- example-below [none]: the same label, with the example or format rule as hint text under it and tied by `aria-describedby`, in place of a placeholder.
- floating-label [none]: where the design cannot give up the row, a real `<label>` that starts inside the empty field and stays visible above the text once the field has focus or a value.
Costs: a11y 3.3.2, 1.4.3 (placeholder grey often fails contrast), 2.5.3 (the visible label is in the accessible name) · effort S · each field grows by one text line
Present-when: label_shown=visible
Absent-when: label_shown=placeholder
Build: Add a `<label>` tied with `for`, move the placeholder's words into it, and keep `placeholder` only for an example that is not needed to fill the field. Do not keep an `aria-label` that says something different from the visible label. Space from the app's spacing tokens.
Verify: Fill every field, then look at the form: each field's name is still on screen, and after a failed submit no field has to be cleared to learn what it was for.
Sources: https://www.nngroup.com/articles/form-design-placeholders/ · https://baymard.com/blog/mobile-forms-avoid-inline-labels · https://design-system.service.gov.uk/components/text-input/ · https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html · https://baymard.com/lists/cart-abandonment-rate · research/01 E6, E10#5
Verified: 2026-12-27

### form.grouped-digits · Long numbers shown and typed in groups
Tier: flow · Grade: R · P2
Surfaces: input, number
Platforms: web, ios, android, desktop
Is: Card numbers, phone numbers, IBANs and reference codes are displayed in their conventional groups, and their fields take the value with or without the spaces.
Fit: Any number of about eight or more characters that a person reads back, compares or types from another place. Working memory holds "3 to 5 meaningful items" (Cowan), so ten loose digits overflow it and three groups do not (research/01 E10#3). Baymard: "a large subgroup of users struggle with correctly typing their 15–16 digit credit card number", "spaces should not provoke validation errors or be stripped from the displayed input", and 15% of the sites it benchmarks do not format the spaces. NN/g: "Users should not have to type in formatting characters". GOV.UK payment card pattern: "Allow additional spaces, hyphens and dashes".
Avoid: One fixed grouping for every value: card spacing "has to change based on the card type" (Baymard; 4-6-5 for a 15-digit card). Rewriting what the person typed into another form: GOV.UK Notify saw users confused by a phone number shown back with a country code added. A `maxlength` that counts the spaces and cuts the value short (GOV.UK). Numbers with no conventional grouping, and identifiers people only ever copy whole, where a copy button serves better than spaces. A mask that moves the caret or blocks paste; form.paste-friendly comes first.
Fit-facts: p.purpose, p.traits, count_in_container
Forms:
- display-groups [none]: read-only numbers rendered in the convention for their type, with the spaces left out of what a copy takes.
- accept-and-group [none]: the field accepts digits, spaces and hyphens, strips them before validation, and shows the groups as the person types or on leaving the field.
Costs: a11y 1.3.5 (keep `autocomplete` and `inputmode`), 3.3.1 · effort S · formatting while typing needs caret handling
Build: Strip separators on the server and the client before checking length. Group on blur first; group while typing only if the caret stays where the person put it after an edit in the middle. Use the convention of the data type (cards by issuer range, phones by country), not a guess.
Verify: Paste a card number with spaces, one with hyphens and one with neither: all three are accepted and shown in the same groups, and editing a digit in the middle leaves the caret in place.
Sources: https://baymard.com/blog/credit-card-field-auto-format-spaces · https://www.nngroup.com/articles/chunking/ · https://design-system.service.gov.uk/patterns/payment-card-details/ · https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/ · research/01 E10#3
Verified: 2026-12-27
