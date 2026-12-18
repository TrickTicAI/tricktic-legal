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
    "Ostatnia aktualizacja: 18 grudnia 2026 r.",
    "Część reklam OopsGotHired na Facebooku i Instagramie prowadzi na naszą stronę docelową oopsgothired.com/start. Ta część dotyczy tylko tej strony.",
    "Pomiar reklam przez Meta za pomocą Piksela Meta i plików cookie na stronie oopsgothired.com/start prowadzimy wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO).",
    "Jeśli w banerze odmówisz, nie wysyłamy Meta żadnych informacji ani o Twojej wizycie, ani o późniejszej rejestracji. Jeśli nie dokonasz wyboru, a trafiasz na tę stronę przez kliknięcie w reklamę i potem zapiszesz się do usługi, nasz serwer wysyła Meta jedno zdarzenie rejestracji opisane w następnej części.",
    "Ta strona nie zapisuje plików cookie, nie używa pamięci przeglądarki do śledzenia i nie ładuje Piksela Meta ani skryptów reklamowych. Odwiedziny na niej liczymy bez plików cookie, jak opisano w części „Statystyki odwiedzin naszych stron”.",
    "Odwiedziny na stronach oopsgothired.com (poza aplikacją internetową i stroną oopsgothired.com/start) oraz join.oopsgothired.com liczymy za pomocą Umami, narzędzia statystyk działającego na naszym własnym serwerze (analytics.trickticmedia.com).",
    "Umami nie zapisuje plików cookie ani niczego w pamięci przeglądarki i nie nadaje Ci stałego identyfikatora.",
    "Zapisuje: odwiedzone strony, stronę, z której przychodzisz, parametry kampanii z adresu strony (utm_*), rodzaj urządzenia, przeglądarkę i system, rozmiar ekranu, język przeglądarki oraz kraj.",
    "Twojego adresu IP nie zapisujemy. Służy on tylko do ustalenia kraju i do utworzenia jednokierunkowego kodu, który łączy wizyty z tego samego urządzenia i sieci w danym miesiącu kalendarzowym.",
    "Nasz dostawca sieci, Cloudflare, liczy odwiedziny na tych stronach również w usłudze Cloudflare Web Analytics, bez plików cookie i bez stałego identyfikatora przeglądarki.",
    "Nie łączymy tych statystyk z Twoim kontem i nie przekazujemy ich Meta ani innym firmom reklamowym. Podstawą jest nasz prawnie uzasadniony interes, jakim jest mierzenie, jak działają nasze strony i kampanie (art. 6 ust. 1 lit. f RODO).",
    "OVH: serwer (VPS) w Unii Europejskiej, na którym działa nasze narzędzie statystyk Umami.",
    "Statystyki odwiedzin w Umami nie są usuwane automatycznie: przechowujemy je, dopóki są nam potrzebne do porównywania wyników w czasie.",
    "nasz serwer zapisuje razem z tym przejściem: identyfikator kliknięcia w formacie Meta (fbc), Twój adres IP, informację o przeglądarce (user agent) i adres strony docelowej (przy przejściu ze strony join.oopsgothired.com zapisujemy ogólny adres oopsgothired.com/start).",
    "Jej przycisk prowadzi na nasz serwer (oopsgothired.com/start/whatsapp)",
    "Strona join.oopsgothired.com nie zapisuje plików cookie i nie zapisuje w pamięci przeglądarki niczego, co służy do śledzenia.",
    "Nigdy nie wysyłamy do Meta Twojego numeru telefonu, adresu e-mail, imienia i nazwiska ani CV.",
    "nasz serwer wysyła Meta przez Conversions API jedno zdarzenie „CompleteRegistration”, zawierające: identyfikator kliknięcia (fbc), adres IP, informację o przeglądarce (user agent), czas zdarzenia, identyfikator zdarzenia i adres strony.",
    "Nie zawiera ono Twojego numeru telefonu, imienia i nazwiska, adresu e-mail, CV ani żadnych zahaszowanych identyfikatorów.",
    "Tego zdarzenia nie wysyłamy, jeśli nie trafiasz do nas przez kliknięcie w reklamę albo jeśli przed wysłaniem usuniesz kod z wiadomości na WhatsAppie.",
    "Podstawą jest nasz prawnie uzasadniony interes, jakim jest mierzenie skuteczności i optymalizacja własnych reklam (art. 6 ust. 1 lit. f RODO). Możesz wnieść sprzeciw wobec tego przetwarzania, pisząc na adres contact@tricktic.com.",
    "usuwamy, gdy tylko Meta przyjmie zdarzenie. Jeśli do tego nie dojdzie, usuwamy je, gdy od kliknięcia minie 30 dni albo od zapisu minie 7 dni, zależnie od tego, co nastąpi wcześniej.",
    "Za zebranie tych danych i ich przekazanie Meta odpowiadamy wspólnie z Meta Platforms Ireland Limited.",
    "Powiązanie Twojego konta z kampanią i te zbiorcze liczby zostają u nas: nie przekazujemy ich Meta ani nikomu innemu.",
    "Meta otrzymuje dane z naszych stron docelowych tylko w dwóch przypadkach opisanych wyżej: za Twoją zgodą na stronie oopsgothired.com/start oraz jako jedno zdarzenie rejestracji wysyłane przez nasz serwer, gdy zapiszesz się po kliknięciu w reklamę.",
    "Kody, z których nikt nie skorzystał, zostają tylko jako anonimowe liczby.",
    "HOSTKEY: serwer (VPS) we Francji, na którym działa usługa i jej baza danych.",
    "Dostawca modelu AI, Anthropic lub OpenAI, zależnie od tego, którego używamy: otrzymuje tekst Twojego CV i treść ogłoszenia",
    "Gdy zadasz botowi na WhatsAppie pytanie albo napiszesz wiadomość, z którą nie radzą sobie jego stałe reguły, dostawca otrzymuje też tę wiadomość, Twoje ustawienia i ostatnią listę ofert, żeby wybrać odpowiedź. Wcześniej usuwamy z niej adresy e-mail, linki, numery telefonu i Twoją nazwę z WhatsAppa.",
    "Cloudflare (Email Routing, Workers i magazyn R2)",
    "Amazon Web Services (Amazon SES)",
    "na podstawie standardowych klauzul umownych",
    "Dane nieaktywnych użytkowników usuwamy po 12 miesiącach bez kontaktu.",
    "Aby każda osoba mogła skorzystać z bezpłatnego okresu próbnego tylko raz, przechowujemy jednokierunkowy kod utworzony z Twojego numeru WhatsApp oraz logowania Google lub Apple",
    "Przechowujemy go przez dwa lata i używamy wyłącznie po to, by kontynuować Twój okres próbny, jeśli założysz konto ponownie.",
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
    "Last updated: December 18, 2026",
    "Some OopsGotHired ads on Facebook and Instagram lead to our landing page oopsgothired.com/start. This part applies only to that page.",
    "Advertising measurement by Meta with the Meta Pixel and cookies on the oopsgothired.com/start page happens only with your consent (Art. 6(1)(a)).",
    "If you refuse in the banner, we send Meta nothing about your visit or your later sign-up. If you make no choice, arrive on this page by clicking an ad and then sign up for the service, our server sends Meta the one sign-up event described in the next part.",
    "That page sets no cookies, uses no browser storage for tracking, and loads no Meta Pixel or advertising script. We count visits to it without cookies, as described under “Visit statistics for our websites”.",
    "We count visits to oopsgothired.com (apart from the web app and the oopsgothired.com/start page) and join.oopsgothired.com with Umami, a statistics tool that runs on our own server (analytics.trickticmedia.com).",
    "Umami sets no cookies, stores nothing in your browser and gives you no persistent identifier.",
    "It records: the pages you visit, the page you came from, the campaign parameters in the page address (utm_*), your device type, browser and operating system, screen size, browser language and country.",
    "We do not store your IP address. It is used only to work out your country and to create a one-way code that groups visits from the same device and network within a calendar month.",
    "Our network provider, Cloudflare, also counts visits to these websites with Cloudflare Web Analytics, without cookies and without a persistent browser identifier.",
    "We do not link these statistics to your account, and we do not pass them to Meta or any other advertising company. The legal basis is our legitimate interest in measuring how our websites and campaigns work (GDPR Art. 6(1)(f)).",
    "OVH: the server (VPS) in the European Union that runs our Umami statistics tool.",
    "Visit statistics in Umami are not deleted automatically: we keep them as long as we need them to compare results over time.",
    "our server stores with that visit: the click identifier in Meta's format (fbc), your IP address, your browser's user agent and the landing page address (for a visit from join.oopsgothired.com we store the general address oopsgothired.com/start).",
    "Its button leads to our server (oopsgothired.com/start/whatsapp)",
    "The join.oopsgothired.com page sets no cookies and stores nothing in browser storage for tracking.",
    "We never send Meta your phone number, email address, name or CV.",
    "our server sends Meta one “CompleteRegistration” event through the Conversions API, containing: the click identifier (fbc), the IP address, the user agent, the event time, an event ID and the page address.",
    "It does not contain your phone number, name, email address, CV or any hashed identifiers.",
    "This event is not sent if you do not arrive by clicking an ad, or if you remove the code from the WhatsApp message before sending it.",
    "The legal basis is our legitimate interest in measuring and optimising our own advertising (GDPR Art. 6(1)(f)). You can object to this processing by writing to contact@tricktic.com.",
    "as soon as Meta accepts the event. If that does not happen, we delete them once 30 days have passed since the click or 7 days since the sign-up, whichever comes first.",
    "We are responsible, jointly with Meta Platforms Ireland Limited, for collecting this data and transmitting it to Meta.",
    "The link between your account and the campaign, and these totals, stay with us: we do not pass them to Meta or anyone else.",
    "Meta receives data from our landing pages only in the two cases described above: with your consent on the oopsgothired.com/start page, and as the one sign-up event our server sends when you sign up after clicking an ad.",
    "our legitimate interest in measuring our own advertising (GDPR Art. 6(1)(f))",
    "The AI model provider, Anthropic or OpenAI, whichever we use: receives the text of your CV and of the job ad",
    "When you type a question to the WhatsApp bot, or a message its fixed rules cannot handle, the provider also receives that message, your job settings and your latest job list, to choose a reply. We first remove email addresses, links, phone numbers and your WhatsApp name from the message.",
    "Inactive users’ data is deleted after 12 months without contact.",
    "To make sure each person gets the free trial once, we keep a one-way code made from your WhatsApp number and your Google or Apple sign-in",
    "We keep it for two years and use it only to continue your trial if you sign up again.",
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
