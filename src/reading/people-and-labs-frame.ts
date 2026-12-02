import type { PeopleAndLabsFrame } from '../domain/people-and-labs-ids';
import {
  peopleAndLabsId,
  peopleAndLabsQuestion,
  peopleAndLabsTitle,
} from './people-and-labs-page';

// The identity of "People and labs", which shared code reads
// (src/release/collections.ts). Its records are those of the two lab
// genealogy packs, whose record IDs begin `lg-` and `lg2-`: the admissions
// of 2026-10-17 and 2026-11-01, the five records the first held (admitted
// 2026-10-26) and two added after an audit (2026-11-02)
// (src/domain/people-and-labs.ts). Its lab
// families and reader text are in ./people-and-labs.ts.
export const peopleAndLabsFrame: PeopleAndLabsFrame = {
  id: peopleAndLabsId,
  version: 1,
  title: peopleAndLabsTitle,
  question: peopleAndLabsQuestion,
  editorialStatus: 'machine-proposed',
  claimIdPrefixes: ['lg-', 'lg2-'],
};
