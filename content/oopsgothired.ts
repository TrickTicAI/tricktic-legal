import type { AppDocument } from "./types";

// OopsGotHired (internal codename DJob), board card DJOB-19. DRAFTS awaiting
// Daniel's legal review: the open questions are listed in the PR that added
// these documents. The product targets tech job seekers in Poland, so each
// page carries the Polish text first and the English translation after it
// (see `LegalDocument.translations`); both versions have equal standing (Daniel, 2026-12-12).
//
// The privacy notice extends the in-app notice the WhatsApp bot links to (DJob
// repository, apps/web/src/app/privacy/notice.ts, whose wording it keeps) with
// the web app, the Chrome extension, the landing page's consent-based Meta
// advertising measurement, the server-side Meta sign-up event after an ad click
// (DJob PR #65, docs/architecture/24-ad-funnel.md "R-5") and the first-party
// campaign attribution. The terms
// are the regulamin the Act on providing services by electronic means
// (ustawa o świadczeniu usług drogą elektroniczną) requires. Facts come from
// the DJob side of DJOB-19; nothing here describes processing DJob does not do.
// The controller is identified as on the other TrickTic documents.

const CONTACT = "contact@tricktic.com";
const PRIVACY_URL = "https://legal.tricktic.com/oopsgothired/privacy";

export const oopsGotHiredPrivacyPolicy: AppDocument = {
  slug: "oopsgothired",
  appName: "OopsGotHired",
  lang: "pl",
  title: "Polityka prywatności OopsGotHired",
  lastUpdated: "Ostatnia aktualizacja: 18 grudnia 2026 r.",
  description:
    "Jak OopsGotHired przetwarza dane osobowe. How OopsGotHired processes personal data.",
  intro: [
    { type: "paragraph", text: "Ta informacja wyjaśnia, jak przetwarzamy Twoje dane osobowe, gdy korzystasz z OopsGotHired: asystenta pracy na WhatsAppie, aplikacji internetowej i rozszerzenia przeglądarki Chrome, a także gdy odwiedzasz strony, na które prowadzą nasze reklamy." },
    { type: "paragraph", text: "Poniżej znajduje się wersja angielska o tej samej treści." },
  ],
  sections: [
    { heading: "Administrator", blocks: [
      { type: "paragraph", text: "Administratorem Twoich danych jest TrickTic (Daniel Shedrinsky)." },
      { type: "email", label: "Kontakt we wszystkich sprawach dotyczących danych:", address: CONTACT },
    ] },
    { heading: "Jak działa OopsGotHired", blocks: [
      { type: "paragraph", text: "Piszesz do bota na WhatsAppie, akceptujesz tę informację, wysyłasz CV i odpowiadasz na kilka pytań o to, jakiej pracy szukasz. W każdy dzień roboczy rano bot wysyła Ci do 5 dopasowanych ofert pracy." },
      { type: "paragraph", text: "Gdy wybierzesz ofertę, aplikacja internetowa z pomocą modelu AI przygotowuje wersję Twojego CV pod to ogłoszenie. Dopiero gdy stukniesz w link do aplikowania, rozszerzenie przeglądarki wypełnia i wysyła formularz pracodawcy. Rozszerzenie nigdy nie działa w tle. Captchę, logowanie i pola, których nie zna, zostawia Tobie." },
    ] },
    { heading: "Jakie dane przetwarzamy", blocks: [
      { type: "list", items: [
        "Numer telefonu i nazwę z WhatsAppa oraz treść Twoich wiadomości do bota.",
        "Twoje CV i dane z niego (imię i nazwisko, kontakt, doświadczenie, umiejętności) oraz wersje CV przygotowane pod wybrane oferty.",
        "Preferencje dotyczące pracy, czyli Twoje odpowiedzi na pytania bota.",
        "Historię aplikacji: na które oferty aplikujesz i kiedy.",
        "Odpowiedzi pracodawców na Twoje aplikacje i Twoje odpowiedzi do nich.",
        "Adres e-mail do aplikacji, który dla Ciebie tworzymy, i e-maile, które na niego przychodzą.",
        "Twój prywatny adres e-mail, jeśli go podasz.",
        "Dane logowania do aplikacji internetowej: logujesz się kontem Google, a sesję utrzymują niezbędne pliki cookie.",
        "Token API rozszerzenia przeglądarki, który łączy rozszerzenie z Twoim kontem.",
        "Logi bezpieczeństwa.",
        "Jeśli trafiasz do nas z reklamy: dane opisane niżej w częściach „Reklamy na Facebooku i Instagramie: strona oopsgothired.com/start”, „Zapis po kliknięciu w reklamę: zdarzenie wysyłane przez nasz serwer” i „Liczenie skuteczności naszych kampanii”.",
        "Jeśli odwiedzasz nasze strony: statystyki odwiedzin opisane niżej w części „Statystyki odwiedzin naszych stron”.",
      ] },
    ] },
    { heading: "Po co i na jakiej podstawie", blocks: [
      { type: "list", items: [
        "Aby dopasowywać oferty pracy, przygotowywać CV pod konkretne ogłoszenia, wysyłać aplikacje na Twoje polecenie, obsługiwać Twój adres do aplikacji, logowanie do aplikacji internetowej i rozszerzenie: to wykonanie usługi, o którą prosisz (art. 6 ust. 1 lit. b RODO).",
        "Logi bezpieczeństwa przechowujemy w naszym prawnie uzasadnionym interesie, jakim jest ochrona usługi i kont przed nadużyciami (art. 6 ust. 1 lit. f RODO).",
        "Pomiar reklam przez Meta za pomocą Piksela Meta i plików cookie na stronie oopsgothired.com/start prowadzimy wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO).",
        "Zdarzenie rejestracji, które nasz serwer przekazuje Meta, gdy zapiszesz się po kliknięciu w reklamę, wysyłamy w naszym prawnie uzasadnionym interesie, jakim jest mierzenie, które reklamy przyprowadzają osoby faktycznie zapisujące się do usługi, oraz umożliwienie Meta optymalizowania wyświetlania naszych reklam pod kątem zapisów (art. 6 ust. 1 lit. f RODO). Możesz wnieść sprzeciw.",
        "Własne liczenie skuteczności naszych kampanii prowadzimy w naszym prawnie uzasadnionym interesie, jakim jest mierzenie efektów własnych reklam (art. 6 ust. 1 lit. f RODO).",
        "Statystyki odwiedzin naszych stron prowadzimy w naszym prawnie uzasadnionym interesie, jakim jest mierzenie, jak działają nasze strony i kampanie (art. 6 ust. 1 lit. f RODO).",
        "Jednokierunkowy kod opisany w części „Jak długo”, dzięki któremu każda osoba korzysta z bezpłatnego okresu próbnego tylko raz, przechowujemy w naszym prawnie uzasadnionym interesie, jakim jest ochrona usługi przed nadużywaniem okresu próbnego (art. 6 ust. 1 lit. f RODO).",
      ] },
      { type: "paragraph", text: "Dopasowanie ofert i przygotowanie CV są zautomatyzowane, ale to tylko propozycje: to Ty decydujesz, czy i na co aplikujesz. Nie podejmujemy wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, które wywołują skutki prawne lub w podobny sposób istotnie na Ciebie wpływają." },
    ] },
    { heading: "Reklamy na Facebooku i Instagramie: strona oopsgothired.com/start", blocks: [
      { type: "paragraph", text: "Część reklam OopsGotHired na Facebooku i Instagramie prowadzi na naszą stronę docelową oopsgothired.com/start. Ta część dotyczy tylko tej strony. Zanim cokolwiek zostanie zapisane na Twoim urządzeniu, baner pyta Cię o zgodę. Tylko jeśli się zgodzisz:" },
      { type: "list", items: [
        "ładuje się Piksel Meta, który zapisuje pliki cookie _fbp oraz _fbc (ten drugi tylko wtedy, gdy trafiasz do nas przez kliknięcie w reklamę);",
        "Piksel Meta wysyła do Meta zdarzenie „Lead”, a nasz serwer wysyła to samo zdarzenie do Meta przez Conversions API, razem z Twoim adresem IP, informacją o przeglądarce (user agent), wartościami _fbp i _fbc, identyfikatorem zdarzenia i adresem strony.",
      ] },
      { type: "paragraph", text: "Nigdy nie wysyłamy do Meta Twojego numeru telefonu, adresu e-mail, imienia i nazwiska ani CV." },
      { type: "paragraph", text: "Robimy to, aby mierzyć, czy nasze reklamy przyprowadzają osoby zainteresowane usługą. Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO), a zapisanie plików cookie na Twoim urządzeniu i ich odczyt również wymagają zgody na podstawie polskiego prawa komunikacji elektronicznej. Zgoda jest dobrowolna: bez niej strona i usługa działają tak samo." },
      { type: "paragraph", text: "Zgodę możesz w każdej chwili wycofać przez link „Ustawienia cookies” na stronie docelowej. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania przed jej wycofaniem. Pliki cookie już zapisane możesz też usunąć w ustawieniach przeglądarki." },
      { type: "paragraph", text: "Twój wybór zapisujemy w pamięci Twojej przeglądarki (localStorage, klucz djob.ad-consent.v1), żeby nie pytać Cię przy każdej wizycie. Zostaje tam, dopóki go nie zmienisz przez link „Ustawienia cookies” albo nie wyczyścisz danych strony w przeglądarce. Według informacji Meta pliki cookie _fbp i _fbc są przechowywane do około 90 dni." },
      { type: "paragraph", text: "Za zebranie tych danych na naszej stronie i ich przekazanie Meta odpowiadamy wspólnie z Meta Platforms Ireland Limited. To, co Meta robi z nimi dalej na własne potrzeby, Meta robi jako odrębny administrator, na zasadach opisanych w polityce prywatności Meta. Swoje prawa w tym zakresie możesz wykonywać wobec nas i wobec Meta." },
      { type: "paragraph", text: "Jeśli w banerze odmówisz, nie wysyłamy Meta żadnych informacji ani o Twojej wizycie, ani o późniejszej rejestracji. Jeśli nie dokonasz wyboru, a trafiasz na tę stronę przez kliknięcie w reklamę i potem zapiszesz się do usługi, nasz serwer wysyła Meta jedno zdarzenie rejestracji opisane w następnej części." },
    ] },
    { heading: "Zapis po kliknięciu w reklamę: zdarzenie wysyłane przez nasz serwer", blocks: [
      { type: "paragraph", text: "Inne reklamy OopsGotHired prowadzą na stronę join.oopsgothired.com. Ta strona nie zapisuje plików cookie, nie używa pamięci przeglądarki do śledzenia i nie ładuje Piksela Meta ani skryptów reklamowych. Odwiedziny na niej liczymy bez plików cookie, jak opisano w części „Statystyki odwiedzin naszych stron”. Jej przycisk prowadzi na nasz serwer (oopsgothired.com/start/whatsapp) i przekazuje mu parametry kampanii z adresu strony (utm_*), a jeśli trafiasz przez kliknięcie w reklamę na Facebooku lub Instagramie, także identyfikator kliknięcia (fbclid), który Meta dodaje do adresu." },
      { type: "paragraph", text: "Jeśli adres zawiera identyfikator kliknięcia, nasz serwer zapisuje razem z tym przejściem: identyfikator kliknięcia w formacie Meta (fbc), Twój adres IP, informację o przeglądarce (user agent) i adres strony docelowej (przy przejściu ze strony join.oopsgothired.com zapisujemy ogólny adres oopsgothired.com/start). Dotyczy to każdego przejścia z identyfikatorem kliknięcia, także ze strony oopsgothired.com/start." },
      { type: "paragraph", text: "Jeśli potem rzeczywiście zapiszesz się do usługi, czyli wyślesz botowi na WhatsAppie wiadomość z kodem, nasz serwer wysyła Meta przez Conversions API jedno zdarzenie „CompleteRegistration”, zawierające: identyfikator kliknięcia (fbc), adres IP, informację o przeglądarce (user agent), czas zdarzenia, identyfikator zdarzenia i adres strony. Nie zawiera ono Twojego numeru telefonu, imienia i nazwiska, adresu e-mail, CV ani żadnych zahaszowanych identyfikatorów." },
      { type: "paragraph", text: "Tego zdarzenia nie wysyłamy, jeśli nie trafiasz do nas przez kliknięcie w reklamę albo jeśli przed wysłaniem usuniesz kod z wiadomości na WhatsAppie." },
      { type: "paragraph", text: "Robimy to, aby mierzyć, które reklamy przyprowadzają osoby faktycznie zapisujące się do usługi, i aby Meta mogła optymalizować wyświetlanie naszych reklam pod kątem zapisów. Podstawą jest nasz prawnie uzasadniony interes, jakim jest mierzenie skuteczności i optymalizacja własnych reklam (art. 6 ust. 1 lit. f RODO). Możesz wnieść sprzeciw wobec tego przetwarzania, pisząc na adres contact@tricktic.com." },
      { type: "paragraph", text: "Zapisane u nas wartości (fbc, adres IP, user agent i adres strony) usuwamy, gdy tylko Meta przyjmie zdarzenie. Jeśli do tego nie dojdzie, usuwamy je, gdy od kliknięcia minie 30 dni albo od zapisu minie 7 dni, zależnie od tego, co nastąpi wcześniej. Usuwanie odbywa się automatycznie, gdy po upływie tego terminu ktokolwiek po raz pierwszy stuknie przycisk WhatsAppa na naszych stronach docelowych albo rozpocznie rozmowę z botem, więc dane mogą zostać u nas nieco dłużej niż sam termin. Po wysłaniu zachowujemy tylko informację, kiedy Meta przyjęła zdarzenie." },
      { type: "paragraph", text: "Za zebranie tych danych i ich przekazanie Meta odpowiadamy wspólnie z Meta Platforms Ireland Limited. To, co Meta robi z nimi dalej na własne potrzeby, Meta robi jako odrębny administrator, na zasadach opisanych w polityce prywatności Meta. Swoje prawa w tym zakresie możesz wykonywać wobec nas i wobec Meta." },
    ] },
    { heading: "Liczenie skuteczności naszych kampanii", blocks: [
      { type: "paragraph", text: "Gdy na jednej z naszych stron docelowych (oopsgothired.com/start albo join.oopsgothired.com) stukniesz przycisk, który otwiera WhatsAppa, zapisujemy u siebie parametry kampanii z adresu strony (utm_source, utm_medium, utm_campaign, utm_content, utm_term), informację, czy zgoda na pomiar reklam została udzielona, oraz losowy krótki kod. Kod jest wpisany w wiadomość, którą WhatsApp przygotuje do wysłania; możesz go usunąć przed wysłaniem." },
      { type: "paragraph", text: "Jeśli wyślesz wiadomość z kodem, kod łączy Twoje konto z tą kampanią. Dzięki temu liczymy łącznie dla każdej kampanii, ile osób się zapisało, wysłało CV i złożyło pierwszą aplikację. Powiązanie Twojego konta z kampanią i te zbiorcze liczby zostają u nas: nie przekazujemy ich Meta ani nikomu innemu. Meta otrzymuje tylko zdarzenia opisane w dwóch poprzednich częściach; adres strony, który się w nich znajduje, może zawierać parametry kampanii." },
      { type: "paragraph", text: "Podstawą jest nasz prawnie uzasadniony interes, jakim jest mierzenie efektów własnych reklam (art. 6 ust. 1 lit. f RODO). Możesz wnieść sprzeciw, pisząc do nas. Dane te usuwamy razem z kontem. Kody, z których nikt nie skorzystał, zostają tylko jako anonimowe liczby." },
    ] },
    { heading: "Statystyki odwiedzin naszych stron", blocks: [
      { type: "paragraph", text: "Odwiedziny na stronach oopsgothired.com (poza aplikacją internetową i stroną oopsgothired.com/start) oraz join.oopsgothired.com liczymy za pomocą Umami, narzędzia statystyk działającego na naszym własnym serwerze (analytics.trickticmedia.com). Umami nie zapisuje plików cookie ani niczego w pamięci przeglądarki i nie nadaje Ci stałego identyfikatora. Zapisuje: odwiedzone strony, stronę, z której przychodzisz, parametry kampanii z adresu strony (utm_*), rodzaj urządzenia, przeglądarkę i system, rozmiar ekranu, język przeglądarki oraz kraj." },
      { type: "paragraph", text: "Twojego adresu IP nie zapisujemy. Służy on tylko do ustalenia kraju i do utworzenia jednokierunkowego kodu, który łączy wizyty z tego samego urządzenia i sieci w danym miesiącu kalendarzowym. Kod zmienia się co miesiąc i nie da się z niego odtworzyć adresu IP." },
      { type: "paragraph", text: "Nasz dostawca sieci, Cloudflare, liczy odwiedziny na tych stronach również w usłudze Cloudflare Web Analytics, bez plików cookie i bez stałego identyfikatora przeglądarki." },
      { type: "paragraph", text: "Robimy to, aby wiedzieć, które strony i kampanie przyprowadzają odwiedzających i co warto poprawić. Nie łączymy tych statystyk z Twoim kontem i nie przekazujemy ich Meta ani innym firmom reklamowym. Podstawą jest nasz prawnie uzasadniony interes, jakim jest mierzenie, jak działają nasze strony i kampanie (art. 6 ust. 1 lit. f RODO). Możesz wnieść sprzeciw, pisząc do nas." },
    ] },
    { heading: "Pliki cookie i pamięć przeglądarki", blocks: [
      { type: "table", head: ["Nazwa", "Kto i po co", "Jak długo", "Zgoda"], rows: [
        ["Pliki cookie sesji aplikacji internetowej", "OopsGotHired: utrzymanie zalogowania", "Na czas sesji logowania", "Niepotrzebna: są niezbędne"],
        ["djob.ad-consent.v1 (pamięć przeglądarki, nie plik cookie)", "OopsGotHired: zapamiętanie Twojego wyboru na stronie oopsgothired.com/start", "Do zmiany wyboru lub wyczyszczenia danych strony", "Niepotrzebna: jest niezbędny"],
        ["_fbp", "Piksel Meta na stronie oopsgothired.com/start: pomiar reklam", "Około 90 dni", "Tylko za zgodą"],
        ["_fbc", "Piksel Meta na stronie oopsgothired.com/start: pomiar reklam, gdy trafiasz przez kliknięcie w reklamę", "Około 90 dni", "Tylko za zgodą"],
      ] },
      { type: "paragraph", text: "Strona join.oopsgothired.com nie zapisuje plików cookie i nie zapisuje w pamięci przeglądarki niczego, co służy do śledzenia." },
    ] },
    { heading: "Komu przekazujemy dane", blocks: [
      { type: "paragraph", text: "Pracodawcom i serwisom rekrutacyjnym, do których aplikujesz, wyłącznie na Twoje polecenie. Dane, które od nas otrzymają, przetwarzają na własnych zasadach." },
      { type: "paragraph", text: "Dostawcom usług, którzy przetwarzają dane w naszym imieniu:" },
      { type: "list", items: [
        "HOSTKEY: serwer (VPS) we Francji, na którym działa usługa i jej baza danych.",
        "Meta (WhatsApp Cloud API): przesyła wiadomości między Tobą a botem.",
        "Dostawca modelu AI, Anthropic lub OpenAI, zależnie od tego, którego używamy: otrzymuje tekst Twojego CV i treść ogłoszenia, żeby odczytać CV i przygotować jego wersję pod ofertę. Gdy zadasz botowi na WhatsAppie pytanie albo napiszesz wiadomość, z którą nie radzą sobie jego stałe reguły, dostawca otrzymuje też tę wiadomość, Twoje ustawienia i ostatnią listę ofert, żeby wybrać odpowiedź. Wcześniej usuwamy z niej adresy e-mail, linki, numery telefonu i Twoją nazwę z WhatsAppa.",
        "Cloudflare (Email Routing, Workers i magazyn R2): odbiera i przechowuje e-maile przychodzące na Twój adres do aplikacji.",
        "Cloudflare (Web Analytics): liczy odwiedziny naszych stron bez plików cookie.",
        "OVH: serwer (VPS) w Unii Europejskiej, na którym działa nasze narzędzie statystyk Umami.",
        "Amazon Web Services (Amazon SES): wysyła Twoje odpowiedzi do rekruterów i kopie e-maili na Twój prywatny adres.",
      ] },
      { type: "paragraph", text: "Meta otrzymuje dane z naszych stron docelowych tylko w dwóch przypadkach opisanych wyżej: za Twoją zgodą na stronie oopsgothired.com/start oraz jako jedno zdarzenie rejestracji wysyłane przez nasz serwer, gdy zapiszesz się po kliknięciu w reklamę." },
      { type: "paragraph", text: "Część z tych podmiotów może przetwarzać dane poza Europejskim Obszarem Gospodarczym. W takim przypadku dane są przekazywane na podstawie standardowych klauzul umownych zatwierdzonych przez Komisję Europejską, tam gdzie mają zastosowanie. Informacje o tych zabezpieczeniach możesz uzyskać, pisząc do nas." },
    ] },
    { heading: "Jak długo", blocks: [
      { type: "list", items: [
        "Dane konta, CV, preferencje, historię aplikacji, dane adresu do aplikacji i zapisane e-maile przechowujemy do czasu usunięcia konta.",
        "Dane nieaktywnych użytkowników usuwamy po 12 miesiącach bez kontaktu.",
        "Dane o kampanii, z której do nas trafiasz, usuwamy razem z kontem.",
        "Identyfikator kliknięcia w reklamę (fbc), adres IP, user agent i adres strony zapisane na potrzeby zdarzenia rejestracji usuwamy, gdy Meta przyjmie zdarzenie, a jeśli do tego nie dojdzie, po 30 dniach od kliknięcia albo 7 dniach od zapisu (zależnie od tego, co nastąpi wcześniej), przy pierwszym stuknięciu przycisku WhatsAppa na naszych stronach docelowych albo rozpoczęciu rozmowy z botem przez kogokolwiek po tym terminie.",
        "Logi bezpieczeństwa przechowujemy tylko tak długo, jak to potrzebne do ochrony usługi.",
        "Statystyki odwiedzin w Umami nie są usuwane automatycznie: przechowujemy je, dopóki są nam potrzebne do porównywania wyników w czasie.",
        "Twój wybór dotyczący zgody na pomiar reklam zostaje w pamięci przeglądarki, dopóki go nie zmienisz albo nie wyczyścisz danych strony.",
      ] },
      { type: "paragraph", text: "Gdy usuniesz konto, usuwamy Twoje dane. Aby każda osoba mogła skorzystać z bezpłatnego okresu próbnego tylko raz, przechowujemy jednokierunkowy kod utworzony z Twojego numeru WhatsApp oraz logowania Google lub Apple, razem z datą rozpoczęcia okresu próbnego i liczbą wykorzystanych w nim aplikacji. Z kodu nie da się odtworzyć Twojego numeru ani konta. Przechowujemy go przez dwa lata i używamy wyłącznie po to, by kontynuować Twój okres próbny, jeśli założysz konto ponownie." },
    ] },
    { heading: "Twoje prawa", blocks: [
      { type: "paragraph", text: "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu wobec przetwarzania opartego na naszym prawnie uzasadnionym interesie. Zgodę możesz wycofać w każdej chwili." },
      { type: "paragraph", text: "Najszybciej usuniesz dane, pisząc do bota „usuń dane”. Usuwamy wtedy Twoje konto, CV, aplikacje, dane adresu do aplikacji i zapisane e-maile. Nie usuwa to aplikacji, które zostały już wysłane pracodawcom: o ich usunięcie poproś pracodawcę." },
      { type: "email", label: "W innych sprawach napisz do nas:", address: CONTACT },
      { type: "paragraph", text: "Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl)." },
    ] },
    { heading: "Dobrowolność", blocks: [
      { type: "paragraph", text: "Podanie danych jest dobrowolne, ale bez CV i numeru telefonu nie możemy świadczyć usługi. Zgoda na pomiar reklam jest dobrowolna i nie wpływa na korzystanie z usługi." },
    ] },
    { heading: "Zmiany", blocks: [
      { type: "paragraph", text: "Aktualną wersję tej informacji publikujemy pod tym adresem. O istotnych zmianach poinformujemy Cię na WhatsAppie." },
    ] },
  ],
  translations: [{
    lang: "en",
    title: "OopsGotHired Privacy Notice",
    lastUpdated: "Last updated: December 18, 2026",
    intro: [
      { type: "paragraph", text: "This notice explains how we process your personal data when you use OopsGotHired: a job assistant on WhatsApp, a web app and a Chrome browser extension, and when you visit the pages our ads lead to." },
      { type: "paragraph", text: "This is the English version of the Polish text above, with the same content." },
    ],
    sections: [
      { heading: "Controller", blocks: [
        { type: "paragraph", text: "Your data is controlled by TrickTic (Daniel Shedrinsky)." },
        { type: "email", label: "Contact for anything about your data:", address: CONTACT },
      ] },
      { heading: "How OopsGotHired works", blocks: [
        { type: "paragraph", text: "You message the bot on WhatsApp, accept this notice, send your CV and answer a few questions about the job you want. Each weekday morning the bot sends you up to 5 matching jobs." },
        { type: "paragraph", text: "When you pick a job, the web app uses an AI model to tailor your CV to that ad. Only when you tap the apply link does the browser extension fill in and submit the employer's application form. The extension never runs in the background. Captchas, logins and fields it does not know are left to you." },
      ] },
      { heading: "What we process", blocks: [
        { type: "list", items: [
          "Your phone number and WhatsApp name, and your messages to the bot.",
          "Your CV and the details in it (name, contact details, experience, skills), and the versions of your CV tailored to the jobs you pick.",
          "Your job preferences: your answers to the bot's questions.",
          "Your application history: which jobs you apply to, and when.",
          "Employers’ replies to your applications and your answers to them.",
          "The application email address we create for you, and the email that arrives at it.",
          "Your personal email address, if you give it.",
          "Web app sign-in: you sign in with your Google account, and strictly necessary cookies keep you signed in.",
          "The browser extension's API token, which links the extension to your account.",
          "Security logs.",
          "If you come to us from an ad: the data described below under “Ads on Facebook and Instagram: the oopsgothired.com/start page”, “Signing up after an ad click: an event sent by our server” and “Counting our own campaigns”.",
          "If you visit our websites: the visit statistics described below under “Visit statistics for our websites”.",
        ] },
      ] },
      { heading: "Why, and on what legal basis", blocks: [
        { type: "list", items: [
          "To match jobs, tailor your CV to specific ads, send applications when you ask us to, and run your application address, web app sign-in and the extension: performing the service you request (GDPR Art. 6(1)(b)).",
          "Security logs are kept in our legitimate interest in protecting the service and accounts from abuse (Art. 6(1)(f)).",
          "Advertising measurement by Meta with the Meta Pixel and cookies on the oopsgothired.com/start page happens only with your consent (Art. 6(1)(a)).",
          "The one sign-up event our server sends Meta when you sign up after clicking an ad is sent in our legitimate interest in measuring which ads bring people who actually sign up for the service, and in letting Meta optimise the delivery of our ads for sign-ups (Art. 6(1)(f)). You can object.",
          "Counting the results of our own campaigns is in our legitimate interest in measuring our own advertising (Art. 6(1)(f)).",
          "Visit statistics for our websites are kept in our legitimate interest in measuring how our websites and campaigns work (Art. 6(1)(f)).",
          "The one-way code described under “How long”, which makes sure each person gets the free trial once, is kept in our legitimate interest in protecting the service from repeated use of the free trial (Art. 6(1)(f)).",
        ] },
        { type: "paragraph", text: "Job matching and CV tailoring are automated, but they are only suggestions: you decide whether and where to apply. We make no decisions about you based solely on automated processing that have legal or similarly significant effects on you." },
      ] },
      { heading: "Ads on Facebook and Instagram: the oopsgothired.com/start page", blocks: [
        { type: "paragraph", text: "Some OopsGotHired ads on Facebook and Instagram lead to our landing page oopsgothired.com/start. This part applies only to that page. Before anything is stored on your device, a banner asks for your consent. Only if you accept:" },
        { type: "list", items: [
          "the Meta Pixel loads and sets the cookies _fbp and _fbc (the latter only when you arrive by clicking an ad);",
          "the Meta Pixel sends Meta a “Lead” event, and our server sends Meta the same event through the Conversions API, with your IP address, your browser's user agent, the _fbp and _fbc values, an event ID and the page address.",
        ] },
        { type: "paragraph", text: "We never send Meta your phone number, email address, name or CV." },
        { type: "paragraph", text: "We do this to measure whether our ads bring people who are interested in the service. The legal basis is your consent (GDPR Art. 6(1)(a)); storing and reading cookies on your device also needs your consent under Polish electronic communications law. Consent is voluntary: without it the page and the service work the same." },
        { type: "paragraph", text: "You can withdraw consent at any time through the “Cookie settings” link on the landing page. Withdrawing does not affect processing that took place before. You can also delete cookies already set in your browser settings." },
        { type: "paragraph", text: "We store your choice in your browser's storage (localStorage, key djob.ad-consent.v1), so we do not ask on every visit. It stays there until you change it through the “Cookie settings” link or clear the site's data in your browser. According to Meta, the _fbp and _fbc cookies are kept for about 90 days." },
        { type: "paragraph", text: "We are responsible, jointly with Meta Platforms Ireland Limited, for collecting this data on our page and transmitting it to Meta. What Meta then does with it for its own purposes, it does as a separate controller, under Meta's privacy policy. You can exercise your rights about this against us and against Meta." },
        { type: "paragraph", text: "If you refuse in the banner, we send Meta nothing about your visit or your later sign-up. If you make no choice, arrive on this page by clicking an ad and then sign up for the service, our server sends Meta the one sign-up event described in the next part." },
      ] },
      { heading: "Signing up after an ad click: an event sent by our server", blocks: [
        { type: "paragraph", text: "Other OopsGotHired ads lead to the page join.oopsgothired.com. That page sets no cookies, uses no browser storage for tracking, and loads no Meta Pixel or advertising script. We count visits to it without cookies, as described under “Visit statistics for our websites”. Its button leads to our server (oopsgothired.com/start/whatsapp) and passes on the campaign parameters from the page address (utm_*) and, if you arrive by clicking an ad on Facebook or Instagram, the click identifier (fbclid) that Meta adds to the address." },
        { type: "paragraph", text: "If the address contains a click identifier, our server stores with that visit: the click identifier in Meta's format (fbc), your IP address, your browser's user agent and the landing page address (for a visit from join.oopsgothired.com we store the general address oopsgothired.com/start). This applies to every visit with a click identifier, including from the oopsgothired.com/start page." },
        { type: "paragraph", text: "If you then actually sign up for the service, by sending the bot the WhatsApp message with the code, our server sends Meta one “CompleteRegistration” event through the Conversions API, containing: the click identifier (fbc), the IP address, the user agent, the event time, an event ID and the page address. It does not contain your phone number, name, email address, CV or any hashed identifiers." },
        { type: "paragraph", text: "This event is not sent if you do not arrive by clicking an ad, or if you remove the code from the WhatsApp message before sending it." },
        { type: "paragraph", text: "We do this to measure which ads bring people who actually sign up for the service, and to let Meta optimise the delivery of our ads for sign-ups. The legal basis is our legitimate interest in measuring and optimising our own advertising (GDPR Art. 6(1)(f)). You can object to this processing by writing to contact@tricktic.com." },
        { type: "paragraph", text: "We delete the stored values (fbc, IP address, user agent and page address) as soon as Meta accepts the event. If that does not happen, we delete them once 30 days have passed since the click or 7 days since the sign-up, whichever comes first. Deletion runs automatically the first time, after that deadline, that anyone taps a WhatsApp button on our landing pages or starts a conversation with the bot, so the data may stay with us a little longer than the deadline itself. After sending, we keep only the time Meta accepted the event." },
        { type: "paragraph", text: "We are responsible, jointly with Meta Platforms Ireland Limited, for collecting this data and transmitting it to Meta. What Meta then does with it for its own purposes, it does as a separate controller, under Meta's privacy policy. You can exercise your rights about this against us and against Meta." },
      ] },
      { heading: "Counting our own campaigns", blocks: [
        { type: "paragraph", text: "When you tap a button that opens WhatsApp on one of our landing pages (oopsgothired.com/start or join.oopsgothired.com), we store on our side the campaign parameters from the page address (utm_source, utm_medium, utm_campaign, utm_content, utm_term), whether you consented to ad measurement, and a random short code. The code is filled into the message WhatsApp prepares for you to send; you can remove it before sending." },
        { type: "paragraph", text: "If you send the message with the code, the code links your account to that campaign. This lets us count, in total for each campaign, how many people signed up, sent a CV and made a first application. The link between your account and the campaign, and these totals, stay with us: we do not pass them to Meta or anyone else. Meta receives only the events described in the two previous parts; the page address they contain may include the campaign parameters." },
        { type: "paragraph", text: "The legal basis is our legitimate interest in measuring our own advertising (GDPR Art. 6(1)(f)). You can object by writing to us. We delete this data together with your account. Codes that nobody used are kept only as anonymous counts." },
      ] },
      { heading: "Visit statistics for our websites", blocks: [
        { type: "paragraph", text: "We count visits to oopsgothired.com (apart from the web app and the oopsgothired.com/start page) and join.oopsgothired.com with Umami, a statistics tool that runs on our own server (analytics.trickticmedia.com). Umami sets no cookies, stores nothing in your browser and gives you no persistent identifier. It records: the pages you visit, the page you came from, the campaign parameters in the page address (utm_*), your device type, browser and operating system, screen size, browser language and country." },
        { type: "paragraph", text: "We do not store your IP address. It is used only to work out your country and to create a one-way code that groups visits from the same device and network within a calendar month. The code changes every month and cannot be turned back into your IP address." },
        { type: "paragraph", text: "Our network provider, Cloudflare, also counts visits to these websites with Cloudflare Web Analytics, without cookies and without a persistent browser identifier." },
        { type: "paragraph", text: "We do this to know which pages and campaigns bring visitors and what to improve. We do not link these statistics to your account, and we do not pass them to Meta or any other advertising company. The legal basis is our legitimate interest in measuring how our websites and campaigns work (GDPR Art. 6(1)(f)). You can object by writing to us." },
      ] },
      { heading: "Cookies and browser storage", blocks: [
        { type: "table", head: ["Name", "Who and why", "How long", "Consent"], rows: [
          ["Web app session cookies", "OopsGotHired: keeping you signed in", "For the sign-in session", "Not needed: strictly necessary"],
          ["djob.ad-consent.v1 (browser storage, not a cookie)", "OopsGotHired: remembering your choice on the oopsgothired.com/start page", "Until you change your choice or clear the site's data", "Not needed: strictly necessary"],
          ["_fbp", "Meta Pixel on the oopsgothired.com/start page: ad measurement", "About 90 days", "Only with consent"],
          ["_fbc", "Meta Pixel on the oopsgothired.com/start page: ad measurement, when you arrive by clicking an ad", "About 90 days", "Only with consent"],
        ] },
        { type: "paragraph", text: "The join.oopsgothired.com page sets no cookies and stores nothing in browser storage for tracking." },
      ] },
      { heading: "Who receives it", blocks: [
        { type: "paragraph", text: "Employers and recruitment sites you apply to, only when you ask. They process the data they receive under their own rules." },
        { type: "paragraph", text: "Service providers that process data on our behalf:" },
        { type: "list", items: [
          "HOSTKEY: the server (VPS) in France that runs the service and its database.",
          "Meta (WhatsApp Cloud API): carries messages between you and the bot.",
          "The AI model provider, Anthropic or OpenAI, whichever we use: receives the text of your CV and of the job ad, to read your CV and tailor it to the job. When you type a question to the WhatsApp bot, or a message its fixed rules cannot handle, the provider also receives that message, your job settings and your latest job list, to choose a reply. We first remove email addresses, links, phone numbers and your WhatsApp name from the message.",
          "Cloudflare (Email Routing, Workers and R2 storage): receives and stores email sent to your application address.",
          "Cloudflare (Web Analytics): counts visits to our websites without cookies.",
          "OVH: the server (VPS) in the European Union that runs our Umami statistics tool.",
          "Amazon Web Services (Amazon SES): sends your replies to recruiters and copies of emails to your personal address.",
        ] },
        { type: "paragraph", text: "Meta receives data from our landing pages only in the two cases described above: with your consent on the oopsgothired.com/start page, and as the one sign-up event our server sends when you sign up after clicking an ad." },
        { type: "paragraph", text: "Some of them may process data outside the European Economic Area. Where they do, the transfer relies on standard contractual clauses approved by the European Commission, where applicable. You can ask us about these safeguards." },
      ] },
      { heading: "How long", blocks: [
        { type: "list", items: [
          "Your account data, CV, preferences, application history, application address data and stored emails are kept until you delete your account.",
          "Inactive users’ data is deleted after 12 months without contact.",
          "The campaign you came from is deleted with your account.",
          "The ad click identifier (fbc), IP address, user agent and page address stored for the sign-up event are deleted when Meta accepts the event or, if it does not, after 30 days from the click or 7 days from the sign-up (whichever comes first), the first time anyone taps a WhatsApp button on our landing pages or starts a conversation with the bot after that deadline.",
          "Security logs are kept only as long as needed to protect the service.",
          "Visit statistics in Umami are not deleted automatically: we keep them as long as we need them to compare results over time.",
          "Your ad-measurement consent choice stays in your browser's storage until you change it or clear the site's data.",
        ] },
        { type: "paragraph", text: "When you delete your account, we delete your data. To make sure each person gets the free trial once, we keep a one-way code made from your WhatsApp number and your Google or Apple sign-in, together with when your trial started and how many applications it used. The code cannot be turned back into your number or account. We keep it for two years and use it only to continue your trial if you sign up again." },
      ] },
      { heading: "Your rights", blocks: [
        { type: "paragraph", text: "You can access, correct, delete, restrict or port your data, and object to processing based on our legitimate interest. You can withdraw consent at any time." },
        { type: "paragraph", text: "The quickest way to delete your data is to message the bot “delete my data”. We then delete your account, CV, applications, application address data and stored emails. This does not delete applications you already sent to employers: ask the employer to delete those." },
        { type: "email", label: "For anything else, write to us:", address: CONTACT },
        { type: "paragraph", text: "You can also complain to the Polish supervisory authority, the President of the Personal Data Protection Office (uodo.gov.pl)." },
      ] },
      { heading: "Is it required", blocks: [
        { type: "paragraph", text: "Providing data is voluntary, but without a CV and phone number we cannot provide the service. Consent to ad measurement is voluntary and does not affect your use of the service." },
      ] },
      { heading: "Changes", blocks: [
        { type: "paragraph", text: "We publish the current version of this notice at this address. We will tell you about significant changes on WhatsApp." },
      ] },
    ],
  }],
};

export const oopsGotHiredTermsOfService: AppDocument = {
  slug: "oopsgothired",
  appName: "OopsGotHired",
  lang: "pl",
  title: "Regulamin OopsGotHired",
  lastUpdated: "Ostatnia aktualizacja: 12 grudnia 2026 r.",
  description:
    "Regulamin usługi OopsGotHired. Terms of service for OopsGotHired.",
  intro: [
    { type: "paragraph", text: "Ten regulamin określa zasady korzystania z OopsGotHired, usługi świadczonej drogą elektroniczną, w rozumieniu ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną." },
    { type: "paragraph", text: "Poniżej znajduje się wersja angielska o tej samej treści." },
  ],
  sections: [
    { heading: "1. Usługodawca", blocks: [
      { type: "paragraph", text: "Usługę świadczy TrickTic (Daniel Shedrinsky)." },
      { type: "email", label: "Kontakt:", address: CONTACT },
    ] },
    { heading: "2. Na czym polega usługa", blocks: [
      { type: "list", items: [
        "OopsGotHired to asystent pracy na WhatsAppie wraz z aplikacją internetową i rozszerzeniem przeglądarki Chrome.",
        "Piszesz do bota, wysyłasz CV i odpowiadasz na pytania o to, jakiej pracy szukasz. W każdy dzień roboczy rano bot wysyła Ci do 5 dopasowanych ofert pracy.",
        "Gdy wybierzesz ofertę, aplikacja internetowa z pomocą modelu AI przygotowuje wersję Twojego CV pod to ogłoszenie.",
        "Dopiero gdy stukniesz w link do aplikowania, rozszerzenie przeglądarki wypełnia i wysyła formularz pracodawcy. Rozszerzenie nigdy nie działa w tle. Captchę, logowanie i pola, których nie zna, zostawia Tobie.",
        "Tworzymy dla Ciebie adres e-mail do aplikacji. Odpowiedzi pracodawców, które na niego przychodzą, przekazujemy Tobie, a Twoje odpowiedzi wysyłamy rekruterom.",
      ] },
    ] },
    { heading: "3. Wymagania techniczne", blocks: [
      { type: "list", items: [
        "Telefon z aplikacją WhatsApp i dostępem do internetu.",
        "Do aplikacji internetowej: aktualna wersja nowoczesnej przeglądarki z włączoną obsługą plików cookie oraz konto Google do logowania.",
        "Do rozszerzenia: przeglądarka Google Chrome na komputerze.",
      ] },
      { type: "paragraph", text: "Korzystanie z usług przez internet wiąże się z ryzykiem, np. złośliwego oprogramowania albo wiadomości podszywających się pod znanych nadawców. Chroń dostęp do swojego telefonu, konta WhatsApp i konta Google i uważaj na wiadomości, które tylko udają OopsGotHired." },
    ] },
    { heading: "4. Kto może korzystać", blocks: [
      { type: "paragraph", text: "Z usługi mogą korzystać osoby, które mają co najmniej 18 lat. Korzystasz z niej we własnym imieniu, szukając pracy dla siebie." },
    ] },
    { heading: "5. Zawarcie i rozwiązanie umowy", blocks: [
      { type: "list", items: [
        "Umowa zostaje zawarta, gdy napiszesz do bota i zaakceptujesz ten regulamin. Zawierana jest na czas nieokreślony.",
        "Możesz ją rozwiązać w każdej chwili, bez podawania przyczyny i bez kosztów, pisząc do bota „usuń dane” albo pisząc do nas e-mailem. Usuwamy wtedy Twoje konto i dane, jak opisano w polityce prywatności.",
        "Możemy rozwiązać umowę z ważnego powodu, w szczególności gdy rażąco naruszasz ten regulamin, informując Cię o tym i o powodzie na WhatsAppie. Jeśli zakończymy świadczenie usługi w ogóle, uprzedzimy Cię co najmniej 14 dni wcześniej.",
      ] },
    ] },
    { heading: "6. Odpłatność", blocks: [
      { type: "paragraph", text: "Usługa jest obecnie bezpłatna. Jeśli wprowadzimy płatny plan, ogłosimy go z wyprzedzeniem, a skorzystanie z niego będzie wymagało Twojej osobnej akceptacji. Bez niej niczego nie zapłacisz." },
    ] },
    { heading: "7. Twoje obowiązki", blocks: [
      { type: "list", items: [
        "Podajesz prawdziwe i aktualne informacje, w tym w CV.",
        "Aplikacje są wysyłane na Twoje polecenie i w Twoim imieniu. Odpowiadasz za to, co zostaje wysłane pracodawcy.",
        "Model AI może się mylić. Przed aplikowaniem sprawdź, czy CV i odpowiedzi są prawdziwe i Ci odpowiadają.",
      ] },
    ] },
    { heading: "8. Zakazane treści i działania", blocks: [
      { type: "paragraph", text: "Nie wolno przesyłać treści o charakterze bezprawnym ani korzystać z usługi w sposób, który narusza prawo, dobre obyczaje lub prawa innych osób. W szczególności nie wolno:" },
      { type: "list", items: [
        "podawać się za inną osobę ani przesyłać cudzych danych bez podstawy prawnej;",
        "przesyłać treści obraźliwych, wprowadzających w błąd lub naruszających prawa autorskie;",
        "przesyłać złośliwego oprogramowania ani próbować obejść zabezpieczeń usługi;",
        "używać usługi do wysyłania spamu lub masowo, w sposób, który obciąża usługę albo serwisy pracodawców.",
      ] },
    ] },
    { heading: "9. Oferty pracy i brak gwarancji", blocks: [
      { type: "paragraph", text: "Oferty pracy pochodzą z serwisów prowadzonych przez inne podmioty. Nie odpowiadamy za ich treść, aktualność ani za decyzje pracodawców. Nie gwarantujemy, że dostaniesz zaproszenie na rozmowę ani pracę. Gdy aplikujesz, obowiązują także zasady pracodawcy lub serwisu, w którym składasz aplikację." },
    ] },
    { heading: "10. Twoje treści", blocks: [
      { type: "paragraph", text: "Twoje CV i inne treści pozostają Twoje. Możemy z nich korzystać tylko w zakresie potrzebnym do świadczenia usługi." },
    ] },
    { heading: "11. Odpowiedzialność", blocks: [
      { type: "paragraph", text: "Dbamy o to, żeby usługa działała stale, ale mogą zdarzać się przerwy, np. z powodu prac technicznych albo awarii WhatsAppa lub innych dostawców. Nie odpowiadamy za działania pracodawców, serwisów ogłoszeniowych ani innych podmiotów, z których usług korzystasz poza OopsGotHired." },
      { type: "paragraph", text: "Nic w tym regulaminie nie wyłącza ani nie ogranicza odpowiedzialności, której nie można wyłączyć ani ograniczyć zgodnie z prawem, ani Twoich ustawowych praw jako konsumenta, w tym praw związanych ze zgodnością usługi z umową." },
    ] },
    { heading: "12. Reklamacje", blocks: [
      { type: "paragraph", text: "Jeśli usługa nie działa tak, jak powinna, możesz złożyć reklamację e-mailem. Opisz problem i podaj numer telefonu, którego używasz w usłudze. Odpowiemy w ciągu 14 dni od otrzymania reklamacji." },
      { type: "email", label: "Reklamacje:", address: CONTACT },
    ] },
    { heading: "13. Pozasądowe rozwiązywanie sporów", blocks: [
      { type: "paragraph", text: "Jako konsument możesz skorzystać z pozasądowych sposobów rozpatrywania reklamacji i dochodzenia roszczeń, np. zwrócić się o pomoc do miejskiego lub powiatowego rzecznika konsumentów albo wystąpić do stałego polubownego sądu konsumenckiego przy wojewódzkim inspektoracie Inspekcji Handlowej. Informacje o tych możliwościach znajdziesz na stronie prawakonsumenta.uokik.gov.pl. Jeśli mieszkasz w innym kraju Unii Europejskiej, pomoże Ci Europejskie Centrum Konsumenckie." },
    ] },
    { heading: "14. Dane osobowe", blocks: [
      { type: "linked-paragraph", parts: ["Jak przetwarzamy Twoje dane, opisuje ", { text: "polityka prywatności OopsGotHired", href: PRIVACY_URL }, "."] },
    ] },
    { heading: "15. Zmiany regulaminu", blocks: [
      { type: "paragraph", text: "Możemy zmienić regulamin z ważnych powodów, np. zmiany prawa, zmiany zakresu usługi lub względów bezpieczeństwa. O zmianach poinformujemy Cię na WhatsAppie co najmniej 14 dni przed ich wejściem w życie. Jeśli się z nimi nie zgadzasz, możesz przed tym dniem rozwiązać umowę, pisząc do bota „usuń dane”." },
    ] },
    { heading: "16. Prawo właściwe", blocks: [
      { type: "paragraph", text: "Umowa podlega prawu polskiemu. Jeśli jesteś konsumentem i mieszkasz w innym kraju, zachowujesz ochronę, jaką dają Ci bezwzględnie obowiązujące przepisy prawa tego kraju." },
    ] },
    { heading: "17. Kontakt", blocks: [
      { type: "email", label: "W sprawie regulaminu i usługi napisz do nas:", address: CONTACT },
    ] },
  ],
  translations: [{
    lang: "en",
    title: "OopsGotHired Terms of Service",
    lastUpdated: "Last updated: December 12, 2026",
    intro: [
      { type: "paragraph", text: "These terms set out the rules for using OopsGotHired, a service provided by electronic means within the meaning of the Polish Act of 18 July 2002 on providing services by electronic means." },
      { type: "paragraph", text: "This is the English version of the Polish text above, with the same content." },
    ],
    sections: [
      { heading: "1. Provider", blocks: [
        { type: "paragraph", text: "The service is provided by TrickTic (Daniel Shedrinsky)." },
        { type: "email", label: "Contact:", address: CONTACT },
      ] },
      { heading: "2. What the service does", blocks: [
        { type: "list", items: [
          "OopsGotHired is a job assistant on WhatsApp, with a web app and a Chrome browser extension.",
          "You message the bot, send your CV and answer questions about the job you want. Each weekday morning the bot sends you up to 5 matching jobs.",
          "When you pick a job, the web app uses an AI model to tailor your CV to that ad.",
          "Only when you tap the apply link does the browser extension fill in and submit the employer's application form. The extension never runs in the background. Captchas, logins and fields it does not know are left to you.",
          "We create an application email address for you. We pass employers' replies that arrive at it on to you, and send your answers to recruiters.",
        ] },
      ] },
      { heading: "3. Technical requirements", blocks: [
        { type: "list", items: [
          "A phone with WhatsApp and internet access.",
          "For the web app: a current version of a modern browser with cookies enabled, and a Google account to sign in.",
          "For the extension: Google Chrome on a computer.",
        ] },
        { type: "paragraph", text: "Using services over the internet carries risks, such as malware or messages that impersonate known senders. Protect access to your phone, WhatsApp account and Google account, and watch out for messages that only pretend to come from OopsGotHired." },
      ] },
      { heading: "4. Who can use it", blocks: [
        { type: "paragraph", text: "You must be at least 18 years old to use the service. You use it in your own name, to look for a job for yourself." },
      ] },
      { heading: "5. Starting and ending the agreement", blocks: [
        { type: "list", items: [
          "The agreement is made when you message the bot and accept these terms. It runs for an indefinite period.",
          "You can end it at any time, without giving a reason and at no cost, by messaging the bot “delete my data” or emailing us. We then delete your account and data, as described in the privacy notice.",
          "We may end the agreement for a serious reason, in particular if you seriously breach these terms, telling you so and why on WhatsApp. If we stop providing the service altogether, we will tell you at least 14 days in advance.",
        ] },
      ] },
      { heading: "6. Price", blocks: [
        { type: "paragraph", text: "The service is currently free of charge. If we introduce a paid plan, we will announce it in advance, and using it will need your separate acceptance. Without it you pay nothing." },
      ] },
      { heading: "7. Your responsibilities", blocks: [
        { type: "list", items: [
          "You give true and up-to-date information, including in your CV.",
          "Applications are sent on your instruction and in your name. You are responsible for what is sent to an employer.",
          "The AI model can make mistakes. Before you apply, check that your CV and answers are true and suit you.",
        ] },
      ] },
      { heading: "8. Prohibited content and conduct", blocks: [
        { type: "paragraph", text: "You may not send unlawful content or use the service in a way that breaks the law, accepted standards of conduct or other people's rights. In particular, you may not:" },
        { type: "list", items: [
          "impersonate someone else or send other people's data without a legal basis;",
          "send offensive or misleading content, or content that infringes copyright;",
          "send malware or try to get around the service's security;",
          "use the service to send spam, or in bulk in a way that burdens the service or employers' sites.",
        ] },
      ] },
      { heading: "9. Job listings and no guarantee", blocks: [
        { type: "paragraph", text: "Job listings come from sites run by third parties. We are not responsible for their content or accuracy, or for employers' decisions. We do not guarantee that you will get an interview or a job. When you apply, the rules of the employer or site you apply through also apply." },
      ] },
      { heading: "10. Your content", blocks: [
        { type: "paragraph", text: "Your CV and other content remain yours. We may use them only as far as needed to provide the service." },
      ] },
      { heading: "11. Liability", blocks: [
        { type: "paragraph", text: "We work to keep the service running, but interruptions can happen, for example for maintenance or outages at WhatsApp or other providers. We are not responsible for the actions of employers, job sites or other parties whose services you use outside OopsGotHired." },
        { type: "paragraph", text: "Nothing in these terms excludes or limits liability that cannot be excluded or limited by law, or your statutory rights as a consumer, including your rights when the service does not conform to the agreement." },
      ] },
      { heading: "12. Complaints", blocks: [
        { type: "paragraph", text: "If the service does not work as it should, you can complain by email. Describe the problem and give the phone number you use with the service. We will reply within 14 days of receiving your complaint." },
        { type: "email", label: "Complaints:", address: CONTACT },
      ] },
      { heading: "13. Out-of-court dispute resolution", blocks: [
        { type: "paragraph", text: "As a consumer, you can use out-of-court ways of handling complaints and claims, for example by asking a municipal or district consumer ombudsman (rzecznik konsumentów) for help, or by going to a permanent consumer arbitration court at a regional Trade Inspection office. You can find information about these options at prawakonsumenta.uokik.gov.pl. If you live in another EU country, the European Consumer Centre can help you." },
      ] },
      { heading: "14. Personal data", blocks: [
        { type: "linked-paragraph", parts: ["How we process your data is described in the ", { text: "OopsGotHired privacy notice", href: PRIVACY_URL }, "."] },
      ] },
      { heading: "15. Changes to these terms", blocks: [
        { type: "paragraph", text: "We may change these terms for a valid reason, such as a change in the law, a change in the service or security. We will tell you about changes on WhatsApp at least 14 days before they take effect. If you do not agree, you can end the agreement before that date by messaging the bot “delete my data”." },
      ] },
      { heading: "16. Governing law", blocks: [
        { type: "paragraph", text: "The agreement is governed by Polish law. If you are a consumer living in another country, you keep the protection of that country's mandatory law." },
      ] },
      { heading: "17. Contact", blocks: [
        { type: "email", label: "For questions about these terms or the service, write to us:", address: CONTACT },
      ] },
    ],
  }],
};
