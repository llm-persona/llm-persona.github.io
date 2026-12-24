// The title always comes from the guide. Source references identify the particular
// contrast selected for the figure; we never pool unrelated tasks or experiments.
const { readFileSync, writeFileSync, mkdirSync } = require('node:fs');
const { join, resolve } = require('node:path');
const root = join(__dirname, '..');
const read = (file) => readFileSync(join(root, file));
const paper = require('./publication.json');
const study = JSON.parse(
  read('data.js')
    .toString()
    .replace(/^const study = /, '')
    .replace(/;\s*$/, ''),
);
const ink = '#1e3030',
  teal = '#176566',
  orange = '#a45921',
  slate = '#536661',
  ivory = '#faf9f4',
  pale = '#d7e1dc';
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const circle = (x, y, r, fill, attrs = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attrs}/>`;
const line = (x, y, xx, yy, color, width = 2, attrs = '') =>
  `<line x1="${x}" y1="${y}" x2="${xx}" y2="${yy}" stroke="${color}" stroke-width="${width}" ${attrs}/>`;
const text = (x, y, value, size = 34, fill = ink, weight = 550, anchor = 'start') =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}" letter-spacing="${-size * 0.018}">${value}</text>`;
const field = (type, index, mark) => mark.replace('<text ', `<text data-${type}="${index}" `);
const plot = (content, story) =>
  `<svg class="chart" viewBox="0 0 ${story ? '920 490' : '1080 210'}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
const dotted = (x, y, cols, rows, dx, dy, r, color) =>
  seq(cols, (i) => seq(rows, (j) => circle(x + dx * i, y + dy * j, r, color)));
// E1 treats each dataset equally. Index 0 is the true positive rate in percent.
const judgments = Object.values(study.judgments);
const detection = ['neutral', 'be_the_user', 'needs_only'].map((method) =>
  Math.round(judgments.reduce((sum, row) => sum + row[method][0], 0) / judgments.length),
);
function matrix() {
  // 100 positions in every group. Fill from the bottom up, like the guide mark.
  return seq(3, (i) => {
    const v = detection[i],
      x = i * 370 + 6,
      tone = i ? teal : slate;
    return (
      seq(100, (j) =>
        circle(x + 15 * (j % 10), 176 - 15 * Math.floor(j / 10), 5.95, j < v ? tone : pale),
      ) +
      text(x + 164, 104, v + '%', 71, tone, 680) +
      text(x + 165, 165, ['Neutral', 'Persona', 'Relevant need'][i], 30)
    );
  });
}
function changes(rows) {
  // Equal lengths always mean equal relative changes on the same card.
  const scale = 7.65,
    x = 683;
  return (
    dotted(x - 16 * 8, 31, 17, 10, 16, 16, 2.4, pale) +
    line(x, 11, x, 195, '#8ba29c', 2, 'stroke-dasharray="6 6"') +
    rows
      .map(([label, change], i) => {
        const y = 59 + i * 94,
          end = x + change * scale,
          color = i ? orange : teal;
        return (
          text(0, y + 12, label, 39, ink, 580) +
          line(x, y, end, y, color, 12) +
          circle(end, y, 17, color) +
          circle(end, y, 6, ivory) +
          text(
            end + (change > 0 ? 32 : -32),
            y + 18,
            (change > 0 ? '+' : '−') + Math.abs(change) + '%',
            55,
            color,
            690,
            change > 0 ? 'start' : 'end',
          )
        );
      })
      .join('')
  );
}
function bars(rows, max, start, end) {
  return rows
    .map(([name, value, color], i) => {
      const y = 58 + i * 94,
        n = Math.round((end - start) / 14),
        spacing = (end - start) / n;
      // The clipping plane falls in data coordinates. Totals are labeled directly.
      const marks = dotted(start + spacing / 2, y - 13, n, 3, spacing, 13, 5.25, color);
      const label = Array.isArray(name)
        ? text(0, y - 10, name[0], 34, color, 665) +
          field('label', i, text(0, y + 37, name[1], 31, ink, 540))
        : text(0, y + 12, name, 36, ink, 555);
      return (
        label +
        `<clipPath id="bar${i}"><rect data-scale="${(end - start) / max}" x="${start}" y="${y - 22}" width="${((end - start) * value) / max}" height="44"/></clipPath><g clip-path="url(#bar${i})">${marks}</g>` +
        field('rate', i, text(1076, y + 18, value + '%', 54, color, 680, 'end'))
      );
    })
    .join('');
}
function history(values, unit) {
  // Equally spaced categories, zero-based vertical coordinates within a card.
  const x = (i) => [100, 390, 680, 970][i],
    y = (v) => 154 - (102 * v) / Math.max(...values);
  const pts = values.map((v, i) => [x(i), y(v)]);
  const path = 'M' + pts.map((p) => p.join(',')).join(' L');
  return (
    `<defs><clipPath id="under"><path d="${path} L970,154 L100,154Z"/></clipPath></defs>
    <g clip-path="url(#under)">${dotted(100, 57, 59, 7, 15, 15, 3.8, '#b5d4cb')}</g>` +
    line(60, 154, 1010, 154, '#a2bab4') +
    `<path d="${path}" fill="none" stroke="${teal}" stroke-width="6" stroke-linejoin="round"/>` +
    pts
      .map(
        ([cx, cy], i) =>
          circle(cx, cy, 11, ivory, `stroke="${i ? teal : slate}" stroke-width="6"`) +
          text(cx, cy - 21, values[i].toFixed(1) + unit, 41, i ? teal : slate, 680, 'middle') +
          text(
            cx,
            199,
            ['Neutral', '1 past rating', '5 past ratings', '12 past ratings'][i],
            32,
            ink,
            550,
            'middle',
          ),
      )
      .join('')
  );
}
function explanations() {
  // Two prompts use the same five observations. Lines denote generated rationales.
  const pairs = (withText) =>
    seq(5, (i) => {
      const x = 18 + 63 * i;
      return (
        circle(x, 59, 17, teal) +
        (withText
          ? seq(3, (j) =>
              line(
                x - 16,
                95 + 11 * j,
                x + (j === 2 ? 5 : 16),
                95 + 11 * j,
                orange,
                5,
                'stroke-linecap="round"',
              ),
            )
          : '')
      );
    });
  return (
    `<g transform="translate(0 -12)">${pairs(false)}</g>` +
    text(140, 150, '5 past ratings', 34, ink, 580, 'middle') +
    text(334, 74, 'vs.', 33, slate, 530, 'middle') +
    `<g transform="translate(399 -12)">${pairs(true)}</g>` +
    text(541, 150, 'Same 5 ratings', 33, ink, 580, 'middle') +
    text(541, 194, '+ LLM explanations', 32, orange, 610, 'middle') +
    line(748, 16, 748, 195, '#b2c7c1') +
    text(800, 57, 'No significant', 39, teal, 690) +
    text(800, 110, 'gain in rating or', 37, ink, 540) +
    text(800, 162, 'ranking accuracy', 37, ink, 540)
  );
}
function panel(story) {
  return ['Text', 'Images']
    .map((name, i) => {
      const v = [1.36, 1.21][i],
        y = story ? 172 + i * 254 : 55 + i * 95;
      return (
        (story ? text(0, y - 93, name, 56) : text(0, y + 13, name, 38)) +
        seq(10, (j) => {
          const x = story ? 46 + 92 * j : 195 + 68 * j;
          const r = story ? 36 : 25;
          const base = circle(x, y, r, pale);
          if (j > 1) return base;
          if (!j) return circle(x, y, r, teal);
          // The fractional dot is a circular sector, so the colored area encodes the fraction.
          const a = 2 * Math.PI * (v - 1);
          return (
            base +
            `<path fill="${teal}" d="M${x} ${y} v-${r} A${r} ${r} 0 0 1 ${x + r * Math.sin(a)} ${y - r * Math.cos(a)}Z"/>`
          );
        }) +
        text(
          story ? 916 : 1075,
          story ? y - 93 : y + 21,
          v.toFixed(2),
          story ? 82 : 66,
          teal,
          675,
          'end',
        )
      );
    })
    .join('');
}
function ranks(rows) {
  const center = 614,
    scale = 257;
  const header = ['Opposite', 'Uncorrelated', 'Identical']
    .map((label, i) => text(center + (i - 1) * scale, 30, label, 30, slate, 550, 'middle'))
    .join('');
  return (
    header +
    line(center, 46, center, 204, '#92a9a4', 2, 'stroke-dasharray="5 6"') +
    rows
      .map(([label, v], i) => {
        const y = 88 + i * 83,
          x = center + v * scale,
          color = i ? orange : teal;
        return (
          text(0, y + 12, label, 38, ink, 560) +
          line(center - scale, y, center + scale, y, '#b4c6bf', 4) +
          seq(21, (j) => circle(center - scale + (j * scale) / 10, y, 4.5, '#91aaa3')) +
          line(center, y, x, y, color, 10) +
          circle(x, y, 16, color) +
          circle(x, y, 5, ivory) +
          text(1074, y + 17, v.toFixed(2).replace('-', '−'), 53, color, 680, 'end')
        );
      })
      .join('')
  );
}
// The story format reserves space at both ends for platform controls. Its charts
// use the same inputs as the link previews, with room for larger labels.
function storyRows(rows, draw) {
  return rows.map((row, i) => `<g transform="translate(0 ${i * 254})">${draw(row, i)}</g>`).join('');
}
function storyMatrix() {
  return seq(3, (i) => {
    const x = 26 + 310 * i,
      color = i ? teal : slate;
    return (
      seq(100, (j) =>
        circle(x + (j % 10) * 25, 266 - 25 * Math.floor(j / 10), 10, j < detection[i] ? color : pale),
      ) +
      text(x + 112, 382, detection[i] + '%', 91, color, 680, 'middle') +
      text(x + 112, 467, ['Neutral', 'Persona', 'Relevant need'][i], 44, ink, 550, 'middle')
    );
  });
}
function storyChanges(rows) {
  return storyRows(rows, ([label, value], i) => {
    const color = i ? orange : teal,
      end = 460 + value * 14;
    return (
      text(0, 80, label, 58) +
      text(915, 80, (value < 0 ? '−' : '+') + Math.abs(value) + '%', 82, color, 680, 'end') +
      dotted(10, 136, 51, 5, 18, 18, 4, pale) +
      line(460, 110, 460, 234, '#94afa8', 3, 'stroke-dasharray="7 7"') +
      line(460, 172, end, 172, color, 15) +
      circle(end, 172, 24, color) +
      circle(end, 172, 8, ivory)
    );
  });
}
function storyBars(rows, max) {
  return storyRows(rows, ([name, value, color], i) => {
    const label = Array.isArray(name)
      ? text(0, 49, name[0], 51, color, 660) + field('label', i, text(0, 119, name[1], 45))
      : text(0, 90, name, 56);
    return (
      label +
      field('rate', i, text(916, 91, value + '%', 78, color, 680, 'end')) +
      `<clipPath id="row${i}"><rect data-scale="${920 / max}" y="136" width="${(920 * value) / max}" height="95"/></clipPath>` +
      `<g clip-path="url(#row${i})">${dotted(10, 153, 46, 4, 20, 20, 8, color)}</g>`
    );
  });
}
function storyHistory(values, unit) {
  const x = (i) => 94 + i * 244;
  const points = values.map((v, i) => [x(i), 324 - (204 * v) / Math.max(...values)]);
  const path = 'M' + points.map((p) => p.join(',')).join(' L');
  return (
    `<clipPath id="under"><path d="${path} L826,324 L94,324Z"/></clipPath>` +
    `<g clip-path="url(#under)">${dotted(94, 125, 42, 11, 18, 18, 5, '#b5d4cb')}</g>` +
    line(16, 324, 904, 324, '#a2bab4', 3) +
    `<path d="${path}" fill="none" stroke="${teal}" stroke-width="8" stroke-linejoin="round"/>` +
    points
      .map(
        ([cx, cy], i) =>
          circle(cx, cy, 15, ivory, `stroke="${i ? teal : slate}" stroke-width="8"`) +
          text(cx, cy - 39, values[i].toFixed(1) + unit, 62, i ? teal : slate, 680, 'middle') +
          text(cx, 393, ['Neutral', '1 past', '5 past', '12 past'][i], 48, ink, 560, 'middle') +
          (i ? text(cx, 465, i === 1 ? 'rating' : 'ratings', 48, ink, 560, 'middle') : ''),
      )
      .join('')
  );
}
function storyExplanations() {
  const pairs = (x) => seq(5, (i) => circle(x + i * 76, 62, 24, teal));
  return (
    pairs(46) +
    pairs(562) +
    seq(5, (i) =>
      seq(3, (j) =>
        line(540 + i * 76, 112 + j * 15, (j === 2 ? 570 : 584) + i * 76, 112 + j * 15, orange, 7),
      ),
    ) +
    text(460, 76, 'vs.', 48, slate, 550, 'middle') +
    text(198, 202, '5 past ratings', 47, ink, 590, 'middle') +
    text(714, 202, 'Same 5 ratings', 47, ink, 590, 'middle') +
    text(714, 268, '+ LLM explanations', 43, orange, 610, 'middle') +
    line(0, 311, 920, 311, '#b2c7c1') +
    text(460, 381, 'No significant gain in rating', 56, teal, 650, 'middle') +
    text(460, 460, 'or ranking accuracy', 56, teal, 650, 'middle')
  );
}
function storyRanks(rows) {
  return storyRows(rows, ([label, v], i) => {
    const x = 460 + 424 * v,
      color = i ? orange : teal;
    return (
      text(0, 72, label, 55) +
      text(916, 72, v.toFixed(2).replace('-', '−'), 76, color, 680, 'end') +
      line(36, 140, 884, 140, '#b4c6bf', 5) +
      seq(21, (j) => circle(36 + j * 42.4, 140, 7, '#91aaa3')) +
      line(460, 104, 460, 176, '#92a9a4', 3, 'stroke-dasharray="5 6"') +
      line(460, 140, x, 140, color, 14) +
      circle(x, 140, 21, color) +
      circle(x, 140, 7, ivory) +
      (i
        ? text(0, 218, 'Opposite', 43, slate) +
          text(460, 218, 'Uncorrelated', 43, slate, 550, 'middle') +
          text(920, 218, 'Identical', 43, slate, 550, 'end')
        : '')
    );
  });
}
const needs = require('./needs.cjs')(study);
function needComparison(example) {
  return [
    'irrelevant needs',
    example.caption,
    (story) =>
      (story ? storyBars : bars)(
        example.labels.map((label, i) => [
          [i ? 'Irrelevant need' : 'Relevant need', label],
          example.values[i],
          i ? orange : teal,
        ]),
        100,
        420,
        890,
      ),
    example.description,
  ];
}
// One comparison per card. Headlines and visible copy stay in the guide's vocabulary.
const cards = [
  null,
  // E1 detection on user-dependent tasks. G2 covers false alarms.
  [
    'personas or relevant needs',
    'What share of problems flagged by humans did the LLM catch?',
    (story) => (story ? storyMatrix() : matrix()),
    `Of the problems flagged by humans, the LLM detected ${detection[0]}% with neutral prompts, ${detection[1]}% with a persona and ${detection[2]}% with a relevant need.`,
  ],
  [
    'false positives',
    'Persona prompts vs. neutral prompts',
    (story) =>
      (story ? storyChanges : changes)([
        ['Miss rate', -28],
        ['False alarm rate', 18.6],
      ]),
    'Compared with neutral prompts, persona prompts lowered the miss rate by 28% and raised the false alarm rate by 18.6%.',
  ],
  needComparison(needs[0]),
  // E3, tables/history-conditional.tex. Multiply normalized MAE by 100 for display.
  [
    'past ratings',
    'Image rating error with calibration (0–100)',
    (story) => (story ? storyHistory : history)([32.1, 23.6, 22.2, 21.8], ''),
    'On a 100-point scale, image rating error fell from 32.1 for neutral prompting to 23.6, 22.2 and 21.8 after calibration with 1, 5 and 12 past ratings.',
  ],
  // Relative changes, rounded to whole percents. PRE is 20.4% → 24.5%, +4.1 percentage points.
  [
    'increased ranking error',
    'Text tasks with 12 examples vs. neutral prompting',
    (story) =>
      (story ? storyChanges : changes)([
        ['Rating error', -22],
        ['Ranking error', Math.round(100 * (24.5 / 20.4 - 1))],
      ]),
    'On text tasks, 12 examples lowered rating error by about 22% and raised ranking error by about 20% relative to neutral prompting.',
  ],
  [
    'ranking preferences',
    'Pairwise ranking error on images with calibration',
    (story) => (story ? storyHistory : history)([42.4, 42.4, 42.4, 42.4], '%'),
    'On image tasks, pairwise ranking error was 42.4% for neutral prompting and remained 42.4% with calibration using 1, 5 or 12 past ratings.',
  ],
  // E4, tables/pbj.tex, both modalities.
  [
    'inferring rationales',
    'Predicting new ratings on text and image tasks',
    (story) => (story ? storyExplanations() : explanations()),
    'Adding LLM explanations to the same five past ratings gave no significant gain in rating or ranking accuracy on text or image tasks.',
  ],
  // E5, tables/e5-pairwise.tex and section on panel member differences.
  [
    'observed human ratings',
    'Reduction in distribution error vs. direct prompting',
    (story) =>
      (story ? storyBars : bars)(
        [
          ['Text tasks', 23.8, teal],
          ['Image tasks', 41.4, teal],
        ],
        50,
        225,
        894,
      ),
    'Compared with direct prompting, calibration lowered distribution error by 23.8% on text tasks and 41.4% on image tasks.',
  ],
  [
    'independent participants',
    'Effective panel size with 10 personas',
    panel,
    'A ten-member panel had the precision of approximately 1.36 independent predictions on text tasks and 1.21 on image tasks.',
  ],
  // E6, tables/variation.tex, population-level Spearman rank correlations.
  [
    'disagreement',
    'Rank correlation with humans on image tasks',
    (story) =>
      (story ? storyRanks : ranks)([
        ['Mean rating', 0.463],
        ['Disagreement', -0.031],
      ]),
    'For image tasks, model–human rank correlation was 0.46 for mean ratings and −0.03 for disagreement.',
  ],
  [
    'text items',
    'Rank correlation with mean human ratings',
    (story) =>
      (story ? storyRanks : ranks)([
        ['Image tasks', 0.463],
        ['Text tasks', 0.048],
      ]),
    'Model rankings correlated with mean human ratings at 0.46 on image tasks and only 0.05 on text tasks.',
  ],
];
function info(n, title, story, example) {
  const [em, caption, plotter, alt] = example ? needComparison(example) : cards[n];
  if (!title.includes(em)) throw Error('Check emphasized phrase for G' + n);
  const suffix = example && example.id !== needs[0].id ? '-' + example.id : '';
  const file = 'share-g' + String(n).padStart(2, '0') + suffix + '.png';
  return {
    file,
    em,
    caption,
    chart: plot(plotter(story), story),
    title,
    alt: title + ' ' + alt,
    topic: n < 4 ? 'Judgments' : n < 8 ? 'Personal history' : 'Population distributions',
  };
}

async function render() {
  const { chromium } = require('playwright-core');
  const { JSDOM } = require('jsdom');
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      (process.platform === 'darwin'
        ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
        : undefined),
    headless: true,
  });
  const dir = process.env.CARD_EXPORT_DIR && resolve(process.env.CARD_EXPORT_DIR);
  const variants = [
    ['wide', 1200, 630],
    ['square', 1080, 1080],
    ['9x16', 1080, 1920],
  ];
  const font = (file) => 'data:font/woff2;base64,' + read(file).toString('base64');
  const css = `
  @font-face {font-family:Source;src:url(${font('assets/source-sans-3-normal.woff2')});font-weight:200 900}
  @font-face {font-family:Petrona;src:url(${font('assets/petrona-latin-wght-normal.woff2')});font-weight:100 900}
  @font-face {font-family:Petrona;src:url(${font('_build/petrona-italic.woff2')});font-weight:100 900;font-style:italic}
  *{box-sizing:border-box}
  body{margin:0;color:${ink};font:550 32px/1.2 Source;background:${ivory};-webkit-font-smoothing:antialiased}
  main{padding:42px 64px 36px;height:100vh;display:flex;flex-direction:column}
  header,header div,h2{display:flex;align-items:center}
  header{justify-content:space-between}
  header div:first-child{font-size:35px;font-weight:730;letter-spacing:-.043em;gap:14px}
  header svg{width:53px;height:53px;margin-left:-4px}
  header div+div{gap:20px;letter-spacing:-.012em;font-size:30px;font-weight:550;color:${slate}}
  header b{font-weight:690;font-size:34px;letter-spacing:-.025em;color:${teal};border-left:2px solid #b7c8c0;padding-left:20px;line-height:1}
  article{display:flex;flex:1;align-items:center;min-height:0}
  h1{width:100%;margin:0;font:500 62px/1.085 Petrona;letter-spacing:-.037em;text-wrap:balance}
  em{color:${teal}}
  h2{font:620 33px/1.16 Source;letter-spacing:-.013em;gap:24px;color:${slate};margin:0 0 16px}
  h2:after{content:'';flex:1;height:2px;background:#c6d6cf}
  .chart{display:block;width:100%;overflow:visible}
  .story{padding:184px 80px 214px}
  .story header div:first-child{font-size:42px}
  .story header svg{width:66px;height:66px}
  .story header div+div{font-size:33px}
  .story header b{font-size:39px}
  .story h1{font-size:88px;line-height:1.085}
  .story h2{border-top:3px solid #c6d6cf;padding-top:45px;margin-bottom:44px;font-size:52px;text-wrap:balance}
  .story h2:after{display:none}
  .story footer{margin-top:83px;font:580 43px/1.1 Source;letter-spacing:.005em;color:${teal}}
  .square{padding:65px 66px 63px}
  .square header div:first-child{font-size:39px}
  .square header svg{width:64px;height:64px}
  .square h1{font-size:77px;line-height:1.09}
  .square h2{font-size:38px;margin-bottom:32px;text-wrap:balance}
  .square h2:after{min-width:30px}
  .square footer{margin-top:62px;font:580 31px/1.16 Source;letter-spacing:.005em;color:${teal}}
  `;
  try {
    const manifest = [];
    const jobs = paper.guidelines.map(([, url], i) => ({
      n: i + 1,
      url,
      example: i === 2 ? needs[0] : null,
    }));
    for (const example of needs.slice(1)) {
      jobs.push({ n: 3, url: jobs[2].url + example.id + '/', example });
    }
    const logo = read('assets/favicon.svg').toString();
    for (const [variant, width, height] of variants) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
      if (dir) mkdirSync(join(dir, variant), { recursive: true });
      for (const [i, { n, url, example }] of jobs.entries()) {
        const doc = new JSDOM(read(paper.guidelines[n - 1][1].slice(1) + 'index.html')).window.document;
        const card = info(n, doc.querySelector('#heading').textContent, variant === '9x16', example);
        const title = card.title
          .replace(card.em, `<em>${card.em}</em>`)
          .replace('text tasks', 'text&nbsp;tasks')
          .replace('LLM-based', 'LLM&#8209;based');
        const html = `<!doctype html><meta charset="utf-8"><style>${css}</style><main class="${variant === '9x16' ? 'story' : variant}">
          <header><div>${logo}LLM Persona Guide</div><div>${card.topic}<b>G${n}</b></div></header>
          <article><h1>${title}</h1></article><section><h2>${card.caption}</h2>${card.chart}</section>
          ${variant !== 'wide' ? '<footer>llm-persona.github.io</footer>' : ''}
        </main>`;
        await page.setContent(html);
        const result = await page.evaluate(async (variant) => {
          await document.fonts.ready;
          const h = document.querySelector('h1'),
            a = document.querySelector('article');
          let size = parseFloat(getComputedStyle(h).fontSize);
          const safe = variant === '9x16' ? 148 : variant === 'square' ? 110 : 68;
          while (h.offsetHeight > a.offsetHeight - safe && size > 40) h.style.fontSize = --size + 'px';
          const box = (el) => el.getBoundingClientRect();
          const t = [...document.querySelectorAll('svg text')].map(box);
          const conflicts = [];
          for (let i = 0; i < t.length; i++) {
            if (t[i].x < 40 || t[i].right > innerWidth - 38 || t[i].bottom > innerHeight - 18)
              conflicts.push('edge ' + i);
            for (let j = 0; j < i; j++)
              if (
                Math.min(t[i].right, t[j].right) - Math.max(t[i].left, t[j].left) > 1 &&
                Math.min(t[i].bottom, t[j].bottom) - Math.max(t[i].top, t[j].top) > 5
              )
                conflicts.push([i, j]);
          }
          if (
            [...document.fonts].some((f) => f.status !== 'loaded') ||
            document.body.scrollWidth > innerWidth
          )
            throw Error('Missing font or viewport overflow');
          return [size, Math.round(a.offsetHeight - h.offsetHeight), conflicts];
        }, variant);
        if (result[0] < 44 || result[1] < 40 || result[2].length)
          throw Error('Review card layout ' + variant + ' ' + card.file + ' ' + JSON.stringify(result));
        console.log('Rendered ' + variant + ' ' + card.file);
        const img = await page.screenshot({ type: 'png' });
        const name = variant === 'wide' ? card.file : card.file.replace('.png', '-' + variant + '.png');
        writeFileSync(join(root, 'assets', name), img);
        if (variant === 'wide') {
          manifest.push({
            number: n,
            ...(example ? { example } : {}),
            alt: card.alt,
            url: 'https://llm-persona.github.io' + url,
            file: card.file,
          });
        } else manifest[i][variant] = name;
        if (dir && i < paper.guidelines.length) writeFileSync(join(dir, variant, card.file), img);
      }
      await page.close();
    }
    await require('./grid.cjs')(browser, info);
    manifest[2].alternates = manifest.splice(paper.guidelines.length);
    writeFileSync(join(__dirname, 'card-index.json'), JSON.stringify(manifest, null, 2) + '\n');
    if (dir) {
      writeFileSync(
        join(dir, 'alt-text.txt'),
        manifest.map((m) => `G${m.number}    ${m.url}\n${m.alt}`).join('\n\n') + '\n',
      );
      const page = await browser.newPage();
      for (const [type, width, height] of variants) {
        const cover = read(type === 'square' ? 'assets/share-square.png' : 'assets/share.png').toString(
          'base64',
        );
        const cardsHTML =
          `<img src="data:image/png;base64,${cover}">` +
          manifest
            .map(
              (m) =>
                `<img src="data:image/png;base64,${readFileSync(join(dir, type, m.file)).toString('base64')}">`,
            )
            .join('');
        await page.setViewportSize({ width: 1300, height: 500 });
        await page.setContent(
          `<style>body{display:grid;grid-template-columns:repeat(3,1fr);margin:18px;gap:14px;background:#c7d3ce}img{width:100%;display:block;aspect-ratio:${width}/${height};object-fit:contain;background:${ivory}}</style>${cardsHTML}`,
        );
        await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode())));
        await page.screenshot({ path: join(dir, type + '-preview.png'), fullPage: true });
      }
    }
  } finally {
    await browser.close();
  }
}
if (require.main === module)
  render().catch((e) => {
    console.error(e);
    process.exitCode = 1;
  });

module.exports = { info, study };
