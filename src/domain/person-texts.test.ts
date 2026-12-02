import { describe, expect, it } from 'vitest';
import { repository } from './repository';
import { authorKey } from './propositions';
import { collections } from './appearances';
import { personTexts, personTextsIndex } from './person-texts';
import { collectionIndex, seedCollectionIndex } from './collection-index';
import type { Dataset } from './schema';

const data = repository.data;

describe('person pages: texts in the record (backlog I20)', () => {
  it('lists "Meltdown" on Nick Land’s page, from its byline', () => {
    const titles = personTexts(data, 'nick-land').map((t) => t.title);
    expect(titles).toContain('Meltdown');
    expect(titles).toContain('Machinic Desire');
  });

  it('keeps a pseudonymous text under the name it carries', () => {
    // "Critique of Transcendental Miserablism" is printed as by "Old Nick",
    // which is not a recorded alias of Nick Land: no identity is merged.
    const ids = personTexts(data, 'nick-land').map((t) => t.id);
    expect(ids).not.toContain(
      'old-nick-2007-critique-of-transcendental-miserablism',
    );
  });

  it('finds no printed name shared by two recorded people', () => {
    // A byline matches on the name as printed (initials dropped), so a name
    // two people share would put a text on both pages. None does today; if
    // one appears, the match needs a decision before the list can show it.
    const owners = new Map<string, Set<string>>();
    for (const p of data.entities.filter((e) => e.type === 'person'))
      for (const key of [p.name, ...p.aliases].map(authorKey))
        owners.set(key, (owners.get(key) ?? new Set()).add(p.id));
    expect(
      [...owners].filter(([, ids]) => ids.size > 1).map(([key]) => key),
    ).toEqual([]);
  });

  it('follows the two fixed rules and nothing else', () => {
    const persons = data.entities.filter((e) => e.type === 'person');
    const docs = new Set(
      data.entities.filter((e) => e.type === 'document').map((e) => e.id),
    );
    const index = personTextsIndex(data);
    for (const p of persons) {
      const keys = new Set([p.name, ...p.aliases].map(authorKey));
      const expected = new Set<string>();
      for (const s of data.sources)
        if (s.authors.some((a) => keys.has(authorKey(a))))
          expected.add(
            s.documentId && docs.has(s.documentId) ? s.documentId : s.id,
          );
      for (const c of data.claims)
        if (
          c.predicate === 'authored' &&
          c.subject === p.id &&
          c.object.kind === 'entity'
        )
          expected.add(c.object.entityId);
      expect(new Set((index.get(p.id) ?? []).map(([id]) => id)), p.id).toEqual(
        expected,
      );
    }
  });

  it('names a text’s collections only where they hold one of its records', () => {
    const all = collections(data);
    const sourcesOf = new Map<string, Set<string>>();
    for (const s of data.sources) {
      const t = s.documentId ?? s.id;
      sourcesOf.set(t, (sourcesOf.get(t) ?? new Set()).add(s.id));
    }
    const evidence = new Map(data.evidence.map((e) => [e.id, e.sourceId]));
    const recordsOf = (textId: string) =>
      data.claims.filter(
        (c) =>
          c.subject === textId ||
          (c.object.kind === 'entity' && c.object.entityId === textId) ||
          c.evidenceIds.some((id) =>
            sourcesOf.get(textId)?.has(evidence.get(id)!),
          ),
      );
    for (const t of personTexts(data, 'nick-land')) {
      const ids = new Set(recordsOf(t.id).map((c) => c.id));
      const expected = all.filter((c) => c.claimIds.some((id) => ids.has(id)));
      expect(
        t.collections.map((c) => c.title),
        t.id,
      ).toEqual(expected.map((c) => c.title));
    }
    const meltdown = personTexts(data, 'nick-land').find(
      (t) => t.title === 'Meltdown',
    )!;
    expect(meltdown.collections.length).toBeGreaterThan(0);
  });

  it('orders by date as stored, undated texts last, and keeps precision', () => {
    for (const p of ['eliezer-yudkowsky', 'nick-land', 'jan-leike']) {
      const dates = personTexts(data, p).map((t) => t.date);
      const dated = dates.filter((d) => d !== null) as string[];
      expect(dated).toEqual([...dated].sort());
      expect(dates.slice(dated.length).every((d) => d === null)).toBe(true);
      for (const d of dated) expect(d).toMatch(/^\d{4}(-\d{2}(-\d{2})?)?$/);
    }
  });

  it('gives the same list from the seeded index as from the whole dataset', () => {
    const shape = (d: Dataset) =>
      personTexts(d, 'eliezer-yudkowsky').map((t) => ({
        ...t,
        collections: t.collections.map((c) => [c.target, c.title]),
      }));
    const whole = shape(data);
    expect(whole.length).toBeGreaterThan(100);
    const copy: Dataset = { ...data };
    seedCollectionIndex(copy, collectionIndex(data));
    expect(shape(copy)).toEqual(whole);
  });
});
