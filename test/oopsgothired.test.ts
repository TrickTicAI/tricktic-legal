import assert from "node:assert/strict";
import { test } from "node:test";

import { legacyUrl } from "../src/site.ts";
import { headings, htmlLang, links, mainText, metaContent, readBuilt, title } from "./helpers.ts";

// OopsGotHired (DJob, card DJOB-19): one page per document, Polish first, then
// English. The key clauses are hardcoded per language: each must be in its own
// lang-tagged article, so a clause cannot drift into the wrong language.

function article(html: string, lang: string): string {
  const match = html.match(new RegExp(`<article id="${lang}" lang="${lang}">([\\s\\S]*?)</article>`));
  if (!match) throw new Error(`no ${lang} article`);
  return mainText(`<main>${match[1]}</main>`);
}

function assertClauses(text: string, clauses: string[]): void {
  for (const clause of clauses) assert.ok(text.includes(clause), clause);
}

for (const file of ["oopsgothired/privacy.html", "oopsgothired/terms.html"]) {
  test(`${file} is a Polish page with an English version after it`, () => {
    const html = readBuilt(file);
    assert.equal(htmlLang(html), "pl");
    assert.equal(metaContent(html, "robots"), "index, follow");
    const pl = html.indexOf('<article id="pl" lang="pl">');
    const en = html.indexOf('<article id="en" lang="en">');
    assert.ok(pl > 0 && en > pl, "Polish article first, then English");
    assert.deepEqual(
      links(html).slice(0, 2),
      [{ href: "#pl", text: "Polski" }, { href: "#en", text: "English" }]
    );
    assert.ok(article(html, "pl").includes("Poniżej znajduje się wersja angielska o tej samej treści."));
    assert.ok(article(html, "en").includes("This is the English version of the Polish text above, with the same content."));
    assert.ok(links(html).some((link) => link.href === "mailto:contact@tricktic.com"));
  });
}

test("OopsGotHired privacy notice keeps its key clauses in Polish", () => {
  const html = readBuilt("oopsgothired/privacy.html");
  assert.equal(title(html), "Polityka prywatności OopsGotHired / OopsGotHired Privacy Notice");
  assert.deepEqual(headings(html, 1), ["Polityka prywatności OopsGotHired", "OopsGotHired Privacy Notice"]);
  assertClauses(article(html, "pl"), [
    "Administratorem Twoich danych jest TrickTic (Daniel Shedrinsky).",
    "W każdy dzień roboczy rano bot wysyła Ci do 5 dopasowanych ofert pracy.",
    "Dopiero gdy stukniesz w link do aplikowania, rozszerzenie przeglądarki wypełnia i wysyła formularz pracodawcy. Rozszerzenie nigdy nie działa w tle.",
    "Adres e-mail do aplikacji, który dla Ciebie tworzymy, i e-maile, które na niego przychodzą.",
    "Token API rozszerzenia przeglądarki, który łączy rozszerzenie z Twoim kontem.",
    "to wykonanie usługi, o którą prosisz (art. 6 ust. 1 lit. b RODO)",
    "Zanim cokolwiek zostanie zapisane na Twoim urządzeniu, baner pyta Cię o zgodę.",
    "ładuje się Piksel Meta, który zapisuje pliki cookie _fbp oraz _fbc",
    "z Twoim adresem IP, informacją o przeglądarce (user agent), wartościami _fbp i _fbc, identyfikatorem zdarzenia i adresem strony",
    "Nigdy nie wysyłamy do Meta Twojego numeru telefonu, adresu e-mail, imienia i nazwiska ani CV.",
    "Zgodę możesz w każdej chwili wycofać przez link „Ustawienia cookies” na stronie docelowej.",
    "(localStorage, klucz djob.ad-consent.v1)",
    "odpowiadamy wspólnie z Meta Platforms Ireland Limited",
    "(utm_source, utm_medium, utm_campaign, utm_content, utm_term)",
    "Te dane zostają u nas: nie przekazujemy ich Meta ani nikomu innemu.",
    "Kody, z których nikt nie skorzystał, zostają tylko jako anonimowe liczby.",
    "HOSTKEY: serwer (VPS) we Francji, na którym działa usługa i jej baza danych.",
    "Dostawca modelu AI, Anthropic lub OpenAI, zależnie od tego, którego używamy: otrzymuje tekst Twojego CV i treść ogłoszenia",
    "Cloudflare (Email Routing, Workers i magazyn R2)",
    "Amazon Web Services (Amazon SES)",
    "na podstawie standardowych klauzul umownych",
    "Dane nieaktywnych użytkowników usuwamy po 12 miesiącach bez kontaktu.",
    "Najszybciej usuniesz dane, pisząc do bota „usuń dane”.",
    "Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl)",
  ]);
});

test("OopsGotHired privacy notice keeps its key clauses in English", () => {
  const html = readBuilt("oopsgothired/privacy.html");
  const en = article(html, "en");
  assertClauses(en, [
    "Your data is controlled by TrickTic (Daniel Shedrinsky).",
    "Each weekday morning the bot sends you up to 5 matching jobs.",
    "Only when you tap the apply link does the browser extension fill in and submit the employer's application form. The extension never runs in the background.",
    "Captchas, logins and fields it does not know are left to you.",
    "performing the service you request (GDPR Art. 6(1)(b))",
    "Before anything is stored on your device, a banner asks for your consent.",
    "the Meta Pixel loads and sets the cookies _fbp and _fbc",
    "our server sends Meta the same event through the Conversions API",
    "We never send Meta your phone number, email address, name or CV.",
    "You can withdraw consent at any time through the “Cookie settings” link on the landing page.",
    "(localStorage, key djob.ad-consent.v1)",
    "We are responsible, jointly with Meta Platforms Ireland Limited, for collecting this data on our page and transmitting it to Meta.",
    "it does as a separate controller",
    "This data stays with us: we do not pass it to Meta or anyone else.",
    "our legitimate interest in measuring our own advertising (GDPR Art. 6(1)(f))",
    "The AI model provider, Anthropic or OpenAI, whichever we use: receives the text of your CV and of the job ad",
    "Inactive users’ data is deleted after 12 months without contact.",
    "The quickest way to delete your data is to message the bot “delete my data”.",
    "We then delete your account, CV, applications, application address data and stored emails.",
    "(uodo.gov.pl)",
  ]);
  // The consent choice is kept in browser storage, not in a cookie.
  assert.ok(!mainText(html).includes("djob_ad_consent"));
  // What the AI provider does with the data is its own terms; the notice says what is sent, nothing more.
  assert.ok(!/train/i.test(en), "makes no claim about model training");
});

test("OopsGotHired terms keep their key clauses in Polish", () => {
  const html = readBuilt("oopsgothired/terms.html");
  assert.equal(title(html), "Regulamin OopsGotHired / OopsGotHired Terms of Service");
  assertClauses(article(html, "pl"), [
    "ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną",
    "Usługę świadczy TrickTic (Daniel Shedrinsky).",
    "Do rozszerzenia: przeglądarka Google Chrome na komputerze.",
    "Z usługi mogą korzystać osoby, które mają co najmniej 18 lat.",
    "Możesz ją rozwiązać w każdej chwili, bez podawania przyczyny i bez kosztów, pisząc do bota „usuń dane”",
    "Usługa jest obecnie bezpłatna.",
    "skorzystanie z niego będzie wymagało Twojej osobnej akceptacji",
    "Aplikacje są wysyłane na Twoje polecenie i w Twoim imieniu. Odpowiadasz za to, co zostaje wysłane pracodawcy.",
    "Nie wolno przesyłać treści o charakterze bezprawnym",
    "Nie gwarantujemy, że dostaniesz zaproszenie na rozmowę ani pracę.",
    "Oferty pracy pochodzą z serwisów prowadzonych przez inne podmioty.",
    "ani Twoich ustawowych praw jako konsumenta",
    "Odpowiemy w ciągu 14 dni od otrzymania reklamacji.",
    "prawakonsumenta.uokik.gov.pl",
    "co najmniej 14 dni przed ich wejściem w życie",
    "Umowa podlega prawu polskiemu.",
    "bezwzględnie obowiązujące przepisy prawa tego kraju",
  ]);
  assert.ok(links(html).some((link) =>
    link.href === "https://legal.tricktic.com/oopsgothired/privacy" &&
    link.text === "polityka prywatności OopsGotHired"
  ));
});

test("OopsGotHired terms keep their key clauses in English", () => {
  const html = readBuilt("oopsgothired/terms.html");
  assertClauses(article(html, "en"), [
    "Polish Act of 18 July 2002 on providing services by electronic means",
    "The service is provided by TrickTic (Daniel Shedrinsky).",
    "For the extension: Google Chrome on a computer.",
    "You must be at least 18 years old to use the service.",
    "You can end it at any time, without giving a reason and at no cost, by messaging the bot “delete my data”",
    "The service is currently free of charge.",
    "using it will need your separate acceptance",
    "Applications are sent on your instruction and in your name. You are responsible for what is sent to an employer.",
    "We do not guarantee that you will get an interview or a job.",
    "Job listings come from sites run by third parties.",
    "or your statutory rights as a consumer",
    "We will reply within 14 days of receiving your complaint.",
    "at least 14 days before they take effect",
    "The agreement is governed by Polish law.",
    "you keep the protection of that country's mandatory law",
  ]);
  assert.ok(links(html).some((link) =>
    link.href === "https://legal.tricktic.com/oopsgothired/privacy" &&
    link.text === "OopsGotHired privacy notice"
  ));
});

test("OopsGotHired documents are new, with no migrated URL", () => {
  assert.equal(legacyUrl("/oopsgothired/privacy"), null);
  assert.equal(legacyUrl("/oopsgothired/terms"), null);
});
