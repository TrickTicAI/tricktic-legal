import assert from "node:assert/strict";
import { test } from "node:test";
import { readBuilt, mainText, links } from "./helpers.ts";
import { legacyUrl } from "../src/site.ts";

test("Jewelry Studio privacy keeps what is stored, who receives it and how it is deleted", () => {
  const html = readBuilt("jewelry/privacy.html");
  const visible = mainText(html);
  for (const clause of [
    "Published and operated by TrickTic (Daniel Shedrinsky)",
    "Jewelry Studio at jewelry.tricktic.com",
    "We store the name and the identifier",
    "We check that Google has verified the email address and then discard it: we do not store it.",
    "We use it to answer you and do not store it.",
    "We count requests under a keyed hash, not under the address itself.",
    "It has no advertising, analytics or cross-site tracking cookies.",
    "Anthropic receives the description you wrote and a list of jewelry parts, but not your name or account.",
    "This can miss something, so please leave out personal details.",
    "Anyone who has a shared link can open the copy",
    "We delete your account with its designs, links, settings and sessions, within 30 days.",
    "Backups may hold deleted information until they are replaced by newer ones.",
    "We do not sell your information or use it for advertising.",
    "intended for people aged 18 or older",
  ]) assert.ok(visible.includes(clause), clause);
  assert.ok(links(html).some((link) => link.href === "mailto:contact@tricktic.com"));
});

test("Jewelry Studio terms keep what the product is, and that parts must be checked with the shop", () => {
  const html = readBuilt("jewelry/terms.html");
  const visible = mainText(html);
  for (const clause of [
    "It does not sell parts or finished jewelry, and no order is placed through it.",
    "The private test is free.",
    "Check the size, material, price and stock with the shop before you buy.",
    "Small parts are a choking hazard for young children.",
    "These terms do not transfer ownership of your designs to TrickTic.",
    "Nothing in these terms excludes liability that cannot lawfully be excluded",
    "governed by the laws of the State of Israel",
  ]) assert.ok(visible.includes(clause), clause);
  assert.ok(links(html).some((link) => link.href === "https://legal.tricktic.com/jewelry/privacy"));
});

test("the Jewelry Studio pages were never published anywhere else", () => {
  assert.equal(legacyUrl("/jewelry/privacy"), null);
  assert.equal(legacyUrl("/jewelry/terms"), null);
});
