/**
 * The address, title and question of "Papers the record cites", apart from
 * its definition (./key-papers.ts) and reader text (./key-papers-text.ts),
 * so that the hub, page titles and the release can name it without them.
 */
export const keyPapersId = 'key-papers';
export const keyPapersTitle = 'Papers the record cites';
/** The page's question, also its description for search engines. */
export const keyPapersQuestion =
  'Which papers and other publications on machine intelligence do at least five documents in Selekoa’s record cite, which machine-learning papers does a citation index count among its most cited, and what does each paper say it contributes?';
/** The page's works as a CSV file, written by the build beside the page. */
export const keyPapersCsvPath = `/papers/${keyPapersId}.csv`;
/** The entry of one work on the page. */
export const paperAnchor = (documentId: string) => `paper-${documentId}`;
