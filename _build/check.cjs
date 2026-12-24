const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const paper = require('./publication.json');
const root = join(__dirname, '..');
const read = file => readFileSync(join(root, file), 'utf8');
const origin = 'https://llm-persona.github.io';
const sitemap = new JSDOM(read('sitemap.xml'), {contentType: 'application/xml'}).window.document;
const routes = [...sitemap.querySelectorAll('loc')].map(el => el.textContent);
const pages = new Map(), titles = new Set(), previews = new Set();
assert.equal(new Set(routes).size, 14);
assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
for (const url of routes) {
  const { pathname } = new URL(url);
  const html = read(pathname + 'index.html');
  const doc = new JSDOM(html, {url}).window.document;
  pages.set(pathname, doc);
  titles.add(doc.title);
  assert.equal(doc.querySelectorAll('h1').length, 1, pathname);
  assert.equal(doc.querySelectorAll('.page-links a').length, 4);
  assert.equal(doc.querySelectorAll('.page-links [aria-current="page"]').length, 1);
  assert.equal(doc.querySelector('a.paper').href, paper.paperURL);
  if (pathname === '/') {
    assert.equal(doc.querySelector('.hero p a'), null);
    assert.equal(doc.querySelector('.hero p').textContent.trim().replace(/\s+/g, ' '), paper.title);
  }
  assert.equal(doc.querySelector('#about').textContent, 'About');
  assert.equal(doc.querySelector('#about').pathname, '/about/');
  assert.equal(doc.querySelector('.credit'), null);
  assert.ok(!html.includes('/study/'));
  assert.equal(doc.querySelector('link[rel=canonical]').href, url);
  assert.equal(doc.querySelector('[property="og:url"]').content, url);
  const graph = JSON.parse(doc.querySelector('[type="application/ld+json"]').textContent)['@graph'];
  const page = graph.find(node => node.url === url && node['@type'] !== 'WebSite');
  assert.equal(page.name, doc.title);
  const ids = [...doc.querySelectorAll('[id]')].map(el => el.id);
  assert.equal(new Set(ids).size, ids.length, pathname);
  assert.doesNotMatch(doc.body.textContent, /\b(undefined|NaN)\b|\[object Object\]/);
  if (pathname === '/' || pathname === '/about/') {
    const doiURL = 'https://doi.org/' + paper.doi;
    const citationLink = doc.querySelector('.paper-citation a');
    assert.equal(citationLink.href, doiURL);
    assert.equal(citationLink.textContent, doiURL);
    assert.ok(doc.querySelector('#bibtex-entry').textContent.includes(`url = {${doiURL}}`));
    assert.ok(doc.querySelector('button#copy-bibtex'));
    assert.equal(doc.querySelector('#bibtex-entry').textContent, read('about/personas.bib').trim());
    assert.equal(doc.querySelectorAll('[download]').length, 0);
  }
  if (pathname === '/about/') {
    assert.equal(page.mainEntity['@type'], 'ScholarlyArticle');
    assert.equal(doc.querySelector('[name=citation_title]').content, paper.title);
    assert.deepEqual([...doc.querySelectorAll('[name=citation_author]')].map(el => el.content), paper.authors.map(a => a[0]));
    assert.deepEqual([...doc.querySelectorAll('.authors a')].map(a => [a.textContent, a.href]),
      paper.authors.map(([name, , url]) => [name, url]));
    assert.equal(doc.querySelector('a[href*="orcid.org"]'), null);
    assert.equal(doc.querySelector('[name=citation_doi]').content, paper.doi);
    assert.equal(page.mainEntity.sameAs, 'https://doi.org/' + paper.doi);
    assert.equal(page.mainEntity.abstract, paper.abstract);
    assert.equal(doc.querySelector('.venue'), null);
    assert.equal(doc.querySelector('#study-title').textContent, 'About');
    assert.equal(doc.querySelector('[name=citation_abstract_html_url]').content, url);
    const template = new JSDOM(read('_build/template.html')).window.document;
    const copy = nodes => [...nodes].map(el => el.textContent.trim().replace(/\s+/g, ' '));
    const original = copy(template.querySelectorAll('#study-title, #study > p:not(.byline)'));
    assert.equal(original.length, 5);
    assert.deepEqual(copy(doc.querySelector('.study-summary').children), original);
  } else {
    assert.equal(doc.querySelectorAll('[name=citation_title]').length, 0);
    if (pathname === '/') {
      assert.ok(doc.querySelector('script[defer][src^="/share.js?"]'));
      const share = JSON.parse(doc.querySelector('script:not([src])').textContent.split('window.guideShare = ')[1].slice(0,-1));
      assert.equal(share.url, origin + '/');
      const images = share.images.map(src => new URL(src, origin).pathname);
      assert.deepEqual(images, ['/assets/share-guidelines-list.png','/assets/share-guidelines.png']);
      for (const path of images) {
        const png = readFileSync(join(root, path));
        assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [2160,3840]);
      }
      assert.deepEqual([...doc.querySelectorAll('.guideline-row a')].map(a => a.pathname), paper.guidelines.map(g => g[1]));
    } else if (pathname === '/datasets/') {
      assert.equal(doc.querySelectorAll('.library-row .citation').length, 27);
    } else {
      for (const selector of ['#heading','#lead','#question','#detail','#result','#datasets tbody td','#models tbody td']) {
        const el = doc.querySelector(selector);
        assert.ok(el?.textContent.trim() && !el.closest('[hidden]'), pathname + selector);
      }
      assert.equal(page.mainEntity.description, doc.querySelector('#result').textContent);
      assert.equal(doc.querySelector('#number').textContent, 'G' + doc.documentElement.dataset.guideline);
      assert.equal(doc.querySelector('#prev,#next,#ticks'), null);
      assert.equal(doc.querySelector('.views [aria-current=page]').id, 'overview-link');
      assert.deepEqual([...doc.querySelectorAll('.views a')].map(a => a.hash), ['#overview','#examples','#datasets']);
      assert.equal(doc.querySelectorAll('#overview figure').length, 3);
      assert.equal(doc.querySelectorAll('#overview .main-metric .chart').length, 2);
      assert.ok(doc.querySelectorAll('#overview-methods dt').length >= 2);
      for (const chart of doc.querySelectorAll('#overview .metric')) {
        assert.ok(chart.querySelectorAll('li').length >= 2);
        for (const row of chart.querySelectorAll('li')) {
          assert.ok(row.querySelector('strong').textContent.trim());
          assert.ok(parseFloat(row.querySelector('i').style.width) <= 100);
        }
      }
      const meta = selector => {
        assert.equal(doc.querySelectorAll(selector).length, 1);
        return doc.querySelector(selector).content;
      };
      const image = new URL(meta('[property="og:image"]'));
      assert.equal(image.origin, origin);
      assert.equal(meta('[name="twitter:image"]'), image.href);
      const alt = meta('[property="og:image:alt"]');
      assert.equal(meta('[name="twitter:image:alt"]'), alt);
      assert.ok(alt.startsWith(doc.querySelector('#heading').textContent));
      assert.equal(alt, doc.querySelector('#heading').textContent + ' ' + doc.querySelector('#overview .main-metric .sr').textContent);
      assert.ok(doc.querySelector('script[defer][src^="/share.js?"]'));
      const cards = JSON.parse(doc.querySelector('script:not([src])').textContent.split('window.guideCards = ')[1].slice(0,-1));
      const card = cards[doc.documentElement.dataset.guideline];
      assert.equal(card.url, origin + pathname);
      assert.equal(card.alt, alt);
      assert.equal(origin + card.images[0], image.href);
      assert.equal(card.images.length, 3);
      card.images.forEach((src, i) => {
        const path = new URL(src, origin).pathname;
        const png = readFileSync(join(root, path));
        assert.ok(png.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')));
        assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [[1200,630],[1080,1080],[1080,1920]][i]);
        previews.add(path);
      });
    }
  }
}
assert.equal(titles.size, 14);
assert.equal(previews.size, 33);
assert.equal(pages.get('/').querySelector('#guideline-index + .paper-citation').innerHTML,
             pages.get('/about/').querySelector('.paper-citation').innerHTML);
assert.ok(read('study/index.html').includes('content="0;url=/about/"'));
for (const [pathname, doc] of pages) {
  for (const el of doc.querySelectorAll('a[href],link[href],img[src],script[src]')) {
    const url = new URL(el.href || el.src, origin + pathname);
    if (url.origin !== origin) continue;
    if (!url.pathname.endsWith('/')) {
      assert.ok(existsSync(join(root, url.pathname)), url.href);
      continue;
    }
    const target = pages.get(url.pathname);
    assert.ok(target, url.href);
    if (url.hash) assert.ok(target.getElementById(url.hash.slice(1)), pathname + ' → ' + url.href);
  }
}
// G3 has one search canonical and a static preview for every E1/E2 dataset.
const g3 = require('./card-index.json')[2];
assert.equal(g3.example.id, 'dark_patterns', 'G3 opens on the online shopping example');
const examples = [g3, ...g3.alternates];
const expected = require('./needs.cjs')(require('./cards.cjs').study);
assert.deepEqual(examples.map(c => c.example), expected);
for (const card of examples) {
  const {example, url} = card;
  const doc = new JSDOM(read(new URL(url).pathname + 'index.html'), {url}).window.document;
  assert.equal(doc.querySelector('[rel=canonical]').href, g3.url);
  assert.equal(doc.querySelector('[property="og:url"]').content, url);
  assert.equal(doc.querySelector('.task-caption').textContent, example.caption);
  assert.equal(doc.querySelector('#example-rows .summary-row').dataset.id, example.id);
  assert.ok(doc.querySelector('.main-metric #refresh-need[aria-label]'));
  for (const plot of doc.querySelectorAll('.main-metric .chart')) {
    assert.deepEqual([...plot.querySelectorAll('text[data-label]')].map(el => el.textContent), example.labels);
    assert.deepEqual([...plot.querySelectorAll('text[data-rate]')].map(el => el.textContent), example.values.map(v => v + '%'));
  }
  for (const selector of ['[property="og:image"]','[name="twitter:image"]'])
    assert.equal(new URL(doc.querySelector(selector).content).pathname, '/assets/' + card.file);
  const data = JSON.parse(doc.querySelector('script:not([src])').textContent.split('window.guideCards = ')[1].slice(0,-1))[3];
  assert.equal(data.url, url);
  assert.equal(data.alt, card.alt);
  assert.deepEqual(new Set([data, ...data.alternates].map(c => c.url)), new Set(examples.map(c => c.url)));
  ['file','square','9x16'].forEach((key, i) => {
    assert.equal(new URL(data.images[i], origin).pathname, '/assets/' + card[key]);
    const png = readFileSync(join(root, 'assets', card[key]));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [[1200,630],[1080,1080],[1080,1920]][i]);
  });
}
console.log('Static pages, internal links, metadata, results and all 18 G3 examples passed.');
