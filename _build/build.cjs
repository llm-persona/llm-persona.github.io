// Run npm install and npm run build in _build. GitHub Pages serves the generated files.
const { readFileSync, mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInContext } = require('node:vm');
const { createHash } = require('node:crypto');
const { JSDOM } = require('jsdom');
const paper = require('./publication.json');
const overview = require('./overview.cjs');
const offlineOverviews = {};
const root = join(__dirname, '..');
const read = file => readFileSync(join(root, file), 'utf8');
function write(file, text) {
  const path = join(root, file);
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}
const origin = 'https://llm-persona.github.io';
const paths = [null, ...paper.guidelines.map(([, path]) => path)];
const routes = ['/', '/about/', '/datasets/', ...paths.slice(1)];
const brand = 'LLM Persona Guide';
const cardIndex = process.argv.includes('--prepare-cards') ? null : require('./card-index.json');
const doi = 'https://doi.org/' + paper.doi;
const aboutURL = origin + '/about/';
const articleID = aboutURL + '#paper';
const bib = `@inproceedings{Zhong${paper.year}Personas,
  author = {${paper.authors.map(([name]) => name).join(' and ')}},
  title = {${paper.title.replace('LLM', '{LLM}')}},
  booktitle = {${paper.venue}},
  publisher = {Association for Computing Machinery},
  year = {${paper.year}},
  doi = {${paper.doi}},
  url = {${paper.paperURL}}
}`;
const safe = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const authorLinks = paper.authors.map(([name, , url]) => `<a href="${safe(url)}">${safe(name)}</a>`);
const byline = `${authorLinks[0]}, ${authorLinks[1]}, and ${authorLinks[2]}`;
const article = {
  '@type': 'ScholarlyArticle', '@id': articleID, url: aboutURL, name: paper.title,
  headline: paper.title, abstract: paper.abstract, inLanguage: 'en', keywords: paper.keywords,
  author: paper.authors.map(([name, id, url]) => ({
    '@type': 'Person', name, url, sameAs: 'https://orcid.org/' + id,
    affiliation: { '@type': 'Organization', name: paper.institution },
  })),
  isPartOf: { '@type': 'Book', name: paper.venue, isbn: paper.isbn, datePublished: paper.year },
  publisher: { '@type': 'Organization', name: 'Association for Computing Machinery' },
  identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: paper.doi },
  sameAs: [doi, paper.paperURL], mainEntityOfPage: aboutURL,
};
const citationHTML = `<section class="paper-citation" id="citation" aria-labelledby="citation-title">
    <h2 id="citation-title">Citation</h2>
    <p>${paper.authors.map(([name], i) => (i === 2 ? 'and ' : '') + name).join(', ')}. ${paper.year}.
    ${safe(paper.title)}. In <em>${paper.venue}</em> (CHI ’27). ACM. <a href="${paper.paperURL}">${paper.paperURL}</a></p>
    <div class="bibtex">
      <details><summary>BibTeX</summary><pre><code id="bibtex-entry">${safe(bib)}</code></pre></details>
      <button id="copy-bibtex" type="button" hidden>Copy BibTeX</button>
      <p id="copy-status" role="status"></p>
    </div>
  </section>
  <script>${read('_build/copy-bibtex.js')}</script>`;
function aboutPage(doc) {
  doc.querySelector('main').innerHTML = `<article class="study-page wrap">
    <h1 id="paper" tabindex="-1">${safe(paper.title)}</h1>
    <p class="authors">${byline}</p><p>${paper.institution}</p>
    <section class="study-summary" aria-labelledby="study-title"></section>
    <nav aria-label="Study resources"><a href="/#guideline-index">Explore the 11 guidelines</a>
      <a href="/datasets/">Browse the 27 datasets</a></nav>
    ${citationHTML}
  </article>`;
  // Reuse the original four paragraphs from the offline guide.
  doc.querySelector('.study-summary').append(...doc.querySelectorAll('#study-title, #study > p:not(.byline)'));
  doc.querySelector('.skip').href = '#paper';
  doc.querySelector('.skip').textContent = 'Skip to the paper';
  doc.querySelector('#home-link').removeAttribute('aria-current');
  doc.querySelector('#about').setAttribute('aria-current', 'page');
  function citation(key, content) {
    const meta = doc.createElement('meta');
    meta.name = 'citation_' + key;
    meta.content = content;
    doc.head.append(meta);
  }
  citation('title', paper.title);
  for (const [name] of paper.authors) {
    citation('author', name);
    citation('author_institution', paper.institution);
  }
  citation('publication_date', paper.year);
  citation('conference_title', paper.venue);
  citation('publisher', 'Association for Computing Machinery');
  citation('doi', paper.doi);
  citation('isbn', paper.isbn);
  citation('abstract_html_url', aboutURL);
  citation('language', 'en');
  citation('keywords', paper.keywords.join('; '));
}
function metadata(doc, path, title, description, entity, items) {
  const url = origin + path;
  doc.title = title;
  doc.querySelector('link[rel=canonical]').href = url;
  doc.querySelector('[property="og:url"]').content = url;
  for (const [key, value] of Object.entries({title, description})) {
    doc.querySelector(`[property="og:${key}"]`).content = value;
    doc.querySelector(`[name="twitter:${key}"]`).content = value;
  }
  doc.querySelector('[name=description]').content = description;
  const site = { '@type': 'WebSite', '@id': origin + '/#site', name: brand, url: origin + '/' };
  const page = {
    '@type': items ? 'CollectionPage' : 'WebPage', '@id': url + '#page',
    url, name: title, description, inLanguage: 'en', isPartOf: { '@id': site['@id'] },
    mainEntity: items ? {
      '@type': 'ItemList', numberOfItems: items.length,
      itemListElement: items.map(({name, url}, i) => ({'@type': 'ListItem', position: i + 1, name, url})),
    } : entity,
  };
  if (path !== '/about/') page.isBasedOn = { '@type': 'ScholarlyArticle', '@id': articleID, name: paper.title, url: aboutURL };
  const script = doc.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = json({'@context': 'https://schema.org', '@graph': [site, page]});
  doc.head.append(script);
}

// Use the interactive view's calculations, baseline rules and number formatting.
function results({dataGroups, groupData, catalog, cellText}, modelResults) {
  const groups = dataGroups();
  function table(group, models) {
    const { data, metric } = groupData(group, models);
    const rows = data.rows.map(([id, ...values]) => {
      const row = (models || catalog)[id];
      const cells = values.map((value, i) => `<td><span aria-hidden="true">${safe(data.columns[i].label)}</span>${cellText(data, data.columns[i], value, id)}</td>`).join('');
      return `<tr${models ? '' : ` id="datasets/${id}"`}><th scope="row">${safe(row.name)} <span>${row.mode}</span></th>${cells}</tr>`;
    });
    return `<h4>${metric}</h4><p>${group.title}</p><p>${data.explanation}</p>
      <div class="table-scroll" role="region" aria-label="${metric} by ${data.first.toLowerCase()}" tabindex="0">
      <table><thead><tr>${[data.first, ...data.columns.map(c => c.label)].map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
      <tbody>${rows.join('')}</tbody></table></div>`;
  }
  const byModel = groups.map(group => {
    const exp = group.title.split(' ')[0];
    const modes = new Set(group.ids.map(id => catalog[id].mode));
    const models = Object.fromEntries(modelResults[exp].filter(m => modes.has(m.mode)).map((m, i) => [exp + '-' + i, m]));
    return table(group, models);
  });
  return `<div class="plain-results"><h3 id="ds-title">Dataset results</h3>
    ${groups.map(group => table(group)).join('')}
    <details id="models"><summary>Model results</summary>${byModel.join('')}</details></div>`;
}

const template = read('_build/template.html')
  .replaceAll('{{paperURL}}', safe(paper.paperURL))
  .replace('{{byline}}', byline)
  .replace('<!-- Paper citation -->', citationHTML);
const scripts = ['guide.js','data.js','datasets.js','methods.js','model-data.js'];
const version = name => createHash('sha256').update(read(name)).digest('hex').slice(0, 10);
function imageURL(name) {
  const bytes = readFileSync(join(root, 'assets', name));
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 10);
  return '/assets/' + name + '?v=' + hash;
}
function shareData(card) {
  const images = [card.file, card.square, card['9x16']].map(imageURL);
  return {url: card.url, alt: card.alt, images, example: card.example};
}

function render(path, alternate) {
  const publicPath = alternate ? new URL(alternate.url).pathname : path;
  const n = paths.indexOf(path);
  const hash = n > 0 ? '#g' + n : path === '/datasets/' ? '#datasets' : '';
  const dom = new JSDOM(template, {url: origin + '/' + hash, runScripts: 'outside-only', pretendToBeVisual: true});
  const w = dom.window, doc = w.document, $ = id => doc.getElementById(id);
  w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
  w.matchMedia = () => ({matches: false, addEventListener() {}});
  w.ResizeObserver = class { observe() {} };
  const run = text => runInContext(text, dom.getInternalVMContext());
  for (const name of scripts) run(read(name));
  doc.dispatchEvent(new w.Event('DOMContentLoaded'));
  const api = run('({ lessons, catalog, dataGroups, groupData, cellText, methodList, learnButton })');
  if (api.lessons.length !== paths.length) throw Error('Missing guideline route');
  const css = doc.querySelector('link[rel=stylesheet]');
  if (path !== '/') doc.head.append(css);
  doc.querySelector('style').textContent = doc.querySelector('style').textContent.replaceAll('url(assets/', 'url(/assets/');
  for (const el of doc.querySelectorAll('[src],link[href]')) {
    const attr = el.hasAttribute('src') ? 'src' : 'href';
    const name = el.getAttribute(attr).split('?')[0];
    if (!name.startsWith('https:')) el.setAttribute(attr, '/' + name + (/\.(js|css)$/.test(name) ? '?v=' + version(name) : ''));
  }
  function link(el, href) {
    const a = doc.createElement('a');
    for (const attr of el.attributes) a.setAttribute(attr.name, attr.value);
    a.href = href;
    a.innerHTML = el.innerHTML;
    el.replaceWith(a);
  }
  link($('about'), '/about/');
  $('live').textContent = '';
  if (path !== '/') {
    $('home').remove();
    doc.querySelector('link[as=image]').remove();
  }
  if (path !== '/datasets/') $('library').remove();
  if (n < 1) {
    $('guide').remove();
    $('method-dialog').remove();
  }
  const setup = doc.querySelector('script:not([src])');
  if (n > 0 || path === '/datasets/') {
    setup.textContent = 'window.guidePaths = ' + json(paths) + ';';
    doc.documentElement.classList.add('static-view');
  } else {
    doc.querySelectorAll('script[defer]').forEach(el => el.remove());
    $('live').remove();
    if (path === '/') {
      setup.textContent = `
        // Preserve links shared before the guide had separate pages.
        function followOldLink() {
          const match = location.hash.match(/^#g([1-9]|1[01])(?:\\/(datasets(?:\\/[a-z0-9_-]+)?|models|examples))?$/);
          if (match) location.replace(${json(paths)}[match[1]] + location.search + (match[2] ? '#' + match[2] : ''));
          else if (location.hash === '#datasets') location.replace('/datasets/' + location.search);
        }
        followOldLink();
        window.addEventListener('hashchange', followOldLink);`;
    } else setup.remove();
  }
  if (n > 0) {
    doc.documentElement.dataset.guideline = n;
    $('guide').querySelector('h1').remove();
    $('heading').outerHTML = `<h1 id="heading">${$('heading').innerHTML}</h1>`;
    $('choose').selectedOptions[0].setAttribute('selected','');
    link($('continue'), paths[n+1] || paths[1]);
    $('overview-link').href = '#overview';
    $('examples-link').href = '#examples';
    $('dataset-link').href = '#datasets';
    const card = alternate || cardIndex?.[n-1];
    const figures = overview(n, $('heading').textContent, card?.example);
    const methods = `<div class="method-heading"><h3 id="overview-methods-title">${n >= 10 ? 'What we compared' : 'Methods compared'}</h3>${api.learnButton()}</div>${api.methodList(n, 'overview')}`;
    $('overview').innerHTML = figures;
    $('overview-methods').innerHTML = methods;
    if (!alternate) offlineOverviews[n] = {figures, methods};
    // Keep an example and the complete results available without client-side scripts.
    $('examples').hidden = false;
    run(`document.getElementById('method-summary').innerHTML = methodSummary(g); comparisonTable(dataGroups(), ${json(card?.example?.id || null)})`);
    // The full chooser is installed only after the comparison handlers are ready.
    doc.querySelectorAll('#example-rows [aria-pressed=false]').forEach(el => el.remove());
    $('example-panel').removeAttribute('role');
    $('example-panel').removeAttribute('aria-labelledby');
    const featured = $('example-rows').firstElementChild;
    featured.disabled = true;
    $('datasets').hidden = false;
    $('datasets').innerHTML = results(api, w.modelResults);
    $('overview-methods').after($('examples'));
    if (cardIndex) {
      if (card.url !== origin + publicPath || !card.alt.startsWith($('heading').textContent))
        throw Error('Guideline changed. Run npm run cards to refresh previews.');
      const data = shareData(card);
      if (card.example) {
        const base = cardIndex[n-1];
        data.alternates = [base, ...base.alternates].filter(c => c !== card).map(shareData);
      }
      const image = origin + data.images[0];
      setup.textContent += '\nwindow.guideCards = ' + json({[n]: data}) + ';';
      for (const tag of doc.querySelectorAll('[property="og:image"], [name="twitter:image"]')) tag.content = image;
      for (const tag of doc.querySelectorAll('[property="og:image:alt"], [name="twitter:image:alt"]')) tag.content = card.alt;
    }
    metadata(doc, path, paper.guidelines[n-1][0] + ' · ' + brand, $('lead').textContent,
      {'@type': 'LearningResource', name: $('heading').textContent, description: $('result').textContent,
       url: origin + path, inLanguage: 'en', isBasedOn: {'@id': articleID}});
    // A distinct URL lets link crawlers see the chosen chart without JavaScript.
    // Keep the main guideline as the sole search canonical and sitemap entry.
    if (alternate) {
      doc.querySelector('[property="og:url"]').content = alternate.url;
      for (const tag of doc.querySelectorAll('[property="og:description"],[name="twitter:description"]'))
        tag.content = alternate.example.description;
    }
    if (!$('detail').textContent.trim() || !$('result').textContent) throw Error('Incomplete ' + path);
  } else if (path === '/about/') {
    aboutPage(doc);
    metadata(doc, path, paper.title, paper.abstract.split('. ')[0] + '.', article);
  } else if (path === '/datasets/') {
    if (doc.querySelectorAll('.library-row:not(.library-head)').length !== 27) throw Error('Missing datasets');
    for (const button of doc.querySelectorAll('.library-head button')) {
      button.disabled = true;
      button.removeAttribute('aria-label');
    }
    metadata(doc, path, '27 human-centered datasets · ' + brand,
      'Browse the datasets used in six experiments on LLM personas, with tasks, modalities, item counts, participant counts and sources.',
      null, Object.values(api.catalog).sort((a,b) => a.name.localeCompare(b.name, 'en')));
  } else {
    // The homepage needs only the sharing icons, not the interactive guide bundle.
    const icons = {};
    for (const name of ['share-2','link','copy','check','download','x','chevron-right'])
      icons[name] = run('icon')(name, name === 'x' ? 20 : 18);
    const images = ['share-guidelines-list.png', 'share-guidelines.png'].map(imageURL);
    const home = {url: origin + '/', images, icons};
    setup.textContent += '\nwindow.guideShare = ' + json(home) + ';';
    metadata(doc, path, doc.title, doc.querySelector('[name=description]').content, null,
      api.lessons.slice(1).map((lesson, i) => ({name: lesson[1], url: origin + paths[i+1]})));
  }
  if (path === '/' || (n > 0 && cardIndex)) {
    const share = doc.createElement('script');
    share.defer = true;
    share.src = '/share.js?v=' + version('share.js');
    doc.body.append(share);
  }
  $('study').remove();
  for (const a of doc.querySelectorAll('a[href^="#"]')) {
    const match = a.hash.match(/^#g(\d+)(?:\/(.+))?$/);
    if (match) a.href = paths[match[1]] + (match[2] ? '#' + match[2] : '');
    if (a.hash === '#home') a.href = '/';
    if (a.id === 'library-link') a.href = '/datasets/';
  }
  write(publicPath.slice(1) + 'index.html', dom.serialize().replace(/[ \t]+$/gm, '') + '\n');
  w.close();
}
routes.forEach(path => render(path));
for (const card of cardIndex?.[2].alternates || []) render(paths[3], card);
// Existing bookmarks and citation links remain usable outside the sitemap.
write('study/index.html', `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<title>About · LLM Persona Guide</title>
<link rel="canonical" href="${aboutURL}">
<script>location.replace('/about/' + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0;url=/about/">
</head><body><a href="/about/">About</a></body></html>
`);
for (const dir of ['about', 'study']) write(dir + '/personas.bib', bib + '\n');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(path => `  <url><loc>${origin + path}</loc></url>`).join('\n')}
</urlset>
`);
if (process.argv.includes('--print-template')) {
  process.stdout.write(template.replace('</body>', () => `<script>window.guideOverviews = ${json(offlineOverviews)};</script></body>`));
}
else console.log('Generated ' + routes.length + ' pages, citation, robots.txt and sitemap.');
