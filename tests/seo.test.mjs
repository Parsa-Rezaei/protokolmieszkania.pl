import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './helpers.mjs';

const pub = join(root, 'public');
const SITE = 'https://protokolmieszkania.pl';
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? (f === 'vendor' ? [] : walk(join(d, f))) : [join(d, f)]));
const htmlFiles = walk(pub).filter((f) => f.endsWith('.html'));
const rel = (f) => f.slice(pub.length + 1);
const urlOf = (f) => { const r = rel(f).replace(/\.html$/, ''); return r === 'index' ? SITE + '/' : SITE + '/' + r; };
const sitemap = readFileSync(join(pub, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const indexable = htmlFiles.filter((f) => rel(f) !== '404.html');
const visible = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
const words = (h) => visible(h).split(/\s+/).filter(Boolean).length;
const jsonld = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));

test('sitemap: lista każdą stronę indeksowalną, adresy bezwzględne, prawdziwe lastmod', () => {
  assert.deepEqual([...locs].sort(), indexable.map(urlOf).sort());
  const today = new Date().toISOString().slice(0, 10);
  for (const m of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    assert.match(m[1], /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(m[1] <= today, 'lastmod nie z przyszłości: ' + m[1]);
  }
  assert.ok(locs.every((l) => l.startsWith(SITE)));
});

for (const f of indexable) {
  const name = rel(f);
  const h = readFileSync(f, 'utf8');
  test('SEO ' + name, () => {
    const title = /<title>([^<]*)<\/title>/.exec(h)[1];
    const desc = /<meta name="description" content="([^"]*)">/.exec(h)[1];
    assert.ok(title.length >= 30 && title.length <= 60, `title ${title.length}: ${title}`);
    assert.ok(desc.length >= 120 && desc.length <= 158, `meta ${desc.length}: ${desc}`);
    assert.equal((h.match(/<h1[\s>]/g) || []).length, 1, 'jeden H1');
    assert.match(h, /<html lang="pl">/);
    assert.equal(/<link rel="canonical" href="([^"]*)">/.exec(h)[1], urlOf(f));
    assert.ok(!/<meta name="robots" content="[^"]*noindex/i.test(h), 'brak noindex');
    assert.match(h, /<meta property="og:locale" content="pl_PL">/);
    assert.match(h, /<meta name="twitter:card" content="summary_large_image">/);
    // JSON-LD: parsuje się, bez ocen i opinii
    const blocks = jsonld(h);
    assert.ok(blocks.length >= 1);
    const flat = JSON.stringify(blocks);
    assert.ok(!/aggregateRating|"review"|ratingValue/.test(flat), 'brak wymyślonych ocen');
    for (const b of blocks) for (const g of b['@graph'] || [b]) {
      if (g['@type'] === 'FAQPage') {
        for (const q of g.mainEntity) {
          assert.ok(visible(h).includes(q.name), 'pytanie FAQ widoczne na stronie: ' + q.name);
          assert.ok(visible(h).replace(/\s+/g, ' ').includes(q.acceptedAnswer.text.replace(/\s+/g, ' ')), 'odpowiedź FAQ widoczna: ' + q.name);
        }
      }
    }
    const types = (blocks[0]['@graph'] || []).map((g) => g['@type']);
    assert.ok(types.includes('BreadcrumbList') || name === 'index.html');
    if (name === 'index.html') for (const t of ['Organization', 'WebSite', 'WebApplication', 'FAQPage']) assert.ok(types.includes(t), t);
    // brak pustych linków i placeholderów
    assert.ok(![...h.matchAll(/<a [^>]*href="([^"]*)"/g)].some((m) => m[1].trim() === '' || m[1].trim() === '#'), 'brak pustych href / #');
    assert.ok(!/\[[^\]\n]{1,40}\]/.test(visible(h)), 'brak widocznych [placeholderów]: ' + (visible(h).match(/\[[^\]\n]{1,40}\]/) || [''])[0]);
    assert.ok(!/TWOJA-DOMENA|Wzór regulaminu|WZÓR DO UZUPEŁNIENIA|lorem ipsum/i.test(h));
    // skrzynka „W skrócie” ≤ 120 słów
    const box = /<aside[^>]*(?:id="w-skrocie"|class="answerbox")[^>]*>([\s\S]*?)<\/aside>/.exec(h);
    if (box) assert.ok(words(box[1]) <= 120, 'W skrócie: ' + words(box[1]) + ' słów');
    if (['index.html', 'kalkulator-taksy-notarialnej-pcc.html', 'kalkulator-ryczaltu-od-najmu.html', 'protokol-najem-okazjonalny.html'].includes(name)) assert.ok(box, 'jest box „W skrócie”');
    // data aktualizacji = dateModified
    const dm = new Set(blocks.flatMap((b) => (b['@graph'] || [b]).map((g) => g.dateModified).filter(Boolean)));
    const shown = /<time data-updated datetime="([^"]+)"/.exec(h);
    if (dm.size && shown) assert.ok(dm.has(shown[1]), 'widoczna data = dateModified');
    if (dm.size) assert.ok(locs.includes(urlOf(f)));
  });
}

test('nowe strony: 3 strony tematyczne w sitemapie, linkowane z homepage i stopki, z tabelą, przykładem i FAQ', () => {
  const home = readFileSync(join(pub, 'index.html'), 'utf8');
  for (const p of ['/kalkulator-taksy-notarialnej-pcc', '/kalkulator-ryczaltu-od-najmu', '/protokol-najem-okazjonalny']) {
    assert.ok(locs.includes(SITE + p), 'sitemap ' + p);
    assert.ok(home.includes('href="' + p + '"'), 'homepage linkuje ' + p);
    const h = readFileSync(join(pub, p.slice(1) + '.html'), 'utf8');
    assert.ok(h.includes('<table'), 'tabela');
    assert.ok(/Przykład/.test(h), 'przykład');
    assert.ok((h.match(/<details class="faq-item">/g) || []).length >= 3, 'FAQ ≥ 3');
    assert.ok(h.includes('href="/#krok-1"') || h.includes('href="/#notariusz"') || h.includes('href="/#najem"'), 'link do generatora/kalkulatora');
    assert.ok(words(h) >= 600, p + ' ' + words(h) + ' słów');
  }
});

test('robots.txt: zezwala wszystkim, jawnie wymienia boty, blokuje tylko /api/, ma Sitemap', () => {
  const r = readFileSync(join(pub, 'robots.txt'), 'utf8');
  for (const b of ['Googlebot', 'Bingbot', 'Applebot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended']) assert.ok(new RegExp('^User-agent: ' + b + '$', 'm').test(r), b);
  assert.match(r, /^Allow: \/$/m);
  assert.equal([...r.matchAll(/^Disallow: (.*)$/gm)].map((m) => m[1]).filter((x) => x !== '/api/').length, 0, 'jedyny Disallow to /api/');
  assert.match(r, /^Sitemap: https:\/\/protokolmieszkania\.pl\/sitemap\.xml$/m);
});

test('llms.txt: Markdown po polsku, noindex w _headers, bez zepsutego CSP', () => {
  const l = readFileSync(join(pub, 'llms.txt'), 'utf8');
  assert.match(l, /^# ProtokolMieszkania\.pl/);
  assert.match(l, /Stan prawny na: 23 grudnia 2026/);
  for (const u of locs) assert.ok(l.includes(u) || u.endsWith('/regulamin') || u.endsWith('/polityka-prywatnosci') || u.endsWith('/kontakt') || u === SITE + '/', 'llms.txt zawiera ' + u);
  const hd = readFileSync(join(pub, '_headers'), 'utf8');
  assert.match(hd, /^\/llms\.txt\n  X-Robots-Tag: noindex$/m);
  assert.match(hd, /^\/\*\n  Content-Security-Policy: default-src 'none'; script-src 'self'/m);
});
