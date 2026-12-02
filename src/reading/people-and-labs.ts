import type { PeopleAndLabsCollection } from '../domain/people-and-labs';
import { peopleAndLabsFrame } from './people-and-labs-frame';
import { labFamilies } from './lab-families';

/**
 * "People and labs" (release 0.34.0): the records of the lab genealogy
 * admissions of 2026-10-17 (review/genealogy-admission-2026-10-17.md) and
 * 2026-11-01 (review/lab-genealogy-2-admission-2026-11-01.md), read lab
 * family by lab family, under the maintainer's answers of 2026-11-15
 * (review/decisions/answers-2026-11-15.md). No record was added or changed
 * for it. Shared code reads only the frame (./people-and-labs-frame.ts);
 * this text loads with the page.
 */
export const peopleAndLabs: PeopleAndLabsCollection = {
  ...peopleAndLabsFrame,
  introduction:
    'Founders, roles, announced roles and announced departures or step-downs at AI laboratories, one stored record per row. A laboratory is read together with its own units and parent companies, so a record at Google and a record at Google DeepMind fall in one family. The records list what sources state. They do not say why anything happened, except where the person or the organisation stated a reason.',
  dateNote:
    'A row’s date is the date of its record: an announcement, a report, a dated document or a reported period. It is not necessarily the day a role began or ended.',
  dossierNote:
    'This page holds the records of the two lab genealogy packs. Each laboratory’s dossier also holds the records other research packs admitted about it, among them further departures and founder credits.',
  families: labFamilies,
  sections: {
    founders: {
      label: 'Founders and founding dates',
      description:
        'Each founder credit in the wording of its source (co-founder, founding member, founding team), and founding or launch dates as an organisation states them. A credit given years later gives no founding date.',
    },
    roles: {
      label: 'Roles on record',
      description:
        'Roles as dated records, in date order. A snapshot reports a role on one date; an interval keeps only the start and end its source states.',
    },
    arrivals: {
      label: 'Roles and departures announced',
      description:
        'Announced roles, which include new appointments, continuations and roles in a reorganisation, and announced departures or step-downs from a role, in date order. An announcement date is not a start date or a last working day.',
    },
    other: {
      label: 'Structure, agreements and funding',
      description:
        'Units, combinations, licensing-and-hiring agreements and funding rounds as their sources state them. An announced round is not a completed transaction, and a participant is not credited with the whole round.',
    },
  },
  otherOrganisations: {
    label: 'Other organisations in these records',
    description:
      'Roles and departures at universities and companies outside the lab families above, recorded because they bear on a person in these records.',
  },
  nextRecordNote:
    'Beside a departure, “Later dated record elsewhere” names the person’s earliest dated record, anywhere in the dataset, that can be dated on or after the departure at an organisation outside the lab family they left: a role, a founder credit or a launch. Records in the same lab family are not counted. Both dates and the gap between the two dates are shown; the gap measures record dates, not time between jobs. Where the dates’ precision does not settle which came first, the record is shown as “Other dated record elsewhere”. Either is another record, not a statement that the person went from one to the other.',
  cannotTell: [
    'Coverage is selective: founders, chief executives, research and safety leads, board members and others whose role or departure a laboratory or the person announced. A missing person or departure was not recorded here; that says nothing about whether it happened. Records from other collections are in each laboratory’s dossier, linked beside its name in the list of lab families.',
    'A departure record can mark the end of a role while the person stays at the organisation. A title beside a departure is a title on record, dated by its own source where the record names one, not necessarily the title held on leaving.',
    'One record after another does not mean that one role led to the next, and the gap between two dates is not a period of employment or of unemployment.',
    'A snapshot shows a role on one date only. A missing end date is unknown; it does not mean the person stayed.',
    'An announcement is not a start or a last working day, and an announced agreement is not a completed one.',
    'A stated reason is the stated reason of whoever gave it, in their words or the source’s. It is not a finding about why anything happened.',
    'Many records rest on reporting, or were read through a reader relay or X’s syndication text; each such record is marked.',
    'Twenty-seven records of the second pack are held for a decision and do not appear here.',
  ],
  method: [
    'The records come from two machine-prepared research packs, admitted on 2026-10-17 and 2026-11-01; the five records the first admission held were admitted on 2026-10-26, once an archive copy of their source was read, and two records were added on 2026-11-02 after an audit. Each passage was matched against its retrieved source, a fresh-context audit re-read a sample and every record with a stated reason, and a model from a different family (OpenAI’s GPT) checked each pack before admission.',
    'Company announcements, filings, official biographies and the person’s own posts were used first; news reporting only where no primary text could be retrieved. Records resting on reporting are marked.',
    'The packs grouped organisations into lab families. This page uses the second pack’s list, which extends the first.',
  ],
};
