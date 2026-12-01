import assert from "node:assert/strict";
import { test } from "node:test";
import { readBuilt, mainText, links } from "./helpers.ts";
import { legacyUrl } from "../src/site.ts";

test("CRM privacy keeps its provider, retention and deletion clauses", () => {
  const html = readBuilt("tricktic-crm/privacy.html");
  const visible = mainText(html);
  for (const clause of [
    "Provider: TrickTic, operated by Daniel Shedrinsky",
    "TrickTic-CRM at crm.tricktic.com",
    "CRM sends a message to a customer only in these cases: when you write it and press send, one message to one person;",
    "It does not send in bulk, and apart from automatic follow-ups it does not send on a schedule or send paid template messages.",
    // Automatic follow-ups (CRM-525).
    "Automatic follow-ups are an AI feature that TrickTic switches on for a business and that you then turn on in your settings.",
    "CRM can send them up to three follow-ups at the times you choose, each one message to one person.",
    "You see it about 30 minutes before it goes, and you can change it, choose another or cancel it.",
    "only a WhatsApp template message that Meta has approved can go",
    "Without the AI part, nothing is sent automatically except such an approved template.",
    "If the customer asks to stop, CRM sends them no more follow-ups at all.",
    "After the last follow-up with no answer, CRM suggests closing the lead; it closes nothing by itself.",
    "and that customer's newest messages, up to 12, masked the same way, without the customer's name or record fields",
    "The messages the AI wrote and its description of the conversation are deleted 30 days after the follow-up is sent, handed to you or stopped",
    "Any reply ends them, and if you ask the business to stop, it sends you no more.",
    "the confirmation and change emails of a booking, sent to the customer who booked",
    "A part that is off for your business collects nothing for it.",
    // Business package (CRM-112): the assistant, calls, contracts, payments.
    "The assistant is an AI feature that TrickTic switches on for a business.",
    "only while the channel's free reply time is open, and passes the conversation to you when it cannot answer",
    "It does not see files, notes, payments, contracts, other clients or other businesses",
    "CRM does not use AI to score your leads. The order of the Today list is a fixed rule.",
    // Health declarations and the customer pages (CRM-418).
    "it is the controller of that data (in Israeli law, the owner of the database)",
    "Health declarations and consent forms hold information about your clients' health, which the law treats as especially sensitive.",
    "Only you, signed in to CRM, can see the answers to a health declaration, and each viewing is recorded",
    "No AI receives the answers unless you switch on 'AI can read the answers' for your business.",
    "then deleted automatically. A record that the form was signed, by whom and when, stays with the lead",
    "A signed health form is never emailed.",
    "you can also ask it for a short summary of one client's conversation",
    "If a friend gave you a referral link, the business learns that you came through that friend",
    // Decision models (CRM-231 to CRM-234, CRM-256).
    "a decision model, a kind of AI that chooses among fixed answers and writes no text",
    "It does not mark, hide, approve, delete or reorder anything by itself.",
    "one column heading of a file you import, without its cells",
    // CRM-279: personal-looking conversations, suggested only.
    "CRM suggests which conversations look personal; only your press marks one.",
    "only its newest messages from both sides, with names, phone numbers, email addresses and ID-like numbers masked",
    // CRM-280: a service, a follow-up date and a payment, suggested only.
    "which of your saved services it asks about, whether the customer asked to be contacted later, and whether the customer says they paid and how",
    "A suggested service, follow-up date or payment only fills in the form you then save yourself",
    "one customer message, with phone numbers, email addresses and ID-like numbers masked, and for a service question the names of your saved services",
    // CRM-281: problem reports, in the same single provider row.
    "or the text of a problem report you send TrickTic",
    "The provider keeps requests under its own terms and does not use them to train its models",
    "The text sent to the AI model provider or the decision-model provider is not kept in CRM",
    // CRM-281 (owner, 2026-10-31): what the decision-model provider receives.
    "with phone numbers, email addresses and identifying numbers removed, to a decision-model provider, which returns labels only.",
    "we send a customer's question that the assistant handed to the business, with the same details removed, and keep only its topic.",
    "with phone numbers, email addresses and ID-like numbers masked",
    "TrickTic has turned off their use for training its models",
    "Deleted when you use them, or after 24 hours.",
    "CRM does not store the call's audio",
    "TrickTic sets it to keep recordings and transcripts for no more than 30 days",
    "it says at the start that it is a digital assistant and that the call is recorded and transcribed",
    "their IP address and browser, a fingerprint of the text they saw",
    "their ID number if your contract template asks for it (stored encrypted)",
    "It does not take payments, create payment links or store card details, and a payment record or quote is not a tax document.",
    "Issued documents are kept for the period the tax law requires, also after a client or your account is deleted, and then deleted.",
    "Bookings on your booking page: the service, the time, the customer's name and phone",
    "for the busy check it sees only busy or free, not your events",
    "CRM gets no access to your Gmail, Drive, contacts or other calendars",
    "TrickTic does not sell the data in CRM, does not use it for advertising",
    "the text of the messages your customers send and of the messages you send",
    "profile name, Instagram username, WhatsApp phone number",
    "Pictures, voice messages, video and files that your customers send you or that you send, up to a size limit",
    "the chats of about the last six months on that number",
    "You can mark a conversation as personal.",
    "Those files, encrypted by CRM before they are stored.",
    "a notice includes the lead's name, phone, email, source and message",
    "Its stored text and file are deleted when Meta reports the withdrawal",
    "When Meta sends its data deletion request for the account",
    "It does not delete the messages in Instagram, in WhatsApp or on your customers' phones",
    "If you filled in a form, a health declaration, a questionnaire, a recommendation or a friend's referral form, sent an Instagram or WhatsApp message, called, signed a contract, answered a quote or booked a time with a business that uses TrickTic-CRM",
    "Open and click tracking are off",
    "Providers may change as the service develops",
    "A current list is available from support.",
    "Server logs keep request status and timing only, not form contents.",
    "A deleted lead can stay inside older backups for up to about 8 weeks",
    "Deletions are applied again before anyone gets access",
    "A record that a deletion happened is kept indefinitely",
    "You may request an export through support for 30 days",
    "no later than 72 hours after becoming aware",
  ]) assert.ok(visible.includes(clause), clause);
  assert.ok(links(html).some((link) => link.href === "mailto:support@tricktic.com"));
  // Providers other than Google and Meta are described by role (owner,
  // 2026-10-07; Meta is the channel itself and cannot be described by role).
  // The AI model and voice-agent providers are described by role too (CRM-112).
  for (const name of ["HOSTKEY", "Cloudflare", "SMTP2GO", "n8n", "R2", "Amazon", "OpenAI", "Anthropic", "Claude", "Codex", "ChatGPT", "ElevenLabs", "Vapi", "Retell", "Voicy", "Yappr", "TypeSafe", "Jev"]) {
    assert.ok(!visible.includes(name), `names a provider: ${name}`);
  }
});

test("CRM terms keep the free pilot, support and liability boundaries", () => {
  const html = readBuilt("tricktic-crm/terms.html");
  const visible = mainText(html);
  for (const clause of [
    "Provider: TrickTic, operated by Daniel Shedrinsky",
    "opening a link does not record contact; you mark contact yourself",
    "It is free and has no fixed end date.",
    "starts with the free version. Its owner can start one free trial of the full version from «לשדרוג»; the trial's length is shown before it starts. TrickTic may give a business a longer trial, for example as a pilot.",
    "TrickTic may change what the free version includes, add limits to it, such as a number of conversations or automations, or set a price for a part of it. TrickTic tells you by email at least 30 days before such a change takes effect",
    "Nothing is charged unless you choose to upgrade and agree to the price shown to you.",
    "answered within 7 working days",
    "Be at least 18 years old",
    "Contacting leads is your action. CRM sends a message only when you write it and press send, and never contacts anyone by itself, except for the assistant's replies and automatic follow-ups where TrickTic switched them on",
    "replying from CRM while the channel's free reply time is open",
    "Not included: taking payments, payment links, billing, bulk sending, scheduled sending and paid template messages other than automatic follow-ups, calls made by an AI assistant",
    // CRM-525.
    "up to three follow-ups to a customer who stopped answering, each written by AI for that customer, shown to you about 30 minutes before it goes, and stopped by any answer",
    "except a WhatsApp template message that Meta approved for an automatic follow-up, which Meta may charge you for.",
    // Business package (CRM-112).
    "The assistant, the voice assistant and automatic follow-ups can be wrong.",
    "TrickTic does not check them and does not give legal advice.",
    "They are not invoices, receipts or tax documents",
    "CRM does not keep the audio of calls.",
    // CRM-418.
    "Health declarations and consent forms: the example forms are a starting point, not legal advice.",
    "keep health declaration answers encrypted and readable only by you",
    "update the privacy policy before any new AI use of your data is switched on",
    "What Meta charges for an account you connect is between you and Meta.",
    "keep to Meta's terms for them, including its rules for business messaging",
    "Mark the conversations that are not business as personal.",
    "disconnects your Instagram and WhatsApp accounts and the voice assistant from CRM",
    "third-party services, including Meta (Instagram and WhatsApp)",
    "Either side can end the pilot at any time.",
    "To the fullest extent permitted by applicable law",
    "Nothing in these terms excludes liability that cannot lawfully be excluded",
    "Changes apply when they are published, and TrickTic tells you by email about changes that matter to you.",
    "it tells you at least 30 days before. Nothing is charged unless you choose to upgrade and agree to the price shown to you.",
    "governed by the laws of the State of Israel",
    "mandatory laws of the country where you live",
  ]) assert.ok(visible.includes(clause), clause);
  assert.ok(links(html).some((link) => link.href === "https://legal.tricktic.com/tricktic-crm/privacy"));
});

test("CRM documents are new and have no legacy URL", () => {
  assert.equal(legacyUrl("/tricktic-crm/privacy"), null);
  assert.equal(legacyUrl("/tricktic-crm/terms"), null);
});
