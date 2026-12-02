import type { Dataset } from './schema';
import { authorKey, bylineNames } from './propositions';
import { collections, type CollectionRecords } from './appearances';
import { earliestDate } from './earliest-date';

/**
 * A person's texts in the record (backlog I20), computed from stored records
 * by two fixed rules:
 *
 * 1. a stored authorship record (`authored`) names the person as an author
 *    of the document;
 * 2. a recorded version of the text (a source) prints the person's name, or
 *    one of their recorded aliases, in its byline. Names are matched as
 *    printed, with initials ignored (`authorKey`), as "Appears in" matches
 *    them. Initials are dropped wherever they stand, so an alias printed as
 *    initials and a surname ("A. M. Turing") matches on the surname; a unit
 *    test checks that no such key is shared by two recorded people. A pseudonym that is not a recorded alias is not matched:
 *    the text stays under the name it carries, and no identity is merged.
 *
 * A text is a document where the source names one (`documentId`), and
 * otherwise the source itself. Its records are the claims that name the
 * document, and the claims resting on a passage from one of its sources.
 * Its collections are those of `collections` (src/domain/appearances.ts)
 * that hold one of its records. The person's description and its sources are
 * not part of this list.
 */
export type PersonTextEntry = [textId: string, collections: number[]];
export type PersonTextsIndex = [personId: string, texts: PersonTextEntry[]][];

const cache = new WeakMap<Dataset, Map<string, PersonTextEntry[]>>();

/**
 * Gives a dataset the texts index computed from the whole dataset, for a page
 * drawn from part of it (src/domain/collection-index.ts).
 */
export function seedPersonTexts(data: Dataset, index: PersonTextsIndex) {
  cache.set(data, new Map(index));
}

/** Every person's texts, computed once per dataset. */
export function personTextsIndex(
  data: Dataset,
): Map<string, PersonTextEntry[]> {
  const known = cache.get(data);
  if (known) return known;
  const persons = data.entities.filter((e) => e.type === 'person');
  const byName = new Map<string, string[]>();
  for (const p of persons)
    for (const key of new Set([p.name, ...p.aliases].map(authorKey)))
      byName.set(key, [...(byName.get(key) ?? []), p.id]);
  const documents = new Set(
    data.entities.filter((e) => e.type === 'document').map((e) => e.id),
  );
  const texts = new Map<string, Set<string>>();
  const add = (personId: string, textId: string) => {
    let held = texts.get(personId);
    if (!held) texts.set(personId, (held = new Set()));
    held.add(textId);
  };
  const textOf = new Map<string, string>();
  for (const s of data.sources) {
    const textId =
      s.documentId && documents.has(s.documentId) ? s.documentId : s.id;
    textOf.set(s.id, textId);
    for (const name of bylineNames(s.authors))
      for (const id of byName.get(authorKey(name)) ?? []) add(id, textId);
  }
  const personIds = new Set(persons.map((p) => p.id));
  for (const c of data.claims)
    if (
      c.predicate === 'authored' &&
      personIds.has(c.subject) &&
      c.object.kind === 'entity' &&
      documents.has(c.object.entityId)
    )
      add(c.subject, c.object.entityId);

  // Each text's records, and each record's collections.
  const wanted = new Set([...texts.values()].flatMap((t) => [...t]));
  const records = new Map<string, Set<string>>();
  const note = (textId: string, claimId: string) => {
    if (!wanted.has(textId)) return;
    let held = records.get(textId);
    if (!held) records.set(textId, (held = new Set()));
    held.add(claimId);
  };
  for (const c of data.claims) {
    note(c.subject, c.id);
    if (c.object.kind === 'entity') note(c.object.entityId, c.id);
  }
  for (const e of data.evidence) {
    const textId = textOf.get(e.sourceId);
    if (textId) note(textId, e.claimId);
  }
  const inCollections = new Map<string, number[]>();
  collections(data).forEach((c, i) => {
    for (const id of new Set(c.claimIds))
      inCollections.set(id, [...(inCollections.get(id) ?? []), i]);
  });
  const index = new Map<string, PersonTextEntry[]>();
  for (const p of persons) {
    const held = texts.get(p.id);
    if (!held) continue;
    index.set(
      p.id,
      [...held]
        .sort()
        .map((textId) => [
          textId,
          [
            ...new Set(
              [...(records.get(textId) ?? [])].flatMap(
                (id) => inCollections.get(id) ?? [],
              ),
            ),
          ].sort((a, b) => a - b),
        ]),
    );
  }
  cache.set(data, index);
  return index;
}

export type PersonText = {
  id: string;
  /** A document with a page of its own, or a source without one. */
  kind: 'document' | 'source';
  title: string;
  /** The earliest recorded version's date as stored, or null if none. */
  date: string | null;
  /** For a source: its address. */
  url?: string;
  collections: CollectionRecords[];
};

/**
 * A person's texts, by date as stored (the earliest date of a recorded
 * version, the finer date within a coarser one), undated texts last, then by
 * title. The order says nothing about importance.
 */
export function personTexts(data: Dataset, personId: string): PersonText[] {
  const entries = personTextsIndex(data).get(personId) ?? [];
  if (!entries.length) return [];
  const all = collections(data);
  const rows = entries.flatMap(([id, held]): PersonText[] => {
    const entity = data.entities.find((e) => e.id === id);
    const common = { id, collections: held.map((i) => all[i]) };
    if (entity)
      return [
        {
          ...common,
          kind: 'document',
          title: entity.name,
          date: earliestDate(
            data.sources
              .filter((s) => s.documentId === id)
              .map((s) => s.publicationDate),
          ),
        },
      ];
    const source = data.sources.find((s) => s.id === id);
    return source
      ? [
          {
            ...common,
            kind: 'source',
            title: source.title,
            date: source.publicationDate,
            url: source.canonicalUrl,
          },
        ]
      : [];
  });
  return rows.sort(
    (a, b) =>
      (a.date === null ? 1 : 0) - (b.date === null ? 1 : 0) ||
      (a.date ?? '').localeCompare(b.date ?? '') ||
      a.title.localeCompare(b.title) ||
      a.id.localeCompare(b.id),
  );
}
