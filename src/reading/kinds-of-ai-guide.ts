import {
  kindsGuideId,
  kindsGuideQuestion,
  kindsGuideTitle,
} from './kinds-of-ai-page';
import { keyPapersId } from './key-papers-page';

/** A page outside "Kinds of AI" that holds a record about the same text. */
export type KindsGuideNeighbour = {
  target:
    | { kind: 'propositions'; id: string }
    | { kind: 'predictions'; id: string }
    | { kind: 'papers'; id: string }
    | { kind: 'document'; id: string };
  /**
   * The stored record on that page that names the same text as one of the
   * step's records. The link is offered because of it, and the page shows it.
   */
  via: string;
};

export type KindsGuideStep = {
  id: string;
  title: string;
  /** Connecting text: the guide's own words, shown apart from the records. */
  text: string;
  /** Families and names on the "Kinds of AI" page to read at this step. */
  conceptIds: string[];
  /** Records to read at this step, in this order. */
  claimIds: string[];
  neighbours: KindsGuideNeighbour[];
};

export type KindsGuide = {
  id: string;
  version: number;
  title: string;
  question: string;
  editorialStatus: 'machine-proposed';
  introduction: string;
  steps: KindsGuideStep[];
  limits: string[];
};

/**
 * A reader's guide over "Kinds of AI" (backlog R3): an order of reading
 * across the collection, the papers the record cites, the propositions about
 * general and superhuman machine intelligence and predictions on record. Its
 * connecting text is the guide's, shown apart from the records; it adds no
 * claim. A step links another page only where a stored record on that page
 * names the same text as one of the step's records (unit test). The order is
 * a reading order and the order of the records' dates; it says nothing about
 * influence, priority or importance.
 */
export const kindsGuide: KindsGuide = {
  id: kindsGuideId,
  version: 1,
  title: kindsGuideTitle,
  question: kindsGuideQuestion,
  editorialStatus: 'machine-proposed',
  introduction:
    'Nine steps through the records of “Kinds of AI and their names” and the pages beside it. Each step has a short guide text, then the records to read. The guide text is a reading aid written by a machine; the records carry the evidence. Where another page holds a record about the same text, the step links to it and names that record.',
  steps: [
    {
      id: 'name-ai',
      title: 'The name “artificial intelligence”',
      text: 'Begin with the name the field goes by. The earliest located use is the 1955 proposal for a summer project at Dartmouth, dated by the proposal itself; the summer of 1956 is the project’s date, not the text’s. A later page by McCarthy defines the term, and in a review he gives one of his reasons for the name. Read the search note before relying on the headline: books and periodicals before 1956 were not searched in full.',
      conceptIds: ['th-term-artificial-intelligence'],
      claimIds: [
        'th-term-ai-dartmouth-1955',
        'th-def-ai-mccarthy-2007',
        'th-credit-mccarthy-review-term',
      ],
      neighbours: [
        {
          target: { kind: 'propositions', id: 'superintelligence' },
          via: 'ts-a2-dartmouth-1955-context',
        },
      ],
    },
    {
      id: 'early-families',
      title: 'Families in texts of 1943 to 1961',
      text: 'Read texts of 1943 to 1961 that the records place under several families, in the order of their dates: nets of neurons, the Logic Theory Machine, the perceptron, Samuel’s checkers program and Minsky’s survey of 1961. Minsky’s survey is the earliest located use for two families; for connectionism, symbolic AI and the name “machine learning” no earliest located use is given. A row’s date is the date of its text, not of the work it describes.',
      conceptIds: [
        'th-fam-connectionism',
        'th-fam-symbolic-ai',
        'th-term-machine-learning',
        'reinforcement-learning',
        'th-fam-probabilistic',
      ],
      claimIds: [
        'th-cn-def-mcculloch-pitts-1943',
        'th-sym-desc-newell-simon-1956-ltm',
        'th-cn-def-rosenblatt-1958',
        'th-ml-samuel-1959',
        'th-rl-minsky-1961-term',
        'th-prob-minsky-1961-term',
      ],
      neighbours: [
        {
          target: { kind: 'propositions', id: 'superintelligence' },
          via: 'ts-a3-minsky-1961-context',
        },
        {
          target: { kind: 'propositions', id: 'antecedent-texts' },
          via: 'pre-u01-samuel-1959-contests',
        },
      ],
    },
    {
      id: 'search-logic-knowledge',
      title: 'Search, planning, logic programming and knowledge',
      text: 'Texts from 1968 to 1977 describe search with a heuristic, a planning program, programs written as logic and Feigenbaum’s account of the knowledge engineer’s practice. Lighthill’s survey, dated 1972 in its record and published with the Science Research Council’s preface in 1973, is read here for what it says about search; the predictions it reports are on the predictions page.',
      conceptIds: [
        'th-fam-search-planning',
        'th-fam-logic-programming',
        'th-fam-symbolic-ai',
      ],
      claimIds: [
        'th-sp-def-astar-1968',
        'th-sp-def-strips-1971',
        'th-sp-lighthill-1972-combinatorial-explosion',
        'th-lp-name-kowalski-1974',
        'th-sym-def-feigenbaum-1977-knowledge-engineer',
      ],
      neighbours: [
        {
          target: { kind: 'predictions', id: 'predictions-on-record' },
          via: 'pr-a-lighthill-1973-correspondents-1980s',
        },
      ],
    },
    {
      id: 'accounts',
      title: 'Accounts of who devised or named something',
      text: 'Some texts say who devised a method or chose a name. These are attributed statements: they record what one text says about another, and where texts give different accounts they are listed side by side and not resolved. Read the accounts texts give of backpropagation, each under the names that text uses, then the two accounts of the name Prolog.',
      conceptIds: ['th-fam-connectionism', 'th-fam-logic-programming'],
      claimIds: [
        'th-cn-credit-pdp8-parker',
        'th-cn-credit-pdp8-lecun',
        'th-cn-credit-lbh-werbos',
        'th-cn-credit-schmidhuber2014-linnainmaa',
        'th-cn-credit-schmidhuberbp-kelley',
        'th-lp-credit-kowalski-1988-prolog-name',
        'th-lp-credit-colmerauer-1992-prolog-name',
      ],
      neighbours: [],
    },
    {
      id: 'deep-learning',
      title: 'The name “deep learning”',
      text: 'The name appears in a 1986 paper on constraint satisfaction, in another sense. In the sense of neural networks with many layers, the earliest located use is a workshop page of October 2007. Selekoa’s headline was a 2008 paper until the 2007 workshop page was found and replaced it. A 2022 history credits a 2000 book with bringing the name to neural networks; that book was not read.',
      conceptIds: ['th-term-deep-learning', 'th-fam-deep-learning'],
      claimIds: [
        'th-dl-term-dechter-1986',
        'th-term-dl-nips-2007',
        'th-dl-term-weston-2008',
        'th-dl-credit-schmidhuber2022-aizenberg',
        'th-dl-def-lbh-2015',
      ],
      neighbours: [],
    },
    {
      id: 'transformers',
      title: 'Transformers, large language models and the papers they cite',
      text: 'The Transformer paper of 2017 and the attention paper of 2014 are among the texts in Selekoa’s collection of papers the record cites, each on a stated basis: the 2017 paper because at least five documents in the dataset cite it, the 2014 paper because a citation index ranked it among the most cited machine-learning papers on 28 October 2026. Neither basis is a judgement of importance. Then read how later papers say they use the Transformer, and the uses of the names “large language model” and “foundation model”. The earliest located use of “large language model” is a 1996 paper on statistical language models for speech and handwriting recognition, a sense the criterion admits.',
      conceptIds: [
        'th-fam-transformers-llm',
        'th-term-large-language-model',
        'th-term-foundation-model',
      ],
      claimIds: [
        'th-fam-tllm-bahdanau-2014',
        'th-fam-tllm-attention-2017',
        'th-fam-tllm-attention-credits-bahdanau',
        'th-fam-tllm-gpt1-uses-transformer',
        'th-term-llm-hu-1996',
        'th-term-llm-gpt3-2020',
        'th-term-fm-bommasani-2021',
      ],
      neighbours: [
        {
          target: { kind: 'papers', id: keyPapersId },
          via: 'kp-states-attention-all-you-need-1',
        },
      ],
    },
    {
      id: 'systems',
      title: 'Systems as their texts report them',
      text: 'These records say what a paper or an announcement reports about a system, or says it withholds: a game result, a score, a size. Each is the text’s own report, dated by the text. None is a finding that the system performed as reported.',
      conceptIds: [],
      claimIds: [
        'th-dl-stat-alexnet-2012',
        'th-tl-dqn-2013',
        'th-tl-alphago-nature-2016',
        'th-tl-alphago-zero-2017',
        'th-tl-gpt3-scale',
        'th-tl-alphafold-2021',
        'th-tl-gpt4-withholds',
      ],
      neighbours: [],
    },
    {
      id: 'general-superhuman',
      title: 'Names for general and superhuman machine intelligence',
      text: 'The plural “superintelligences” appears in a technical report of 1986, before Vinge’s paper of 1993. The earliest located use of “artificial general intelligence” is Gubrud’s conference paper of 1997, whose wording is attested by an archive copy of February 1998. Goertzel’s account of 2011 is an attributed statement about who used the name. The same texts by Vinge, Bostrom and Yudkowsky are read on the pages of propositions and predictions for what they argue or predict.',
      conceptIds: ['th-term-superintelligence', 'th-term-agi'],
      claimIds: [
        'th-term-si-schwartz-1986',
        'th-term-si-vinge-1993',
        'th-term-agi-gubrud-1997',
        'th-def-si-bostrom-1998',
        'th-term-agi-sl4-2002-yudkowsky',
        'th-credit-goertzel-2011-gubrud',
      ],
      neighbours: [
        {
          target: { kind: 'propositions', id: 'superintelligence' },
          via: 'ts-a1-vinge-1993',
        },
        {
          target: { kind: 'predictions', id: 'predictions-on-record' },
          via: 'pr-b-bostrom-1998-first-third',
        },
        {
          target: { kind: 'propositions', id: 'yudkowsky-arguments' },
          via: 'yk-y21-sl4-2002-06-23-yudkowsky-0206-4219-c',
        },
      ],
    },
    {
      id: 'open',
      title: 'What is still open',
      text: 'Six families and the name “machine learning” have no earliest located use. For each, the page says why the role is withheld and which leads were not read. Their recorded uses are uses, in date order, and none of them is a headline.',
      conceptIds: [
        'th-fam-symbolic-ai',
        'th-fam-search-planning',
        'th-fam-connectionism',
        'th-fam-evolutionary',
        'th-fam-statistical-learning',
        'th-fam-neurosymbolic',
        'th-term-machine-learning',
      ],
      claimIds: [],
      neighbours: [],
    },
  ],
  limits: [
    'The guide text is a reading aid written by a machine. It adds no claim; each record carries its own evidence, date and qualification.',
    'The order of the steps is a reading order, mostly the order of the records’ dates. A text listed after another is not shown to depend on it.',
    'A link to another page is offered only where that page holds a stored record about the same text, and the step names that record.',
    '“Earliest located” means the earliest text the recorded searches found. It is not a claim of first use, and each search’s limits are on the page of the family or name.',
  ],
};
