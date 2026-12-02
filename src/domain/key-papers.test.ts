import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import { earliestDate, keyPaperList, keyPaperRows } from './key-papers';
import { keyPapersClaimIds } from './key-papers-ids';
import { keyPapersCsv, keyPapersCsvRows } from './key-papers-csv';
import {
  keyPapersStarter,
  keyPapersStarterMarkdown,
} from './key-papers-starter';
import { collections } from './appearances';
import { keyPapers } from '../reading/key-papers';
import { keyPapersFrame } from '../reading/key-papers-frame';
import { keyPapersText } from '../reading/key-papers-text';
import { keyPapersQuestion } from '../reading/key-papers-page';

const data = repository.data;

describe('papers the record cites (key papers admission)', () => {
  const list = keyPaperList(data);
  const ids = new Set(data.entities.map((e) => e.id));

  it('names only stored documents, each on one basis', () => {
    const basis1 = keyPapers.basis1.documentIds as readonly string[];
    const basis2: string[] = keyPapers.basis2.papers.map((p) => p.documentId);
    for (const id of [...basis1, ...basis2]) expect(ids.has(id)).toBe(true);
    expect(basis1.filter((id) => basis2.includes(id))).toEqual([]);
    expect(list.basis1).toHaveLength(basis1.length);
    expect(list.basis2).toHaveLength(basis2.length);
  });

  it('recounts citing documents from stored citation records', () => {
    for (const e of list.basis1) {
      const citing = new Set(
        data.claims
          .filter(
            (c) =>
              c.predicate === 'cites' &&
              c.object.kind === 'entity' &&
              c.object.entityId === e.document.id,
          )
          .map((c) => c.subject),
      );
      expect(e.citingDocuments).toEqual([...citing].sort());
      expect(e.citingDocuments).not.toContain(e.document.id);
    }
  });

  it('lists works by date, never by count', () => {
    for (const group of [list.basis1, list.basis2]) {
      const dates = group.map((e) => e.date ?? '9999');
      expect(dates).toEqual([...dates].sort());
    }
  });

  it('keeps LLaMA on basis 2, where the adjudication moved it', () => {
    expect(keyPapers.basis1.documentIds).not.toContain('llama-paper');
    expect(
      keyPapers.basis2.papers.find((p) => p.documentId === 'llama-paper'),
    ).toMatchObject({ rank: 50, citationCount: 22221 });
  });
});

describe('Papers the record cites: the page', () => {
  const rows = keyPaperRows(data);
  const claims = new Map(data.claims.map((c) => [c.id, c]));

  it('takes a coarser date only where no finer date falls within it', () => {
    expect(earliestDate(['2022', '2022-03-04'])).toBe('2022-03-04');
    expect(earliestDate(['2018', '2018-06', '2019-01-02'])).toBe('2018-06');
    expect(earliestDate(['1965', '1966'])).toBe('1965');
    expect(earliestDate(['2015-09', '2015-09', null])).toBe('2015-09');
    expect(earliestDate([null, undefined])).toBeNull();
    // InstructGPT: Crossref's year beside the arXiv submission.
    expect(
      rows.find((r) => r.documentId === 'instructgpt-paper'),
    ).toMatchObject({ date: '2022-03-04', dateFrom: 'arXiv' });
  });

  it('has one row per listed work, basis 1 then basis 2', () => {
    expect(rows.map((r) => r.documentId)).toEqual([
      ...list().basis1.map((e) => e.document.id),
      ...list().basis2.map((e) => e.document.id),
    ]);
    expect(rows.filter((r) => r.basis === 1)).toHaveLength(
      keyPapers.basis1.documentIds.length,
    );
  });

  it('shows a basis-1 count of at least the threshold, from stored citations', () => {
    for (const r of rows) {
      expect(r.citingCount).toBe(
        new Set(r.citations.map((c) => c.documentId)).size,
      );
      for (const c of r.citations) {
        const claim = claims.get(c.claimId)!;
        expect(claim.predicate).toBe('cites');
        expect(claim.subject).toBe(c.documentId);
        expect(claim.object).toEqual({
          kind: 'entity',
          entityId: r.documentId,
        });
      }
      if (r.basis === 1)
        expect(r.citingCount, r.documentId).toBeGreaterThanOrEqual(
          keyPapers.basis1.threshold,
        );
      else expect(r.index?.retrievedAt).toBe(keyPapers.basis2.retrievedAt);
    }
  });

  it('shows every record of the collection, and names records of other admissions as such', () => {
    const shown = rows.flatMap((r) => [
      ...r.contributions.map((c) => c.claimId),
      ...r.credits.map((c) => c.claimId),
      ...r.citations.map((c) => c.claimId),
    ]);
    expect(new Set(shown).size).toBe(shown.length);
    const collection = keyPapersClaimIds(data, keyPapersFrame);
    expect(collection.length).toBeGreaterThan(900);
    const persons = new Map(
      rows.map((r) => [r.documentId, new Set(r.persons.map((p) => p.id))]),
    );
    for (const id of collection) {
      const claim = claims.get(id)!;
      // Authorship records are shown as the work's person links.
      if (claim.predicate === 'authored') {
        const work =
          claim.object.kind === 'entity' ? claim.object.entityId : '';
        expect(persons.get(work)?.has(claim.subject), id).toBe(true);
      } else expect(shown, id).toContain(id);
    }
    // The rest are citations and credits of other admissions.
    const own = new Set(collection);
    for (const id of shown.filter((x) => !own.has(x)))
      expect(['cites', 'credits_work']).toContain(claims.get(id)!.predicate);
    for (const r of rows) {
      for (const c of r.contributions) {
        const claim = claims.get(c.claimId)!;
        expect(claim.predicate).toBe('states_contribution');
        expect(claim.subject).toBe(r.documentId);
        expect(c.priority).toBe(claim.attributes?.priorityClaim === true);
      }
      for (const c of r.credits) {
        const claim = claims.get(c.claimId)!;
        expect(claim.predicate).toBe('credits_work');
        expect(claim.subject).toBe(c.documentId);
        expect(claim.object).toEqual({
          kind: 'entity',
          entityId: r.documentId,
        });
      }
    }
  });

  it('links a work into the propositions collections only through their own records of it', () => {
    const byId = new Map(
      collections(data).map((c) => [
        'id' in c.target ? c.target.id : '',
        new Set(c.claimIds),
      ]),
    );
    const linked = rows.filter((r) => r.thought.length);
    expect(linked.map((r) => r.documentId)).toContain('good-1965');
    for (const r of linked)
      for (const t of r.thought)
        for (const id of t.claimIds) {
          expect(byId.get(t.collectionId)?.has(id)).toBe(true);
          expect(claims.get(id)?.subject).toBe(r.documentId);
        }
  });

  it('dates a work by one of its own versions', () => {
    for (const r of rows) {
      if (r.date === null) continue;
      expect(r.versions.some((v) => v.date === r.date)).toBe(true);
      expect(r.precision).toBe(
        { 4: 'year', 7: 'month', 10: 'day' }[r.date.length],
      );
    }
  });

  it('writes one CSV line per work, with one form of link', () => {
    const csv = keyPapersCsv(data, 'https://selekoa.org/');
    expect(csv.trimEnd().split('\r\n')).toHaveLength(rows.length + 1);
    expect(csv).not.toContain('selekoa.org//');
    const withSlash = keyPapersCsvRows(rows, 'https://selekoa.org/');
    const without = keyPapersCsvRows(rows, 'https://selekoa.org');
    expect(withSlash).toEqual(without);
    const good = withSlash.find((r) =>
      r.document.endsWith('/document/good-1965'),
    )!;
    expect(good.date_precision).toBe('year');
    expect(good.date_order_note).toMatch(/not established/);
    expect(good.propositions_collections).toContain('/propositions/');
  });

  it('builds a starter that lists every work and holds every record shown', async () => {
    const starter = await keyPapersStarter(data);
    const md = keyPapersStarterMarkdown(starter);
    for (const r of rows) expect(md).toContain(r.documentId);
    expect(starter.claims.map((c) => c.id).sort()).toEqual(
      rows
        .flatMap((r) => [
          ...r.contributions.map((c) => c.claimId),
          ...r.credits.map((c) => c.claimId),
          ...r.citations.map((c) => c.claimId),
        ])
        .sort(),
    );
    expect(md).not.toContain('undefined');
  }, 120_000);

  it('states the selection by its bases, never by importance', () => {
    const reader = [
      keyPapersQuestion,
      keyPapers.basis1.definition,
      keyPapers.basis2.definition,
      ...Object.values(keyPapersText).flat(),
    ].join(' ');
    expect(reader).not.toMatch(
      /\b(first|landmark|seminal|pioneer\w*|breakthrough\w*|groundbreaking|coined|invented|originated|most important|key papers?)\b/i,
    );
    // Importance and influence are named only to deny them.
    for (const sentence of reader.split(/(?<=\.)\s+/))
      if (/importan|influen/i.test(sentence))
        expect(sentence).toMatch(/\b(not|neither|nothing)\b/i);
  });
});

function list() {
  return keyPaperList(data);
}
