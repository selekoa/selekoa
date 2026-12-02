import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import {
  kindsClaimIds,
  kindsConcepts,
  kindsRows,
  unplacedRows,
} from './kinds-of-ai';
import { kindsCsv, kindsCsvRows, notPlaced } from './kinds-of-ai-csv';
import { technicalHistory } from '../reading/technical-history';
import { technicalHistoryFrame } from '../reading/technical-history-frame';
import { kindsOfAiNames } from '../reading/kinds-of-ai-page';
import { kindsGuide } from '../reading/kinds-of-ai-guide';
import { kindsStarter, kindsStarterMarkdown } from './kinds-of-ai-starter';
import { collections } from './appearances';
import { predictionsClaimIds } from './predictions';
import { predictionsFrame } from '../reading/predictions-frame';

const { data } = repository;
const rows = kindsRows(data, technicalHistory);
const concepts = kindsConcepts(data, technicalHistory, rows);

describe('Kinds of AI', () => {
  it('lists every record of the technical-history admission once', () => {
    const ids = kindsClaimIds(data, technicalHistoryFrame);
    expect(ids.length).toBeGreaterThan(180);
    expect(rows.map((r) => r.claimId).sort()).toEqual([...ids].sort());
    expect(new Set(rows.map((r) => r.claimId)).size).toBe(rows.length);
  });

  it('places a record only where a stored record ties it there', () => {
    const attributed = new Set(
      Object.values(technicalHistory.attributed).flat(),
    );
    const claims = new Map(data.claims.map((c) => [c.id, c]));
    for (const r of rows)
      for (const p of r.placements) {
        const c = claims.get(r.claimId)!;
        if (p.by === 'record')
          expect(c.object.kind === 'entity' && c.object.entityId).toBe(
            p.conceptId,
          );
        if (p.by === 'attributed') expect(attributed.has(r.claimId)).toBe(true);
        if (p.by === 'text')
          expect(
            data.claims.some(
              (n) =>
                (n.predicate === 'uses_term' || n.predicate === 'discusses') &&
                n.object.kind === 'entity' &&
                n.object.entityId === p.conceptId &&
                (n.subject === c.subject ||
                  (c.object.kind === 'entity' &&
                    n.subject === c.object.entityId)),
            ),
          ).toBe(true);
      }
  });

  it('shows every family and name once, each with a headline or a withheld reason', () => {
    expect(concepts.map((c) => c.concept.id)).toEqual(
      technicalHistory.groups.flatMap((g) => g.conceptIds),
    );
    for (const c of concepts)
      if (c.uses.length)
        expect(Boolean(c.earliest) !== Boolean(c.withheld), c.concept.id).toBe(
          true,
        );
  });

  it('shows every record in the family view, under a family or name or with the other records', () => {
    const shown = new Set([
      ...concepts.flatMap((c) => [
        ...c.uses.map((u) => u.claim.id),
        ...c.otherSense.map((u) => u.claim.id),
        ...c.unverified.map((u) => u.claim.id),
        ...c.definitions.map((d) => d.id),
        ...c.attributed.map((d) => d.id),
        ...c.related.map((r) => r.claimId),
      ]),
      ...unplacedRows(rows).map((r) => r.claimId),
    ]);
    expect(
      rows.filter((r) => !shown.has(r.claimId)).map((r) => r.claimId),
    ).toEqual([]);
  });

  it('keeps the seven withheld headlines withheld (backlog R6)', () => {
    const withheld = concepts
      .filter((c) => c.withheld)
      .map((c) => c.concept.id)
      .sort();
    expect(withheld).toEqual(
      [
        'th-fam-connectionism',
        'th-term-machine-learning',
        'th-fam-evolutionary',
        'th-fam-statistical-learning',
        'th-fam-neurosymbolic',
        'th-fam-search-planning',
        'th-fam-symbolic-ai',
      ].sort(),
    );
    for (const c of concepts.filter((x) => x.withheld))
      expect(c.earliest).toBeUndefined();
  });

  it('dates a naming record by its own date and shows a later attestation', () => {
    const gubrud = rows.find((r) => r.claimId === 'th-term-agi-gubrud-1997')!;
    expect(gubrud.kind).toBe('earliest');
    expect(gubrud.timeText).toBe(
      '1997-11 · conference date · wording attested 1998-02-07',
    );
  });

  it('shows every dated record with the kind of its date', () => {
    for (const r of rows)
      if (r.date) expect(r.timeText.split(' · ')[1], r.claimId).toBeTruthy();
    expect(rows.filter((r) => r.timeText.includes('basis not stated'))).toEqual(
      [],
    );
  });

  it('links a name from the thought hub only where a naming record exists', () => {
    for (const n of kindsOfAiNames)
      expect(
        data.claims.some(
          (c) =>
            c.predicate === 'uses_term' &&
            c.object.kind === 'entity' &&
            c.object.entityId === n.conceptId,
        ),
        n.conceptId,
      ).toBe(true);
  });

  it('writes one CSV line per record, in the timeline’s order', () => {
    const csv = kindsCsvRows(rows, data);
    expect(csv.map((r) => r.record.split('/').pop())).toEqual(
      rows.map((r) => r.claimId),
    );
    const text = kindsCsv(data, technicalHistory);
    expect(text.split('\n')[0]).toMatch(/^families_and_names,/);
    const unplaced = unplacedRows(rows).length;
    expect(csv.filter((r) => r.families_and_names === notPlaced).length).toBe(
      unplaced,
    );
    // No blank placement cell.
    for (const r of csv) {
      expect(r.placed_by).not.toBe('');
      expect(r.placed_by_record).not.toBe('');
    }
  });

  it('writes one form of record link whether or not the base address ends in a slash', () => {
    for (const base of ['https://selekoa.org/', 'https://selekoa.org']) {
      const csv = kindsCsvRows(rows, data, base);
      for (const r of csv) {
        expect(r.record).toMatch(/^https:\/\/selekoa\.org\/claim\/th-/);
        expect(r.record).not.toContain('org//');
      }
    }
  });

  it('names in the CSV the records that place a row and notes undetermined order', () => {
    const csv = new Map(
      kindsCsvRows(rows, data).map((r) => [r.record.split('/').pop(), r]),
    );
    for (const r of rows)
      for (const p of r.placements.filter((x) => x.by !== 'attributed')) {
        expect(p.via.length, r.claimId).toBeGreaterThan(0);
        for (const id of p.via)
          expect(csv.get(r.claimId)!.placed_by_record).toContain(id);
      }
    const yearOnly = rows.find((r) => r.precision === 'year')!;
    expect(csv.get(yearOnly.claimId)!.date_order_note).toMatch(
      /not established by the dates/,
    );
  });

  it('shows a later attestation only where the record states it', () => {
    const claims = new Map(data.claims.map((c) => [c.id, c]));
    for (const [id, a] of Object.entries(
      technicalHistory.wordingAttested ?? {},
    )) {
      const c = claims.get(id)!;
      expect(`${c.qualification} ${c.time.note ?? ''}`, id).toContain(a.basis);
      expect(c.attributes?.naming?.attested, id).toBeUndefined();
    }
    const towell = rows.find((r) => r.claimId === 'th-ns-towell-1994-def')!;
    expect(towell.timeText).toBe(
      '1992-01 · submission · wording attested 1994-08',
    );
  });

  it('points every guide step at stored records of known kinds', () => {
    const ids = new Set(data.claims.map((c) => c.id));
    for (const step of kindsGuide.steps)
      for (const id of step.claimIds ?? []) expect(ids.has(id), id).toBe(true);
  });

  it('adds no priority, origin or influence wording of its own', () => {
    const own = [
      ...kindsGuide.steps.flatMap((s) => [s.title, s.text]),
      kindsGuide.introduction,
      ...kindsGuide.limits,
      technicalHistory.withheldNote ?? '',
      technicalHistory.timelineNote ?? '',
    ]
      .join(' ')
      // The required negations: "not a claim of first use", "no influence".
      .replace(/not a claim of first use|establishes no influence/gi, '');
    expect(own).not.toMatch(
      /\b(first|landmark|pioneer\w*|coined|originat\w*|invent\w*|led to|influenc\w*|inspired|breakthrough|seminal|birth of|father of)\b/i,
    );
  });

  it('links another page from the guide only through a record about the same text', () => {
    const claims = new Map(data.claims.map((c) => [c.id, c]));
    const texts = (id: string) => {
      const c = claims.get(id)!;
      return [
        c.subject,
        ...(c.object.kind === 'entity' ? [c.object.entityId] : []),
      ];
    };
    const held = new Map(
      collections(data).map((c) => [JSON.stringify(c.target), c.claimIds]),
    );
    const predictions = new Set(predictionsClaimIds(data, predictionsFrame));
    for (const step of kindsGuide.steps)
      for (const n of step.neighbours) {
        const via = texts(n.via);
        expect(
          step.claimIds.some((id) => texts(id).some((t) => via.includes(t))),
          n.via,
        ).toBe(true);
        if (n.target.kind === 'document') expect(via).toContain(n.target.id);
        else if (n.target.kind === 'predictions')
          expect(predictions.has(n.via), n.via).toBe(true);
        else
          expect(
            held.get(JSON.stringify(n.target))?.includes(n.via),
            n.via,
          ).toBe(true);
      }
  });

  it('builds a research starter with every record, in date order', async () => {
    const starter = await kindsStarter(data, technicalHistory);
    expect(starter.kinds.orderedClaimIds).toEqual(rows.map((r) => r.claimId));
    expect(starter.claims).toHaveLength(rows.length);
    const md = kindsStarterMarkdown(starter, technicalHistory);
    expect(md).toContain('Earliest located: withheld');
    expect(md).toContain('th-term-agi-gubrud-1997');
  });
});
