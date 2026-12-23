// Sources follow the paper’s dataset characteristics table (D1–D27).
const textInput = 'Text',
  visual = 'Image';
const catalog = {
  ads_inaccessibility: {
    name: 'Ads-Inaccessibility',
    task: 'Identify accessibility violations in an advertisement.',
    cite: 'Yeung et al. (2024)',
    url: 'https://doi.org/10.1145/3646547.3688427',
  },
  'aesthetics-distributions': {
    name: 'Aesthetics',
    task: 'Rate the visual appeal of a webpage.',
    cite: 'Eisbach et al. (2023)',
    url: 'https://doi.org/10.1145/3569889',
  },
  'alttext-itstrained': {
    name: 'Alttext-ITStrained',
    task: 'Identify photo quality problems that make an image difficult to describe.',
    cite: 'Garg et al. (2026)',
    url: 'https://doi.org/10.1145/3772318.3791309',
  },
  autalic: {
    name: 'AUTALIC',
    task: 'Judge whether a comment about autism contains ableist language.',
    cite: 'Rizvi et al. (2025)',
    url: 'https://doi.org/10.18653/v1/2025.acl-long.1022',
  },
  cangpts_evaluate: {
    name: 'CanGPTs-Evaluate',
    task: 'Evaluate the layout of a graphic design.',
    cite: 'Haraguchi et al. (2024)',
    url: 'https://doi.org/10.1145/3681758.3698010',
  },
  caption_occlusion: {
    name: 'Caption-Occlusion',
    task: 'Rate the importance of content hidden by TV captions using a written description of the scene.',
    cite: 'Amin et al. (2021)',
    url: 'https://doi.org/10.1145/3430263.3452429',
  },
  centering: {
    name: 'Centering',
    task: 'Rate agreement with statements about the usability of a digital tool.',
    cite: 'Sathe & Porter (2026)',
    url: 'https://doi.org/10.3886/E247251V1',
  },
  contextref: {
    name: 'ContextRef',
    task: 'Evaluate an image description in the context of the surrounding text.',
    cite: 'Kreiss et al. (2024)',
    url: 'https://proceedings.iclr.cc/paper_files/paper/2024/file/61f9cc83f684a4979929804ba8abf027-Paper-Conference.pdf',
  },
  'cvd-figures': {
    name: 'CVD Figures',
    task: 'Evaluate the accessibility of a figure for a person with a color vision deficiency.',
    cite: 'Angerbauer et al. (2022)',
    url: 'https://doi.org/10.1145/3491102.3502133',
  },
  dark_patterns: {
    name: 'Dark Patterns',
    task: 'Identify manipulative design patterns in online shopping.',
    cite: 'Yada et al. (2022)',
    url: 'https://doi.org/10.1109/bigdata55660.2022.10020800',
  },
  dhh_word_complexity: {
    name: 'DHH Word Complexity',
    task: 'Rate the difficulty of an English word for a deaf or hard-of-hearing reader.',
    cite: 'Alonzo et al. (2022)',
    url: 'https://doi.org/10.18653/v1/2022.tsar-1.11',
  },
  dont_click_ruc: {
    name: 'Dont-Click-RUC',
    task: 'Identify the correct click target for an instruction on a screen.',
    cite: 'Zhang et al. (2026)',
    url: 'https://doi.org/10.18653/v1/2026.acl-long.310',
  },
  easier: {
    name: 'EASIER',
    task: 'Identify complex words in Spanish sentences.',
    cite: 'Alarcon et al. (2023)',
    url: 'https://doi.org/10.1371/journal.pone.0283622',
  },
  heuci: {
    name: 'HEUCI',
    task: 'Evaluate usability heuristics.',
    cite: 'Nwasra et al. (2026)',
    url: 'https://doi.org/10.5281/ZENODO.18749928',
  },
  homepage: {
    name: 'Homepage',
    task: 'Evaluate a website from its homepage screenshot.',
    cite: 'Miniukovich & Figl (2024)',
    url: 'https://doi.org/10.1016/j.dib.2023.109976',
  },
  kreiss: {
    name: 'Kreiss',
    task: 'Evaluate the quality of an image description in context.',
    cite: 'Kreiss et al. (2022)',
    url: 'https://doi.org/10.18653/v1/2022.emnlp-main.309',
  },
  mind2web: {
    name: 'Mind2Web',
    task: 'Identify the target web element for a step in a browsing task.',
    cite: 'Deng et al. (2023)',
    url: 'https://osu-nlp-group.github.io/Mind2Web/',
  },
  muianno: {
    name: 'MUIAnno',
    task: 'Answer a question about a mobile interface shown in a screenshot.',
    cite: 'Parvez et al. (2026)',
    url: 'https://arxiv.org/abs/2605.17656',
  },
  persona2web_objective: {
    name: 'Persona2Web-objective',
    task: 'Choose the correct response to a web task with an objective answer.',
    cite: 'Kim et al. (2026)',
    url: 'https://arxiv.org/abs/2602.17003',
  },
  slideaudit: {
    name: 'SlideAudit',
    task: 'Identify design deficiencies in presentation slides.',
    cite: 'Zhang et al. (2025)',
    url: 'https://doi.org/10.1145/3746059.3747736',
  },
  tabular_accessibility: {
    name: 'Tabular Accessibility',
    task: 'Identify table structure problems that affect screen reader navigation.',
    cite: 'Andruccioli et al. (2025)',
    url: 'https://doi.org/10.3390/data10090149',
  },
  'vizwiz-captions': {
    name: 'VizWiz-Captions',
    task: 'Judge the quality of a caption for a photograph.',
    cite: 'Gurari et al. (2020)',
    url: 'https://doi.org/10.1007/978-3-030-58520-4_25',
  },
  'vizwiz-lf': {
    name: 'VizWiz-LF',
    task: 'Decide whether a photograph contains enough information to answer a question.',
    cite: 'Huh et al. (2024)',
    url: 'https://minahuh.com/LFVQA/',
  },
  webarena: {
    name: 'WebArena',
    task: 'Identify the correct response to a web task.',
    cite: 'Zhou et al. (2024)',
    url: 'https://proceedings.iclr.cc/paper_files/paper/2024/file/4410c0711e9154a7a2d26f9b3816d1ef-Paper-Conference.pdf',
  },
  'what-makes-a-memorability': {
    name: 'What Makes a Visualization Memorable',
    task: 'Classify a visualization as having high or low memorability.',
    cite: 'Borkin et al. (2013)',
    url: 'https://doi.org/10.1109/tvcg.2013.234',
  },
  'popquorn-offensiveness': {
    name: 'POPQUORN Offensiveness',
    task: 'Rate how offensive a piece of text is.',
    cite: 'Pei & Jurgens (2023)',
    url: 'https://doi.org/10.18653/v1/2023.law-1.25',
  },
  'popquorn-politeness': {
    name: 'POPQUORN Politeness',
    task: 'Rate the politeness of a request.',
    cite: 'Pei & Jurgens (2023)',
    url: 'https://doi.org/10.18653/v1/2023.law-1.25',
  },
};
for (const [id, info] of Object.entries(study.datasets)) Object.assign(catalog[id], info);
const outcomeNames = {
  aesthetics_first_look: 'Visual appeal at first glance',
  aesthetics_second_look: 'Visual appeal on a closer look',
  rating_AE: 'Aesthetic appeal',
  rating_TRU: 'Trustworthiness',
  rating_TYP: 'Typicality for the category',
  rating_AVG: 'Overall impression',
  rating_US: 'Usability',
  rating_EXMPL: 'How well the site represents its category',
  relevance: 'Relevance',
  irrelevance: 'Irrelevance',
  feasibility: 'Feasibility',
  fp_risk: 'Risk of a false positive',
  imgfit: 'Fit to the image',
  overall: 'Overall quality',
  addedinfo: 'Information added by the description',
  reconstructivity: 'Ability to imagine the image from the description',
  importance: 'Importance of the covered content',
  sus_response: 'Usability survey response',
  word_complexity: 'Word complexity',
  accessibility: 'Figure accessibility',
  ableist_language: 'Ableist language',
  absolute_overlap: 'Overlap between elements',
  absolute_alignment: 'Alignment of elements',
};
function outcomeTitle(key) {
  const [name, context] = key.replace(/^q_/, '').split('.');
  return (
    outcomeNames[name] +
    (context ? (context === 'preimg' ? ' · Before seeing the image' : ' · After seeing the image') : '')
  );
}
function modality(id, mode = catalog[id].mode) {
  return `<span class="modality">${icon(mode === textInput ? 'book-open' : 'image', 16)}${mode}</span>`;
}
function dataGroups() {
  const groups = [];
  function add(title, source, include = () => true) {
    groups.push({ title, ids: Object.keys(catalog).filter((id) => source[id] && include(id)) });
  }
  const isText = (id) => catalog[id].mode === textInput;
  if (g <= 3) {
    add('E1 · User-dependent judgments', study.judgments);
    if (g !== 2) add('E2 · User-independent judgments', study.independent);
  } else if (g <= 6) {
    add('E3 · Personal history', study.history);
  } else if (g === 7) add('E4 · Generated explanations', study.rationale);
  else if (g <= 9) add('E5 · Population distributions', study.forecasts);
  else
    add(
      g === 11 ? 'E6 · Rankings of text items' : 'E6 · Human disagreement',
      study.ranks,
      (id) => g === 10 || isText(id),
    );
  return groups;
}

const rho = (v) => v.toFixed(2).replace('-', '−');
const rpsText = (v) => v.toFixed(3);
function relative(value, base) {
  return base === 0 ? null : (100 * (value - base)) / base;
}
// Show the two original values for zero baselines and increases above 300%.
const useEndpoints = (change) => change === null || change > 300;
const endpointText = ([base, value], format) => format(base) + ' → ' + format(value);
function changeText(n) {
  if (n === null) return '—';
  const abs = Math.abs(n);
  const amount = abs > 0 && abs < 0.05 ? Number(abs.toPrecision(1)).toString() : abs.toFixed(1);
  return (n < 0 ? '−' : n > 0 ? '+' : '') + amount + '%';
}
const raw = (label, format = pct) => ({ label, format });
const delta = (label, pair, unit = pct) => ({ label, format: changeText, bar: true, pair, unit });
const pairAt = (i, j) => (row) => [row[i], row[j]];
const historyChange = (id, method) => study.history[id][method].map(([base, value]) => relative(value, base));
const correlation = (label) => ({ label, format: rho, bar: true, correlation: true });
const fullErrors = (pairs) => errors.map((name, i) => delta(name + ' Δ', pairs[i]));
const prompts = {
  neutral: 'Neutral',
  be_the_user: 'Persona',
  needs_only: 'Relevant need',
  irrelevant_need: 'Unrelated need',
};
const judgmentMeasures = ['Problem detection rate', 'False positive rate', 'Overall error rate'];
const rateChange = 'Δ is the relative change in error';
const rpsColumns = (withProfiles) =>
  withProfiles ? ['Direct', 'Calibrated', 'Direct with profiles'] : ['Direct', 'Single ratings', 'Ranges'];

// Compute each difference before formatting. Keep the numbers with the row for numeric sorting.
function contrasts(values) {
  return values.slice(1).map((v) => relative(v, values[0]));
}
function rankData(entries, first) {
  return {
    first,
    columns: [correlation('Mean rating'), correlation('Disagreement')],
    explanation: 'A value of 1 means identical rankings. Zero means no rank correlation.',
    meaning: 'rank',
    rows: entries.map(([key, v]) => [key, ...v]),
  };
}
function forecastData(entries, first) {
  const detailed = first === 'Task';
  const indices = g === 9 ? [0, 4, 3] : detailed ? [0, 1, 2] : [0, 1];
  const labels = rpsColumns(g === 8).slice(0, indices.length);
  const changes =
    g === 9 ? ['Single Δ', 'Ranges Δ'] : detailed ? ['Calibrated Δ', 'Profiles Δ'] : ['Calibrated Δ'];
  return {
    first,
    columns: [
      ...labels.map((name) => raw(name, rpsText)),
      ...changes.map((label, i) => delta(label, pairAt(0, i + 1), rpsText)),
    ],
    explanation:
      'Δ is the relative change in distribution error (ranked probability score) from direct prompting.',
    rows: entries.map(([key, all]) => {
      const v = indices.map((i) => all[i]);
      return [key, ...v, ...contrasts(v)];
    }),
  };
}
// Both groupings use raw paired scores. Compute relative changes after aggregation.
function datasetValues(exp, id) {
  switch (exp) {
    case 'E1':
    case 'E2': {
      const rates = exp === 'E1' ? study.judgments[id] : study.independent[id];
      return Object.keys(prompts).map((m) => rates[m]);
    }
    case 'E3':
      return [study.history[id].adjust12, study.history[id].few12];
    case 'E4':
      return [study.rationale[id].no_rationale, study.rationale[id].pbj_own];
    case 'E5':
      return study.forecasts[id].overall;
    case 'E6':
      return study.ranks[id].map((v) => v[10]);
  }
}
function comparisonData(exp, entries, first = 'Dataset', breakdown = false) {
  if (exp === 'E1' || exp === 'E2') {
    const dep = exp === 'E1';
    const metric = dep ? g - 1 : 2;
    const methods = g === 3 ? [0, 2, 3] : [0, 1, 2];
    const labels = g === 3 ? ['Relevant Δ', 'Unrelated Δ'] : ['Persona Δ', 'Relevant need Δ'];
    return {
      first,
      columns: [
        ...methods.map((i) => raw(Object.values(prompts)[i])),
        ...labels.map((name, i) => delta(name, pairAt(0, i + 1))),
      ],
      meaning: metric === 0 ? 'detection' : metric === 1 ? 'false' : 'error',
      metric: judgmentMeasures[metric],
      explanation: 'Δ is the relative change from neutral prompting.',
      rows: entries.map(([id, rates]) => {
        const values = methods.map((i) => (dep ? rates[i][metric] : rates[i]));
        return [id, ...values, ...contrasts(values)];
      }),
    };
  }
  if (exp === 'E3' || exp === 'E4') {
    const few = g === 5;
    const label = exp === 'E4' ? '' : few ? 'Few-shot ' : 'Calibrated ';
    const pairs = new Map(
      entries.map(([id, values, baseline]) => {
        const scores =
          exp === 'E4' ? errors.map((_, i) => [values[0][i], values[1][i]]) : values[few ? 1 : 0];
        return [id, few && baseline ? [...scores, baseline] : scores];
      }),
    );
    const paired = (i) => (_, id) => pairs.get(id)[i];
    const includeBaseline = few && !!entries[0][2];
    const reference = exp === 'E4' ? 'Baseline' : 'Neutral';
    return {
      first,
      columns: [
        ...(breakdown ? [raw(reference + ' rating error')] : []),
        raw(label ? label + 'rating error' : 'Rating error'),
        ...(breakdown ? [raw(reference + ' ranking error')] : []),
        raw(label ? label + 'ranking error' : 'Ranking error'),
        ...(few
          ? [
              delta('Rating Δ vs. neutral', paired(0)),
              delta('Ranking Δ vs. neutral', paired(1)),
              ...(includeBaseline ? [delta('Rating Δ vs. non-LLM', paired(2))] : []),
            ]
          : fullErrors([paired(0), paired(1)])),
      ],
      explanation:
        exp === 'E4'
          ? 'Generated explanations added to five ratings. Δ is the relative change in error from ratings alone.'
          : (few ? 'Few-shot prompting' : 'Calibrated history') +
            ' with 12 past ratings. Δ is the relative change in error from ' +
            (includeBaseline ? 'each baseline.' : 'neutral prompting.'),
      rows: Array.from(pairs, ([id, values]) => [
        id,
        ...(breakdown ? values[0] : [values[0][1]]),
        ...(breakdown ? values[1] : [values[1][1]]),
        ...values.map(([base, value]) => relative(value, base)),
      ]),
    };
  }
  return exp === 'E5' ? forecastData(entries, first) : rankData(entries, first);
}

function promptScores(id) {
  const dep = study.judgments[id];
  const index = dep ? g - 1 : 0;
  const measures = dep ? judgmentMeasures : [judgmentMeasures[2]];
  const reference = dep ? dep.neutral[index] : study.independent[id].neutral;
  if (reference === 0) {
    // All four relative changes would be undefined. Compare the rates directly.
    return resultTable({
      title: measures[index] + ' by prompt',
      first: 'Prompt',
      explanation: 'Neutral prompting produced no false positives.',
      meaning: 'rate',
      columns: [
        ...(showRaw ? measures.flatMap((name, i) => (i === index ? [] : [raw(name)])) : []),
        { ...raw(measures[index]), bar: true },
      ],
      rows: Object.entries(prompts).map(([m, name]) => [
        name,
        ...(showRaw ? dep[m].filter((_, i) => i !== index) : []),
        dep[m][index],
      ]),
    });
  }
  return resultTable({
    title: measures[index] + ' by prompt',
    first: 'Prompt',
    explanation: 'Δ is the relative change from neutral prompting.',
    meaning: dep && g === 1 ? 'detection' : dep && g === 2 ? 'false' : 'error',
    columns: [
      ...measures.map((name) => raw(name)),
      delta(['Detection Δ', 'False positive Δ', 'Error Δ'][dep ? g - 1 : 2], (row) => [
        reference,
        row[index],
      ]),
    ],
    rows: Object.entries(prompts).map(([m, name]) => {
      const values = dep ? dep[m] : [study.independent[id][m]];
      return [name, ...values, relative(values[index], reference)];
    }),
  });
}
function explanationScores(id) {
  const d = study.rationale[id];
  return resultTable({
    title: 'Rating and ranking error with generated explanations',
    experiment: 'E4',
    first: 'Measure',
    columns: [raw('Ratings only'), raw('With explanations'), delta('Error Δ', pairAt(0, 1))],
    explanation: 'Compared with five ratings alone. ' + rateChange + '.',
    rows: errors.map((name, i) => [
      name,
      d.no_rationale[i],
      d.pbj_own[i],
      relative(d.pbj_own[i], d.no_rationale[i]),
    ]),
  });
}
function personalScores(id) {
  const methods = g === 5 ? ['few', 'adjust'] : ['adjust', 'few'];
  let html = resultTable({
    title: 'Rating and ranking error by history length',
    experiment: 'E3',
    first: 'Method',
    columns: [
      raw('Neutral rating error'),
      raw('Rating error'),
      raw('Neutral ranking error'),
      raw('Ranking error'),
      ...fullErrors([pairAt(0, 1), pairAt(2, 3)]),
    ],
    explanation: 'Compared with neutral prompting. ' + rateChange + '.',
    rows: methods.flatMap((m) =>
      lengths.map((k) => [
        (m === 'few' ? 'Few-shot' : 'Calibrated') + ' · ' + k + (k === 1 ? ' rating' : ' ratings'),
        ...study.history[id][m + k].flat(),
        ...historyChange(id, m + k),
      ]),
    ),
  });
  if (g === 5)
    html += resultTable({
      title: 'Rating error with the same history',
      experiment: 'E3',
      first: 'Past ratings',
      columns: [raw('Non-LLM baseline'), raw('Few-shot'), delta('Error Δ', pairAt(0, 1))],
      explanation: 'Few-shot prompting compared with the similarity-weighted baseline. ' + rateChange + '.',
      rows: lengths.map((k) => {
        const [few, base] = study.baselines[id][k];
        return [k + (k === 1 ? ' rating' : ' ratings'), base, few, relative(few, base)];
      }),
    });
  if (g === 6 && study.rationale[id]) html += explanationScores(id);
  return html;
}
function forecastScores(id) {
  const data = forecastData(
    Object.entries(study.forecasts[id].tasks).map(([k, v]) => [outcomeTitle(k), v]),
    'Task',
  );
  return resultTable({ title: 'Distribution error by task', experiment: 'E5', ...data });
}
function rankScores(id) {
  const groups = study.groupRanks[id];
  const data = rankData(
    Object.entries(study.rankTasks[id]).map(([k, v]) => [outcomeTitle(k), v]),
    'Task',
  );
  let html = resultTable({ title: 'Rank correlation with human ratings by task', experiment: 'E6', ...data });
  if (groups)
    html += resultTable({
      title: 'Rank correlation within and between groups',
      experiment: 'E6',
      first: 'Measure',
      columns: [correlation('Rank correlation')],
      meaning: 'rank',
      explanation: 'Agreement between model and human rankings.',
      rows: [
        ['Ratings within groups', groups[0]],
        ['Differences between groups', groups[1]],
      ],
    });
  return html;
}

const scales = {
  error: ['Less error', 'More error'],
  false: ['Fewer false positives', 'More false positives'],
  detection: ['Fewer detected', 'More detected'],
  rank: ['Negative', 'Positive'],
};
// Do not let a comparison displayed as endpoints stretch the shared bar scale.
const asPair = (col, v) => col.pair && useEndpoints(v);
const barValue = (col, v) => col.bar && !asPair(col, v);
function axisMax(data) {
  const peak = Math.max(
    ...data.rows.flatMap(([, ...values]) =>
      values.map((v, i) => (barValue(data.columns[i], v) ? Math.abs(v) : 0)),
    ),
  );
  if (data.meaning === 'rank') return Math.max(1, Math.ceil(peak * 10) / 10);
  if (!peak) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(peak))) / 2;
  return Number((Math.ceil(peak / step) * step).toPrecision(3));
}
function directionKey(data) {
  if (
    data.meaning === 'rate' ||
    !data.rows.some(([, ...values]) => values.some((v, i) => barValue(data.columns[i], v)))
  )
    return '';
  const limit = data.limit + (data.meaning === 'rank' ? '' : '%');
  const [left, right] = scales[data.meaning || 'error'];
  return `<div class="key ${data.meaning === 'detection' || data.meaning === 'rank' ? 'positive-good' : ''}">
    <span>${left}</span><span class="key-scale"><b>−${limit}</b><span class="key-axis" aria-hidden="true"></span><b>+${limit}</b></span><span>${right}</span></div>`;
}
function cellText(data, col, value, id) {
  return asPair(col, value) ? endpointText(col.pair(data.full.get(id), id), col.unit) : col.format(value);
}
function numberCell(data, col, value, id) {
  const formatted = cellText(data, col, value, id);
  let visual = '';
  if (col.bar && data.meaning === 'rate') {
    visual = `<span class="rate-axis" aria-hidden="true"><i style="width:${(100 * value) / data.limit}%"></i></span>`;
  } else if (barValue(col, value)) {
    const highGood = ['detection', 'rank'].includes(data.meaning);
    const tone = value === 0 ? 'same' : value > 0 === highGood ? 'teal' : 'bronze';
    visual = `<span aria-hidden="true" class="zero-axis ${tone} ${value < 0 ? 'negative' : ''}" data-value="${value}" style="--extent:${(Math.abs(value) / data.limit) * 50}%"><i></i></span>`;
  }
  return `<span class="numeric ${col.bar ? 'with-bar' : ''}" data-label="${col.label}">
    <span class="mobile-label" aria-hidden="true">${col.label}</span>
    <b class="${asPair(col, value) ? 'rate-pair' : ''}">${formatted}</b>${visual}</span>`;
}
function columnTitles(data) {
  return [data.first, ...data.columns.map((c) => c.label)];
}
function head(data, nested) {
  return columnTitles(data)
    .map((text, index) => {
      const label =
        data.rows.length > 1
          ? `<button class="sort-key" data-index="${index}" type="button"><span>${text}</span><span class="sort-arrow" aria-hidden="true"></span></button>`
          : text;
      return nested
        ? `<th scope="col">${data.rows.length > 1 ? '<span class="header-name">' + text + '</span>' : ''}${label}</th>`
        : label;
    })
    .join('');
}
function mobileSort(data) {
  if (data.rows.length === 1) return '';
  return `<div class="mobile-sort"><label>Sort by<select>${columnTitles(data)
    .map((c, i) => `<option value="${i}">${c}</option>`)
    .join('')}</select></label>
    <button class="order-button" type="button" aria-label="Reverse sort direction"><span class="sort-arrow" aria-hidden="true"></span></button></div>`;
}
// Keep sort keys tied to their labels when the optional columns change.
let showRaw = false;
function visibleData(data) {
  // Keep the source quantities available even when the raw columns are hidden.
  data.full = new Map(data.rows.map(([id, ...values]) => [id, values]));
  if (showRaw || data.meaning === 'rank') return data;
  return {
    ...data,
    columns: data.columns.filter((c) => c.bar),
    rows: data.rows.map(([id, ...values]) => [id, ...values.filter((v, i) => data.columns[i].bar)]),
  };
}
function resultTable(source) {
  const data = visibleData(source);
  const { columns, rows } = data;
  if (
    g === 9 &&
    rows.every(([, ...values]) => values.every((v, i) => !columns[i].bar || asPair(columns[i], v)))
  ) {
    data.explanation =
      'Each arrow shows the distribution error for direct prompting followed by the panel’s error.';
  }
  data.limit = axisMax(data);
  const body = rows
    .map(
      ([name, ...nums]) =>
        `<tr><th scope="row">${name}</th>${nums.map((v, i) => `<td data-value="${v ?? ''}">${numberCell(data, columns[i], v, name)}</td>`).join('')}</tr>`,
    )
    .join('');
  return `<section class="task-chart sortable">
    <h6>${data.title}${data.experiment ? ' <span class="experiment-code">' + data.experiment + '</span>' : ''}</h6><p>${data.explanation}</p>${directionKey(data)}
    ${mobileSort(data)}
    <table class="outcomes" aria-label="${data.title}" style="--raw:${columns.filter((c) => !c.bar).length};--bars:${columns.filter((c) => c.bar).length}">
    <thead><tr>${head(data, true)}</tr></thead><tbody>${body}</tbody></table>
  </section>`;
}
function groupData({ title, ids }, models) {
  const exp = title.split(' ')[0];
  const entries = models
    ? Object.entries(models)
        .filter(([id]) => id.startsWith(exp + '-'))
        .map(([id, row]) => [id, row.overall, row.baseline])
    : ids.map((id) => [id, datasetValues(exp, id), g === 5 ? [...study.baselines[id][12]].reverse() : null]);
  const data = visibleData(comparisonData(exp, entries, models ? 'Model' : 'Dataset'));
  const metric =
    data.metric ||
    (g <= 7
      ? 'Rating and ranking error'
      : g <= 9
        ? 'Distribution error'
        : 'Rank correlation with human ratings');
  return { data, metric, exp };
}
function renderGroup(group, selected, models) {
  const { title } = group;
  const { data, metric, exp } = groupData(group, models);
  const { columns, rows } = data;
  data.limit = axisMax(data);
  const count = columns.filter((c) => c.bar).length;
  const fixed = columns.length - count;
  const tracks = columns.map((c) => (c.bar ? 'minmax(0,1.42fr)' : 'minmax(0,1fr)')).join(' ');
  const rendered = rows
    .map(([id, ...nums]) => {
      const label = nums.map((v, i) => columns[i].label + ' ' + cellText(data, columns[i], v, id)).join(', ');
      const { name, mode } = (models || catalog)[id];
      return `<details data-id="${id}" data-mode="${mode}" data-name="${name}" ${selected.has(id) ? 'open' : ''}>
      <summary aria-label="${name}, ${mode}. ${label}">
      <span class="ds-title">${icon('chevron-right', 18)}<span>${name}${modality(id, mode)}</span></span>
      ${nums.map((v, i) => `<span class="ds-value" data-value="${v ?? ''}">${numberCell(data, columns[i], v, id)}</span>`).join('')}
      </summary></details>`;
    })
    .join('');
  return `<section class="ds-group sortable" data-experiment="${exp}" style="--grid:minmax(0,2.1fr) ${tracks};--raw:${fixed};--bars:${count}">
    <div class="chart-intro"><h4>${metric}</h4><span class="experiment-name">${title}</span><p>${data.explanation}</p>${directionKey(data)}</div>
    ${mobileSort(data)}<div class="ds-keys">${head(data, false)}</div>
    <div class="ds-rows">${rendered}</div></section>`;
}
// Sort by the comparison that motivates each guideline. A lower error is better.
function defaultSort(section, nested) {
  const e2 = section.closest('.ds-group').dataset.experiment === 'E2';
  const [label, direction] = {
    1: ['Persona Δ', e2 ? 1 : -1],
    2: ['Persona Δ', -1],
    3: ['Unrelated Δ', -1],
    4: ['Rating error Δ', 1],
    5: [nested && !inModels ? 'Rating error Δ' : 'Rating Δ vs. neutral', 1],
    6: ['Ranking error Δ', -1],
    7: ['Rating error Δ', -1],
    8: ['Calibrated Δ', 1],
    9: ['Single Δ', -1],
    10: ['Disagreement', 1],
    11: ['Mean rating', 1],
  }[g];
  return { label, direction };
}
function setSortIcon(button, direction) {
  button.dataset.order = direction;
  const symbol = { ascending: 'arrow-up', descending: 'arrow-down', none: 'chevrons-up-down' };
  button.querySelector('.sort-arrow').innerHTML = icon(symbol[direction], 16);
}
function activateSort(section, choices) {
  const nested = section.classList.contains('task-chart');
  const body = section.querySelector(nested ? 'tbody' : '.ds-rows');
  const rows = Array.from(body.children);
  if (rows.length < 2) return;
  const keys = Array.from(section.querySelector(nested ? 'thead' : '.ds-keys').querySelectorAll('button'));
  const select = section.querySelector('.mobile-sort select');
  const reverse = section.querySelector('.order-button');
  const compareText = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
  const values = rows.map((row) => {
    const name = nested ? row.querySelector('th').textContent : row.dataset.name;
    const cells = nested ? row.querySelectorAll('td') : row.querySelectorAll('summary .ds-value');
    return [name, ...Array.from(cells, (c) => (c.dataset.value === '' ? null : Number(c.dataset.value)))];
  });
  const title = section.querySelector(nested ? 'h6' : 'h4').textContent;
  const id = (section.closest('details')?.dataset.id || section.dataset.experiment) + title;
  let active = -1,
    sign = 1;
  function sort(index, order, announce = true) {
    active = index;
    sign = order;
    choices.set(id, { label: keys[index].textContent, direction: sign });
    const direction = sign === 1 ? 'ascending' : 'descending';
    const indices = rows.map((_, i) => i);
    indices.sort((a, b) => {
      const x = values[a][index],
        y = values[b][index];
      if (x === null || y === null) return (x === null) - (y === null);
      return sign * (index === 0 ? compareText.compare(x, y) : x - y) || a - b;
    });
    // Move existing rows so open details and task sort choices survive a dataset sort.
    for (const i of indices) {
      const row = rows[i];
      if (!nested) {
        const cells = row.querySelector('summary').children;
        Array.from(cells).forEach((cell, j) => cell.classList.toggle('sorted-cell', j === index));
      }
      body.appendChild(row);
    }
    keys.forEach((key, i) => {
      const state = i === index ? direction : 'none';
      setSortIcon(key, state);
      key.setAttribute(
        'aria-label',
        key.textContent +
          (i === index ? ', sorted ' + direction : '') +
          '. Sort ' +
          (i === index && sign === 1 ? 'descending' : 'ascending'),
      );
      if (nested) {
        if (i === index) key.parentElement.setAttribute('aria-sort', state);
        else key.parentElement.removeAttribute('aria-sort');
      }
    });
    select.value = index;
    setSortIcon(reverse, direction);
    reverse.setAttribute(
      'aria-label',
      keys[index].textContent + ' sorted ' + direction + '. Reverse sort order',
    );
    if (announce)
      $('live').textContent = title + ' sorted by ' + keys[index].textContent + ', ' + direction + '.';
  }
  keys.forEach((button, i) => (button.onclick = () => sort(i, i === active ? -sign : 1)));
  select.onchange = () => sort(Number(select.value), 1);
  reverse.onclick = () => sort(active < 0 ? Number(select.value) : active, -sign);
  const initial =
    nested && section.querySelector('.rate-axis')
      ? { label: 'False positive rate', direction: -1 }
      : defaultSort(section, nested);
  const preferred = choices.get(id) || initial;
  let index = keys.findIndex((k) => k.textContent === preferred.label);
  if (index >= 0) sort(index, preferred.direction, false);
  else {
    index = keys.findIndex((k) => k.textContent === initial.label);
    if (index < 0)
      index = keys.findIndex((k) => k.textContent.includes('Δ') || k.textContent.includes('correlation'));
    sort(index < 0 ? 0 : index, initial.direction, false);
  }
}

function taskResults(id) {
  let task = catalog[id].task;
  if (g >= 4 && g <= 7) {
    if (id === 'homepage') task = 'Rate the trustworthiness of a website from its homepage screenshot.';
    if (id === 'aesthetics-distributions') task = 'Rate the visual appeal of a webpage at first glance.';
  }
  const body =
    g <= 3
      ? promptScores(id)
      : g <= 6
        ? personalScores(id)
        : g === 7
          ? explanationScores(id)
          : g <= 9
            ? forecastScores(id)
            : rankScores(id);
  return `<div class="task-results"><h5>${task}</h5>${body}</div>`;
}

function modelBreakdown(entry, exp, metric) {
  const datasets = Object.entries(entry.datasets).map(([id, scores]) => [catalog[id].name, scores]);
  let body = resultTable({
    title: metric + ' by dataset',
    experiment: exp,
    ...comparisonData(exp, datasets, 'Dataset', true),
  });
  // This paired comparison was released per model and modality, across participants.
  if (g === 5) {
    const [base, few] = entry.baseline;
    body += resultTable({
      title: 'Rating error with the same history',
      experiment: exp,
      first: 'Past ratings',
      columns: [raw('Non-LLM baseline'), raw('Few-shot'), delta('Error Δ', pairAt(0, 1))],
      explanation: 'Few-shot prompting compared with the similarity-weighted baseline across participants.',
      rows: [['12 ratings', base, few, relative(few, base)]],
    });
  }
  return `<div class="task-results"><h5 class="sr">${entry.name} · ${entry.mode}</h5>${body}</div>`;
}

let modelRequest;
function loadModels() {
  if (window.modelResults) return Promise.resolve();
  if (!modelRequest) {
    modelRequest = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = paths ? '/model-data.js' : 'model-data.js';
      script.onload = () => (window.modelResults ? resolve() : reject());
      script.onerror = reject;
      document.head.append(script);
    }).catch((error) => {
      modelRequest = null;
      throw error;
    });
  }
  return modelRequest;
}

function datasetList(groups, selected) {
  const page = $('datasets');
  const all = groups.flatMap((section) => section.ids);
  const modes = [textInput, visual].filter((mode) => all.some((id) => catalog[id].mode === mode));
  page.innerHTML = `<h3 id="ds-title" class="sr"></h3>
   <section id="results-methods" aria-labelledby="results-methods-title">
     <div class="method-heading"><h4 id="results-methods-title">Methods compared</h4>${learnButton()}</div>
     ${methodList(g, 'results')}
   </section>
   <div class="ds-actions">
   <div id="result-mode" role="group" aria-label="Group results">
     <button type="button" data-view="datasets">By dataset</button>
     <button type="button" data-view="models">By model</button>
   </div>
   ${g <= 9 ? '<label class="raw-toggle"><input type="checkbox" id="ds-raw" ' + (showRaw ? 'checked' : '') + '>Show raw values</label>' : ''}
   ${modes.length > 1 ? `<select aria-label="Filter by modality" id="ds-filter"><option value="">All modalities</option>${modes.map((m) => `<option>${m}</option>`).join('')}</select>` : ''}
   <button id="ds-expand"></button></div><div id="ds-groups"></div>`;
  const target = $('ds-groups');
  const toggle = $('ds-expand');
  const buttons = page.querySelectorAll('#result-mode button');
  const choices = { datasets: new Map(), models: new Map() };
  const open = new Set(selected ? [selected] : []);
  let details = [];
  let models;
  let view;
  function showTasks(el) {
    if (!el.open || el.querySelector('.task-results')) return;
    const id = el.dataset.id;
    const group = el.closest('.ds-group');
    const html = models
      ? modelBreakdown(models[id], group.dataset.experiment, group.querySelector('h4').textContent)
      : taskResults(id);
    el.insertAdjacentHTML('beforeend', html);
    el.querySelectorAll('.task-chart').forEach((section) => activateSort(section, choices[view]));
  }
  function remember() {
    for (const el of details) {
      if (el.open) open.add(el.dataset.id);
      else open.delete(el.dataset.id);
      el.ontoggle = null;
    }
    details = [];
  }
  function render() {
    remember();
    target.innerHTML = groups.map((group) => renderGroup(group, open, models)).join('');
    target.querySelectorAll('.ds-group').forEach((section) => activateSort(section, choices[view]));
    details = Array.from(target.querySelectorAll('details'));
    details.forEach((el) => {
      showTasks(el);
      el.ontoggle = () => {
        showTasks(el);
        update();
      };
    });
    toggle.disabled = false;
    filter();
  }
  const active = () => details.filter((el) => !el.hidden);
  function update() {
    toggle.textContent = active().every((el) => el.open) ? 'Collapse all' : 'Expand all';
  }
  toggle.onclick = () => {
    const visible = active(),
      next = !visible.every((el) => el.open);
    visible.forEach((el) => {
      el.open = next;
      showTasks(el);
    });
    update();
  };
  function filter() {
    const mode = $('ds-filter')?.value;
    details.forEach((el) => (el.hidden = Boolean(mode && el.dataset.mode !== mode)));
    target
      .querySelectorAll('.ds-group')
      .forEach((section) => (section.hidden = !section.querySelector('details:not([hidden])')));
    const count = new Set(active().map((el) => el.dataset.name)).size;
    $('dataset-count').textContent = count;
    $('live').textContent = count + (models ? ' models shown' : ' datasets shown');
    update();
  }
  async function switchView(next) {
    view = next;
    buttons.forEach((button) => button.setAttribute('aria-pressed', button.dataset.view === view));
    $('ds-title').textContent = view === 'models' ? 'Results by model' : 'Results by dataset';
    models = null;
    $('dataset-count').textContent = '';
    if (view === 'models') {
      if (!window.modelResults) {
        remember();
        toggle.disabled = true;
        toggle.textContent = 'Expand all';
        target.innerHTML = '<p role="status">Loading model results…</p>';
        try {
          await loadModels();
        } catch {
          if (target.isConnected && view === 'models') {
            target.innerHTML =
              '<p role="alert">Couldn’t load model results. <button class="retry">Try again</button></p>';
            target.querySelector('button').onclick = () => switchView('models');
          }
          return;
        }
        if (!target.isConnected || view !== 'models' || !inModels || page.hidden || $('guide').hidden) return;
      }
      models = {};
      for (const group of groups) {
        const exp = group.title.split(' ')[0];
        window.modelResults[exp].forEach((row, i) => {
          if (modes.includes(row.mode)) models[exp + '-' + i] = row;
        });
      }
    }
    render();
  }
  buttons.forEach((button) => {
    button.onclick = () => {
      if (button.dataset.view === view) return;
      inModels = button.dataset.view === 'models';
      history.pushState(null, '', guidelineURL(g, resultPath()));
      showGuideline();
      switchView(button.dataset.view);
    };
  });
  if ($('ds-filter'))
    $('ds-filter').onchange = () => {
      if (details.length) filter();
    };
  if ($('ds-raw'))
    $('ds-raw').onchange = (e) => {
      showRaw = e.target.checked;
      if (details.length) render();
    };
  switchView(inModels ? 'models' : 'datasets');
}

function initLibrary() {
  const experiments = {
    E1: [1, 'User-dependent judgments'],
    E2: [1, 'User-independent judgments'],
    E3: [4, 'Personal history'],
    E4: [7, 'Generated explanations'],
    E5: [8, 'Population distributions'],
    E6: [10, 'Human disagreement'],
  };
  const ids = Object.keys(catalog);
  const peak = Math.max(...ids.map((id) => catalog[id].items));
  const search = $('library-search'),
    mode = $('library-mode'),
    exp = $('library-exp');
  exp.options.length = 1;
  for (const [code, [, name]] of Object.entries(experiments)) exp.add(new Option(code + ' · ' + name, code));
  const list = $('library-list');
  let field = 'name',
    order = 1;
  function refresh() {
    const query = search.value.trim().toLowerCase();
    const filtered = ids.filter((id) => {
      const d = catalog[id];
      return (
        (!mode.value || d.mode === mode.value) &&
        (!exp.value || d.counts[exp.value]) &&
        [d.name, d.task, d.cite].join(' ').toLowerCase().includes(query)
      );
    });
    const amount = (d) => (exp.value ? d.counts[exp.value] : d.items);
    const people = (d) => d.people[exp.value || 'all'];
    const metric = field === 'people' ? people : amount;
    filtered.sort((a, b) => {
      const x = catalog[a],
        y = catalog[b];
      const byName = x.name.localeCompare(y.name, 'en');
      if (field === 'name') return order * byName;
      const left = metric(x),
        right = metric(y);
      if (left === null || right === null) return (left === null) - (right === null) || byName;
      return order * (left - right) || byName;
    });
    const total = filtered.reduce((sum, id) => sum + amount(catalog[id]), 0);
    const count = filtered.length;
    $('library-summary').textContent =
      count +
      ' dataset' +
      (count === 1 ? '' : 's') +
      ' · ' +
      total.toLocaleString('en-US') +
      ' unique study item' +
      (total === 1 ? '' : 's') +
      (exp.value ? ' in ' + exp.value : '');
    $('live').textContent =
      $('library-summary').textContent +
      ', sorted by ' +
      field +
      (order === 1 ? ' ascending' : ' descending');
    const head = (key, label) =>
      `<button data-sort="${key}" class="sort-key" aria-label="Sort by ${label}${field === key ? ', sorted ' + (order === 1 ? 'ascending' : 'descending') : ''}">${label}<span aria-hidden="true" class="sort-arrow"></span></button>`;
    const shade = (key) => (field === key ? ' sorted-cell' : '');
    list.innerHTML =
      `<div class="library-row library-head">${head('name', 'Dataset')}<span>Task</span>${head('items', exp.value ? exp.value + ' items' : 'Unique items')}${head('people', 'People')}<span>Items by experiment</span></div>` +
      filtered
        .map((id) => {
          const { name, cite, url, task, counts } = catalog[id];
          const links = Object.keys(experiments)
            .filter((e) => counts[e] && (!exp.value || e === exp.value))
            .map((e) => {
              const [guideline, title] = experiments[e];
              return `<a href="${guidelineURL(guideline, '/datasets/' + id)}" title="${title}" aria-label="${name}, ${e} · ${title}, ${counts[e]} items. View results"><b>${e}</b> ${counts[e]}</a>`;
            })
            .join('');
          const n = amount(catalog[id]);
          const count = people(catalog[id]);
          const participantText =
            count === null
              ? '<span class="sr">Participant count unavailable</span><b aria-hidden="true" title="Participant count unavailable">—</b>'
              : count.toLocaleString('en-US');
          return `<section class="library-row"><div class="lib-name${shade('name')}"><h2>${name}</h2><a href="${url}" class="citation" target="_blank" rel="noopener" aria-label="${name} source, ${cite} (opens in a new tab)">${cite} ${icon('external-link', 16)}</a></div>
     <div class="lib-task">${modality(id)}<p>${task}</p></div>
     <div class="lib-total${shade('items')}">${n} <span>${exp.value || 'unique'} items</span><i style="--size:${(n / peak) * 100}%" aria-hidden="true"></i></div>
     <div class="lib-people${shade('people')}">${participantText} <span aria-hidden="true">people</span>${count === null ? '' : '<b class="sr"> people</b>'}</div>
     <div class="lib-links">${links}</div></section>`;
        })
        .join('') +
      (count ? '' : '<p class="empty">No datasets match. Try a different search or filter.</p>');
    for (const button of list.querySelectorAll('button')) {
      const key = button.dataset.sort;
      setSortIcon(button, key === field ? (order === 1 ? 'ascending' : 'descending') : 'none');
      button.onclick = () => {
        order = key === field ? -order : key === 'name' ? 1 : -1;
        field = key;
        refresh();
        list.querySelector('[data-sort="' + field + '"]').focus({ preventScroll: true });
      };
    }
  }
  search.oninput = mode.onchange = exp.onchange = refresh;
  refresh();
}
