/**
 * The two complete A–Z lists (review/reading-first-2026-11-23.md): every
 * organisation with its dossier, and every document with its page. Their
 * addresses, titles and questions, apart from the lists themselves
 * (`virtual:record-lists`), so that hubs and page titles can name them.
 */
import type { RecordIndexId } from '../domain/addresses';

export type { RecordIndexId };
export { recordIndexPaths } from '../domain/addresses';
export const recordIndexIds: RecordIndexId[] = ['organisations', 'documents'];

export const recordIndexTitles: Record<RecordIndexId, string> = {
  organisations: 'Organisations, A–Z',
  documents: 'Documents, A–Z',
};

/** Each list's question, also its description for search engines. */
export const recordIndexQuestions: Record<RecordIndexId, string> = {
  organisations:
    'Which organisations do the records name? Every organisation has a dossier of the records about it.',
  documents:
    'Which documents do the records hold? Every document has a page with its versions, authors, dates and the records about it.',
};
