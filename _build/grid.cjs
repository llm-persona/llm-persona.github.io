const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const paper = require('./publication.json');
const root = path.join(__dirname, '..');

module.exports = async function renderGrid(browser, info) {
  const read = (f) => fs.readFileSync(path.join(root, f));
  const font = (name, f, style = 'normal') =>
    `@font-face{font-family:${name};src:url(data:font/woff2;base64,${read(f).toString('base64')});font-weight:100 900;font-style:${style}}`;
  const logo = read('assets/favicon.svg')
    .toString()
    .replace(/<rect[^>]*\/>/, '');
  const cards = paper.guidelines.map(([, link], index) => {
    const n = index + 1;
    const title = new JSDOM(read(link.slice(1) + 'index.html')).window.document.querySelector(
      '#heading',
    ).textContent;
    const { em, caption, chart, topic, alt } = info(n, title, false);
    const titleHTML = title
      .replace(em, `<em>${em}</em>`)
      .replace('text tasks', 'text&nbsp;tasks')
      .replace('LLM-based', 'LLM&#8209;based')
      .replace('need-based', 'need&#8209;based');
    const svg = chart
      .replaceAll('id="', `id="g${n}-`)
      .replaceAll('url(#', `url(#g${n}-`)
      .replace('<svg ', `<svg role="img" aria-label="${alt.slice(title.length + 1)}" `);
    return `<article class="g${n}"><header><b>G${n}</b><span>${topic}</span></header>
   <div class="sentence"><h2>${titleHTML}</h2></div>
   <figure><figcaption>${caption}</figcaption>${svg}</figure></article>`;
  });
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>LLM Persona Guide · 11 guidelines</title>
<style>
${font('Source', 'assets/source-sans-3-normal.woff2')}
${font('Petrona', 'assets/petrona-latin-wght-normal.woff2')}
${font('Petrona', '_build/petrona-italic.woff2', 'italic')}
*{box-sizing:border-box}
body{margin:0;background:#faf9f4;font:500 18px/1.18 Source;color:#1e3030;-webkit-font-smoothing:antialiased}
main{width:1080px;height:1920px;padding:24px 24px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:16px}
article{background:white;border-radius:16px;padding:16px 21px 17px;display:flex;flex-direction:column;min-width:0}
header{display:flex;align-items:center;gap:12px;line-height:1;font-size:18px;font-weight:595;color:#536661;letter-spacing:-.01em}
header b{font-size:22px;font-weight:735;color:#176566;letter-spacing:-.03em}
header span{border-left:1.6px solid #bdcec8;padding-left:12px}
h1,h2,figure,p{margin:0}
.sentence{flex:1;display:flex;align-items:center;min-height:0}
h1,h2{font:500 29px/1.078 Petrona;letter-spacing:-.035em;text-wrap:balance}
em{color:#176566}
figure{flex:none}
figcaption{color:#455c57;letter-spacing:-.015em;font-size:17.5px;font-weight:635;margin-bottom:9px;line-height:1.11;text-wrap:balance}
.chart{width:100%;display:block;overflow:visible}
.chart text[font-size="30"], .chart text[font-size="31"], .chart text[font-size="32"], .chart text[font-size="33"], .chart text[font-size="34"]{font-size:36px}
.g1 .chart text[font-size="30"]{font-size:33px;transform:translateX(-10px)}
.g3 .chart text[font-size="34"]{font-size:38px}
.g7 .chart text[font-size="32"]{font-size:34px}
.g7 .chart text[font-size="33"]{font-size:35px}
.cover{justify-content:center;align-items:center;text-align:center;padding:19px;background:transparent}
.cover svg{display:block;width:74px;height:74px;margin-bottom:10px}
h1{font-size:44px;letter-spacing:-.05em;line-height:1}
.cover p{font-size:20px;line-height:1.16;font-weight:500;max-width:435px;text-wrap:balance;margin:15px 0 16px;letter-spacing:-.012em}
.cover a{color:#176566;font-weight:655;text-decoration:none;font-size:19px}
</style>
<main><article class="cover">${logo}<h1>LLM <em>Persona</em> Guide</h1><p>${paper.title.replace(' in Automated', '<br>in Automated').replace(' Lessons', '<br>Lessons')}</p><a href="https://llm-persona.github.io/">llm-persona.github.io</a></article>
${cards.join('')}</main></html>`;
  const p = await browser.newPage({
    viewport: { width: 1080, height: 1920 },
    deviceScaleFactor: 2,
  });
  await p.setContent(html);
  const report = await p.evaluate(async () => {
    await document.fonts.ready;
    const box = (el) => el.getBoundingClientRect();
    const problems = [],
      headers = [];
    for (const el of document.querySelectorAll('.sentence')) {
      const h = el.querySelector('h2');
      let size = parseFloat(getComputedStyle(h).fontSize);
      while (box(h).height > box(el).height - 22 && size > 20)
        h.style.fontSize = (size -= 0.25) + 'px';
      headers.push([size, Math.round(box(el).height - box(h).height)]);
    }
    for (const panel of document.querySelectorAll('article')) {
      const b = box(panel);
      const labels = Array.from(panel.querySelectorAll('text')).map(box);
      labels.forEach((v, i) => {
        for (const r of labels.slice(0, i)) {
          if (
            Math.min(r.right, v.right) - Math.max(r.left, v.left) > 1 &&
            Math.min(r.bottom, v.bottom) - Math.max(r.top, v.top) > 3
          )
            problems.push([panel.className, 'text overlap', i]);
        }
      });
      for (const node of panel.querySelectorAll('text,h2,figcaption,h1,p,a')) {
        const r = box(node);
        if (
          r.left < b.left + 9 ||
          r.right > b.right - 9 ||
          r.bottom > b.bottom - 9 ||
          r.top < b.top + 9
        )
          problems.push([panel.className, node.textContent]);
      }
    }
    return {
      headers,
      problems,
      width: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
    };
  });

  assert.deepEqual(report.problems, []);
  assert.equal(report.width, 1080);
  assert.equal(report.height, 1920);
  await p.screenshot({ path: path.join(root, 'assets/share-guidelines.png'), scale: 'device' });
  await p.close();
};
