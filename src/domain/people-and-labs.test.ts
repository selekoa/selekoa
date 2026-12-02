import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import type { Claim } from './schema';
import {
  arrivalsAndDepartures,
  dateGap,
  elsewhereLabel,
  labRowKindLabels,
  roleText,
  familyIndex,
  labGroups,
  nextDatedRecord,
  otherFamilyId,
  peopleAndLabsClaimIds,
  peopleAndLabsRows,
  recordDate,
} from './people-and-labs';
import { labStarter, labStarterMarkdown } from './people-and-labs-starter';
import { peopleDirectory, filterDirectory } from './people-directory';
import { appearances, dossierAppearances } from './appearances';
import { peopleAndLabs } from '../reading/people-and-labs';
import { peopleAndLabsFrame } from '../reading/people-and-labs-frame';
import { labFamilies } from '../reading/lab-families';
import {
  applicationCollections,
  collectionClaimIds,
} from '../release/collections';
import { wholeCollections } from '../release/whole-collections';
import { resolveReference } from './deep-links';
import { referencePath } from './addresses';
import { relatedTo } from './query';
import first from '../../review/genealogy-admission-before-2026-10-17.json';
import second from '../../review/lab-genealogy-2-admission-before-2026-11-01.json';

const data = repository.data;
const rows = peopleAndLabsRows(data, peopleAndLabs);

describe('People and labs (release 0.34.0)', () => {
  it('holds every lab genealogy record, and only those', () => {
    const ids = peopleAndLabsClaimIds(data, peopleAndLabsFrame);
    const prefixed = data.claims
      .filter((c) => /^lg2?-/.test(c.id))
      .map((c) => c.id);
    expect(ids).toEqual(prefixed);
    // Every record the two admissions added that is still in the dataset.
    const present = new Set(data.claims.map((c) => c.id));
    for (const id of [...first.added.claims, ...second.added.claims])
      if (present.has(id)) expect(ids).toContain(id);
    const registered = applicationCollections.find((c) => c.kind === 'labs')!;
    expect(registered.definition).toBe(peopleAndLabsFrame);
    expect(collectionClaimIds(data, registered)).toEqual(ids);
    const whole = wholeCollections.find((c) => c.kind === 'labs')!;
    expect(whole.definition).toBe(peopleAndLabs);
  });

  it('gives each record exactly one row, in one lab family', () => {
    const ids = peopleAndLabsClaimIds(data, peopleAndLabsFrame);
    expect(rows.map((r) => r.claimId).sort()).toEqual([...ids].sort());
    const groups = labGroups(rows, peopleAndLabs);
    expect(groups.flatMap((g) => g.rows).map((r) => r.claimId)).toEqual(
      rows.map((r) => r.claimId),
    );
    const families = new Set([...labFamilies.map((f) => f.id), otherFamilyId]);
    for (const r of rows) expect(families.has(r.familyId)).toBe(true);
  });

  it('names lab families by organisations the dataset holds, each in one family', () => {
    const entities = new Map(data.entities.map((e) => [e.id, e]));
    const seen = new Set<string>();
    for (const f of labFamilies)
      for (const id of [f.id, ...(f.includes ?? [])]) {
        expect(entities.get(id)?.type, id).toBe('organisation');
        expect(seen.has(id), id).toBe(false);
        seen.add(id);
      }
    expect(familyIndex(labFamilies).get('google-deepmind')).toBe('deepmind');
    expect(familyIndex(labFamilies).get('amazon-agi-sf-lab')).toBe('amazon');
  });

  it('reads a record about a person at the organisation it names', () => {
    const leike = rows.find(
      (r) => r.personId === 'jan-leike' && r.kind === 'departure',
    )!;
    expect(leike.familyId).toBe('openai');
    expect(leike.datedRecordElsewhere?.organisationId).toBe('anthropic');
    expect(leike.datedRecordElsewhere?.ordered).toBe(true);
  });

  it('lists every announced joining and departure once, by date', () => {
    const list = arrivalsAndDepartures(rows);
    expect(list.map((r) => r.claimId).sort()).toEqual(
      rows
        .filter((r) => r.kind === 'joining' || r.kind === 'departure')
        .map((r) => r.claimId)
        .sort(),
    );
    const dates = list.filter((r) => r.date).map((r) => r.date!.slice(0, 4));
    expect(dates).toEqual([...dates].sort());
    // Undated records, if any, come last.
    const undated = list.findIndex((r) => !r.date);
    if (undated >= 0) expect(undated).toBe(list.filter((r) => r.date).length);
  });

  it('names a next dated record only on or after the departure, at another family', () => {
    for (const r of rows.filter((r) => r.datedRecordElsewhere)) {
      const next = repository.claims.get(r.datedRecordElsewhere!.claimId)!;
      const departure = repository.claims.get(r.claimId)!;
      expect(next.subject).toBe(departure.subject);
      expect(next.predicate).not.toBe('departure_announced');
      const index = familyIndex(labFamilies);
      const fam = (id: string) => index.get(id) ?? id;
      expect(fam(r.datedRecordElsewhere!.organisationId)).not.toBe(
        fam((departure.object as { entityId: string }).entityId),
      );
      // Never definitely before the departure.
      const nextDate = recordDate(next)!;
      const end =
        nextDate.length === 4 ? nextDate + '-12-31' : nextDate + '-31';
      expect(end >= recordDate(departure)!).toBe(true);
      if (!r.datedRecordElsewhere!.ordered)
        expect(r.datedRecordElsewhere!.gap).toBeNull();
    }
  });

  it('leaves the order open where the dates’ precision does not settle it', () => {
    const departure = {
      id: 'x-dep',
      subject: 'p',
      predicate: 'departure_announced',
      object: { kind: 'entity', entityId: 'a' },
      time: { kind: 'event', date: '2024-05-14' },
    } as unknown as Claim;
    const role = (id: string, date: string) =>
      ({
        id,
        subject: 'p',
        predicate: 'held_role',
        object: { kind: 'entity', entityId: 'b' },
        time: { kind: 'snapshot', date },
      }) as unknown as Claim;
    const same = (id: string) => id;
    const name = (id: string) => id.toUpperCase();
    const coarse = nextDatedRecord(
      departure,
      [departure, role('r1', '2024'), role('r2', '2024-08-01')],
      same,
      name,
    )!;
    expect(coarse.claimId).toBe('r1');
    expect(coarse.ordered).toBe(false);
    expect(coarse.gap).toBeNull();
    const before = nextDatedRecord(
      departure,
      [role('r0', '2023-12'), role('r2', '2024-08-01')],
      same,
      name,
    )!;
    expect(before.claimId).toBe('r2');
    expect(before.gap).toBe('79 days');
    expect(
      nextDatedRecord(departure, [role('r0', '2023')], same, name),
    ).toBeNull();
  });

  it('measures the gap between two dates in the coarser precision', () => {
    expect(dateGap('2024-05-15', '2024-05-28')).toBe('13 days');
    expect(dateGap('2024-08-06', '2024-08-06')).toBe('same day');
    expect(dateGap('2024-05', '2024-07-02')).toBe('2 months');
    expect(dateGap('2023', '2024-01')).toBe('1 year');
  });

  it('words announced records as announcements, never as a date in office', () => {
    // The blind reader test of 2026-11-16, findings B and C.
    for (const r of rows) {
      const c = repository.claims.get(r.claimId)!;
      if (c.attributes?.activityStage === 'announced') {
        expect(r.timeText, r.claimId).not.toMatch(/snapshot/);
        expect(r.relation, r.claimId).toMatch(/announced/);
      }
      if (r.kind === 'joining') {
        expect(r.relation).toBe('announced role at');
        expect(r.timeText).toMatch(/ · announced$/);
      }
      if (r.kind === 'departure')
        expect(r.relation).toBe('had a departure or step-down announced from');
    }
    expect(labRowKindLabels.joining).toBe('Role announced');
    expect(labRowKindLabels.departure).toBe('Departure or step-down announced');
  });

  it('dates a title beside a departure by its own source', () => {
    const title = (id: string) =>
      rows.find((r) => r.claimId === id)!.titleOnRecord;
    expect(title('lg-gs-sharma-anthropic-departure-2026')?.date).toBe(
      'February 2025',
    );
    expect(title('lg-oai-schulman-departure-2024')?.date).toBe('28 May 2024');
    expect(title('lg-mx-aldahle-departure-2026')?.date).toBe('December 2024');
    expect(title('lg-goo-suleyman-leaves-deepmind-2019')?.date).toBeUndefined();
    expect(
      roleText(rows.find((r) => r.claimId === 'lg-oai-weng-departure-2024')!),
    ).toMatch(/^title on record, 28 May 2024: /);
  });

  it('labels a dated record elsewhere as later only where the dates order it', () => {
    const kosic = rows.find(
      (r) => r.claimId === 'lg-mx-kosic-xai-departure-2024',
    )!.datedRecordElsewhere!;
    expect(kosic.ordered).toBe(false);
    expect(elsewhereLabel(kosic)).toBe('Other dated record elsewhere');
    const leike = rows.find(
      (r) => r.claimId === 'lg-oai-leike-departure-2024',
    )!.datedRecordElsewhere!;
    expect(elsewhereLabel(leike)).toBe('Later dated record elsewhere');
    // A record in the same lab family is not counted: Suleyman's Google
    // role is not shown beside his DeepMind departure.
    expect(
      rows.find((r) => r.claimId === 'lg-goo-suleyman-leaves-deepmind-2019')!
        .datedRecordElsewhere?.organisationId,
    ).not.toBe('google');
  });

  it('opens at its address and is listed in the release collections', () => {
    const target = { kind: 'labs', id: peopleAndLabs.id } as const;
    expect(referencePath(target)).toBe('/labs/people-and-labs');
    expect(resolveReference('/labs/people-and-labs', data).target).toEqual({
      kind: 'labs',
      id: 'people-and-labs',
    });
    expect(resolveReference('/labs/other', data).target).toBeNull();
    expect(referencePath({ kind: 'people' })).toBe('/people');
    expect(resolveReference('/people', data).target).toEqual({
      kind: 'people',
    });
  });

  it('writes a research starter for each lab family', async () => {
    const starter = await labStarter(data, peopleAndLabs, 'openai');
    const ids = rows
      .filter((r) => r.familyId === 'openai')
      .map((r) => r.claimId);
    expect(starter.lab.orderedClaimIds).toEqual(ids);
    for (const id of ids)
      expect(starter.claims.some((c) => c.id === id)).toBe(true);
    const md = labStarterMarkdown(starter, peopleAndLabs);
    expect(md).toMatch(/^# OpenAI: people and founding, research starter/);
    expect(md).toContain('## Roles and departures announced');
    expect(md).toContain('Later dated record elsewhere');
    expect(md).toContain('(no date, so not placed before or after)');
    expect(md).not.toContain('Next dated record');
  });
});

describe('People index', () => {
  const people = peopleDirectory(data);

  it('lists every person once, with the records that name them', () => {
    const persons = data.entities.filter((e) => e.type === 'person');
    expect(people.length).toBe(persons.length);
    for (const p of people.slice(0, 40))
      expect(p.records).toBe(
        data.claims.filter((c) => relatedTo(c, p.id)).length,
      );
  });

  it('gives the latest dated role a record gives, never an undated one', () => {
    const leike = people.find((p) => p.id === 'jan-leike')!;
    expect(leike.latestRole).toBeDefined();
    const role = repository.claims.get(leike.latestRole!.claimId)!;
    expect(role.predicate).toBe('held_role');
    expect(role.time.kind).not.toBe('unknown');
  });

  it('filters by name and by organisation', () => {
    expect(filterDirectory(people, 'leike', '').map((p) => p.id)).toContain(
      'jan-leike',
    );
    const atAnthropic = filterDirectory(people, '', 'anthropic');
    expect(atAnthropic.length).toBeGreaterThan(5);
    for (const p of atAnthropic)
      expect(p.organisations.some((o) => o.id === 'anthropic')).toBe(true);
  });
});

describe('Appears in', () => {
  it('lists People and labs and the dossiers for a person in the lab records', () => {
    expect(
      appearances(data, 'jan-leike').some((a) => a.target.kind === 'labs'),
    ).toBe(true);
    const dossiers = dossierAppearances(data, 'jan-leike').map((d) => d.id);
    expect(dossiers).toContain('openai');
    expect(dossiers).toContain('anthropic');
  });
});
