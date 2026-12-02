/**
 * The People index (release 0.34.0): every person named in the records,
 * with the number of records that name them and, where a record gives one,
 * the latest dated role (maintainer decision 5 of 2026-11-15: with its date,
 * never as "current"). Counts describe the records held; they rank nobody.
 */
import type { Claim, Dataset } from './schema';
import { selected } from './memo';
import { nameCollator } from './people-index';
import { recordDate, recordTimeText } from './people-and-labs';

export type DirectoryRole = {
  claimId: string;
  role?: string;
  organisationId: string;
  organisationName: string;
  timeText: string;
  announced: boolean;
};

export type DirectoryPerson = {
  id: string;
  name: string;
  sortName: string;
  /** Records in which the person is subject or object. */
  records: number;
  /** The role record with the latest date, if any role record is dated. */
  latestRole?: DirectoryRole;
  /** Organisations the person's roles, founder credits and departures name. */
  organisations: { id: string; name: string }[];
};

const placing = new Set<Claim['predicate']>([
  'held_role',
  'co_founded',
  'launched',
  'departure_announced',
]);

const latestDay = (date: string) =>
  date.length === 4 ? date + '-12-31' : date.length === 7 ? date + '-31' : date;

/** The last date a role record names: an interval's end, else its date. */
function roleEnd(claim: Claim) {
  const t = claim.time;
  if (t.kind === 'interval') return t.until ?? t.from;
  return recordDate(claim);
}

/** Every person, A–Z by the stored "Family, Given" sort name. */
export function peopleDirectory(data: Dataset): DirectoryPerson[] {
  const people = data.entities.filter((e) => e.type === 'person');
  const names = new Map(data.entities.map((e) => [e.id, e]));
  const ids = new Set(people.map((p) => p.id));
  const related = new Map<string, Claim[]>();
  const add = (id: string, claim: Claim) => {
    if (ids.has(id)) related.set(id, [...(related.get(id) ?? []), claim]);
  };
  const counted: Claim[] = [];
  for (const c of data.claims) {
    const object = c.object.kind === 'entity' ? c.object.entityId : null;
    if (!ids.has(c.subject) && !(object && ids.has(object))) continue;
    counted.push(c);
    add(c.subject, c);
    if (object && object !== c.subject) add(object, c);
  }
  // Counted by their relation fields alone: the page's slice must hold them.
  selected('claims', counted);
  return people
    .map((p) => {
      const mine = related.get(p.id) ?? [];
      const own = mine.filter(
        (c) =>
          c.subject === p.id &&
          placing.has(c.predicate) &&
          c.object.kind === 'entity',
      );
      const roles = own
        .filter((c) => c.predicate === 'held_role' && roleEnd(c))
        .sort(
          (a, b) =>
            latestDay(roleEnd(b)!).localeCompare(latestDay(roleEnd(a)!)) ||
            roleEnd(b)!.length - roleEnd(a)!.length ||
            a.id.localeCompare(b.id),
        );
      const latest = roles[0];
      const organisationIds = [
        ...new Set(own.map((c) => (c.object as { entityId: string }).entityId)),
      ];
      const orgName = (id: string) => names.get(id)?.name ?? id;
      return {
        id: p.id,
        name: p.name,
        sortName: p.sortName ?? p.name,
        records: mine.length,
        ...(latest
          ? {
              latestRole: {
                claimId: latest.id,
                ...(latest.attributes?.role
                  ? { role: latest.attributes.role }
                  : {}),
                organisationId: (latest.object as { entityId: string })
                  .entityId,
                organisationName: orgName(
                  (latest.object as { entityId: string }).entityId,
                ),
                timeText: recordTimeText(latest),
                announced: latest.attributes?.activityStage === 'announced',
              },
            }
          : {}),
        organisations: organisationIds
          .map((id) => ({ id, name: orgName(id) }))
          .sort((a, b) => nameCollator.compare(a.name, b.name)),
      };
    })
    .sort(
      (a, b) =>
        nameCollator.compare(a.sortName, b.sortName) ||
        a.id.localeCompare(b.id),
    );
}

/** The organisations the filter offers: every one a person's records name. */
export function directoryOrganisations(people: DirectoryPerson[]) {
  const all = new Map<string, string>();
  for (const p of people)
    for (const o of p.organisations) all.set(o.id, o.name);
  return [...all.entries()]
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => nameCollator.compare(a.name, b.name));
}

/** People whose name contains the text and whose records name the organisation. */
export function filterDirectory(
  people: DirectoryPerson[],
  text: string,
  organisationId: string,
) {
  const fold = (s: string) =>
    s.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('en');
  const needle = fold(text.trim());
  return people.filter(
    (p) =>
      (!needle || fold(p.name).includes(needle)) &&
      (!organisationId || p.organisations.some((o) => o.id === organisationId)),
  );
}
