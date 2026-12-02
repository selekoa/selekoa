import type { KeyPapersFrame } from '../domain/key-papers-ids';
import {
  keyPapersId,
  keyPapersQuestion,
  keyPapersTitle,
} from './key-papers-page';

// The identity of "Papers the record cites", which shared code reads
// (src/release/collections.ts, src/domain/appearances.ts). Its records are
// every record of the key-papers admission of 2026-10-31, whose IDs begin
// `kp-` (review/key-papers-admission-2026-10-31.md): what each work states it
// contributes, its citations, its authorship and the credits texts give it.
// Its two bases and works are in ./key-papers.ts, its reader text in
// ./key-papers-text.ts; both load only with its page and the release.
export const keyPapersFrame: KeyPapersFrame = {
  id: keyPapersId,
  version: 1,
  title: keyPapersTitle,
  question: keyPapersQuestion,
  editorialStatus: 'machine-proposed',
  claimIdPrefixes: ['kp-'],
};
