import type { KindsFrame } from '../domain/kinds-of-ai-ids';
import {
  kindsOfAiId,
  kindsOfAiQuestion,
  kindsOfAiTitle,
} from './kinds-of-ai-page';

// The identity of "Kinds of AI and their names", which shared code reads
// (src/release/collections.ts, src/domain/appearances.ts). Its records are
// every record of the technical-history admission of 2026-10-31, whose IDs
// begin `th-` (review/technical-history-admission-2026-10-31.md). Its
// families, names, searches and reader text are in ./technical-history.ts.
export const technicalHistoryFrame: KindsFrame = {
  id: kindsOfAiId,
  version: 1,
  title: kindsOfAiTitle,
  question: kindsOfAiQuestion,
  editorialStatus: 'machine-proposed',
  claimIdPrefixes: ['th-'],
};
