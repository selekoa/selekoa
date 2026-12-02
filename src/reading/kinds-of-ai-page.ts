/**
 * The address, title and question of "Kinds of AI" and of its guide, apart
 * from their reader text (./technical-history.ts, ./kinds-of-ai-guide.ts),
 * so that the hubs, the start page and page titles, whose code loads with
 * every page, can name them without their text.
 */
export const kindsOfAiId = 'technical-history';
export const kindsOfAiTitle = 'Kinds of AI and their names';
/** The short name the hubs and the start page use for the page. */
export const kindsOfAiShortTitle = 'Kinds of AI';
/** The page's question, also its description for search engines. */
export const kindsOfAiQuestion =
  'Which located texts name and describe the families of methods in machine intelligence, and which use the names the field goes by, such as artificial intelligence, machine learning, deep learning, artificial general intelligence and large language model? For each family and name, which text is the earliest located use?';
/** The page's records as a CSV file, written by the build beside the page. */
export const kindsOfAiCsvPath = `/kinds/${kindsOfAiId}.csv`;
/** The section of one family or name on the page. */
export const kindAnchor = (conceptId: string) => `kind-${conceptId}`;

/** The reader's guide over the page and its neighbours (`/guide/<id>`). */
export const kindsGuideId = 'kinds-of-ai';
export const kindsGuideTitle = 'Kinds of AI: an order of reading';
export const kindsGuideQuestion =
  'In what order can a reader take the records of the families of methods and the names of the field, the papers they rest on, and the arguments about general and superhuman machine intelligence?';

/**
 * The names the thought hub links to, each to its section on the page. A
 * unit test checks that each has at least one stored naming record, so that
 * a link is offered only where a record supports it.
 */
export const kindsOfAiNames: { conceptId: string; label: string }[] = [
  {
    conceptId: 'th-term-artificial-intelligence',
    label: 'artificial intelligence',
  },
  { conceptId: 'th-term-machine-learning', label: 'machine learning' },
  { conceptId: 'th-term-deep-learning', label: 'deep learning' },
  { conceptId: 'th-term-agi', label: 'artificial general intelligence' },
  { conceptId: 'th-term-superintelligence', label: 'superintelligence' },
  { conceptId: 'th-term-large-language-model', label: 'large language model' },
  { conceptId: 'th-term-foundation-model', label: 'foundation model' },
];
