// Generuje poradniki, sekcję FAQ i JSON-LD na wszystkich stronach oraz sitemap.xml.
// Uruchamiane w `npm run build`. Jedno źródło prawdy: FAQ (scripts/faq.mjs), PAGES (niżej), cena z config.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAQ } from './faq.mjs';
import { guidePage } from '../src/pages/layout.mjs';
import { GUIDES } from '../src/pages/guides.mjs';
import { TOOLS } from '../src/pages/tools.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const SITE = 'https://protokolmieszkania.pl';
const NAME = 'ProtokolMieszkania.pl';
const UPDATED = '2026-12-23'; // data rzeczywistej zmiany stron regenerowanych w tym wydaniu
const LEGAL_UPDATED = '2026-12-18'; // regulamin / kontakt: ostatnia zmiana treści
const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
const plDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y} r.`; };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const config = readFileSync(join(pub, 'assets/config.js'), 'utf8');
const priceLabel = /priceLabel:\s*'([\d,]+) zł'/.exec(config)[1];
const price = priceLabel.replace(',', '.');

const org = { '@type': 'Organization', '@id': SITE + '/#organization', name: NAME, url: SITE + '/', logo: SITE + '/icon-512.png', founder: { '@type': 'Person', name: 'Mohammad Parsa Rezaei' } };
const website = { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: NAME, inLanguage: 'pl-PL', publisher: { '@id': SITE + '/#organization' } };
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, ...(url ? { item: url } : {}) })) });

// Strony indeksowane (sitemap) – ścieżki bez .html (Cloudflare Pages przekierowuje .html → bez rozszerzenia).
const PAGES = [
  { file: 'index.html', path: '/', updated: UPDATED, priority: '1.0' },
  ...GUIDES.map((g) => ({ file: g.file, path: g.path, updated: UPDATED, priority: '0.8', guide: g })),
  ...TOOLS.map((g) => ({ file: g.file, path: g.path, updated: UPDATED, priority: '0.8', guide: g })),
  { file: 'kontakt.html', path: '/kontakt', updated: '2026-12-14', priority: '0.4', name: 'O serwisie i kontakt', type: 'AboutPage' },
  { file: 'regulamin.html', path: '/regulamin', updated: LEGAL_UPDATED, priority: '0.2', name: 'Regulamin' },
  { file: 'polityka-prywatnosci.html', path: '/polityka-prywatnosci', updated: UPDATED, priority: '0.2', name: 'Polityka prywatności i cookies' }
];

function inject(html, graph) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
  const block = `<!-- JSONLD:START -->\n  <script type="application/ld+json">\n${json}\n  </script>\n  <!-- JSONLD:END -->`;
  if (!/<!-- JSONLD:START -->[\s\S]*?<!-- JSONLD:END -->/.test(html)) throw new Error('brak znaczników JSONLD');
  return html.replace(/<!-- JSONLD:START -->[\s\S]*?<!-- JSONLD:END -->/, block);
}
const setUpdated = (html, iso) => html.replace(/<time data-updated datetime="[^"]*">[^<]*<\/time>/g, `<time data-updated datetime="${iso}">${plDate(iso)}</time>`);
const titleOf = (html) => /<title>([^<]*)<\/title>/.exec(html)[1];
const descOf = (html) => /<meta name="description" content="([^"]*)">/.exec(html)[1];

// 1. Poradniki
for (const g of [...GUIDES, ...TOOLS]) {
  writeFileSync(join(pub, g.file), guidePage({ ...g, updated: UPDATED, updatedLabel: plDate(UPDATED) }));
}

for (const p of PAGES) {
  const file = join(pub, p.file);
  let html = readFileSync(file, 'utf8');
  const url = SITE + p.path;
  let graph;
  if (p.path === '/') {
    // FAQ widoczne = FAQ w JSON-LD
    const faqHtml = FAQ.map((f) => `      <details class="card"><summary class="font-semibold">${esc(f.q)}</summary><p class="mt-2 text-sm text-slate-700">${esc(f.a)}</p></details>`).join('\n');
    html = html.replace(/<!-- FAQ:START -->[\s\S]*?<!-- FAQ:END -->/, `<!-- FAQ:START -->\n${faqHtml}\n      <!-- FAQ:END -->`);
    graph = [
      website,
      org,
      {
        '@type': 'WebApplication',
        '@id': SITE + '/#app',
        name: 'Generator protokołu zdawczo-odbiorczego mieszkania',
        url: SITE + '/',
        inLanguage: 'pl-PL',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Przeglądarka internetowa (Android, iOS, Windows, macOS)',
        description: 'Protokół zdawczo-odbiorczy mieszkania na telefonie: stany liczników ze zdjęciami, klucze, stan pomieszczeń, dwa podpisy na ekranie i PDF ze skrótem SHA-256.',
        offers: { '@type': 'Offer', price, priceCurrency: 'PLN', description: 'Pełny protokół PDF ze zdjęciami, podpisami i pieczęcią czasu', url: SITE + '/' },
        publisher: { '@id': SITE + '/#organization' }
      },
      { '@type': 'WebPage', '@id': SITE + '/#webpage', url: SITE + '/', name: titleOf(html), description: descOf(html), inLanguage: 'pl-PL', isPartOf: { '@id': SITE + '/#website' }, about: { '@id': SITE + '/#app' }, datePublished: '2026-10-24', dateModified: p.updated },
      { '@type': 'FAQPage', '@id': SITE + '/#faq', mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ];
  } else if (p.guide) {
    graph = [
      { '@type': 'Article', '@id': url + '#article', headline: p.guide.h1, description: p.guide.description, inLanguage: 'pl-PL', mainEntityOfPage: url, datePublished: p.guide.published, dateModified: p.updated, author: { '@id': SITE + '/#organization' }, publisher: { '@id': SITE + '/#organization' }, image: SITE + '/og-image.png' },
      crumbs([['Strona główna', SITE + '/'], [p.guide.crumb || p.guide.h1]]),
      org,
      website,
      ...(p.guide.faq ? [{ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: p.guide.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : [])
    ];
  } else {
    graph = [
      { '@type': p.type || 'WebPage', '@id': url + '#webpage', url, name: titleOf(html), description: descOf(html), inLanguage: 'pl-PL', isPartOf: { '@id': SITE + '/#website' }, dateModified: p.updated },
      crumbs([['Strona główna', SITE + '/'], [p.name]]),
      website
    ];
  }
  html = setUpdated(inject(html, graph), p.updated);
  writeFileSync(file, html);
}

// 2. sitemap.xml
const sm = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url>\n    <loc>${SITE}${p.path}</loc>\n    <lastmod>${p.updated}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`).join('\n')}
</urlset>
`;
writeFileSync(join(pub, 'sitemap.xml'), sm);
console.log(`build-pages: ${PAGES.length} stron, ${FAQ.length} pytań FAQ, cena ${price} PLN`);
