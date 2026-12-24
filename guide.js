const $ = (id) => document.getElementById(id);
// SVG elements from lucide-static 1.94.0 (https://lucide.dev/icons/).
// The Lucide and Feather notices are included in assets/lucide-LICENSE.txt.
const lucide = {
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" />',
  'share-2': '<circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" x2="15.42" y1="13.51" y2="17.49" /><line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />',
  'link': '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" /><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" /><path d="m9 15 6-6" />',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" /><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />',
  'download': '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
  'arrow-left': '<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  'external-link':
    '<path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'search-check': '<path d="m8 11 2 2 4-4" /><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />',
  history:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" />',
  'chart-bell-curve': '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M7 16c3.5 0 2.5-10 6-10s2.5 10 6 10" />',
  'chart-column':
    '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />',
  'book-open':
    '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'shopping-cart':
    '<path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" /><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" /><circle cx="18" cy="20" r="2" /><circle cx="8" cy="20" r="2" />',
  table:
    '<path d="M12 3v18" /><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" />',
  'user-round': '<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',
  target: '<circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />',
  monitor:
    '<rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" />',
  captions:
    '<rect width="18" height="14" x="3" y="5" rx="2" ry="2" /><path d="M7 15h4m4 0h2M7 11h2m4 0h4" />',
  'clipboard-list':
    '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" />',
  'spell-check': '<path d="m20 15-5.5 5.5L12 18" /><path d="m4 16 6-12 5.115 10.23" /><path d="M6 12h8" />',
  'message-circle':
    '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />',
  palette:
    '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" /><circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />',
  'arrow-up': '<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />',
  'arrow-down': '<path d="M12 5v14" /><path d="m19 12-7 7-7-7" />',
  'chevrons-up-down': '<path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" />',
};
const icon = (name, size = 20) =>
  `<svg class="lucide lucide-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lucide[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const groups = [
  [
    'Judgments',
    'search-check',
    1,
    3,
    'How do persona framing and task relevance affect LLM judgment?',
  ],
  [
    'Personal history',
    'history',
    4,
    7,
    'How should a user’s rating history be used for personalized prediction?',
  ],
  [
    'Population distributions',
    'chart-bell-curve',
    8,
    11,
    'How should LLMs be used to estimate the distribution of opinions?',
  ],
];
const scenarios = {
  ads_inaccessibility: [
    'Online ads',
    'monitor',
    'Does this ad pose an accessibility problem for someone with low vision?',
  ],
  'alttext-itstrained': [
    'Photo quality',
    'image',
    'Is the photo clear enough to generate an accurate description?',
  ],
  cangpts_evaluate: [
    'Graphic design',
    'palette',
    'How well are the elements aligned, and how much do they overlap?',
  ],
  dont_click_ruc: [
    'Click targets',
    'target',
    'Which element should the agent click to carry out the instruction and avoid a decoy?',
  ],
  heuci: [
    'Usability issues',
    'clipboard-list',
    'How likely is it that the reported usability issue is a false positive?',
  ],
  homepage: ['Website trust', 'monitor', 'How trustworthy does the website look from its homepage?'],
  kreiss: ['Description quality', 'image', 'How well does the description match the image?'],
  mind2web: [
    'Web navigation',
    'monitor',
    'Which element should the agent interact with next to complete the task?',
  ],
  muianno: ['Mobile interfaces', 'target', 'Which element on the mobile screen matches the description?'],
  persona2web_objective: [
    'Web preferences',
    'user-round',
    'What does the user’s stated preference mean for this web task?',
  ],
  slideaudit: ['Slide design', 'monitor', 'Does the slide have a design problem?'],
  'vizwiz-captions': ['Photo captions', 'captions', 'Do the captions accurately describe the photograph?'],
  'vizwiz-lf': [
    'Visual questions',
    'image',
    'Does the photo show enough information to answer the question?',
  ],
  webarena: ['Web tasks', 'monitor', 'What answer should the agent give after completing the web task?'],
  'what-makes-a-memorability': [
    'Visual memory',
    'chart-column',
    'Will viewers recognize the visualization after a brief look?',
  ],
  easier: [
    'Spanish readability',
    'book-open',
    'Can the model identify difficult words in Spanish sentences?',
  ],
  dark_patterns: [
    'Online shopping',
    'shopping-cart',
    'Does a shopping interface use a dark pattern to influence the buyer?',
  ],
  tabular_accessibility: [
    'Accessible tables',
    'table',
    'Can a blind reader navigate this table correctly with a screen reader?',
  ],
  autalic: ['Online comments', 'message-circle', 'Does a comment use ableist language about autism?'],
  dhh_word_complexity: [
    'Word complexity',
    'spell-check',
    'How difficult would a deaf or hard-of-hearing reader find an English word?',
  ],
  caption_occlusion: [
    'Live TV captions',
    'captions',
    'How important is the part of the picture hidden by a live caption?',
  ],
  'popquorn-politeness': [
    'Politeness',
    'message-circle',
    'How polite would a particular reader find a request?',
  ],
  'popquorn-offensiveness': [
    'Offensive language',
    'message-circle',
    'How offensive would a particular reader find a comment?',
  ],
  'aesthetics-distributions': [
    'Website appeal',
    'monitor',
    'How visually appealing is a webpage at first glance?',
  ],
  'cvd-figures': [
    'Color accessibility',
    'palette',
    'How accessible is a figure to a viewer with a color vision deficiency?',
  ],
  centering: [
    'Usability survey',
    'clipboard-list',
    'How strongly do respondents agree with a usability survey statement?',
  ],
  contextref: [
    'Image descriptions',
    'image',
    'How much information does an image description add to its surrounding text?',
  ],
};
const lessons = [
  null,
  [
    'Problem detection',
    'Use personas or relevant needs to support problem detection on user-dependent tasks.',
    'Personas and relevant needs help models understand the context that may otherwise be overlooked. The reduction in false negatives varied between datasets.',
    'E1, E2',
    'On user-dependent tasks, the share of human-identified problems that models detected rose from 59% with neutral prompting to 70% with personas and 67% with relevant needs. Both methods reduced the overall error rate from 31% to 28%. There was no significant difference between the two methods. For tasks with user-independent answers, neither method significantly improved accuracy over neutral prompting.',
    ['easier', 'dark_patterns', 'tabular_accessibility'],
  ],
  [
    'False positives',
    'Expect more false positives when using persona or need-based prompting.',
    'Feedback generated using personas or needs can be a starting point for manual investigation. Review flagged items and anticipate more false positives.',
    'E1',
    'Across models and modalities, both persona and need-based prompting increased false positive rates by 15–19% while decreasing false negative rates by 20–28%. Feedback generated using personas or needs can be a starting point for manual investigation.',
    ['autalic', 'tabular_accessibility', 'easier'],
  ],
  [
    'Irrelevant needs',
    'Avoid prompting with irrelevant needs.',
    'Unrelated attributes can introduce assumptions or stereotypes about people. The increase in error from irrelevant needs varies between datasets.',
    'E1, E2',
    'In E1, an irrelevant need increased the false positive rate on image tasks by 22.3% relative to neutral prompting without significantly reducing the false negative rate in either modality. The increase in error from irrelevant needs varied between datasets.',
    ['dark_patterns', 'easier', 'autalic'],
  ],
  [
    'Rating levels',
    'Use past ratings to correct predicted rating levels.',
    'Individuals can fall at different points along a spectrum and will not resemble the average user. Where available, their own history can help correct predictions to more closely reflect how they rate.',
    'E3',
    'Population correction alone reduces rating error before any personal history is used, and personal history correction can offer additional benefits. Statistical calibration improved prediction accuracy across models and modalities over neutral prompting, with only small variations in pairwise ranking accuracy.',
    ['dhh_word_complexity', 'aesthetics-distributions', 'cvd-figures'],
  ],
  [
    'Few-shot prompting',
    'Consider few-shot prompting when rating accuracy is the priority on text tasks, but weigh the risk of increased ranking error.',
    'On text tasks, 12-shot prompting predicted ratings better than non-LLM predictors with the same history. Compared with neutral prompting, it reduced rating error but <em>increased ranking error</em> at all history lengths.',
    'E3',
    'On text tasks, few-shot prompting had significantly lower rating error than the non-LLM similarity-weighted baseline only at 12 history items. Compared with neutral prompting, it reduced rating error but increased ranking error at all three history lengths.',
    ['popquorn-offensiveness', 'dhh_word_complexity', 'popquorn-politeness'],
  ],
  [
    'Ranking preferences',
    'Avoid assuming personal history improves prediction of a person’s ranking preferences.',
    'LLMs can learn how a person <em>usually</em> rates in general, but struggle to understand which <em>particular</em> items matter to them.',
    'E3, E4',
    'In E3 and E4, none of the techniques we tested showed improvements in pairwise item ranking over neutral prompting. In E3, this comparison assigns predicted ties 0.5 error.',
    ['aesthetics-distributions', 'popquorn-offensiveness', 'caption_occlusion'],
  ],
  [
    'Inferred rationales',
    'Avoid inferring rationales of history ratings using LLMs to predict new items.',
    'Using model-generated explanations risks replacing a person’s perspective with assumptions. Adding generated explanations as additional context did not yield more accurate predictions.',
    'E4',
    'Adding generated explanations as additional context did not yield more accurate predictions. Compared with five-shot history alone, there was no significant improvement in rating or ranking error on either text or image tasks.',
    ['dhh_word_complexity', 'cvd-figures', 'caption_occlusion'],
  ],
  [
    'Calibration',
    'Use observed human ratings to correct predicted population rating distributions.',
    'Observed human responses provide an empirical reference for correcting biases in a model’s estimated center and spread. The benefit was consistent between text datasets but varied between image datasets.',
    'E5',
    'In E5, correcting direct distributions with five human ratings on each of five other items reduced distribution error by 23.8% on text and 41.4% on image tasks. The benefit was consistent between text datasets but varied between image datasets.',
    ['aesthetics-distributions', 'centering', 'caption_occlusion'],
  ],
  [
    'Simulated panels',
    'Avoid treating responses from an LLM-based panel as independent participants, even if they are generated with different personas.',
    'A variety of persona descriptions is not the same as human participants. Simulated panels can support exploration, but their members should not substitute for human participants.',
    'E5',
    'The tested panel members shared prediction errors. Ten members provided the precision of only 1.36 effective predictions on text and 1.21 on images. No model showed a significant improvement from either single-rating or range panels over direct prompting.',
    ['caption_occlusion', 'aesthetics-distributions', 'contextref'],
  ],
  [
    'Disagreement',
    'Avoid inferring disagreement from simulated rating distributions.',
    'Even though model-generated rating differences between groups may appear plausible, they may actually reflect a model’s internal assumptions. Predicted disagreement correlated poorly with variation within and between human groups.',
    'E6',
    'For each item, we compared the predicted and human mean ratings and standard deviations. On image tasks, model predictions moderately agreed with human mean ratings. Predicted disagreement correlated poorly with variation within and between human groups.',
    ['aesthetics-distributions', 'caption_occlusion', 'centering'],
  ],
  [
    'Text rankings',
    'Avoid using model rankings to model human ratings of text items.',
    'Models can generate plausible rating values but rank text items differently from people.',
    'E6',
    'In E6, model predictions had weak correlations with human mean ratings on text tasks, both at the population level (0.048) and within groups (0.087). Models can generate plausible rating values but rank text items differently from people.',
    ['autalic', 'centering', 'dhh_word_complexity'],
  ],
];

function scenario(id) {
  // The outcome can differ between experiments on the same dataset.
  if (id === 'homepage') {
    if (g === 8 || g === 9)
      return ['Overall impression', 'monitor', 'What overall impression does the homepage make?'];
    if (g === 10)
      return ['Homepage ratings', 'monitor', 'How trustworthy and easy to use does the website look?'];
  }
  if (id === 'kreiss' && g >= 4 && g <= 7)
    return [
      'Description quality',
      'image',
      'How would this person rate the overall quality of the description in context?',
    ];
  if (id === 'kreiss' && (g === 8 || g === 9))
    return ['Image descriptions', 'image', 'How well can readers picture the image from the description?'];
  if (id === 'contextref' && g <= 3)
    return ['Caption quality', 'captions', 'Does the caption accurately describe the image in context?'];
  if (id === 'aesthetics-distributions' && g === 10)
    return ['Website appeal', 'monitor', 'How visually appealing is a webpage on a first and a second look?'];
  return scenarios[id];
}

let changeMode = true;
const exampleState = new Map();
let g = 1;
let inExamples = false;
let inDatasets = false;
let inModels = false;
// The standalone download uses hash routes. Hosted pages have permanent paths.
const paths = window.guidePaths;
const pageNumber = Number(document.documentElement.dataset.guideline);
function guidelineURL(n, view = '') {
  const path = n === 3 && pageNumber === 3 ? location.pathname : paths?.[n];
  return paths ? path + (view ? '#' + view.slice(1) : '') : '#g' + n + view;
}
const resultPath = () => (inModels ? '/models' : '/datasets');
const currentPath = () => (inDatasets ? resultPath() : inExamples ? '/examples' : '');
const pct = (n) => (n === 0 ? '0%' : n.toFixed(n < 1 ? 2 : 1) + '%');
const lengths = [1, 5, 12];
const errors = ['Rating error', 'Ranking error'];
const labelFor = { Direct: 'Direct', Calibrated: 'Calibrated', Single: 'Single ratings', Panel: 'Ranges' };

function distributionError(d, method) {
  let gap = 0,
    total = 0;
  d.human.slice(0, -1).forEach((p, i) => {
    gap += p - d[method][i];
    total += gap ** 2;
  });
  return total / (d.s.length - 1);
}

// Keep the summary and the open example on the same measures and in the same order.
function comparison(id) {
  if (g <= 3) {
    const index = study.independent[id] ? 2 : g - 1;
    const methods =
      g === 3 ? ['neutral', 'needs_only', 'irrelevant_need'] : ['neutral', 'be_the_user', 'needs_only'];
    return {
      title: judgmentMeasures[index],
      unit: index === 0 ? 'Higher is better' : 'Lower is better',
      columns: methods.map((m) => prompts[m]),
      values: (id) => methods.map((m) => study.judgments[id]?.[m][index] ?? study.independent[id][m]),
      format: pct,
      max: 100,
      positiveGood: index === 0,
    };
  }
  if (g <= 6) {
    const method = g === 5 ? 'few' : 'adjust';
    const pairs = (id) => errors.flatMap((_, i) => lengths.map((k) => study.history[id][method + k][i]));
    return {
      title: g === 5 ? 'Few-shot prompting' : 'Calibrated history',
      unit: 'Lower is better',
      columns: ['1 rating', '5 ratings', '12 ratings'],
      groups: errors,
      pairs,
      values: (id) => pairs(id).map(([, value]) => value),
      format: pct,
      max: 100,
    };
  }
  if (g === 7) {
    return {
      title: 'Rating and ranking error',
      unit: 'Lower is better',
      columns: ['Ratings only', 'With reasons'],
      groups: errors,
      values: (id) =>
        errors.flatMap((_, i) => [study.rationale[id].no_rationale[i], study.rationale[id].pbj_own[i]]),
      format: pct,
      max: 100,
    };
  }
  if (g <= 9) {
    const methods = g === 8 ? ['Direct', 'Calibrated'] : ['Direct', 'Single', 'Panel'];
    return {
      title: 'Distribution error',
      unit: 'Lower is better',
      columns: methods.map((m) => labelFor[m]),
      methods,
      values: (id) => methods.map((m) => distributionError(study.dist[id], m)),
      format: rpsText,
    };
  }
  return {
    title: 'Rank correlation with human ratings',
    unit: '1 means identical rankings',
    columns: ['Mean rating', 'Disagreement'],
    values: (id) => study.ranks[id].map((v) => v[10]),
    format: rho,
    positiveGood: true,
    diverging: true,
    max: 1,
  };
}

// A change compares each method to the first column within the same measure.
// E3 instead pairs each history length with its own matched neutral predictions.
function changeView(view) {
  const count = view.columns.length;
  const base = g === 7 ? 'ratings alone' : g >= 8 ? 'direct prompting' : 'neutral prompting';
  const comparisons =
    view.pairs ||
    ((id) => {
      const values = view.values(id);
      return values.flatMap((v, i) => (i % count === 0 ? [] : [[values[i - (i % count)], v]]));
    });
  return {
    ...view,
    unit: 'Relative change from ' + base,
    columns: view.pairs ? view.columns : view.columns.slice(1),
    comparisons,
    values: (id) => comparisons(id).map(([base, value]) => relative(value, base)),
    format: changeText,
    diverging: true,
    max: undefined,
  };
}

function meter(value, max, view) {
  const { diverging, positiveGood } = view;
  const better = positiveGood ? value > 0 : value < 0;
  const fill = diverging ? (better ? 'teal' : 'bronze') : 'absolute';
  const width = (Math.abs(value) / max) * (diverging ? 50 : 100);
  const left = diverging ? (value < 0 ? 50 - width : 50) : 0;
  return `<span class="meter ${fill}" aria-hidden="true"><i style="left:${left}%;width:${width}%"></i></span>`;
}

function navigationIndex(key, index, length, backward, forward) {
  if (key === 'Home') return 0;
  if (key === 'End') return length - 1;
  if (key === backward) return (index + length - 1) % length;
  if (key === forward) return (index + 1) % length;
  return -1;
}

const pageSize = 3;
const pagedExamples = matchMedia('(max-width: 900px), (max-width: 960px) and (max-height: 500px)');
pagedExamples.addEventListener('change', () => {
  if (dataReady && $('guide') && !$('guide').hidden && inExamples) comparisonTable(dataGroups());
});

function examplePage(ids, current, refresh) {
  $('example-nav').hidden = !pagedExamples.matches;
  if (!pagedExamples.matches) {
    $('examples-prev').onclick = $('examples-next').onclick = null;
    return ids;
  }
  const start = Math.floor(ids.indexOf(current.selected) / pageSize) * pageSize;
  const visible = ids.slice(start, start + pageSize);
  current.top = start;
  const range =
    visible.length === 1 ? 'Example ' + (start + 1) : `Examples ${start + 1}–${start + visible.length}`;
  $('example-count').textContent = range + ' of ' + ids.length;
  for (const [button, offset] of [
    [$('examples-prev'), -pageSize],
    [$('examples-next'), pageSize],
  ]) {
    const target = ids[start + offset];
    button.setAttribute('aria-disabled', String(!target));
    button.onclick = target
      ? () => {
          current.selected = target;
          refresh();
        }
      : null;
  }
  return visible;
}

function comparisonTable(sections, overviewId) {
  const featured = overviewId ? [overviewId, ...lessons[g][5]] : lessons[g][5];
  const experiments = sections.map(({ title, ids }) => ({
    title,
    ids: [...new Set([...featured.filter((id) => ids.includes(id)), ...ids])],
  }));
  const tabs = $('experiment-tabs');
  const panel = $('example-panel');
  const first = overviewId ? experiments.findIndex(({ ids }) => ids.includes(overviewId)) : 0;
  const state = exampleState.get(g) || { current: first, views: experiments.map(() => ({ top: 0 })) };
  exampleState.set(g, state);

  function display(index, announce = true) {
    state.current = index;
    const { ids } = experiments[index];
    const current = state.views[index];
    current.selected ??= ids[0];
    Array.from(tabs.children).forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    if (!tabs.hidden) panel.setAttribute('aria-labelledby', tabs.children[index].id);
    const change = g <= 9 && changeMode;
    $('value-mode').hidden = g > 9;
    $('change').setAttribute('aria-pressed', String(change));
    $('absolute').setAttribute('aria-pressed', String(!change));
    const original = comparison(current.selected);
    const view = change ? changeView(original) : original;
    const visible = examplePage(ids, current, () => display(index));
    renderExamples(visible, ids, current, original, view);
    const count = pagedExamples.matches ? $('example-count').textContent : ids.length + ' examples';
    if (announce)
      $('live').textContent =
        `${view.title}. ${view.unit}. ${count}. ${$('example-rows').querySelector('[aria-pressed=true]').getAttribute('aria-label')}`;
  }
  tabs.replaceChildren();
  tabs.hidden = experiments.length === 1;
  if (tabs.hidden) {
    panel.removeAttribute('role');
    panel.removeAttribute('aria-labelledby');
  } else {
    panel.setAttribute('role', 'tabpanel');
    experiments.forEach(({ title }, i) => {
      const tab = document.createElement('button');
      tab.id = 'experiment-tab-' + i;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      const [code, name] = title.split(' · ');
      tab.innerHTML = `<span class="experiment-id">${code}</span><span>${name}</span>`;
      tab.onclick = () => {
        if (state.current !== i) display(i);
      };
      tab.onkeydown = (event) => {
        const next = navigationIndex(event.key, i, experiments.length, 'ArrowLeft', 'ArrowRight');
        if (next < 0) return;
        event.preventDefault();
        tabs.children[next].focus();
        display(next);
      };
      tabs.append(tab);
    });
  }
  for (const name of ['change', 'absolute'])
    $(name).onclick = () => {
      changeMode = name === 'change';
      display(state.current);
    };
  display(state.current, false);
}

// Only the scrolling layout needs a measured three-row window.
const rowObserver = new ResizeObserver(() => fitExamples());
function fitExamples() {
  const rows = $('example-rows');
  const viewport = $('example-window');
  if (pagedExamples.matches) {
    viewport.onscroll = null;
    viewport.style.removeProperty('height');
    $('comparisons').style.removeProperty('--scrollbar');
    return;
  }
  if (!rows.offsetHeight || !rows.children.length) return;
  const gap = parseFloat(getComputedStyle(rows).rowGap);
  const step = (rows.getBoundingClientRect().height + gap) / rows.children.length;
  const current = exampleState.get(g);
  if (!current) return;
  const view = current.views[current.current];
  viewport.style.height = pageSize * step - gap + 'px';
  $('comparisons').style.setProperty('--scrollbar', viewport.offsetWidth - viewport.clientWidth + 'px');
  viewport.scrollTop = view.top * step;
  viewport.onscroll = () => {
    view.top = viewport.scrollTop / step;
  };
}
if ($('example-rows')) rowObserver.observe($('example-rows'));

function renderExamples(ids, scope, current, original, view) {
  const rows = ids.map(view.values);
  // Keep the bar scale fixed when moving between pages of an experiment.
  const scaleRows = scope === ids ? rows : scope.map(view.values);
  const max =
    view.max ||
    Math.max(
      ...scaleRows
        .flat()
        .filter((v) => !useEndpoints(v))
        .map(Math.abs),
    ) ||
    1;
  $('measure').textContent = view.title;
  $('units').textContent = view.unit;
  const n = view.columns.length;
  const groups = view.groups || [''];
  const compact = view.groups
    ? `<div class="block short-head"><b>${g === 7 ? '' : 'Past ratings'}</b>${view.columns.map((col, i) => `<span>${g === 7 ? col : lengths[i]}</span>`).join('')}</div>`
    : '';
  const header = groups
    .map(
      (name) =>
        `<div class="block">${name ? `<b>${name}</b>` : ''}${view.columns.map((col) => `<span>${col}</span>`).join('')}</div>`,
    )
    .join('');
  const labels = ids.map((id, i) => {
    const [title, mark] = scenario(id);
    const pairs = view.comparisons?.(id);
    const formatted = (value, index) =>
      pairs && useEndpoints(value) ? endpointText(pairs[index], original.format) : view.format(value);
    const cell = (value, index) =>
      pairs && useEndpoints(value)
        ? `<span class="value"><span class="rate-pair">${formatted(value, index)}</span></span>`
        : `<span class="value"><span>${view.format(value)}</span>${meter(value, max, view)}</span>`;
    const label = groups
      .map(
        (name, j) =>
          name +
          ' ' +
          view.columns.map((col, k) => col + ' ' + formatted(rows[i][j * n + k], j * n + k)).join(', '),
      )
      .join('. ');
    const data = groups
      .map(
        (name, j) =>
          `<span class="block">${name ? `<b>${name}</b>` : ''}${rows[i]
            .slice(j * n, (j + 1) * n)
            .map((v, k) => cell(v, j * n + k))
            .join('')}</span>`,
      )
      .join('');
    return `<button type="button" class="summary-row" data-id="${id}" aria-label="${title}. ${catalog[id].name}. ${catalog[id].mode}. ${label}" aria-controls="example">
      <span class="task">${icon(mark, 20)}<span>${title}${modality(id)}</span></span>${data}
    </button>`;
  });
  const panel = $('comparisons');
  panel.className = (view.groups ? 'grouped ' : '') + (view.diverging ? 'diverging' : '');
  panel.style.setProperty('--cols', n);
  panel.style.setProperty('--blocks', groups.length);
  $('column-head').innerHTML = header + compact;
  $('example-rows').innerHTML = labels.join('');
  const buttons = Array.from(panel.querySelectorAll('button.summary-row'));
  function select(index, announce) {
    if (buttons[index].getAttribute('aria-pressed') === 'true') return;
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(j === index)));
    const id = ids[index];
    current.selected = id;
    const [title, , question] = scenario(id);
    $('question').textContent = question;
    const results = original.values(id);
    $('detail').innerHTML =
      g <= 3
        ? promptExamples(id, original, results, view.diverging)
        : g <= 7
          ? historyExample(id, original, view.diverging)
          : chartExamples(id, original);
    $('source-link').href = guidelineURL(g, '/datasets/' + id);
    $('source-link').innerHTML = 'View ' + catalog[id].name + ' results ' + icon('arrow-right', 18);
    if (announce)
      $('live').textContent = title + '. ' + $('question').innerText + ' ' + $('detail').innerText;
  }
  buttons.forEach((b, i) => {
    b.onclick = () => select(i, true);
    b.onkeydown = (e) => {
      const next = navigationIndex(e.key, i, buttons.length, 'ArrowUp', 'ArrowDown');
      if (next < 0) return;
      e.preventDefault();
      buttons[next].focus();
      select(next, true);
    };
  });
  select(ids.indexOf(current.selected), false);
  fitExamples();
}

function promptExamples(id, view, values, change) {
  const prompts = study.prompts[id];
  const quotes = g === 3 ? [1, 2] : [0, 1];
  return `<div class="prompts">${quotes
    .map((q, i) => {
      const quote = prompts[q].startsWith('The user needs ')
        ? prompts[q]
        : (q ? 'This user needs ' : 'You are ') + prompts[q] + '.';
      const delta = relative(values[i + 1], values[0]);
      const effect =
        change || useEndpoints(delta)
          ? `Neutral ${pct(values[0])} → <b>${pct(values[i + 1])}</b>`
          : `<b>${changeText(delta)}</b> vs. neutral`;
      return `<div class="sample"><h5>${icon(q ? 'target' : 'user-round', 19)}${view.columns[i + 1]}</h5>
      <blockquote>“${quote}”</blockquote><div class="difference">${effect}</div></div>`;
    })
    .join('')}</div>`;
}
function historyExample(id, original, change) {
  const values = original.values(id);
  const pairs =
    g === 7 ? [values.slice(0, 2), values.slice(2)] : original.pairs(id).filter((_, i) => i % 3 === 2);
  const label =
    g === 7
      ? change
        ? 'Change from ratings alone'
        : 'Ratings alone → With reasons'
      : change
        ? 'Change from neutral with 12 past ratings'
        : 'Neutral → 12 past ratings';
  return `<div class="takeaway"><h5>${label}</h5>${pairs
    .map(([base, value], i) => {
      const v = relative(value, base);
      return `<div class="effect"><span>${errors[i]}</span><b class="${!change ? '' : v > 0 ? 'increase' : v < 0 ? 'decrease' : ''}">${change ? changeText(v) : pct(base) + ' → ' + pct(value)}</b></div>`;
    })
    .join('')}</div>`;
}

function chartExamples(id, view) {
  const dist = g <= 9;
  const d = dist ? study.dist[id] : study.ranks[id];
  const legend = `<div class="legend"><span><i></i>Human</span><span><i></i>Model</span></div>`;
  const text = dist
    ? 'The dashed line shows ' + d.n.toLocaleString('en-US') + ' human ratings.'
    : 'Items are grouped by their human rankings. If the model ranks items the same way, its line will follow the human line.';
  const unit = dist ? 'Share of ratings (%)' : 'Average percentile rank';
  const upper = dist
    ? 10 * Math.ceil(Math.max(...['human', ...view.methods].flatMap((m) => d[m])) * 10)
    : 100;
  const panels = view.columns.map((name, i) => {
    const values = dist
      ? [d.human, d[view.methods[i]]].map((s) => s.map((p) => p * 100))
      : [d[i].slice(0, 5), d[i].slice(5, 10)];
    const xLabel = dist ? 'Rating' : 'Human ' + name.toLowerCase();
    const plot = graph(
      values,
      dist ? d.s : ['Low', '', '', '', 'High'],
      upper,
      xLabel,
      unit + ' for ' + name,
      view.columns.length === 3,
    );
    return `<figure><figcaption>${name}</figcaption>${plot}</figure>`;
  });
  return `<p>${text}</p><div class="plot-title"><h5>${unit}</h5>${legend}</div><div class="multiples${panels.length === 3 ? ' triple' : ''}" style="--plots:${panels.length}">${panels.join('')}</div>`;
}

function graph(series, labels, upper, axis, description, compact) {
  const x = (i) => 36 + (i * 264) / (labels.length - 1);
  const y = (v) => 132 - (116 * v) / upper;
  const grid = [0, upper / 2, upper]
    .map(
      (n) =>
        `<path d="M36 ${y(n)}H300" stroke="#b7c1bf"/><text x="29" y="${y(n) + 5}" text-anchor="end">${n}</text>`,
    )
    .join('');
  const ticks = labels.map((n, i) => `<text x="${x(i)}" y="151">${n}</text>`).join('');
  const lines = series
    .map((values, j) => {
      const color = j ? 'var(--model)' : '#596362';
      return `<g stroke="${color}" stroke-width="2.5" fill="#f5f9f8">
    <polyline fill="none" ${j ? '' : 'stroke-dasharray="5 4"'} points="${values.map((v, i) => x(i) + ',' + y(v)).join(' ')}"/>
    ${values.map((v, i) => (j ? `<circle cx="${x(i)}" cy="${y(v)}" r="3.5"/>` : `<rect x="${x(i) - 3}" y="${y(v) - 3}" width="6" height="6"/>`)).join('')}</g>`;
    })
    .join('');
  const alt = series
    .map((s, i) => (i ? 'Model' : 'Human') + ' values ' + s.map((v) => v.toFixed(1)).join(', '))
    .join('. ');
  return `<svg role="img" aria-label="${description}. ${axis} from ${labels[0]} to ${labels.at(-1)}. ${alt}" class="graph" viewBox="-5 0 329 184" font-size="${compact ? 19 : 16}" text-anchor="middle" fill="#415050">${grid}${ticks}<text x="168" y="176">${axis}</text>${lines}</svg>`;
}
// G3 links and downloads refer to the same dataset as the overview plot.
// Each pass visits all 18 comparisons before repeating one.
let offlineNeed;
let remainingNeeds = [];
function activeCard() {
  const base = window.guideCards?.[g];
  if (!base?.alternates) return base;
  return base.alternates.find(c => paths ? new URL(c.url).pathname === location.pathname : c === offlineNeed) || base;
}

function showNeedExample(card) {
  const btn = $('refresh-need');
  if (!btn || !card?.example) return;
  const main = btn.closest('figure');
  const { caption, labels, values, description } = card.example;
  if (paths) {
    document.querySelector('[property="og:url"]').content = card.url;
    for (const tag of document.querySelectorAll('[property="og:image"], [name="twitter:image"]'))
      tag.content = new URL(card.images[0], location.href).href;
    for (const tag of document.querySelectorAll('[property="og:image:alt"], [name="twitter:image:alt"]'))
      tag.content = card.alt;
    for (const tag of document.querySelectorAll('[property="og:description"], [name="twitter:description"]'))
      tag.content = description;
  }
  main.querySelector('.task-caption').textContent = caption;
  main.querySelector('.sr').textContent = description;
  for (const chart of main.querySelectorAll('svg.chart')) {
    chart.querySelectorAll('text[data-label]').forEach(t => t.textContent = labels[t.dataset.label]);
    chart.querySelectorAll('text[data-rate]').forEach(t => t.textContent = values[t.dataset.rate] + '%');
    chart.querySelectorAll('rect[data-scale]').forEach((rect, i) =>
      rect.setAttribute('width', values[i] * Number(rect.dataset.scale)));
  }
  if (btn.hidden) {
    btn.innerHTML = icon('refresh-cw', 18);
    btn.hidden = false;
  }
  btn.onclick = () => {
    const base = window.guideCards[3];
    remainingNeeds = remainingNeeds.filter(c => c !== card);
    if (!remainingNeeds.length) remainingNeeds = [base, ...base.alternates].filter(c => c !== card);
    const [next] = remainingNeeds.splice(Math.floor(Math.random() * remainingNeeds.length), 1);
    if (paths) history.replaceState(null, '', new URL(next.url).pathname + location.search + location.hash);
    else offlineNeed = next;
    exampleState.delete(3);
    showGuideline();
    showNeedExample(next);
    $('live').textContent = next.example.description;
  };
}

function showGuideline() {
  const [short, title, lead, experiment, finding] = lessons[g];
  const view = inModels ? ' · Model results' : ' · Dataset results';
  if (!paths) document.title = short + (inDatasets ? view : '') + ' · LLM Persona Guide';
  const base = guidelineURL(g);
  $('overview-link').href = base + (paths ? '#overview' : '');
  $('examples-link').href = guidelineURL(g, '/examples');
  $('dataset-link').href = guidelineURL(g, resultPath());
  if (paths) $('continue').href = guidelineURL(g === 11 ? 1 : g + 1, currentPath());
  $('dataset-link').firstChild.textContent = inModels ? 'Model results ' : 'Dataset results ';
  const overview = !inExamples && !inDatasets;
  for (const [id, active] of [['overview', overview], ['examples', inExamples], ['dataset', inDatasets]]) {
    const link = $(id + '-link');
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  $('overview').hidden = $('overview-methods').hidden = !overview;
  $('examples').hidden = !inExamples;
  $('datasets').hidden = !inDatasets;
  if (overview && window.guideOverviews && $('overview').dataset.guideline !== String(g)) {
    $('overview').dataset.guideline = g;
    $('overview').innerHTML = window.guideOverviews[g].figures;
    $('overview-methods').innerHTML = window.guideOverviews[g].methods;
  }
  document.body.classList.toggle('browsing', inDatasets);
  document.querySelector('.explore').href = base;
  document
    .querySelectorAll('#contents a')
    .forEach((a, i) => (a.href = guidelineURL(i + 1, currentPath())));
  $('number').textContent = 'G' + g;
  $('contents')
    .querySelectorAll('a')
    .forEach((a, i) =>
      i === g - 1 ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'),
    );
  $('choose').value = g;
  $('heading').textContent = title;
  $('lead').innerHTML = lead;
  $('experiment').textContent = experiment;
  $('result').textContent = finding;
  $('continue').innerHTML =
    (g < 11 ? 'Next · ' + lessons[g + 1][0] : 'Back to the first guideline') + icon('arrow-right');
}
function showResults(selected) {
  const groups = dataGroups();
  $('dataset-count').textContent = inModels
    ? new Set(window.modelResults?.[groups[0].title.split(' ')[0]]?.map((row) => row.name)).size || ''
    : groups.flatMap((section) => section.ids).length;
  if (inDatasets) datasetList(groups, selected);
  else if (inExamples) {
    $('method-summary').innerHTML = methodSummary(g);
    comparisonTable(groups, activeCard()?.example?.id);
  } else if (g === 3) showNeedExample(activeCard());
}
function initHome() {
  for (const [name, mark, start, end, question] of groups) {
    const section = $('guideline-index').createTBody();
    let rows = `<tr class="topic"><th scope="rowgroup" colspan="2"><div>
      <strong>${icon(mark, 22)}${name}</strong><span>${question}</span>
      </div></th></tr>`;
    for (let i = start; i <= end; i++) {
      const [, title, , experiments] = lessons[i];
      rows += `<tr class="guideline-row">
        <th scope="row"><a href="${guidelineURL(i)}"><span>G${i}</span>${title}</a></th>
        <td><div>${experiments}${icon('arrow-right', 19)}</div></td>
      </tr>`;
    }
    section.innerHTML = rows;
  }
}
function initNavigation() {
  for (const [name, mark, start, end] of groups) {
    let links = '',
      choices = '';
    for (let i = start; i <= end; i++) {
      links += `<a href="${guidelineURL(i)}"><span>G${i}</span>${lessons[i][0]}${icon('chevron-right', 16)}</a>`;
      choices += `<option value="${i}">G${i} · ${lessons[i][0]}</option>`;
    }
    $('contents').insertAdjacentHTML(
      'beforeend',
      `<div class="group"><h3>${icon(mark, 22)}${name}</h3>${links}</div>`,
    );
    $('choose').insertAdjacentHTML('beforeend', `<optgroup label="${name}">${choices}</optgroup>`);
  }
}
const homeTitle = document.title;
const skip = document.querySelector('.skip');
const explore = document.querySelector('.explore');
skip.onclick = (event) => {
  event.preventDefault();
  const target = document.querySelector(skip.hash);
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
};
// Paint the title and navigation first. Only the current route needs study data.
let libraryReady = false;
let dataReady = false;
let selectedDataset;
function populateResults() {
  if (!dataReady) return;
  if ($('library') && !$('library').hidden && !libraryReady) {
    initLibrary();
    libraryReady = true;
  }
  if (!$('guide') || $('guide').hidden) return;
  showResults(selectedDataset);
  const expanded = inDatasets && $('datasets').querySelector('details[open]');
  if (expanded) {
    expanded.querySelector('summary').focus({ preventScroll: true });
    expanded.scrollIntoView({ block: 'start' });
    return true;
  }
}
document.addEventListener('DOMContentLoaded', () => {
  dataReady = true;
  document.documentElement.classList.remove('loading-results');
  if (pageNumber) {
    $('overview').after($('examples'), $('datasets'));
    // Switching views in place keeps the tabs under the reader's pointer.
    document.querySelector('.views').addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.hash === location.hash) return;
      history.pushState(null, '', link.href);
      readHash(true);
    });
    readHash();
  } else {
    populateResults();
  }
  document.documentElement.classList.remove('static-view');
});
function readHash(keepPosition = false) {
  if (pageNumber) {
    const match = location.hash.match(/^#(models|datasets)(?:\/([a-z0-9_-]+))?$/);
    g = pageNumber;
    inExamples = location.hash === '#examples';
    inDatasets = !!match;
    if (match) inModels = match[1] === 'models';
    selectedDataset = match?.[2];
    if ($('method-dialog').open) $('method-dialog').close();
    showGuideline();
    if (!populateResults() && !keepPosition && (match || inExamples || location.hash === '#overview')) window.scrollTo(0, 0);
    return;
  }
  if ($('method-dialog').open) $('method-dialog').close();
  const route = location.hash.match(/^#g([1-9]|1[01])(?:(\/datasets)(?:\/([a-z0-9_-]+))?|(\/models)|(\/examples))?$/);
  const library = location.hash === '#datasets';
  const home = !route && !library;
  $('home').hidden = !home;
  document.documentElement.classList.remove('direct-link');
  $('library').hidden = !library;
  $('guide').hidden = !route;
  skip.href = home ? '#guideline-index' : library ? '#library-title' : '#lesson';
  skip.textContent = home
    ? 'Skip to the guidelines table'
    : library
      ? 'Skip to datasets'
      : 'Skip to the current guideline';
  const current = home ? $('home-link') : library ? $('library-link') : explore;
  for (const a of document.querySelectorAll('.page-links a')) {
    if (a === current) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  if (!route) {
    document.body.classList.remove('browsing');
    document.title = home ? homeTitle : 'Datasets · LLM Persona Guide';
    if (home && !$('guideline-index').tBodies.length) initHome();
    if (library) populateResults();
    if (location.hash) {
      $(home ? 'home-title' : 'library-title').focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    return;
  }
  g = Number(route[1]);
  inExamples = Boolean(route[5]);
  inDatasets = Boolean(route[2] || route[4]);
  if (inDatasets) inModels = Boolean(route[4]);
  selectedDataset = route[3];
  const origin = document.activeElement;
  if (!$('choose').options.length) initNavigation();
  showGuideline();
  if (populateResults()) return;
  if (!['choose', 'overview-link', 'examples-link', 'dataset-link'].includes(origin.id)) {
    $('lesson').focus({ preventScroll: true });
  } else {
    $('live').textContent = document.title + '. ' + $('heading').textContent;
  }
  window.scrollTo(0, 0);
}
function go(n) {
  if (paths) return location.assign(guidelineURL(n, currentPath()));
  const hash = '#g' + (((n + 10) % 11) + 1) + currentPath();
  if (hash === location.hash) readHash();
  else location.hash = hash;
}
if ($('choose')) $('choose').onchange = (e) => go(Number(e.target.value));
if (!paths) {
  $('continue').onclick = () => go(g + 1);
  $('about').onclick = () => $('study').showModal();
}
$('lesson')?.addEventListener('click', (e) => {
  if (e.target.closest('.learn-methods')) openMethods(g);
});
for (const dialog of document.querySelectorAll('dialog'))
  dialog.onclick = (e) => {
    const b = e.currentTarget.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      dialog.close();
  };
if (!paths || pageNumber) window.addEventListener('hashchange', () => readHash());
if (!paths) {
  document.documentElement.classList.add('loading-results');
  readHash();
}
