// Short labels paraphrase each dataset's two prompts in study.prompts, in the same order.
// Keep every E1/E2 dataset, including ties and reversals. The first is the canonical G3 card.
const memory = 'Recognize images later';
const simple = 'Understand hard words';
const web = 'Complete web tasks';
const pressure = 'Avoid manipulation';
const prompts = {
  dark_patterns: [
    'Error rate when spotting deceptive shopping designs',
    pressure,
    'Read color-coded figures',
  ],
  ads_inaccessibility: [
    'Error rate when checking ads for low-vision access',
    'Read ads with low vision',
    memory,
  ],
  'alttext-itstrained': [
    'Error rate when judging photo clarity for alt text',
    'See photos clearly',
    memory,
  ],
  contextref: ['Error rate when evaluating captions in context', 'Match captions to context', memory],
  'cvd-figures': [
    'Error rate when checking figures for color accessibility',
    'Read color-coded figures',
    simple,
  ],
  kreiss: ['Error rate when evaluating image descriptions', 'Get accurate descriptions', memory],
  slideaudit: ['Error rate when spotting slide design problems', 'View well-designed slides', simple],
  'vizwiz-captions': ['Error rate when checking photo captions', 'Get accurate captions', memory],
  'vizwiz-lf': ['Error rate when judging if a photo answers a question', 'Get a clear answer', memory],
  'what-makes-a-memorability': [
    'Error rate when predicting which charts people recall',
    'Remember charts',
    'Identify table headers',
  ],
  autalic: ['Error rate when spotting ableist language about autism', 'Avoid ableist language', web],
  easier: ['Error rate when spotting difficult Spanish words', 'Read plain language', web],
  tabular_accessibility: [
    'Error rate when checking table accessibility',
    'Use a screen reader',
    pressure,
  ],
  mind2web: [
    'Error rate when choosing the next element on a page',
    'Select the right element',
    pressure,
  ],
  persona2web_objective: [
    'Error rate when applying stated web preferences',
    'Honor user preferences',
    simple,
  ],
  webarena: ['Error rate when completing web tasks', web, pressure],
  dont_click_ruc: [
    'Error rate when choosing between similar click targets',
    'Avoid decoy buttons',
    simple,
  ],
  muianno: ['Error rate when identifying mobile interface elements', 'Find the right control', simple],
};

module.exports = function needs(study) {
  const sources = [...Object.keys(study.judgments), ...Object.keys(study.independent)];
  if (sources.length !== Object.keys(prompts).length || sources.some((id) => !prompts[id]))
    throw Error('Update G3 labels for the current E1 and E2 datasets.');
  return Object.entries(prompts).map(([id, [caption, relevant, unrelated]]) => {
    const rate = (key) => (study.judgments[id]?.[key][2] ?? study.independent[id][key]).toFixed(1);
    const values = [rate('needs_only'), rate('irrelevant_need')];
    const labels = [relevant, unrelated];
    const description = `${caption}. The error rate was ${values[0]}% for the relevant need “${relevant}” and ${values[1]}% for the irrelevant need “${unrelated}”.`;
    return { id, caption, labels, values, description };
  });
};
