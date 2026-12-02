/**
 * "People and labs" (release 0.34.0): the records of the two lab genealogy
 * admissions (2026-10-17 and 2026-11-01) read lab family by lab family.
 * This module holds the collection's types, the claims it resolves to and
 * the rows its page, its cross-lab list, its CSV and its research starters
 * read. It computes no move, tenure or reason: each row is one stored
 * record. Beside a departure it may name the person's later dated record
 * at an organisation outside the lab family (maintainer decision 2 of
 * 2026-11-15), with both dates and the gap between them, or, where the
 * dates do not order the two, an other dated record elsewhere. Wording
 * follows the blind reader test of 2026-11-16
 * (review/people-and-labs-reader-test-2026-11-16.md).
 */
import type { Claim, Dataset, Entity, Evidence, Source } from './schema';
import { relationLabel } from './predicates';
import { indirectRoutes, recordMarks, restsOnReporting } from './genealogy';
import { selected } from './memo';
import {
  familyIndex,
  peopleAndLabsClaimIds,
  type LabFamily,
  type PeopleAndLabsFrame,
} from './people-and-labs-ids';

export {
  familyIndex,
  peopleAndLabsClaimIds,
  type LabFamily,
  type PeopleAndLabsFrame,
};

export type LabSection = 'founders' | 'roles' | 'arrivals' | 'other';

export type PeopleAndLabsCollection = PeopleAndLabsFrame & {
  introduction: string;
  families: LabFamily[];
  /** The heading and one-line description of each section of a lab. */
  sections: Record<LabSection, { label: string; description: string }>;
  /** The heading of records at organisations in no lab family. */
  otherOrganisations: { label: string; description: string };
  /** What a row's date is, said once near the top of the page. */
  dateNote: string;
  /** Where records outside this collection about the same labs are. */
  dossierNote: string;
  /** What "Later dated record elsewhere" beside a departure means, said once. */
  nextRecordNote: string;
  /** What these records cannot tell you, said once on the page. */
  cannotTell: string[];
  /** How the records were gathered and checked. */
  method: string[];
};

export type LabRowKind =
  | 'founder'
  | 'founding-date'
  | 'role'
  | 'joining'
  | 'departure'
  | 'structure'
  | 'funding';

export const labRowKindLabels: Record<LabRowKind, string> = {
  founder: 'Founder credit',
  'founding-date': 'Founding or launch as stated',
  role: 'Role on record',
  joining: 'Role announced',
  departure: 'Departure or step-down announced',
  structure: 'Structure or agreement',
  funding: 'Funding as stated',
};

const sectionOf: Record<LabRowKind, LabSection> = {
  founder: 'founders',
  'founding-date': 'founders',
  role: 'roles',
  joining: 'arrivals',
  departure: 'arrivals',
  structure: 'other',
  funding: 'other',
};

/** The family key of records at organisations in no lab family. */
export const otherFamilyId = 'other';

/** Beside a departure: the label of a dated record elsewhere. */
export const elsewhereLabel = (r: Pick<NextRecord, 'ordered'>) =>
  r.ordered ? 'Later dated record elsewhere' : 'Other dated record elsewhere';
/** Beside a departure with no dated record elsewhere. */
export const noLaterRecordText =
  'No later dated record outside this lab family in the dataset.';
/** How undated records beside a departure are qualified. */
export const undatedNote = 'no date, so not placed before or after';
/** The heading of undated records beside a departure. */
export const undatedLabel = 'Undated records elsewhere';

/** A role, or a departure's title on record with the date of its text. */
export const roleText = (r: Pick<LabRow, 'role' | 'titleOnRecord'>) =>
  r.titleOnRecord
    ? `title on record${r.titleOnRecord.date ? ', ' + r.titleOnRecord.date : ''}: ${r.titleOnRecord.text}`
    : (r.role ?? '');

export type NextRecord = {
  claimId: string;
  organisationId: string;
  organisationName: string;
  /** The date the record is dated by, as stored. */
  date: string;
  timeText: string;
  relation: string;
  role?: string;
  announced: boolean;
  /**
   * Whether the dates place this record on or after the departure: a later
   * dated record elsewhere; otherwise an other dated record elsewhere.
   */
  ordered: boolean;
  /** The gap between the two dates, in the coarser of their precisions. */
  gap: string | null;
};

export type LabRow = {
  claimId: string;
  familyId: string;
  kind: LabRowKind;
  section: LabSection;
  /** The date the record is dated by, if any (an interval's start). */
  date?: string;
  timeKind: Claim['time']['kind'];
  timeText: string;
  subjectId: string;
  subjectName: string;
  /** The person the record is about, for records about a person. */
  personId?: string;
  organisationId?: string;
  organisationName?: string;
  relation: string;
  /** The record's object: an organisation's name, or a value as stored. */
  objectText: string;
  role?: string;
  /**
   * Departures only: the title the record gives beside the departure, with
   * the date of the text it was taken from where the record names one. It
   * is a title on record, not the title held on the day of departure.
   */
  titleOnRecord?: { date?: string; text: string };
  marks: string[];
  /** Titles of the sources of the record's supporting passages. */
  sources: string[];
  reason?: { by: string; text: string; source?: string; date?: string };
  /**
   * Departures only: the person's later (or, where the dates leave the
   * order open, other) dated record at an organisation outside the family
   * left, or null when none exists in the dataset.
   */
  datedRecordElsewhere?: NextRecord | null;
  /**
   * Departures only: the person's undated records at organisations outside
   * the family left, which the dates cannot place before or after it.
   */
  undatedElsewhere?: UndatedRecord[];
  statement: string;
};

export type UndatedRecord = {
  claimId: string;
  organisationId: string;
  organisationName: string;
  relation: string;
};

const capital = new Set<Claim['predicate']>([
  'announced_funding',
  'participated_in_round',
  'investment_announced',
]);
/** Records that place a person at an organisation, other than departures. */
const placing = new Set<Claim['predicate']>([
  'held_role',
  'co_founded',
  'launched',
]);

const announcedRelations: Partial<Record<Claim['predicate'], string>> = {
  held_role: 'announced role at',
  acquired: 'announced the acquisition of',
  combined_into: 'announced its combination into',
  licensing_hiring_agreement: 'announced a licensing and hiring agreement with',
  unit_of: 'was announced as a unit of',
  unit_disbanded: 'was announced to end as a unit of',
};

/**
 * A record's relation as this page and its exports word it. An announced
 * record says so in its verb, so that a completed-looking verb is not read
 * with an announcement's date; a departure record also covers the end of a
 * role. Other pages keep the shared labels (src/domain/predicates.ts).
 */
export function labRelation(claim: Claim): string {
  if (claim.predicate === 'departure_announced')
    return 'had a departure or step-down announced from';
  if (claim.attributes?.activityStage === 'announced')
    return announcedRelations[claim.predicate] ?? relationLabel(claim);
  return relationLabel(claim);
}

/** A record's date with its kind, or "announced" for an announcement. */
export function labTimeText(claim: Claim): string {
  const t = claim.time;
  if (
    claim.attributes?.activityStage === 'announced' &&
    (t.kind === 'snapshot' || t.kind === 'event')
  )
    return `${t.date} · announced`;
  return recordTimeText(claim);
}

const datePhrase =
  /(?:\d{1,2} )?(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{4}|\b(?:19|20)\d{2}\b/g;
/**
 * The title a departure record gives, with the date of the text it was
 * taken from where the role names one: the last date in the part that
 * begins "title … from" ("title from “…” (OpenAI), 28 May 2024").
 */
export function titleOnRecord(role: string): { date?: string; text: string } {
  const at = /\btitle\b[^(;]*? from /i.exec(role);
  if (!at) return { text: role };
  const span = role.slice(at.index).split(';')[0];
  const dates = span.match(datePhrase);
  return dates ? { date: dates.at(-1)!, text: role } : { text: role };
}

function rowKind(claim: Claim): LabRowKind {
  if (claim.predicate === 'co_founded') return 'founder';
  if (claim.predicate === 'founding_stated' || claim.predicate === 'launched')
    return 'founding-date';
  if (claim.predicate === 'held_role')
    return claim.attributes?.activityStage === 'announced' ? 'joining' : 'role';
  if (claim.predicate === 'departure_announced') return 'departure';
  if (capital.has(claim.predicate)) return 'funding';
  return 'structure';
}

/** The date a record is dated by: an interval's start, or its end alone. */
export function recordDate(claim: Pick<Claim, 'time'>): string | undefined {
  const t = claim.time;
  return t.kind === 'event' || t.kind === 'snapshot'
    ? t.date
    : t.kind === 'interval'
      ? (t.from ?? t.until)
      : undefined;
}

/** A record's date as the page prints it, with its kind. */
export function recordTimeText(claim: Pick<Claim, 'time'>): string {
  const t = claim.time;
  if (t.kind === 'unknown') return 'date unknown';
  if (t.kind === 'snapshot') return `${t.date} · snapshot`;
  if (t.kind === 'event') return t.date;
  if (t.from && t.until) return `${t.from} to ${t.until}`;
  if (t.from) return `from ${t.from} · end not recorded`;
  return `until ${t.until} · start not recorded`;
}

const earliest = (date: string) =>
  date.length === 4 ? date + '-01-01' : date.length === 7 ? date + '-01' : date;
const latest = (date: string) => {
  if (date.length === 4) return date + '-12-31';
  if (date.length === 7) {
    const [y, m] = date.split('-').map(Number);
    return `${date}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0')}`;
  }
  return date;
};

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

/**
 * The gap between two dates, in the coarser of their precisions: days when
 * both give a day, months when both give at least a month, else years.
 */
export function dateGap(from: string, to: string): string {
  const precision = Math.min(from.length, to.length);
  if (precision >= 10) {
    const days = Math.round(
      (Date.parse(to.slice(0, 10)) - Date.parse(from.slice(0, 10))) / 864e5,
    );
    return days === 0 ? 'same day' : plural(days, 'day');
  }
  const [fy, fm] = from.split('-').map(Number);
  const [ty, tm] = to.split('-').map(Number);
  if (precision >= 7) {
    const months = (ty - fy) * 12 + (tm - fm);
    return months === 0 ? 'same month' : plural(months, 'month');
  }
  const years = ty - fy;
  return years === 0 ? 'same year' : plural(years, 'year');
}

type Records = {
  claims: Map<string, Claim>;
  entities: Map<string, Entity>;
  sources: Map<string, Source>;
  evidence: Map<string, Evidence>;
};
const records = new WeakMap<Dataset, Records>();
function recordsOf(data: Dataset): Records {
  let held = records.get(data);
  if (!held) {
    held = {
      claims: new Map(data.claims.map((c) => [c.id, c])),
      entities: new Map(data.entities.map((e) => [e.id, e])),
      sources: new Map(data.sources.map((s) => [s.id, s])),
      evidence: new Map(data.evidence.map((e) => [e.id, e])),
    };
    records.set(data, held);
  }
  return held;
}

/**
 * The person's next dated record at an organisation outside the family
 * left (or outside the organisation left, for one in no family): the
 * earliest role, founding credit or launch whose date can be on or after the
 * departure's. `ordered` is false when the dates' precision leaves the order
 * open (a record dated 2024 beside a departure of 2024-05-14).
 */
export function nextDatedRecord(
  departure: Claim,
  personClaims: Claim[],
  family: (organisationId: string) => string,
  names: (id: string) => string,
): NextRecord | null {
  const left = recordDate(departure);
  if (!left || departure.object.kind !== 'entity') return null;
  const leftFamily = family(departure.object.entityId);
  const candidates = personClaims
    .filter(
      (c) =>
        c.id !== departure.id &&
        placing.has(c.predicate) &&
        c.object.kind === 'entity' &&
        family(c.object.entityId) !== leftFamily,
    )
    .map((c) => ({ c, date: recordDate(c) }))
    .filter(
      (x): x is { c: Claim; date: string } =>
        !!x.date && latest(x.date) >= earliest(left),
    )
    .sort(
      (a, b) =>
        earliest(a.date).localeCompare(earliest(b.date)) ||
        latest(a.date).localeCompare(latest(b.date)) ||
        a.c.id.localeCompare(b.c.id),
    );
  const first = candidates[0];
  if (!first) return null;
  const { c, date } = first;
  const organisationId = (c.object as { entityId: string }).entityId;
  const ordered = earliest(date) >= latest(left);
  return {
    claimId: c.id,
    organisationId,
    organisationName: names(organisationId),
    date,
    timeText: labTimeText(c),
    relation: labRelation(c),
    ...(c.attributes?.role ? { role: c.attributes.role } : {}),
    announced: c.attributes?.activityStage === 'announced',
    ordered,
    gap: ordered ? dateGap(left, date) : null,
  };
}

/** The person's undated records outside the family a departure left. */
export function undatedElsewhere(
  departure: Claim,
  personClaims: Claim[],
  family: (organisationId: string) => string,
  names: (id: string) => string,
): UndatedRecord[] {
  if (departure.object.kind !== 'entity') return [];
  const leftFamily = family(departure.object.entityId);
  return personClaims
    .filter(
      (c) =>
        placing.has(c.predicate) &&
        c.object.kind === 'entity' &&
        c.time.kind === 'unknown' &&
        family(c.object.entityId) !== leftFamily,
    )
    .map((c) => {
      const organisationId = (c.object as { entityId: string }).entityId;
      return {
        claimId: c.id,
        organisationId,
        organisationName: names(organisationId),
        relation: labRelation(c),
      };
    })
    .sort(
      (a, b) =>
        a.organisationName.localeCompare(b.organisationName) ||
        a.claimId.localeCompare(b.claimId),
    );
}

/** Order within a section: dated records by date, then undated by name. */
function byDateThenName(a: LabRow, b: LabRow) {
  if (a.date && b.date)
    return (
      earliest(a.date).localeCompare(earliest(b.date)) ||
      a.date.length - b.date.length ||
      a.subjectName.localeCompare(b.subjectName) ||
      a.claimId.localeCompare(b.claimId)
    );
  if (a.date) return -1;
  if (b.date) return 1;
  return (
    a.subjectName.localeCompare(b.subjectName) ||
    (a.organisationName ?? '').localeCompare(b.organisationName ?? '') ||
    a.claimId.localeCompare(b.claimId)
  );
}

/**
 * Every record of the collection as one row, in page order: family by
 * family (the families' own order, then records at organisations in no
 * family), section by section, then by date. The page, its cross-lab list
 * and its CSV all read these rows.
 */
export function peopleAndLabsRows(
  data: Dataset,
  collection: Pick<
    PeopleAndLabsCollection,
    'claimIdPrefixes' | 'families' | 'id'
  >,
): LabRow[] {
  const held = recordsOf(data);
  const repository = { data, ...held };
  const index = familyIndex(collection.families);
  const entity = (id: string) => held.entities.get(id);
  const name = (id: string) => entity(id)?.name ?? id;
  const family = (id: string) => index.get(id) ?? id;
  const ids = new Set(peopleAndLabsClaimIds(data, collection));
  // People's placing and departure records, for the next dated record: the
  // relation fields choose them, so their other fields are read only for
  // the record named.
  const byPerson = new Map<string, Claim[]>();
  for (const c of data.claims)
    if (placing.has(c.predicate) || c.predicate === 'departure_announced')
      byPerson.set(c.subject, [...(byPerson.get(c.subject) ?? []), c]);
  const rows: LabRow[] = [];
  for (const id of ids) {
    const claim = held.claims.get(id)!;
    const subject = entity(claim.subject);
    const isPerson = subject?.type === 'person';
    const objectId =
      claim.object.kind === 'entity' ? claim.object.entityId : undefined;
    const familyId =
      !isPerson && index.has(claim.subject)
        ? index.get(claim.subject)!
        : objectId && index.has(objectId)
          ? index.get(objectId)!
          : otherFamilyId;
    const organisationId = isPerson
      ? objectId
      : familyId !== otherFamilyId && index.get(claim.subject) === familyId
        ? claim.subject
        : (objectId ?? claim.subject);
    const kind = rowKind(claim);
    const objectText =
      claim.object.kind === 'entity'
        ? name(claim.object.entityId)
        : claim.object.unit
          ? `${claim.object.unit} ${claim.object.value.toLocaleString('en-GB')}`
          : String(claim.object.value);
    const sourceTitles = [
      ...new Set(
        claim.evidenceIds
          .map((e) => held.evidence.get(e))
          .filter((e): e is Evidence => !!e && e.support === 'supports')
          .map((e) => held.sources.get(e.sourceId)?.title)
          .filter((t): t is string => !!t),
      ),
    ];
    const reason = claim.attributes?.statedReason;
    const passage = reason && held.evidence.get(reason.evidenceId);
    const source = passage && held.sources.get(passage.sourceId);
    rows.push({
      claimId: claim.id,
      familyId,
      kind,
      section: sectionOf[kind],
      ...(recordDate(claim) ? { date: recordDate(claim) } : {}),
      timeKind: claim.time.kind,
      timeText: labTimeText(claim),
      subjectId: claim.subject,
      subjectName: name(claim.subject),
      ...(isPerson ? { personId: claim.subject } : {}),
      ...(organisationId
        ? { organisationId, organisationName: name(organisationId) }
        : {}),
      relation: labRelation(claim),
      objectText,
      ...(claim.attributes?.role ? { role: claim.attributes.role } : {}),
      ...(kind === 'departure' && claim.attributes?.role
        ? { titleOnRecord: titleOnRecord(claim.attributes.role) }
        : {}),
      marks: recordMarks(claim, repository).map((m) => m.label),
      sources: sourceTitles,
      ...(reason
        ? {
            reason: {
              by: name(reason.by),
              text: reason.text,
              ...(source ? { source: source.title } : {}),
              ...(source?.publicationDate
                ? { date: source.publicationDate }
                : {}),
            },
          }
        : {}),
      ...(kind === 'departure' && isPerson
        ? {
            datedRecordElsewhere: nextDatedRecord(
              claim,
              byPerson.get(claim.subject) ?? [],
              family,
              name,
            ),
            undatedElsewhere: undatedElsewhere(
              claim,
              byPerson.get(claim.subject) ?? [],
              family,
              name,
            ),
          }
        : {}),
      statement: claim.statement,
    });
  }
  // Records named beside departures are chosen by their relation fields:
  // the page's slice must hold them (src/prerender/trace.ts).
  selected(
    'claims',
    rows.flatMap((r) => [
      ...(r.datedRecordElsewhere
        ? [held.claims.get(r.datedRecordElsewhere.claimId)!]
        : []),
      ...(r.undatedElsewhere ?? []).map((u) => held.claims.get(u.claimId)!),
    ]),
  );
  const order = new Map(
    [...collection.families.map((f) => f.id), otherFamilyId].map((id, i) => [
      id,
      i,
    ]),
  );
  const sections: LabSection[] = ['founders', 'roles', 'arrivals', 'other'];
  return rows.sort(
    (a, b) =>
      order.get(a.familyId)! - order.get(b.familyId)! ||
      sections.indexOf(a.section) - sections.indexOf(b.section) ||
      byDateThenName(a, b),
  );
}

export type LabGroup = {
  family: LabFamily;
  rows: LabRow[];
  /** The rows of each section, in page order. */
  sections: Record<LabSection, LabRow[]>;
};

/** The rows grouped by family, in page order; families with no row are left out. */
export function labGroups(
  rows: LabRow[],
  collection: Pick<PeopleAndLabsCollection, 'families' | 'otherOrganisations'>,
): LabGroup[] {
  const families = [
    ...collection.families,
    { id: otherFamilyId, name: collection.otherOrganisations.label },
  ];
  return families
    .map((family) => {
      const mine = rows.filter((r) => r.familyId === family.id);
      return {
        family,
        rows: mine,
        sections: {
          founders: mine.filter((r) => r.section === 'founders'),
          roles: mine.filter((r) => r.section === 'roles'),
          arrivals: mine.filter((r) => r.section === 'arrivals'),
          other: mine.filter((r) => r.section === 'other'),
        },
      };
    })
    .filter((g) => g.rows.length);
}

/**
 * The cross-lab list: every announced joining and departure in date order,
 * undated records last, one row per record.
 */
export function arrivalsAndDepartures(rows: LabRow[]): LabRow[] {
  return rows
    .filter((r) => r.kind === 'joining' || r.kind === 'departure')
    .sort(byDateThenName);
}

/** The year a row is listed under in the cross-lab list. */
export const rowYear = (row: LabRow) => row.date?.slice(0, 4) ?? 'Undated';

/**
 * What a family's records cannot tell, computed from them: counts of
 * snapshots, undated records, announcements and records resting on
 * reporting, each with the records it counts.
 */
export function familyLimits(
  data: Dataset,
  rows: LabRow[],
): { text: string; claimIds: string[] }[] {
  const held = recordsOf(data);
  const repository = { data, ...held };
  const claims = rows.map((r) => held.claims.get(r.claimId)!);
  const limits: { text: string; claimIds: string[] }[] = [];
  const add = (list: Claim[], text: (n: number) => string) => {
    if (list.length)
      limits.push({ text: text(list.length), claimIds: list.map((c) => c.id) });
  };
  add(
    claims.filter((c) => c.time.kind === 'snapshot'),
    (n) =>
      `${n === 1 ? 'One record reports' : `${n} records report`} a role or state at a single date. A snapshot shows neither when the role began nor when it ended.`,
  );
  add(
    claims.filter((c) => c.time.kind === 'unknown'),
    (n) =>
      `${n === 1 ? 'One record has' : `${n} records have`} no established date and cannot be placed in sequence.`,
  );
  add(
    claims.filter((c) => c.attributes?.activityStage === 'announced'),
    (n) =>
      `${n === 1 ? 'One record is' : `${n} records are`} an announcement. An announcement establishes neither a start nor a last working day.`,
  );
  add(
    claims.filter((c) => restsOnReporting(c, repository)),
    (n) =>
      `${n === 1 ? 'One record rests' : `${n} records rest`} on reporting: no primary source supports ${n === 1 ? 'it' : 'them'}.`,
  );
  add(
    claims.filter((c) => indirectRoutes(c, repository).length > 0),
    (n) =>
      `${n === 1 ? 'One record was' : `${n} records were`} read through a reader relay or X’s syndication text, not from the publisher directly.`,
  );
  return limits;
}
