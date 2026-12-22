import type { AppDocument } from "./types";

// New documents for the private test of Jewelry Studio at jewelry.tricktic.com. Facts trace to
// TrickTicAI/tricktic-jewelry (docs/sign-in.md, docs/helper.md, docs/release.md, migrations/ and
// src/design/shared/keeper.ts). Terms adapted from the approved TrickTic Studio terms. Providers are
// described by role, as in Studio's policy, except Google and the AI provider.
export const jewelryPrivacyPolicy: AppDocument = {
  slug: "jewelry",
  appName: "Jewelry Studio",
  title: "Jewelry Studio Privacy Policy",
  lastUpdated: "Effective: December 22, 2026",
  description: "Privacy policy for the private test of Jewelry Studio, TrickTic's online jewelry designer.",
  intro: [
    { type: "linked-paragraph", parts: ["Effective 2026-12-22. Published and operated by TrickTic (Daniel Shedrinsky). For privacy questions, contact ", { text: "contact@tricktic.com", href: "mailto:contact@tricktic.com" }, "."] },
    { type: "paragraph", text: "This policy covers Jewelry Studio at jewelry.tricktic.com, a website where you design bracelets, necklaces and earrings from beads and other parts, see them in 3D, and share them. It is in a private test." },
  ],
  sections: [
    { heading: "Information we process and why", blocks: [
      { type: "list", items: [
        "Your account: when you sign in with Google, we receive your name, your email address and the identifier Google gives your account. We store the name and the identifier, so that we can recognize you. We check that Google has verified the email address and then discard it: we do not store it. We do not receive your Google password and do not keep Google access tokens.",
        "Your settings: language, light or dark look, whether you want notifications, the dates of your trial, which help you have seen, and notifications inside the product.",
        "Your designs: the parts you chose, their order and sizes, the titles you give and when they changed. We store them so that you can come back to them.",
        "Links you share: when you share a design, we make a copy of it with its pictures and parts list, under a link that is hard to guess.",
        "What you write to the design helper: the kind of jewelry, colours, size and budget you describe. We use it to answer you and do not store it. Please leave out personal details.",
        "Sign-in sessions: a one-way hash of a random identifier, the name of your browser and system, such as \"Chrome on Android\", and when the session started and ends.",
        "Technical information: your network address is used to deliver the service and to limit abuse. We count requests under a keyed hash, not under the address itself. Reports of errors pass a filter that removes personal details before they are stored.",
      ] },
    ] },
    { heading: "Cookies and browser storage", blocks: [
      { type: "paragraph", text: "Jewelry Studio uses only essential cookies: one to sign you in, which ends within an hour, and one to keep you signed in for up to 30 days. It has no advertising, analytics or cross-site tracking cookies." },
      { type: "paragraph", text: "Your browser keeps your accessibility settings and designs that are not yet saved in an account. If you design without an account, the design stays in your browser until you choose to move it to an account. Clearing the site's data in your browser removes it." },
    ] },
    { heading: "Service providers", blocks: [
      { type: "paragraph", text: "We use service providers to run Jewelry Studio. They process information only as needed to provide their service to us:" },
      { type: "list", items: [
        "Google provides sign-in.",
        "Hosting, network and storage providers carry the connection to your browser and may store the product, its database and backups. Some of this may run on hardware we operate.",
        "The design helper works with fixed rules on our own server. We may also use an AI model by Anthropic (Claude) to understand descriptions better. When it is on, Anthropic receives the description you wrote and a list of jewelry parts, but not your name or account. We first remove email addresses, links, phone numbers and names in common phrases. This can miss something, so please leave out personal details.",
      ] },
      { type: "paragraph", text: "Providers may change as the service develops, and they may process information outside your country. A current list is available from the privacy contact above. We do not sell your information or use it for advertising." },
    ] },
    { heading: "Who can see your designs", blocks: [
      { type: "paragraph", text: "Your designs are private to your account until you share them. Anyone who has a shared link can open the copy, with its title, its pictures and its parts list, and can pass the link on. It does not show your name. Shared pages ask search engines not to list them. You can switch a link off at any time; copies or screenshots that others already made are not affected. If you share through another app, such as WhatsApp, that app's own privacy policy applies." },
      { type: "paragraph", text: "Jewelry Studio is not end-to-end encrypted: the operator runs its servers and can technically access what is stored there. We do so only to provide the service, to handle a request you make, or when needed for security or legal reasons." },
    ] },
    { heading: "Retention and deletion", blocks: [
      { type: "list", items: [
        "Your account and designs are kept until you delete them or ask us to. You can delete a design in the product. We keep the identifier of a deleted design, without its content, so that a late request cannot bring it back.",
        "To delete your whole account, email the privacy contact above. We delete your account with its designs, links, settings and sessions, within 30 days.",
        "Pictures of a shared link that was switched off can no longer be opened through the link. The picture files may stay on our server for some time before we remove them.",
        "Error reports are kept only as long as needed to find and fix problems.",
        "Backups may hold deleted information until they are replaced by newer ones.",
      ] },
    ] },
    { heading: "Security", blocks: [
      { type: "paragraph", text: "Connections to Jewelry Studio use HTTPS. No service is perfectly secure; tell us promptly at the address above if you believe your account has been compromised." },
    ] },
    { heading: "Age", blocks: [
      { type: "paragraph", text: "Jewelry Studio is intended for people aged 18 or older and is not directed to children." },
    ] },
    { heading: "Your requests and changes", blocks: [
      { type: "paragraph", text: "For questions about your information, or to ask for access, a copy, correction or deletion, email the privacy contact above. We may need to verify that the request concerns your account. Your rights may depend on the laws that apply to you. Do not send passwords, cookies or sign-in codes." },
      { type: "paragraph", text: "We will identify revisions with an updated date and tell affected users about material changes before they apply where practical." },
    ] },
  ],
};

export const jewelryTermsOfUse: AppDocument = {
  slug: "jewelry",
  appName: "Jewelry Studio",
  title: "Jewelry Studio Terms of Service",
  lastUpdated: "Last updated: December 22, 2026",
  description: "Terms for the private test of Jewelry Studio, TrickTic's online jewelry designer.",
  intro: [{ type: "paragraph", text: "These terms apply to the private test of Jewelry Studio at jewelry.tricktic.com, operated by TrickTic (Daniel Shedrinsky). By using the service, you agree to these terms. If you do not agree, do not use the service." }],
  sections: [
    { heading: "1. The service", blocks: [
      { type: "paragraph", text: "Jewelry Studio lets you design bracelets, necklaces and earrings from beads and other parts, see them in 3D, and share them with a parts list. It is a design tool. It does not sell parts or finished jewelry, and no order is placed through it." },
    ] },
    { heading: "2. Your account", blocks: [
      { type: "paragraph", text: "You must be at least 18 years old and have the legal capacity to use the service. Sign in with your own Google account, keep your access private, and tell us promptly if you believe your account has been compromised." },
    ] },
    { heading: "3. Free test", blocks: [
      { type: "paragraph", text: "The private test is free. No payment method is required, and it does not turn into a paid subscription by itself. Any paid offer will state its price and terms separately and require your agreement before a charge." },
    ] },
    { heading: "4. Parts, prices and pictures", blocks: [
      { type: "paragraph", text: "The 3D parts, pictures, colours, sizes, prices and availability in the product are for planning. They can differ from the real part, be out of date or be wrong. Parts are sold by independent shops under their own terms, and a shop's name does not mean that it works with us or endorses us. Check the size, material, price and stock with the shop before you buy." },
      { type: "paragraph", text: "The product does not check whether a part is safe for you. Check materials yourself if you have an allergy. Small parts are a choking hazard for young children." },
    ] },
    { heading: "5. Your designs", blocks: [
      { type: "linked-paragraph", parts: ["These terms do not transfer ownership of your designs to TrickTic. You permit us to store, copy, draw and transmit them as needed to operate the features you use, including the links you choose to share. This does not give us a right to sell, publish or advertise with them. Data handling and deletion are described in the ", { text: "Jewelry Studio privacy policy", href: "https://legal.tricktic.com/jewelry/privacy" }, "."] },
      { type: "paragraph", text: "The design helper's suggestions are made automatically and may be unsuitable, or similar to other people's jewelry. You decide what you make, sell or publish." },
    ] },
    { heading: "6. Acceptable use", blocks: [
      { type: "list", items: [
        "Do not use the service for unlawful activity or to infringe another person's rights, including copyright, design and trademark rights.",
        "Do not try to access another person's data, bypass sign-in or usage limits, or deliberately disrupt the service.",
        "Do not copy the catalogue, its pictures or its 3D parts in bulk or by automated means.",
        "Report a suspected vulnerability privately to contact@tricktic.com. Do not access other people's data or disrupt their work to demonstrate it.",
      ] },
    ] },
    { heading: "7. Availability, changes and suspension", blocks: [
      { type: "paragraph", text: "This is an early test. Features, parts and limits may change, and outages and errors can occur. We may limit, suspend or end access when reasonably necessary to address misuse, security risks, legal obligations or operational failures, or when the test ends. Where practical, we will explain the reason and give notice." },
    ] },
    { heading: "8. No warranty and limitation of liability", blocks: [
      { type: "paragraph", text: "The test is provided free of charge, “as is” and “as available”, without any warranty that it will be uninterrupted, error-free, secure or suitable for a particular purpose." },
      { type: "paragraph", text: "To the fullest extent permitted by applicable law, TrickTic and Daniel Shedrinsky are not liable for any loss or damage arising from your use of, or inability to use, the service. This includes lost or changed designs; parts, sizes, colours or prices that differ from what was shown; purchases from shops; jewelry you make; outages and errors; third-party services; and lost profits or any indirect, incidental or consequential damage." },
      { type: "paragraph", text: "Nothing in these terms excludes liability that cannot lawfully be excluded, such as liability for fraud, intentional harm or gross negligence, or for death or personal injury caused by negligence, or takes away mandatory consumer rights or remedies." },
    ] },
    { heading: "9. Leaving the service", blocks: [
      { type: "paragraph", text: "You can stop using the service at any time and ask us to delete your account by emailing contact@tricktic.com. The privacy policy explains what is removed." },
    ] },
    { heading: "10. Changes to these terms", blocks: [
      { type: "paragraph", text: "We will identify revisions with an updated date and tell affected users about material changes before they apply where practical and as required by law. If you do not accept a change, you can stop using the service and ask us to delete your account." },
    ] },
    { heading: "11. Governing law, contact and disputes", blocks: [
      { type: "paragraph", text: "These terms are governed by the laws of the State of Israel. If you use the service as a consumer, this does not take away the protection of mandatory laws of the country where you live, and you may bring a claim in any court available to you under those laws." },
      { type: "email", label: "For support, a concern about these terms or a dispute, contact:", address: "contact@tricktic.com" },
      { type: "paragraph", text: "We will consider concerns in good faith. Contacting us does not limit your right to approach a competent court, consumer authority or other legally available dispute-resolution body." },
    ] },
  ],
};
