// The lead chart shares its SVG and its alt text with the PNG renderer.
// Supplementary figures use the same dataset averaging and units as the paper.
const { info, study } = require('./cards.cjs');

const average = (rows, get) => rows.reduce((sum, row) => sum + get(row), 0) / rows.length;
const percentage = (n) => n.toFixed(1) + '%';
const points = (n) => n.toFixed(1);
const score = (n) => n.toFixed(3);
const rho = (n) => n.toFixed(2);
const levels = ['Neutral', 'Persona', 'Relevant need'];
const steps = ['Neutral', 'Population only', '12 past ratings'];
const predictions = ['Neutral', 'Calibrated', 'Few-shot'];
const modalities = ['Image tasks', 'Text tasks'];

// Each row retains its name and value as accessible text. All bars start at zero.
// Correlations have a separate, symmetric axis with the same midpoint as the lead chart.
function metric(title, context, labels, values, max, format = percentage, colors = []) {
  const ranks = format === rho;
  if (labels.length !== values.length || values.some((v) => !Number.isFinite(v) || v < 0 || v > max))
    throw Error('Check overview data for ' + title);
  const rows = labels
    .map((label, i) => {
      const width = (values[i] / max) * (ranks ? 50 : 100);
      return `<li><span>${label}</span>
      <span aria-hidden="true" class="metric-track ${colors[i] || 'teal'}"><i style="width:${width.toFixed(3)}%"></i></span>
      <strong>${format(values[i])}</strong></li>`;
    })
    .join('');
  return `<figure class="metric${ranks ? ' rank-metric' : ''}">
    <figcaption>${title}<span>${context}</span></figcaption><ul>${rows}</ul>
  </figure>`;
}

function supporting(n) {
  // E1 and E2 give each dataset equal weight. E1 columns are detection, false positives and error.
  if (n <= 3) {
    const keys =
      n === 3 ? ['neutral', 'needs_only', 'irrelevant_need'] : ['neutral', 'be_the_user', 'needs_only'];
    const names = n === 3 ? ['Neutral', 'Relevant need', 'Irrelevant need'] : levels;
    const rates = (i) => keys.map((k) => average(Object.values(study.judgments), (d) => d[k][i]));
    const other = keys.map((k) => average(Object.values(study.independent), (d) => d[k]));
    const positive = ['base', 'orange', 'orange'];
    const negative = ['base', 'teal', 'teal'];
    if (n === 3) {
      const colors = ['base', 'teal', 'orange'];
      return [
        metric('Overall error rate', 'User-dependent tasks', names, rates(2), 100, percentage, colors),
        metric('Overall error rate', 'User-independent tasks', names, other, 100, percentage, colors),
      ];
    }
    const falseAlarms = metric(
      'False alarm rate',
      'Among items humans did not flag',
      names,
      rates(1),
      50,
      percentage,
      positive,
    );
    if (n === 1)
      return [
        metric(
          'Overall error rate',
          'Across user-dependent tasks',
          names,
          rates(2),
          50,
          percentage,
          negative,
        ),
        falseAlarms,
      ];
    return [
      metric(
        'Miss rate',
        'Among problems flagged by humans',
        names,
        rates(0).map((v) => 100 - v),
        50,
        percentage,
        negative,
      ),
      falseAlarms,
    ];
  }
  // E3, history-conditional.tex and rev-e3-baselines.tex. Rating error is nMAE × 100.
  if (n === 4)
    return [
      metric('Rating error on text', 'Points on a 0–100 scale', steps, [22.2, 20.7, 18.3], 35, points, [
        'base',
        'muted',
      ]),
      metric(
        'Rating error on images',
        'Points on a 0–100 scale',
        steps,
        [32.1, 24.5, 21.8],
        35,
        points,
        ['base', 'muted'],
      ),
    ];
  if (n === 5)
    return [
      metric(
        'Rating error on text',
        '12 examples, on a 0–100 scale',
        ['Neutral', 'Non-LLM baseline', 'Few-shot'],
        [22.2, 19.9, 17.3],
        30,
        points,
        ['base', 'muted'],
      ),
      metric(
        'Ranking error on text',
        'Few-shot prompting by history length',
        ['Neutral', '1 example', '5 examples', '12 examples'],
        [20.4, 25.7, 26.6, 24.5],
        30,
        percentage,
        ['base', 'orange', 'orange', 'orange'],
      ),
    ];
  if (n === 6)
    return [
      metric(
        'Ranking error on text',
        '12 past ratings vs. neutral',
        predictions,
        [20.4, 21.0, 24.5],
        50,
        percentage,
        ['base', 'teal', 'orange'],
      ),
      metric(
        'Ranking error on images',
        '12 past ratings vs. neutral',
        predictions,
        [42.4, 42.4, 43.1],
        50,
        percentage,
        ['base', 'teal', 'orange'],
      ),
    ];
  // E4, pbj.tex. Both conditions use the same five ratings.
  if (n === 7) {
    const names = [
      'Text · Ratings only',
      'Text · With reasons',
      'Image · Ratings only',
      'Image · With reasons',
    ];
    const colors = ['base', 'teal', 'base', 'teal'];
    return [
      metric(
        'Rating error',
        'Points on a 0–100 scale',
        names,
        [15.6, 16.7, 23.2, 23.4],
        25,
        points,
        colors,
      ),
      metric(
        'Ranking error',
        'Item pairs ranked incorrectly',
        names,
        [28.0, 29.9, 50.2, 50.5],
        55,
        percentage,
        colors,
      ),
    ];
  }
  // E5, dataset-level ranked probability scores in the results tab.
  if (n <= 9)
    return ['Text', 'Image'].map((mode) => {
      const rows = Object.entries(study.forecasts).filter(([id]) => study.datasets[id].mode === mode);
      const values = (n === 8 ? [0, 2, 1] : [0, 3, 4]).map((i) =>
        average(rows, ([, d]) => d.overall[i]),
      );
      return metric(
        'Distribution error on ' + (mode === 'Text' ? 'text' : 'images'),
        'Ranked probability score · Lower is better',
        n === 8
          ? ['Direct', 'Direct with profiles', 'Calibrated']
          : ['Direct', 'Ranges', 'Single ratings'],
        values,
        n === 8 ? 0.15 : 0.22,
        score,
        n === 8 ? ['base', 'muted', 'teal'] : ['base', 'muted', 'orange'],
      );
    });
  // E6, variation.tex. Spearman correlations are rounded only for display.
  const between = metric(
    'Differences between groups',
    'Rank correlation with human rating gaps',
    modalities,
    [0.133, 0.068],
    1,
    rho,
    ['teal', 'orange'],
  );
  if (n === 10)
    return [
      metric(
        'Text tasks',
        'Rank correlation with human ratings',
        ['Mean rating', 'Disagreement'],
        [0.048, 0.168],
        1,
        rho,
        ['teal', 'orange'],
      ),
      between,
    ];
  return [
    metric(
      'Ratings within groups',
      'Rank correlation with human means',
      modalities,
      [0.583, 0.087],
      1,
      rho,
      ['teal', 'orange'],
    ),
    between,
  ];
}

module.exports = function overview(n, title, example) {
  const main = info(n, title, false, example);
  // Both responsive variants live in one document, so their clip paths need distinct IDs.
  const chart = (svg, prefix) =>
    svg
      .replace('class="chart"', `class="chart ${prefix}" aria-hidden="true"`)
      .replaceAll('id="', `id="${prefix}-`)
      .replaceAll('url(#', `url(#${prefix}-`);
  return `<div class="metric-grid" data-guideline="${n}">
    <figure class="main-metric">
      <figcaption>${n === 3 ? `<span class="task-caption">${main.caption}</span><button hidden id="refresh-need" type="button" aria-label="Show another example" title="Show another example"></button>` : main.caption}</figcaption>
      <span class="sr">${main.alt.slice(title.length + 1)}</span>
      ${chart(main.chart, 'broad')}
      ${chart(info(n, title, true, example).chart, 'compact')}
    </figure>
    ${supporting(n).join('')}
  </div>`;
};
