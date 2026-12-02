// Affiliation lines: for every held name in scope and every dataset text that prints it,
// the passage of the text read that ties the printed name to an institution, or the reason
// there is none. Run: node research/held-persons/affiliations.mjs
// -> research/held-persons/drafts/affiliations.json
// The spec below is authored by reading each text's byline (see pack.md, "Affiliation lines").
// Modes:
//   anchors: [..]    the name's affiliation is the first of these strings printed after it
//                    (or, with before: true, the nearest printed before it);
//   marks: {m: aff}  the name is followed by a mark (digit or symbol) keyed to an affiliation;
//   names: {form: {aff, fragments}}  explicit fragments for names the general rule cannot read;
//   none: reason     the text prints no per-author affiliation.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { cachedText, quoteFound, normalise } from './tools.mjs';

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const inv = read('research/held-persons/inventory.json');
const scope = read('research/held-persons/scope.json');
const bylines = read('research/held-persons/bylines.json');

const OPENAI = { anchors: ['OpenAI'] };
const DM_COPYRIGHT = (y) => ({
  none: `The text prints no per-author affiliation; its first page carries the line “© ${y} DeepMind. All rights reserved” and DeepMind e-mail addresses for the corresponding authors only.`,
  copyright: `© ${y} DeepMind. All rights reserved`,
});
const BYLINE = (publisher) => ({
  none: `A post on ${publisher}'s own site; the byline names the authors without an affiliation line.`,
  institutionByline: publisher,
});
const NATURE = (aff) => ({ group: aff });

export const SPEC = {
  'kp-deep-residual-learning-image-recognition-2015': {
    anchors: ['Microsoft Research'],
    before: ['Jian Sun'],
  },
  'kp-faster-r-cnn-towards-real-2015': { anchors: ['Microsoft Research'] },
  'kp-delving-deep-into-rectifiers-surpassing-2015': {
    anchors: ['Microsoft Research'],
  },
  'kp-xgboost-scalable-tree-boosting-system-2016': {
    anchors: ['University of Washington'],
  },
  'kp-why-should-i-trust-you-2016': { anchors: ['University of Washington'] },
  'kp-going-deeper-convolutions-2014': {
    anchors: [
      'Google Inc.',
      'University of North Carolina, Chapel Hill',
      'University of Michigan',
    ],
  },
  'kp-ssd-single-shot-multibox-detector-2015': {
    marks: {
      1: 'UNC Chapel Hill',
      2: 'Google Inc.',
      3: 'University of Michigan, Ann-Arbor',
    },
  },
  'kp-language-models-few-shot-learners-2020': OPENAI,
  'instructgpt-paper': OPENAI,
  'scaling-laws': OPENAI,
  'human-preferences-paper': {
    names: {
      'Tom B Brown': {
        aff: null,
        fragments: ['Tom B Brown'],
        note: 'Printed with a personal e-mail address (not recorded here) and no affiliation.',
      },
    },
  },
  'kp-evaluating-large-language-models-trained-2021': {
    marks: {
      1: 'OpenAI, San Francisco, California, USA',
      2: 'Anthropic AI, San Francisco, California, USA',
    },
  },
  'tensor-programs-v': {
    key: 'x-tensor-programs-v-pdf',
    marks: { '×': 'Microsoft Corporation', '◦': 'OpenAI' },
  },
  'kp-training-verifiers-solve-math-word-2021': {
    email: '@openai.com',
    none: 'The first page prints each author with an openai.com e-mail address and no affiliation line.',
  },
  'kp-dropout-simple-way-prevent-neural-2014': {
    anchors: ['Department of Computer Science University of Toronto'],
  },
  'kp-distilling-knowledge-neural-network-2015': { anchors: ['Google Inc.'] },
  'th-lbh-2015': {
    marks: {
      4: 'Google, 1600 Amphitheatre Parkway',
      5: 'Department of Computer Science, University of Toronto',
    },
    multi: true,
  },
  'summarize-feedback-paper': OPENAI,
  'kp-hellaswag-can-machine-really-finish-2019': {
    marks: {
      '♠': 'Paul G. Allen School of Computer Science & Engineering, University of Washington',
      '♥': 'Allen Institute for Artificial Intelligence',
    },
    multi: true,
  },
  'kp-you-only-look-once-unified-2015': {
    anchors: ['University of Washington'],
  },
  'kp-llama-2-open-foundation-fine-2023': { anchors: ['GenAI, Meta'] },
  'kp-graph-attention-networks-2017': {
    anchors: ['per Computador, UAB', 'Institute for Learning Algorithms'],
  },
  'kp-imagenet-classification-deep-convolutional-neural-2012': {
    anchors: ['University of Toronto'],
  },
  'kp-triviaqa-large-scale-distantly-supervised-2017': {
    marks: {
      '†': 'Paul G. Allen School of Computer Science & Engineering, Univ. of Washington',
    },
  },
  'kp-roberta-robustly-optimized-bert-pretraining-2019': {
    marks: {
      '†': 'Paul G. Allen School of Computer Science & Engineering, University of Washington',
      '§': 'Facebook AI',
    },
  },
  'kp-exploring-limits-transfer-learning-unified-2019': { anchors: ['Google'] },
  'kp-palm-scaling-language-modeling-pathways-2022': {
    anchors: ['Google Research'],
  },
  'kp-chain-thought-prompting-elicits-reasoning-2022': {
    marks: { 1: 'Google Brain' },
  },
  'kp-self-consistency-improves-chain-thought-2022': {
    anchors: ['Google Research, Brain Team'],
  },
  'kp-lamda-language-models-dialog-applications-2022': {
    none: 'The arXiv v1 text prints the author list without affiliations or e-mail addresses.',
  },
  'kp-measuring-massive-multitask-language-understanding-2020': {
    anchors: ['UC Berkeley', 'UIUC', 'Columbia University', 'UChicago'],
  },
  'kp-measuring-mathematical-problem-solving-math-2021': {
    anchors: ['UC Berkeley', 'UChicago'],
  },
  'kp-megatron-lm-training-multi-billion-2019': {
    marks: { 2: 'NVIDIA Corporation' },
    multi: true,
  },
  'kp-deep-contextualized-word-representations-2018': {
    marks: {
      '∗': 'Paul G. Allen School of Computer Science & Engineering, University of Washington',
    },
  },
  'kp-boolq-exploring-surprising-difficulty-natural-2019': {
    marks: {
      '∗': 'Paul G. Allen School of CSE, University of Washington',
      '†': 'Google AI Language',
    },
  },
  'kp-natural-questions-benchmark-question-answering-2019': {
    anchors: ['Google Research'],
  },
  'kp-program-synthesis-large-language-models-2021': {
    anchors: ['Google Research'],
  },
  'kp-gshard-scaling-giant-models-conditional-2020': {
    email: '@google.com',
    none: 'The first page prints each author with a google.com e-mail address and no affiliation line.',
  },
  'kp-humanity-s-last-exam-2025': {
    marks: { 1: 'Center for AI Safety', 2: 'Scale AI' },
  },
  'hendrycks-2023-overview-catastrophic': { anchors: ['Center for AI Safety'] },
  'kp-challenging-big-bench-tasks-whether-2022': {
    anchors: ['Google Research'],
  },
  'kp-scaling-language-models-methods-analysis-2021': DM_COPYRIGHT(2021),
  'compute-optimal-language-models': DM_COPYRIGHT(2023),
  'kp-piqa-reasoning-about-physical-commonsense-2019': {
    marks: {
      1: 'Allen Institute for Artificial Intelligence',
      2: 'Microsoft Research AI',
      3: 'Carnegie Mellon University',
      4: 'Paul G. Allen School for Computer Science and Engineering, University of Washington',
    },
    multi: true,
  },
  'kp-training-helpful-harmless-assistant-reinforcement-2022': {
    anchors: ['Anthropic'],
  },
  'kp-constitutional-ai-harmlessness-from-ai-2022': { anchors: ['Anthropic'] },
  'kp-gpqa-graduate-level-google-proof-2023': {
    marks: { 1: 'New York University', 3: 'Anthropic, PBC' },
    multi: true,
  },
  'greenblatt-2024-alignment-faking': {
    anchors: ['Anthropic, †Redwood Research'],
    marks: { '†': 'Redwood Research' },
  },
  'hubinger-2024-sleeper-agents': {
    anchors: ['Anthropic, †Redwood Research'],
    marks: { '†': 'Redwood Research' },
  },
  'kp-mathvista-evaluating-mathematical-reasoning-foundation-2023': {
    marks: { 3: 'Microsoft Research, Redmond' },
  },
  'kp-ethical-social-risks-harm-from-2021': { marks: { 1: 'DeepMind' } },
  'trpo-paper': {
    anchors: ['University of California, Berkeley'],
    names: {
      'Michael I. Jordan': {
        aff: null,
        fragments: ['Michael Jordan'],
        note: 'The v1 byline prints “Michael Jordan”, not the source record’s “Michael I. Jordan”.',
      },
    },
  },
  'kp-guided-cost-learning-deep-inverse-2016': {
    anchors: ['University of California, Berkeley'],
  },
  'reward-modeling-paper': { anchors: ['DeepMind'] },
  'amplification-paper': {
    names: {
      'Buck Shlegeris': {
        aff: 'OpenAI (work done while at)',
        fragments: ['Buck Shlegeris ∗', '∗Work done while at OpenAI.'],
      },
    },
  },
  'ppo-paper': OPENAI,
  'weak-strong-paper': OPENAI,
  'self-critique-paper': OPENAI,
  'miri-ml-agenda': { anchors: ['Machine Intelligence Research Institute'] },
  'kp-lora-low-rank-adaptation-large-2021': {
    anchors: ['Microsoft Corporation'],
  },
  'kp-human-level-control-through-deep-2015': NATURE(
    'Google DeepMind, 5 New Street Square, London EC4A 3TW, UK',
  ),
  'alphafold-paper': NATURE('DeepMind, London, UK'),
  'aib-doc-afdb-human-2021': NATURE('DeepMind, London, UK'),
  'aib-doc-alphafold-casp13-2020': NATURE('DeepMind, London, UK'),
  'aib-doc-af3-2024': NATURE('Google DeepMind, London, UK'),
  'aib-doc-af3-addendum-2024': NATURE('Google DeepMind, London, UK'),
  'kp-gpipe-efficient-training-giant-neural-2018': { anchors: ['Google'] },
  'kp-language-models-unsupervised-multitask-learners-2019': {
    marks: { 1: 'OpenAI, San Francisco, California, United States' },
  },
  'kp-neural-machine-translation-by-jointly-2014': {
    anchors: ['Universite´ de Montre´al'],
  },
  'kp-learning-phrase-representations-using-rnn-2014': {
    none: 'The two-column byline does not set the affiliation under each name in the text layer read.',
  },
  'grace-et-al-2017-when-will-ai-exceed-human-performance': {
    marks: {
      1: 'Future of Humanity Institute, Oxford University',
      3: 'Department of Political Science, Yale University',
    },
    multi: true,
  },
  'zhang-et-al-2022-forecasting-ai-progress': {
    marks: { 1: 'Centre for the Governance of AI', 5: 'DeepMind' },
    multi: true,
  },
  'qwen-report': { anchors: ['Qwen Team Alibaba Group'] },
  'th-hot-2006': {
    anchors: ['Department of Computer Science University of Toronto'],
  },
  'th-dechter-1986': {
    anchors: ['Artificial Intelligence Center Hughes Aircraft Company'],
  },
  'th-rhw-1986': {
    key: 'x-nature-rhw',
    names: {
      'David E. Rumelhart': {
        aff: 'Institute for Cognitive Science, University of California, San Diego',
        fragments: [
          'Institute for Cognitive Science, C-015, University of California, San Diego, La Jolla, California, 92093, USA David E. Rumelhart & Ronald J. Williams',
        ],
      },
      'Ronald J. Williams': {
        aff: 'Institute for Cognitive Science, University of California, San Diego',
        fragments: [
          'Institute for Cognitive Science, C-015, University of California, San Diego, La Jolla, California, 92093, USA David E. Rumelhart & Ronald J. Williams',
        ],
      },
      'Geoffrey E. Hinton': {
        aff: 'Department of Computer Science, Carnegie-Mellon University',
        fragments: [
          'Department of Computer Science, Carnegie-Mellon University, Pittsburgh, Philadelphia, 15213, USA Geoffrey E. Hinton',
        ],
      },
    },
    note: 'The scanned PDF read has no text layer; the affiliations are those of the Nature article page (Authors and Affiliations).',
  },
  'th-pdp8-1986': {
    none: 'The chapter prints the three authors without affiliations (D. E. RUMELHART, G. E. HINTON, and R. J. WILLIAMS).',
  },
  'x-nber-w35276': {},
  'bueno-de-mesquita-dziuda-polborn-2026-agi-race': {
    key: 'x-nber-w35276',
    anchors: [
      'The University of Chicago',
      'The University of Chicago and NBER',
      'Vanderbilt University Department of Economics',
    ],
    note: 'Author addresses on page 2 of the NBER working paper PDF.',
  },
  'andrews-farboodi-2025-markets-transformative-ai': {
    key: 'x-nber-w34243',
    anchors: [
      'Massachusetts Institute of Technology Department of Economics and NBER',
      'Massachusetts Institute of Technology MIT Sloan School of Management and NBER',
    ],
    note: 'Author addresses on page 2 of the NBER working paper PDF as served on 2026-11-27, which is labelled “September 2025, Revised July 2026”.',
  },
  'deepmind-ethics-announcement': BYLINE('DeepMind'),
  'streams-transition': BYLINE('DeepMind'),
  'fsf-2024': BYLINE('Google DeepMind'),
};

Object.assign(SPEC, {
  'alphafold-paper': {
    group: [
      'DeepMind, London, UK',
      'School of Biological Sciences, Seoul National University, Seoul, South Korea',
    ],
  },
  'aib-doc-af3-2024': {
    group: [
      'Core Contributor, Google DeepMind, London, UK',
      'Google DeepMind, London, UK',
      'Core Contributor, Isomorphic Labs, London, UK',
      'Isomorphic Labs, London, UK',
    ],
  },
  'aib-doc-afdb-nar-2022': { pmc: true },
  'human-preferences-paper': {
    names: {
      'Tom B Brown': {
        aff: null,
        fragments: ['Tom B Brown'],
        note: 'Printed with a personal e-mail address (not recorded here) and no affiliation.',
      },
      'Tom B. Brown': {
        aff: null,
        fragments: ['Tom B Brown'],
        note: 'The byline prints “Tom B Brown” (no full stop) with a personal e-mail address (not recorded here) and no affiliation; the dataset source record prints “Tom B. Brown”.',
      },
    },
  },
  'kp-boolq-exploring-surprising-difficulty-natural-2019': {
    marks: {
      '∗': 'Paul G. Allen School of CSE, University of Washington',
      '†': 'Google AI Language',
    },
    names: {
      'Christopher Clark': {
        aff: 'Paul G. Allen School of CSE, University of Washington',
        fragments: [
          'Christopher Clark∗1',
          '∗Paul G. Allen School of CSE, University of Washington',
        ],
      },
    },
  },
  'kp-neural-machine-translation-by-jointly-2014': {
    names: {
      'Yoshua Bengio': {
        aff: 'Université de Montréal',
        fragments: [
          'Yoshua Bengio Universite´ de Montre´al CIFAR Senior Fellow',
        ],
      },
    },
  },
  'th-pdp8-1986': {
    names: Object.fromEntries(
      ['D. E. Rumelhart', 'G. E. Hinton', 'R. J. Williams'].map((f) => [
        f,
        {
          aff: null,
          fragments: ['D. E. RUMELHART, G. E. HINTON, and R. J. WILLIAMS'],
          note: 'The chapter prints the three names in capitals, without affiliations.',
        },
      ]),
    ),
  },
  'bueno-de-mesquita-dziuda-polborn-2026-agi-race': {
    key: 'x-nber-w35276',
    names: {
      'Ethan Bueno de Mesquita': {
        aff: 'The University of Chicago',
        fragments: ['Ethan Bueno de Mesquita The University of Chicago'],
      },
      'Wioletta Dziuda': {
        aff: 'The University of Chicago and NBER',
        fragments: ['Wioletta Dziuda The University of Chicago and NBER'],
      },
      'Mattias Polborn': {
        aff: 'Vanderbilt University Department of Economics',
        fragments: [
          'Mattias Polborn Vanderbilt University Department of Economics',
        ],
      },
    },
    note: 'Author addresses on page 2 of the NBER working paper PDF (May 2026).',
  },
  'andrews-farboodi-2025-markets-transformative-ai': {
    key: 'x-nber-w34243',
    names: {
      'Isaiah Andrews': {
        aff: 'Massachusetts Institute of Technology, Department of Economics',
        fragments: [
          'Isaiah Andrews Massachusetts Institute of Technology Department of Economics and NBER',
        ],
      },
      'Maryam Farboodi': {
        aff: 'Massachusetts Institute of Technology, MIT Sloan School of Management',
        fragments: [
          'Maryam Farboodi Massachusetts Institute of Technology MIT Sloan School of Management and NBER',
        ],
      },
    },
    note: 'Author addresses on page 2 of the NBER working paper PDF as served on 2026-11-27, labelled “September 2025, Revised July 2026”: possibly a later revision than the one the dataset source records.',
  },
  'levitan-1966-new-directions-in-aid-of-the-poor': {
    key: 'x-levitan',
    names: {
      'Sar A. Levitan': {
        aff: 'The W. E. Upjohn Institute for Employment Research',
        fragments: [
          'New Directions in Aid of the Poor Sar A. Levitan, The W. E. Upjohn Institute for Employment Research',
        ],
      },
    },
    note: 'Table of contents of the volume read (OCR text of the scanned copy).',
  },
  'lynn-1966-diffusion-of-technology': {
    key: 'x-levitan',
    names: {
      'Frank Lynn': {
        aff: 'IN TEC, Incorporated',
        fragments: [
          'The Rate of Development and Diffusion of Technology Frank Lynn, IN TEC, Incorporated',
        ],
      },
    },
    note: 'Not the text read for the dataset record (the commission’s technical studies, ERIC ED022857, which refused at this retrieval): the table of contents of the commission’s summary volume (Bowen and Mangum, eds., 1966), which lists the study under the same title with the author and affiliation. OCR text.',
  },
  // Adjudication 2026-11-27: the ERIC OCR texts refused at the pack's pass; the Internet
  // Archive's copies of the same ERIC scans (items ERIC_ED022857, ERIC_ED023803) were read.
  'newhouse-1966-technological-change-in-banking': {
    key: 'adj-eric022857',
    names: {
      'Joseph P. Newhouse': {
        aff: 'Harvard University',
        fragments: [
          'Prepared for the Commission by Joseph P. Newhouse Harvard University',
        ],
      },
    },
    note: 'The ERIC text (ED022857) refused at the pack’s pass (HTTP 503, then 401); read in the Internet Archive’s OCR text of the same ERIC scan (item ERIC_ED022857), the study’s own title block (“Technological Change in Banking”). OCR text.',
  },
  'sporn-haggerty-1966-comment': {
    key: 'adj-eric023803',
    names: {
      'Patrick E. Haggerty': {
        aff: 'Texas Instruments, Incorporated',
        fragments: [
          'General comment on report by Mr. Sporn, joined by Mr. Haggerty',
          'Mr. Patrick E. Haggerty, President, Texas Instruments, Incorporated',
        ],
      },
      'Philip Sporn': {
        aff: 'American Electric Power Company',
        fragments: [
          'General comment on report by Mr. Sporn, joined by Mr. Haggerty',
          'Mr. Philip Spom, Chairman, System Development Committee, American Electric Power Company',
        ],
        note: 'The appendix’s membership list prints the name as “Philip Spom” (an OCR reading); the commission roster at the front prints “Philip Sporn”.',
      },
    },
    note: 'The ERIC text (ED023803) refused at the pack’s pass (HTTP 503, then 401); read in the Internet Archive’s OCR text of the same ERIC scan (item ERIC_ED023803). The comment is headed with the members’ surnames; the report’s appendix lists the commission’s members with their positions. OCR text.',
  },
  'mokyr-vickers-ziebarth-2015-technological-anxiety': {
    none: 'The article page lists the authors only; the full-text PDF refused (HTTP 403).',
    notRetrieved: true,
  },
  'mullainathan-spiess-2017-machine-learning-econometric': {
    none: 'The article page lists the authors only; the full-text PDF refused (HTTP 403).',
    notRetrieved: true,
  },
  'pratt-2015-cambrian-explosion-robotics': {
    none: 'The article page lists the author only; the full-text PDF refused (HTTP 403).',
    notRetrieved: true,
  },
  'llama-paper': { anchors: ['Affiliation: Meta AI'] },
  // Adjudication 2026-11-27 (HP-A001, HP-A013): the first page prints a two-column table, each
  // name beside its affiliation; the text layer runs the names, then the affiliations, in order.
  'bengio-2023-managing-ai-risks': {
    names: {
      'Geoffrey Hinton': {
        aff: 'University of Toronto, Vector Institute',
        fragments: [
          'Geoffrey Hinton',
          'University of Toronto, Vector Institute',
        ],
      },
      'Dawn Song': {
        aff: 'UC Berkeley',
        fragments: ['Dawn Song', 'UC Berkeley'],
      },
    },
    note: 'First page: a two-column table prints each author’s name beside an affiliation (read in the layout of the PDF: the second row “Geoffrey Hinton … University of Toronto, Vector Institute”, the fourth “Dawn Song … UC Berkeley”); the plain text layer runs the names, then the affiliations, in the same order.',
  },
  'dafoe-russell-2016-yes-we-are-worried': {
    none: 'A magazine byline (“By Allan Dafoe and Stuart Russell”) without an affiliation line in the page text read.',
  },
  'openai-preferences-announcement': BYLINE('OpenAI'),
  'roodman-2020-modeling-the-human-trajectory': BYLINE('Open Philanthropy'),
  'hinton-2024-nobel-banquet': {
    none: 'The Nobel Prize page titles the speech with the laureate’s name; it prints no affiliation line.',
  },
  'loosemore-2015-debunking-fallacies': {
    none: 'The LessWrong post is credited to a deleted account (“[anonymous]”); the essay text prints the name without an affiliation.',
  },
  'gpai-code-of-practice-2025': {
    none: 'The chapter lists the working-group chairs by role (for example “Working Group 1 Co-Chair”) without an institutional affiliation.',
    // Adjudication 2026-11-27: the text layer prints the role after the name without parentheses.
    names: {
      'Nuria Oliver (Working Group 1 Co-Chair)': {
        aff: null,
        fragments: ['Nuria Oliver Working Group 1 Co-Chair'],
        byline: 'Nuria Oliver Working Group 1 Co-Chair',
        note: 'The chapter lists the working-group chairs by role without an institutional affiliation; the dataset prints the role in parentheses.',
      },
      'Rishi Bommasani (Working Group 1 Vice-Chair)': {
        aff: null,
        fragments: ['Rishi Bommasani Working Group 1 Vice-Chair'],
        byline: 'Rishi Bommasani Working Group 1 Vice-Chair',
        note: 'The chapter lists the working-group chairs by role without an institutional affiliation; the dataset prints the role in parentheses.',
      },
    },
  },
  'hibbard-2006-reply-to-airisk': {
    none: 'A page headed “Reply to AIRisk” and “Bill Hibbard 2006” in the ~billh directory of the University of Wisconsin SSEC server; it prints no affiliation line.',
  },
  'samuel-1960-refutation': {
    none: 'The text read is the PubMed record, which gives the author as “Samuel A L” without an affiliation.',
  },
  'th-samuel-1959': {
    none: 'The text read is the Crossref record, which gives the author as “A. L. Samuel” with an empty affiliation.',
  },
  // Adjudication 2026-11-27 (HP-A024, A030, A031, A040): Europe PMC's full-text XML of the same
  // deposited article (PMC10767828) keys each author to an affiliation (contrib/xref → aff).
  'aib-doc-afdb-nar-2024': {
    key: 'adj-afdb2024-xml',
    names: {
      'Kathryn Tunyasuvunakool': {
        aff: 'Google DeepMind, London, UK',
        fragments: [
          'TunyasuvunakoolKathryn12',
          '12 Google DeepMind, London, UK',
        ],
        byline: 'TunyasuvunakoolKathryn12',
      },
      'Augustin Žídek': {
        aff: 'Google DeepMind, London, UK',
        fragments: ['ŽídekAugustin14', '14 Google DeepMind, London, UK'],
        byline: 'ŽídekAugustin14',
      },
      'Tim Green': {
        aff: 'Google DeepMind, London, UK',
        fragments: ['GreenTim18', '18 Google DeepMind, London, UK'],
        byline: 'GreenTim18',
      },
      'Martin Steinegger': {
        aff: 'School of Biological Sciences, Seoul National University',
        fragments: [
          'SteineggerMartin21',
          '21 School of Biological Sciences, Seoul National University, Seoul, South Korea',
        ],
        byline: 'SteineggerMartin21',
      },
    },
    note: 'The PubMed Central text layer the pack read runs names and numbered affiliations together. Europe PMC’s full-text XML of the same deposited article (PMC10767828) gives each author’s surname and given names with a cross-reference to a numbered affiliation; the passage quotes the XML’s text content (surname, given names, reference number; then the numbered affiliation).',
  },
  // Adjudication 2026-11-27 (HP-A023, HP-A033): the PubMed record in its XML form (efetch).
  'aib-doc-alphamissense-2023': {
    key: 'adj-alphamissense-xml',
    names: {
      'Alexander Pritzel': {
        aff: 'Google DeepMind, London, UK',
        fragments: ['PritzelAlexanderAGoogle DeepMind, London, UK'],
        byline: 'PritzelAlexanderA',
      },
      'Michal Zielinski': {
        aff: 'Google DeepMind, London, UK',
        fragments: [
          'ZielinskiMichalM0000-0001-5758-5167Google DeepMind, London, UK',
        ],
        byline: 'ZielinskiMichalM',
      },
    },
    note: 'The PubMed page served HTTP 203 at the pack’s pass. The same PubMed record (PMID 37733863) read as XML through NCBI E-utilities (efetch): each Author element gives the surname, forename, initials (and ORCID iD where recorded), then its own AffiliationInfo; the passage quotes the element’s text content.',
  },
});

SPEC['kp-learning-phrase-representations-using-rnn-2014'] = {
  names: {
    'Yoshua Bengio': {
      aff: 'Université de Montréal, CIFAR Senior Fellow',
      fragments: [
        'Yoshua Bengio',
        'Universite´ de Montre´al, CIFAR Senior Fellow',
      ],
      note: 'Two-column byline: the text layer prints the Université du Maine line (for Bougares and Schwenk) before “Université de Montréal, CIFAR Senior Fellow”, the line under Bengio’s name; the same description follows his name on the NMT paper.',
    },
  },
};

const flat = (t) => t.replace(/\s+/g, ' ');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function nameAt(text, form) {
  const re = new RegExp(
    `(^|[^A-Za-z])${esc(form).replace(/\\\./g, '\\.?').replace(/ /g, '\\s+')}(?![a-z])`,
    'g',
  );
  const m = re.exec(text);
  return m
    ? { index: m.index + m[1].length, match: m[0].slice(m[1].length) }
    : null;
}
function derive(doc, form) {
  const spec = SPEC[doc];
  const by = bylines[doc];
  if (!spec) return { status: 'no-spec' };
  const key = spec.key ?? by?.key;
  const raw = cachedText(key);
  if (!raw) return { status: 'not-retrieved', key };
  const text = flat(raw.normalize('NFKC'));
  if (spec.names?.[form]) {
    const n = spec.names[form];
    return {
      status: n.aff ? 'affiliation' : 'no-affiliation',
      key,
      affiliation: n.aff,
      fragments: n.fragments,
      ...(n.byline ? { bylinePassage: n.byline } : {}),
      note: n.note ?? spec.note ?? null,
    };
  }
  const at = nameAt(text, form);
  if (!at)
    return spec.none
      ? {
          status: spec.notRetrieved ? 'not-retrieved' : 'no-affiliation',
          key,
          affiliation: null,
          fragments: [],
          note: spec.none,
        }
      : { status: 'name-not-found', key };
  if (spec.group) {
    // Nature lists each affiliation followed by its authors, the last after “&”.
    const start = text.indexOf('Authors and Affiliations');
    for (const label of [spec.group].flat()) {
      let pos = start;
      while (pos >= 0 && (pos = text.indexOf(label, pos + 1)) >= 0) {
        const amp = text.indexOf(' & ', pos);
        const seg = text.slice(pos + label.length, amp < 0 ? pos + 3000 : amp);
        const last = amp < 0 ? '' : text.slice(amp + 3, amp + 3 + form.length);
        const hit = nameAt(seg, form);
        if (hit || last === form)
          return {
            status: 'affiliation',
            key,
            affiliation: label,
            fragments: [
              'Authors and Affiliations',
              label,
              hit ? hit.match : `& ${form}`,
            ],
            note:
              spec.note ??
              'Nature article page, “Authors and Affiliations”: each affiliation is followed by the names it applies to.',
          };
      }
    }
    return {
      status: 'not-in-group',
      key,
      note: `Name not found under “${[spec.group].flat().join('” or “')}”.`,
    };
  }
  if (spec.pmc) {
    const re = new RegExp(
      `${esc(form)} ${esc(form)} \\d+([A-Z][^\\d]{2,80}?, (?:UK|USA|South Korea|Germany))`,
    );
    const m = re.exec(text);
    if (m)
      return {
        status: 'affiliation',
        key,
        affiliation: m[1],
        fragments: [m[0]],
        note: 'PubMed Central author list: each name is followed by its affiliation.',
      };
    return { status: 'no-anchor', key };
  }
  if (spec.marks) {
    const after = text.slice(
      at.index + at.match.length,
      at.index + at.match.length + 14,
    );
    const m =
      /^[\s,∗*]*((?:[0-9]|[×◦†‡§♠♥♣♦♤π∗])(?:[\s,]*(?:[0-9]|[×◦†‡§♠♥♣♦♤π∗]))*)/.exec(
        after,
      );
    const marks = m
      ? [...m[1].replace(/[\s,]/g, '')].filter((c) => spec.marks[c])
      : [];
    if (marks.length) {
      const affs = marks.map((c) => spec.marks[c]);
      const markText = text
        .slice(at.index, at.index + at.match.length + m[0].length)
        .trim();
      return {
        status: 'affiliation',
        key,
        affiliation: affs.join('; '),
        fragments: [
          markText,
          ...marks.map((c) =>
            text.includes(`${c} ${spec.marks[c]}`)
              ? `${c} ${spec.marks[c]}`
              : `${c}${spec.marks[c]}`,
          ),
        ],
        note: spec.note ?? null,
      };
    }
    if (!spec.anchors)
      return {
        status: 'no-mark',
        key,
        note: `No affiliation mark after the name (read: “${after.trim()}”).`,
      };
  }
  if (spec.anchors) {
    const tail = text.slice(at.index);
    const head = text.slice(0, at.index);
    const before = spec.before?.includes(form);
    let best = null;
    if (!before)
      for (const a of spec.anchors) {
        const i = tail.indexOf(a);
        if (i >= 0 && (best == null || i < best.i)) best = { i, a };
      }
    if (best && best.i < 1200) {
      const fragments = [at.match, best.a];
      return {
        status: 'affiliation',
        key,
        affiliation: best.a.replace(
          /^Anthropic, †Redwood Research$/,
          'Anthropic',
        ),
        fragments,
        note: spec.note ?? null,
      };
    }
    for (const a of before ? spec.anchors : []) {
      const i = head.lastIndexOf(a);
      if (i >= 0 && at.index - i < 400)
        return {
          status: 'affiliation',
          key,
          affiliation: a,
          fragments: [a, at.match],
          note:
            spec.note ??
            'The affiliation is printed before the name in the text layer.',
        };
    }
    return { status: 'no-anchor', key };
  }
  if (spec.email) {
    const i = text.indexOf(spec.email, at.index);
    return {
      status: 'email-only',
      key,
      affiliation: null,
      // The address itself is never quoted: the passage is the name, and the note gives the domain.
      fragments: [at.match],
      emailDomain: i >= 0 && i - at.index < 80 ? spec.email.slice(1) : null,
      note: `${spec.none} The address under the name is at ${spec.email.slice(1)}; it is not quoted.`,
    };
  }
  if (spec.none)
    return {
      status: spec.notRetrieved
        ? 'not-retrieved'
        : spec.institutionByline
          ? 'institution-byline'
          : spec.copyright
            ? 'copyright-only'
            : 'no-affiliation',
      key,
      affiliation: null,
      fragments: [at.match, ...(spec.copyright ? [spec.copyright] : [])],
      institution: spec.institutionByline ?? null,
      note: spec.none,
    };
  return { status: 'unhandled', key };
}

const forms = new Set(scope.forms);
const out = [];
for (const u of [
  ...inv.union.filter((x) => forms.has(x.form)),
  ...inv.unresolvedAdmitted.map((x) => ({
    form: x.name,
    documents: x.documents.map((d) => ({ document: d.id })),
    unresolved: x.id,
  })),
])
  for (const d of u.documents) {
    if (d.linkedPerson) continue;
    const r = derive(d.document, u.form);
    const text = r.key ? cachedText(r.key) : null;
    const checks = (r.fragments ?? []).map((f) =>
      text ? quoteFound(f, text) === true : false,
    );
    out.push({
      form: u.form,
      document: d.document,
      unresolvedId: u.unresolved ?? null,
      ...r,
      matched: checks.every(Boolean) && checks.length > 0,
    });
  }
mkdirSync('research/held-persons/drafts', { recursive: true });
writeFileSync(
  'research/held-persons/drafts/affiliations.json',
  JSON.stringify(
    { generated: 'node research/held-persons/affiliations.mjs', entries: out },
    null,
    2,
  ) + '\n',
);
const tally = out.reduce(
  (a, x) => ((a[x.status] = (a[x.status] ?? 0) + 1), a),
  {},
);
console.log(
  tally,
  'unmatched',
  out.filter((x) => x.fragments && !x.matched).length,
);
void normalise;
