# Changelog

All notable changes to what legal.tricktic.com serves. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the version is
`version` in `package.json`: PATCH for a fix, MINOR for a new document.

## [Unreleased]

- Docs: the old addresses are redirected by tricktic.com's nginx
  (tricktic-infra), not a Cloudflare rule. No change to the site.
- Live on legal.tricktic.com since 2026-10-05. The repository moved to the
  TrickTicAI organization, which has verified tricktic.com for GitHub Pages.

## [1.8.0] - 2026-12-22

### Added

- Jewelry Studio (jewelry.tricktic.com, private test): privacy policy at
  `/jewelry/privacy` and terms of service at `/jewelry/terms`. Needed for its
  Google sign-in. Draft until Daniel approves the wording; merging publishes.

## [1.7.4] - 2026-12-18

### Changed

- OopsGotHired privacy notice (DJOB-148, DJob PR #239): the AI model provider
  entry says that the provider also receives a WhatsApp message the bot's fixed
  rules cannot handle, with the job settings and the latest job list, and what
  we remove from the message first (wording approved by Daniel 2026-12-18).
  Publish before the bot's AI model is switched on.

## [1.7.3] - DRAFT, not yet approved

### Changed

- OopsGotHired privacy notice (ogh-umami): DRAFT for Daniel's approval; do
  not merge before it. A new part, "Statystyki odwiedzin naszych stron" /
  "Visit statistics for our websites", says that oopsgothired.com's website
  pages (not the web app or /start) and join.oopsgothired.com count visits
  with our own cookieless Umami (analytics.trickticmedia.com) and with
  Cloudflare Web Analytics. It lists what Umami records and says the IP
  address is not stored and the visit code rotates monthly. The legal basis is
  legitimate interest. The retention is the host's real setting: no automatic
  deletion. The join.oopsgothired.com paragraph now points to that part
  instead of naming Cloudflare for that page alone. The legal-basis list,
  "What we process", the processor list (Cloudflare Web Analytics, OVH) and
  "How long" each gain one line. The tracker guard in the tests now looks
  for tags (`umami.js`, `data-website-id`, the tracker URL) instead of the
  word "umami", which the notice now names.

## [1.7.2] - 2026-12-17

### Changed

- OopsGotHired privacy notice (DJOB-71, DJob PR #131): the "How long" part
  says that after an account is deleted we keep a one-way code made from the
  WhatsApp number and the Google or Apple sign-in, with the trial's start and
  the applications it used, for two years, only to continue the free trial
  if the person signs up again (wording approved by Daniel 2026-12-16). The
  legal-basis list names legitimate interest for it (approved by Daniel
  2026-12-16). Effective 2026-12-17 (real behaviour change).

## [1.7.1] - 2026-12-14

### Changed

- OopsGotHired privacy notice (DJOB-19, DJob PR #65; draft for Daniel's
  review): a new part describes the server-side Meta sign-up event. After a
  tap from a Meta ad (`fbclid`), from the cookie-free `join.oopsgothired.com`
  page or from `oopsgothired.com/start`, the server
  (`oopsgothired.com/start/whatsapp`) keeps the click id (fbc), IP address,
  user agent and page address, and on a real sign-up sends Meta one
  Conversions API `CompleteRegistration` event, on legitimate interest; the
  values are deleted once Meta accepts it, else after 30 days from the click
  or 7 days from the sign-up, at the next tap or bot conversation after that.
  The consent-based Pixel part and the cookie table now name the
  `oopsgothired.com/start` page they cover, and the table says the join page
  sets no cookies; the legal-basis list, the Meta recipient line, the
  campaign-counting part and retention follow. Effective 2026-12-14 (real
  behaviour change).

## [1.7.0] - 2026-12-12

### Added

- OopsGotHired privacy notice (`/oopsgothired/privacy`) and terms of service
  (`/oopsgothired/terms`), each in Polish with an English translation after
  it; both versions have the same standing (DJob card DJOB-19, reviewed by
  Daniel). The service runs on a HOSTKEY server in France. The privacy notice extends the in-app notice the WhatsApp bot
  links to with the web app, the Chrome extension, consent-based Meta Pixel
  and Conversions API measurement on the landing page and first-party
  campaign attribution. The terms are the regulamin for a Polish
  electronically supplied service.
- A document can carry further language versions (`translations`): the page
  takes the document's `lang`, links to each version, and renders each in its
  own `lang`-tagged article. Single-language pages are unchanged.

## [1.6.10] - 2026-12-06

### Changed

- TrickTic Studio privacy policy (Daniel, 2026-12-06, owner report
  studio-tts-495): to turn recordings into captions, Studio sends their speech
  audio to a third-party transcription service; transcription may also run on
  hardware TrickTic operates. Providers are still not named. Effective
  2026-12-06.

## [1.6.9] - 2026-12-01

### Changed

- TrickTic-CRM pilot terms (Daniel, 2026-12-01, owner report
  crm-free-launch-status): a sign-up, on the website or in the iPhone app,
  starts with the free version; the owner starts one free trial of the full
  version from «לשדרוג», its length shown before it starts; TrickTic may give a
  longer trial, for example as a pilot (CRM-796).

## [1.6.8] - 2026-11-30

### Changed

- TrickTic-CRM pilot terms (Daniel, 2026-11-30, owner report crm-free-launch):
  a free version anyone can sign up for (Instagram and Facebook page
  automations, their conversations, and issuing receipts and tax documents),
  a 7-day trial of the full version for a website sign-up, invited pilot
  businesses keep the full version free until told otherwise with 30 days'
  notice, and TrickTic may change the free version's contents, limits or price
  with 30 days' email notice; nothing is charged unless the owner upgrades and
  agrees to the price. Invoicing, receipts and signup leave "Not included".
- TrickTic-CRM privacy policy: open signup for the free version, and the data
  kept and sent to the Israel Tax Authority when the owner issues a receipt or
  tax document, kept for the period the tax law requires.

## [1.6.7] - 2026-11-17

### Changed

- TrickTic-CRM privacy policy and pilot terms (Daniel had it published on
  2026-11-17, TrickTic-CRM card CRM-525): automatic follow-ups. Where TrickTic switches
  them on and the business turns them on, CRM sends a customer who stopped
  answering up to three follow-ups:
  - each is written by the AI model for that customer and chosen by the
    decision model, and shown to the owner about 30 minutes ahead;
  - after WhatsApp's 24 hours, only a template Meta approved can go;
  - any answer stops them.

  Also covered: what the AI model and decision-model providers receive for a
  follow-up, what is stored and for how long, export and deletion, and the
  customer's side. "Does not send on a schedule" and "no paid template
  messages" now except automatic follow-ups.

## [1.6.6] - 2026-11-10

### Changed

- TrickTic-CRM privacy policy and pilot terms, effective 2026-11-10 (Daniel's
  approval of the same day, CRM card CRM-418): health declarations and consent
  forms as especially sensitive data (owner-only viewing, recorded emergency
  access, AI only when the owner switches it on, deletion after the owner's
  period), questionnaires, the customer page, recommendations, referral links,
  before and after photos and client files, the business as controller and
  TrickTic as processor, and the AI client summary and first drafts of quotes
  and contracts.

## [1.6.5] - 2026-11-05

### Changed

- TrickTic Studio privacy policy, effective 2026-11-05 (Daniel's request of
  the same day): names TypeSafe's Jev decision model as a service provider
  Studio pays for with the owner's account, what each use sends (caption
  lines with their neighbours, stream transcript a minute at a time,
  neighbouring spoken lines, one viewer comment, and preview frames only for
  the owner's own accounts unless extended), that no account, name or
  project is sent, and that Studio keeps only labels, confidences, time,
  tokens and cost, deleted with the project or account and in the export
  (Studio card TTS-334).

## [1.6.4] - 2026-11-01

### Changed

- TrickTic-CRM privacy policy, effective 2026-11-01 (Daniel's approval of
  the same day): the decision-model provider also suggests, from one customer
  message with phone numbers, email addresses and ID-like numbers masked,
  which of the business's saved services it asks about, whether the customer
  asked to be contacted later, and whether they say they paid and how
  (TrickTic-CRM card CRM-280). A service question also sends the saved
  service names. Each suggestion only fills in a form the owner saves; CRM
  computes the date and the amount.
- The decision-model provider has one row in the provider table: the CRM-281
  row (problem reports and handed-over questions) is folded into it.

## [1.6.3] - 2026-11-01

### Changed

- TrickTic-CRM privacy policy: the decision-model provider also suggests
  which Instagram or WhatsApp conversations look personal (TrickTic-CRM card
  CRM-279), from the newest messages of both sides with names, phone numbers,
  email addresses and ID-like numbers masked. Only the owner's press marks a
  conversation personal. Approved by Daniel on 2026-11-01.

## [1.6.2] - 2026-10-31

### Changed

- TrickTic-CRM privacy policy, effective 2026-10-31 (TrickTic-CRM card
  CRM-281, Daniel's approval of 2026-10-31): a decision-model provider,
  described by role, labels the problem reports owners send TrickTic and the
  customer questions the assistant handed over, with phone numbers, email
  addresses and identifying numbers removed; CRM keeps only the labels.
- TrickTic-CRM privacy policy covers decision models (TrickTic-CRM cards
  CRM-231 to CRM-234 and CRM-256): for a business where TrickTic switches it
  on, a decision-model provider, described by role, sorts messages, comments,
  inquiries, reviews, recommendations and import column headings, and CRM
  keeps its answers, not the text. "CRM does not use AI to sort or score your
  leads" becomes "CRM does not use AI to score your leads"; Today stays a
  fixed rule. Effective 2026-10-31, with Daniel's approval of the same day.
  The terms are unchanged.

## [1.6.1] - 2026-10-30

### Changed

- TrickTic Studio privacy policy and terms cover the Studio Android app
  (TrickTic Studio card TTS-250), for its Google Play listing. They add Google
  account-sheet sign-in, the session's phone name and the push-notification
  token with when it is removed, and the token kept in the phone's secure
  storage. They also add the app's exclusion from Android backup, filming or
  picking clips without app permissions, sharing through the share sheet, and
  the fixed-wording notifications. The app has no analytics or crash
  reporting. Google's push-notification service is listed as a provider, and
  account deletion works in the app.
- The Studio sign-in identity clause now describes the account avatar
  (TTS-50) with the wording of PR #7, replacing "We do not keep your Google
  profile picture".

## [1.6.0] - 2026-10-17

### Changed

- TrickTic-CRM privacy policy and pilot terms cover the business package
  (TrickTic-CRM card CRM-112), whose parts TrickTic switches on per business:
  the assistant's suggested replies and its replies inside the free reply
  time, with what is sent to an AI model provider and what is not; calls
  answered by a voice assistant, with the provider's recordings and
  transcripts kept for no more than 30 days and no audio in CRM; contracts and
  quotes sent by email and signed or answered online, with the signing record
  and PDF; payment records that are not invoices; and the booking page. Both
  new providers are described by role.
- "CRM's features do not use AI" and "AI features" in the list of what is not
  included are replaced. Today's order stays a fixed rule without AI.
- The pages now match what CRM already does: booking confirmations are
  emailed to the customer who booked, so "does not send anything
  automatically" is replaced by the list of what CRM sends.
- The terms add the owner's responsibilities for the assistant's answers,
  call-recording duties, contract content and electronic signatures, and
  payment records, and the matching limits of liability.
- Approved by Daniel on 2026-10-17 and published the same day, effective
  2026-10-17. The voice statements are kept by TrickTic-CRM card CRM-133.

## [1.5.0] - 2026-10-12

### Changed

- TrickTic-CRM privacy policy and pilot terms cover the messaging stage
  (TrickTic-CRM card CRM-79): Instagram and WhatsApp conversations in both
  directions, sending only when the owner writes and presses send, stored
  pictures, voice messages, video and files in outside storage, earlier
  WhatsApp chats, marking a conversation as personal, and deletion including
  Meta's data deletion request. Meta is named; other providers stay described
  by role. A section tells people who wrote to a business how to ask for their
  details or their deletion.
- The same pages now match what CRM already does: notice emails carry the
  lead's details, and follow-ups can reach the owner's calendar through a
  private subscription link or a Google Calendar connection.
- Changes to the terms apply when they are published, with an email about
  changes that matter to the client, instead of 30 days' notice. The 30 days'
  notice before any pricing stays.
- Approved by Daniel on 2026-10-12, effective the same day.

## [1.4.0] - 2026-10-09

### Added

- Public, unlisted TrickTic Dictate account-deletion resource at
  `/tricktic-dictate/delete-account`, with the in-app path, an email request
  method, ownership verification and the boundaries of cloud/local deletion.

### Changed

- Clarified the shipped account identity, each selective sync category, Firebase
  security metadata and retained deletion receipts. Current Google Play remains
  account-free; the private Android account build is described explicitly.
- Dictate privacy/security references now use the current legal.tricktic.com URLs.

## [1.3.1] - 2026-10-08

### Changed

- TrickTic Studio privacy policy and terms, at Daniel's request for the
  self-running pilot (Studio TTS-47): invitation and reminder emails and their
  delivery provider (by role), the 30-day email record and unused-invitation
  retention, each person's pilot dates and support time, what the operator's
  pilot overview shows and does not, what stops when a free pilot ends, and a
  free period of at least 30 days from first sign-in with a reminder.

## [1.3.0] - 2026-10-07

### Added

- TrickTic-CRM privacy policy and pilot terms at `/tricktic-crm/privacy` and
  `/tricktic-crm/terms`, from the client documents Daniel approved on
  2026-10-05. Providers other than Google are described by role, and the terms
  gain the approved Studio age, warranty, liability and governing-law clauses
  (Daniel, 2026-10-07).

## [1.2.0] - 2026-10-07

### Added

- TrickTic Studio privacy policy and pilot terms of service at
  `/tricktic-studio/privacy` and `/tricktic-studio/terms`. Providers are
  described by role, not name or location. Wording approved by Daniel on
  2026-10-07.

## [1.1.0] - 2026-10-06

### Added

- ADE privacy policy migrated verbatim from the approved hosted policy, retaining
  its September 29 effective date and operational reference links.
- ADE pilot terms of service; owner review required before publication.
- Plain escaped inline references and explicit ADE legacy-URL handling; existing
  Timer, Dictate and TikTok page output is unchanged.

## [1.0.0] - 2026-10-05

### Added

- The TrickTic app legal documents as a static site for legal.tricktic.com,
  moved from tricktic.com/automation/legal with their text unchanged:
  - TrickTic Timer privacy policy
  - TrickTic Dictate privacy policy, terms of use and security policy
  - TikTok integration privacy policy and terms of service (not indexed)
- An index page listing the Timer and Dictate documents, and a 404 page.
- REDIRECTS.md: the old-to-new URL table and the Cloudflare rule that
  redirects the old addresses.
- Local checks before every push: verbatim text, no trackers or external
  resources, robots and canonical tags per page, and a fresh build. A live
  check (`pnpm check:live`) for after go-live.
