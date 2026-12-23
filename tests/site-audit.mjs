// Audyt strony (lokalnie lub na żywo): node tests/site-audit.mjs https://protokolmieszkania.pl
// Linki i kotwice, placeholdery, ceny, kalkulator (3 wejścia), przycisk płatności (bez płacenia), kod boksu partnerskiego.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = (process.argv[2] || 'http://localhost:8788').replace(/\/$/, '');
const R = [];
const rec = (name, ok, note = '') => { R.push(ok); console.log((ok ? 'PASS' : 'FAIL') + ' | ' + name + (note ? ' | ' + note : '')); };
const PAGES = ['/', '/kalkulator-taksy-notarialnej-pcc', '/kalkulator-ryczaltu-od-najmu', '/protokol-najem-okazjonalny', '/kontakt', '/regulamin', '/polityka-prywatnosci', '/poradnik/co-wpisac-do-protokolu-zdawczo-odbiorczego', '/poradnik/zwrot-kaucji-za-mieszkanie', '/poradnik/protokol-przy-zakonczeniu-najmu'];
const BAD = [/\[imię/i, /\[adres/i, /\[e-mail/i, /\[uzupełnij/i, /TWOJA-DOMENA/i, /Wzór regulaminu/i, /WZÓR DO UZUPEŁNIENIA/, /\[ \.\.\. \]/, /\[DATA/, /\[IMIĘ/, /lorem ipsum/i, /undefined|NaN zł/];

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, locale: 'pl-PL' });
await ctx.route('https://buy.stripe.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'stripe-intercepted' }));
const page = await ctx.newPage();
const seen = new Map();
const ext = new Set();
for (const p of PAGES) {
  const resp = await page.goto(BASE + p);
  rec('200 ' + p, resp.status() === 200);
  const html = await page.content();
  const text = await page.evaluate(() => document.body.innerText);
  rec('brak placeholderów ' + p, !BAD.some((re) => re.test(text) || re.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))), BAD.filter((re) => re.test(text)).join(','));
  const links = await page.$$eval('a[href]', (as) => as.map((a) => ({ raw: a.getAttribute('href'), href: a.href, text: a.textContent.trim().slice(0, 40), hidden: !a.offsetParent && getComputedStyle(a).position !== 'fixed' })));
  const ids = await page.$$eval('[id]', (e) => e.map((x) => x.id));
  let bad = [];
  for (const l of links) {
    if (!l.raw || l.raw.trim() === '' || l.raw.trim() === '#') { bad.push('pusty/# : ' + l.text); continue; }
    if (l.raw.startsWith('#')) { if (!ids.includes(l.raw.slice(1))) bad.push('brak id ' + l.raw); continue; }
    const u = new URL(l.href);
    if (u.origin === BASE) {
      if (u.hash && u.pathname === p && !ids.includes(u.hash.slice(1))) bad.push('brak id ' + u.hash);
      const key = u.origin + u.pathname;
      if (!seen.has(key)) { const r = await ctx.request.get(key); seen.set(key, r.status()); }
      if (seen.get(key) !== 200) bad.push(key + ' → ' + seen.get(key));
      if (u.hash && u.pathname !== p && !['/'].includes(u.pathname)) { /* kotwice na innych stronach sprawdzane przy ich własnym przejściu */ }
    } else if (u.protocol === 'mailto:' || u.protocol === 'tel:' || u.protocol === 'sms:') {
      if (u.protocol === 'mailto:' && !/^mailto:[^@\s]+@[^@\s]+\.[a-z]+/.test(l.raw)) bad.push('mailto: ' + l.raw);
    } else ext.add(l.href);
  }
  rec('linki/kotwice ' + p + ' (' + links.length + ')', bad.length === 0, bad.join(' ; '));
}
// zewnętrzne: tylko https
rec('linki zewnętrzne (https): ' + [...ext].join(' , '), [...ext].every((u) => u.startsWith('https://')));
// kotwice między stronami: /#krok-1 itp.
await page.goto(BASE + '/');
const homeIds = await page.$$eval('[id]', (e) => e.map((x) => x.id));
for (const id of ['krok-1', 'protokol', 'notariusz', 'najem', 'weryfikacja', 'faq', 'przepisy']) rec('kotwica /#' + id + ' istnieje', homeIds.includes(id));

// ceny
const cfg = await page.evaluate(() => window.APP_CONFIG.payment);
const prices = new Set();
for (const p of PAGES) { await page.goto(BASE + p); const t = await page.evaluate(() => document.body.innerText); for (const m of t.matchAll(/(\d+,\d{2}) zł/g)) if (Number(m[1].replace(',', '.')) < 100 && /9,99|(\d,\d\d)/.test(m[1])) prices.add(p.slice(0, 12) + ':' + m[1]); }
const wrong = [...prices].filter((x) => !x.endsWith(':' + cfg.priceLabel.replace(' zł', '')) && /:(\d{1,2},\d\d)$/.test(x));
rec('cena w config: ' + cfg.priceLabel + '; wszystkie ceny <100 zł w tekście zgodne', wrong.length === 0, wrong.join(','));
const json = (await (await ctx.request.get(BASE + '/')).text()).match(/"price": "([\d.]+)"/);
rec('cena w JSON-LD = config', json && json[1] === cfg.priceLabel.replace(' zł', '').replace(',', '.'), json && json[1]);
rec('tryb płatności produkcyjny = stripe (nie demo/free)', cfg.mode === 'stripe');

// kalkulator – 3 wejścia (w tym skrajne)
await page.goto(BASE + '/#notariusz');
const cases = [
  { v: '500 000', exp: ['1385,00 zł', '318,55 zł', '13 062,95 zł'], note: 'typowy 500 tys.' },
  { v: '3 000', exp: ['50,00 zł'], note: 'brzeg: 3 000 zł → taksa ½ × 100 zł' },
  { v: '6 000 000', exp: ['7885,00 zł'], note: 'skrajny: > 5 mln zł (od 5.11.2026)' }
];
const norm = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ');
for (const c of cases) {
  await page.fill('#n-value', c.v);
  const t = norm(await page.textContent('#n-results'));
  rec('kalkulator ' + c.note, c.exp.every((e) => t.includes(e)), c.exp.filter((e) => !t.includes(e)).join(','));
}
await page.fill('#n-value', '0'); rec('kalkulator: 0 zł → komunikat, bez NaN', /Wpisz cenę/.test(await page.textContent('#n-results')));
await page.fill('#n-value', 'abc'); rec('kalkulator: tekst → komunikat', /Wpisz cenę/.test(await page.textContent('#n-results')));
await page.goto(BASE + '/#najem');
const rr = norm(await page.textContent('#r-results'));
rec('kalkulator najmu 3000×11 mies. → przychód 33 000 zł, ryczałt 2805 zł', rr.includes('33 000,00 zł') && rr.includes('2805,00 zł'));

// przycisk płatności → Stripe (bez płacenia)
await page.goto(BASE + '/');
await page.fill('#f-address', 'ul. Testowa 1, Łódź'); await page.fill('#g-name', 'A B'); await page.fill('#r-name', 'C D');
for (const sel of ['#sig-giver', '#sig-receiver']) {
  await page.locator(sel).scrollIntoViewIfNeeded(); const bb = await page.locator(sel).boundingBox();
  await page.mouse.move(bb.x + 20, bb.y + 60); await page.mouse.down(); for (let i = 0; i < 25; i++) await page.mouse.move(bb.x + 20 + i * 9, bb.y + 60 + Math.sin(i / 2) * 20); await page.mouse.up();
}
await page.click('#btn-pdf-full'); await page.locator('#pay-dialog[open]').waitFor();
rec('okno płatności pokazuje cenę z config', (await page.textContent('#pay-title')).includes(cfg.priceLabel));
await page.check('#pay-terms'); await page.check('#pay-withdrawal');
const [nav] = await Promise.all([page.waitForURL(/buy\.stripe\.com/, { timeout: 15000 }).then(() => page.url()), page.click('#pay-go')]);
rec('przycisk płatności → Stripe Payment Link', nav === cfg.stripePaymentLink, nav);
// stopka: wszystkie linki klikalne (nawigacja bez błędu)
await page.goto(BASE + '/');
const foot = await page.$$eval('footer a[href]', (as) => as.map((a) => a.href));
for (const u of foot) { if (u.startsWith(BASE)) { const r = await ctx.request.get(u.split('#')[0]); if (r.status() !== 200) rec('stopka ' + u, false, String(r.status())); } }
rec('stopka: ' + foot.length + ' linków (' + foot.map((u) => new URL(u).pathname + new URL(u).hash).join(' ') + ')', foot.length >= 5);

// kod boksu partnerskiego (pełny test pokazu w tests/e2e.mjs; tu – konfiguracja i reguły w żywym kodzie)
const aff = await page.evaluate(() => window.APP_CONFIG.affiliates.map((a) => [a.id, a.url]));
rec('afiliacja: rankomat z URL, mubi pusty', aff.some(([i, u]) => i === 'ubezpieczenie-rankomat' && u === 'https://partner.rankomat.pl/tracking/click/367f2bce37d6e5d681ed7e92f67e7e89') && aff.some(([i, u]) => i === 'ubezpieczenie-mubi' && u === ''));
const appjs = await (await ctx.request.get(BASE + '/assets/app.js')).text();
rec('afiliacja: rel="sponsored noopener", _blank, etykieta Reklama, max 2, po pełnym PDF', /rel: 'sponsored noopener'/.test(appjs) && /target: '_blank'/.test(appjs) && /text: 'Reklama'/.test(appjs) && /\.slice\(0, 2\)/.test(appjs) && /if \(full\) renderAffiliates\(\)/.test(appjs));
rec('afiliacja: sekcja ukryta przy wejściu', await page.locator('#partner-offers').isHidden());
await b.close();
console.log('\nPASS', R.filter(Boolean).length, 'FAIL', R.filter((x) => !x).length);
process.exit(R.every(Boolean) ? 0 : 1);
