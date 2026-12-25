// Wspólny szablon podstron (poradniki). Używany przez scripts/build-pages.mjs.
export const CSP = "default-src 'none'; script-src 'self' https://static.cloudflareinsights.com https://aiweblifting.com; style-src 'self'; img-src 'self' https://aiweblifting.com; connect-src 'self' https://cloudflareinsights.com https://aiweblifting.com wss://aiweblifting.com; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-src https://aiweblifting.com; media-src https://aiweblifting.com https://storage.googleapis.com";

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function guidePage({ path, title, description, h1, lead, body, updated, updatedLabel, answer, faq, crumb }) {
  const url = 'https://protokolmieszkania.pl' + path;
  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="pl_PL">
  <meta property="og:site_name" content="ProtokolMieszkania.pl">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="https://protokolmieszkania.pl/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="https://protokolmieszkania.pl/og-image.png">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="stylesheet" href="/assets/app.css">
  <!-- JSONLD:START -->
  <!-- JSONLD:END -->
</head>
<body>
  <header class="border-b border-slate-100">
    <div class="mx-auto flex max-w-2xl items-center justify-between px-4">
      <a class="footer-link font-semibold text-slate-900 no-underline" href="/">ProtokolMieszkania.pl</a>
      <a class="btn-primary my-2" href="/#krok-1">Wypełnij protokół</a>
    </div>
  </header>
  <main class="prose-guide mx-auto max-w-2xl px-4 py-10">
    <nav aria-label="Ścieżka" class="text-sm text-slate-600"><a class="footer-link" href="/">Strona główna</a> › <span>${crumb || h1}</span></nav>
    <article>
      <h1 class="mt-4 text-3xl font-semibold leading-tight tracking-tight">${h1}</h1>
      <p class="mt-3 text-sm text-slate-600">Ostatnia aktualizacja: <time data-updated datetime="${updated}">${updatedLabel}</time> · Stan prawny na: <time datetime="${updated}">${updatedLabel}</time></p>
      <p class="lead">${lead}</p>
${answer ? `      <aside class="answerbox" aria-labelledby="h-skrot"><h2 id="h-skrot">W skrócie</h2>${answer}</aside>\n` : ''}${body}
${faq ? `      <section aria-labelledby="h-faq"><h2 id="h-faq">Najczęstsze pytania</h2>\n${faq.map((f) => `        <details class="faq-item"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}\n      </section>\n` : ''}
      <p class="note">Ten poradnik ma charakter informacyjny i nie jest poradą prawną. W sprawach spornych skonsultuj się z prawnikiem.</p>
    </article>
    <aside class="cta" aria-label="Narzędzie">
      <p class="font-semibold text-slate-900">Spisz protokół na telefonie</p>
      <p class="mt-1 text-sm text-slate-600">Liczniki ze zdjęciami, klucze, stan pomieszczeń i dwa podpisy palcem – jeden plik PDF.</p>
      <p class="mt-3"><a class="btn-primary" href="/#krok-1">Wypełnij protokół</a></p>
    </aside>
    <nav aria-label="Poradniki" class="mt-10 text-sm">
      <p class="font-semibold">Więcej poradników</p>
      <ul class="mt-2 space-y-1">
        <li><a class="footer-link" href="/poradnik/co-wpisac-do-protokolu-zdawczo-odbiorczego">Co wpisać do protokołu i co sfotografować</a></li>
        <li><a class="footer-link" href="/poradnik/zwrot-kaucji-za-mieszkanie">Zwrot kaucji za mieszkanie</a></li>
        <li><a class="footer-link" href="/poradnik/protokol-przy-zakonczeniu-najmu">Protokół przy zakończeniu najmu</a></li>
        <li><a class="footer-link" href="/kalkulator-taksy-notarialnej-pcc">Taksa notarialna i PCC przy zakupie mieszkania</a></li>
        <li><a class="footer-link" href="/kalkulator-ryczaltu-od-najmu">Ryczałt od najmu prywatnego</a></li>
        <li><a class="footer-link" href="/protokol-najem-okazjonalny">Protokół w najmie okazjonalnym</a></li>
        <li><a class="footer-link" href="/#faq">Najczęstsze pytania</a></li>
      </ul>
    </nav>
  </main>
  <footer class="border-t border-slate-100">
    <nav class="mx-auto flex max-w-2xl flex-wrap gap-x-6 px-4 py-6 text-sm" aria-label="Stopka">
      <a class="footer-link" href="/">Generator protokołu</a>
      <a class="footer-link" href="/kalkulator-taksy-notarialnej-pcc">Taksa notarialna i PCC</a>
      <a class="footer-link" href="/kalkulator-ryczaltu-od-najmu">Ryczałt od najmu</a>
      <a class="footer-link" href="/protokol-najem-okazjonalny">Najem okazjonalny</a>
      <a class="footer-link" href="/regulamin">Regulamin</a>
      <a class="footer-link" href="/polityka-prywatnosci">Polityka prywatności i cookies</a>
      <a class="footer-link" href="/kontakt">O serwisie / Kontakt</a>
    </nav>
  </footer>
<script src="https://aiweblifting.com/widget.js" data-client="protokolmieszkania-pl" data-token="02fddd0e-673b-4232-91cd-fe3223607d58" async></script>
</body>
</html>
`;
}

export const SRC = {
  kc: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000795" rel="noopener">Kodeks cywilny</a> (ustawa z dnia 23 kwietnia 1964 r., tekst jedn. Dz.U. 2026 poz. 795)',
  opl: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230000725" rel="noopener">ustawa z dnia 21 czerwca 2001 r. o ochronie praw lokatorów, mieszkaniowym zasobie gminy i o zmianie Kodeksu cywilnego</a> (tekst jedn. Dz.U. 2023 poz. 725)',
  pcc: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000191" rel="noopener">ustawa z dnia 9 września 2000 r. o podatku od czynności cywilnoprawnych</a> (tekst jedn. Dz.U. 2026 poz. 191)',
  taksa: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240001566" rel="noopener">rozporządzenie Ministra Sprawiedliwości z dnia 28 czerwca 2004 r. w sprawie maksymalnych stawek taksy notarialnej</a> (tekst jedn. Dz.U. 2024 poz. 1566)',
  taksa2026: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001370" rel="noopener">rozporządzenie Ministra Sprawiedliwości z dnia 13 października 2026 r. zmieniające rozporządzenie w sprawie maksymalnych stawek taksy notarialnej</a> (Dz.U. 2026 poz. 1370, od 5 listopada 2026 r.)',
  uksc: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250001228" rel="noopener">ustawa z dnia 28 lipca 2005 r. o kosztach sądowych w sprawach cywilnych</a> (tekst jedn. Dz.U. 2025 poz. 1228)',
  vat: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001263" rel="noopener">ustawa z dnia 11 marca 2004 r. o podatku od towarów i usług</a> (tekst jedn. Dz.U. 2026 poz. 1263), art. 146ef',
  rycz: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20250000843" rel="noopener">ustawa z dnia 20 listopada 1998 r. o zryczałtowanym podatku dochodowym od niektórych przychodów osiąganych przez osoby fizyczne</a> (tekst jedn. Dz.U. 2025 poz. 843)',
  rycz2027: '<a href="https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001585" rel="noopener">ustawa z dnia 5 listopada 2026 r. o zmianie ustawy o podatku dochodowym od osób fizycznych, ustawy o podatku dochodowym od osób prawnych oraz ustawy o zryczałtowanym podatku dochodowym od niektórych przychodów osiąganych przez osoby fizyczne</a> (Dz.U. 2026 poz. 1585)',
  eidas: '<a href="https://eur-lex.europa.eu/legal-content/PL/TXT/?uri=CELEX:32014R0910" rel="noopener">rozporządzenie eIDAS (UE) nr 910/2014</a>, art. 25 ust. 1'
};
