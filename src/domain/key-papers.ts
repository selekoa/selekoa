import type { Dataset, Source } from './schema';
import { keyPapers } from '../reading/key-papers';
import { collections } from './appearances';
import { selected } from './memo';
import { attributionLabels } from './predicates';
import { earliestDate } from './earliest-date';

export { earliestDate };

/** A work's own sources: the expressions its record names. */
function workSources(data: Dataset, id: string) {
  const entity = data.entities.find((e) => e.id === id);
  return data.sources.filter(
    (s) => s.documentId === id || entity?.sourceIds.includes(s.id),
  );
}

/**
 * The papers the record cites (decisions 1 and 8 of 2026-10-28), computed
 * from stored records: for each basis-1 work, the dataset documents whose
 * citation records name it, recounted from the dataset at each release; for
 * each basis-2 work, the index's count as retrieved, with its date. Works are
 * listed by the date of their earliest recorded version, never by a count.
 */
export function keyPaperList(data: Dataset) {
  const entities = new Map(data.entities.map((e) => [e.id, e]));
  const citedBy = new Map<string, Set<string>>();
  for (const c of data.claims)
    if (c.predicate === 'cites' && c.object.kind === 'entity')
      citedBy.set(
        c.object.entityId,
        (citedBy.get(c.object.entityId) ?? new Set()).add(c.subject),
      );
  const entry = (id: string) => {
    const document = entities.get(id);
    if (!document || document.type !== 'document') return null;
    return {
      document,
      date: earliestDate(
        workSources(data, id).map((s) => s.publicationDate ?? null),
      ),
      citingDocuments: [...(citedBy.get(id) ?? [])].sort(),
    };
  };
  return {
    checkDate: keyPapers.checkDate,
    basis1: keyPapers.basis1.documentIds
      .map(entry)
      .filter((e) => e !== null)
      .sort(byDate),
    basis2: keyPapers.basis2.papers
      .map((p) => {
        const e = entry(p.documentId);
        return e && { ...e, rank: p.rank, citationCount: p.citationCount };
      })
      .filter((e) => e !== null)
      .sort(byDate),
  };
}

/** By date as stored, undated last; a coarser date sorts before a finer one. */
const byDate = <T extends { date: string | null }>(a: T, b: T) =>
  (a.date ?? '9999').localeCompare(b.date ?? '9999');

export type DatePrecision = 'year' | 'month' | 'day';
export const precisionOf = (date: string | null): DatePrecision | null =>
  !date
    ? null
    : date.length === 4
      ? 'year'
      : date.length === 7
        ? 'month'
        : 'day';

/** "Crossref record" for a metadata record, else the publisher as stored. */
const versionLabel = (s: Pick<Source, 'publisher' | 'kind'>) =>
  s.kind === 'dataset' ? `${s.publisher} record` : s.publisher;

export type PaperVersion = { label: string; date: string | null };
export type PaperCitation = {
  claimId: string;
  documentId: string;
  name: string;
  /** The citing record's date as stored, or null when it has none. */
  date: string | null;
};
export type PaperRow = {
  documentId: string;
  name: string;
  subtype: string;
  basis: 1 | 2;
  /** The earliest recorded version's date, as stored (`earliestDate`). */
  date: string | null;
  precision: DatePrecision | null;
  /** Who issued the version that gives the date. */
  dateFrom: string | null;
  /** The work's recorded versions: distinct publisher and date, by date. */
  versions: PaperVersion[];
  /** The byline as printed in the earliest version that prints one. */
  authors: string[];
  /** Persons linked to the work by an authorship record, by name. */
  persons: { id: string; name: string }[];
  /** Stored citation records naming the work, by citing record's date. */
  citations: PaperCitation[];
  /** Distinct citing documents: the basis-1 count. */
  citingCount: number;
  /** Basis 2: the index's figures as retrieved. */
  index: {
    name: string;
    rank: number;
    citationCount: number;
    retrievedAt: string;
  } | null;
  /** What the work says it contributes, in stored order. */
  contributions: { claimId: string; statement: string; priority: boolean }[];
  /**
   * Attributed credits (`credits_work`): a dataset text's own sentence
   * attributing an argument, term, finding or approach to the work, by the
   * crediting record's date.
   */
  credits: (PaperCitation & { statement: string; kind: string })[];
  /** Propositions collections holding records of the same text. */
  thought: { collectionId: string; title: string; claimIds: string[] }[];
};

/**
 * One row per listed work, basis 1 then basis 2, each by date (`byDate`).
 * Computed from stored records only; the page, the CSV and the starter
 * read these rows.
 */
export function keyPaperRows(data: Dataset): PaperRow[] {
  const list = keyPaperList(data);
  const entities = new Map(data.entities.map((e) => [e.id, e]));
  const works = new Set(
    [...list.basis1, ...list.basis2].map((e) => e.document.id),
  );
  const about = (predicate: string, byObject = false) => {
    const found = new Map<string, Dataset['claims']>();
    for (const c of data.claims) {
      if (c.predicate !== predicate) continue;
      const id = byObject
        ? c.object.kind === 'entity'
          ? c.object.entityId
          : null
        : c.subject;
      if (id && works.has(id)) found.set(id, [...(found.get(id) ?? []), c]);
    }
    return found;
  };
  const cites = about('cites', true);
  const authored = about('authored', true);
  const contributions = about('states_contribution');
  const credits = about('credits_work', true);
  // Chosen by their relations alone: a page drawn from its slice must hold
  // them (src/domain/memo.ts).
  selected('claims', [...cites.values(), ...authored.values()].flat());
  const propositions = collections(data).filter(
    (c) => c.target.kind === 'propositions',
  );
  const subjects = new Map(data.claims.map((c) => [c.id, c.subject]));
  const thought = new Map<string, PaperRow['thought']>();
  for (const c of propositions)
    for (const claimId of c.claimIds) {
      const work = subjects.get(claimId);
      if (!work || !works.has(work)) continue;
      const held = thought.get(work) ?? [];
      const id = 'id' in c.target ? c.target.id : '';
      const entry = held.find((t) => t.collectionId === id);
      if (entry) entry.claimIds.push(claimId);
      else held.push({ collectionId: id, title: c.title, claimIds: [claimId] });
      thought.set(work, held);
    }
  selected(
    'claims',
    [...thought.values()]
      .flat()
      .flatMap((t) => t.claimIds)
      .map((id) => ({ id })),
  );

  const row = (
    e: (typeof list.basis1)[number],
    basis: 1 | 2,
    index: PaperRow['index'],
  ): PaperRow => {
    const id = e.document.id;
    const sources = workSources(data, id);
    const dated = sources.filter((s) => s.publicationDate === e.date);
    const from =
      dated.find((s) => s.kind !== 'dataset') ?? dated[0] ?? undefined;
    const versions = [
      ...new Map(
        sources.map((s) => {
          const v = {
            label: versionLabel(s),
            date: s.publicationDate ?? null,
          };
          return [`${v.label}\u0000${v.date}`, v];
        }),
      ).values(),
    ].sort(
      (a, b) =>
        byDate(a, b) ||
        a.label.localeCompare(b.label, 'en', { sensitivity: 'base' }),
    );
    const byline = [...sources]
      .filter(
        (s) =>
          s.kind !== 'dataset' &&
          s.authors?.length &&
          !(s.authors.length === 1 && s.authors[0] === s.publisher),
      )
      .sort((a, b) =>
        byDate(
          { date: a.publicationDate ?? null },
          { date: b.publicationDate ?? null },
        ),
      )[0];
    const citing = (c: Dataset['claims'][number]): PaperCitation => ({
      claimId: c.id,
      documentId: c.subject,
      name: entities.get(c.subject)?.name ?? c.subject,
      date: c.time.kind === 'event' ? c.time.date : null,
    });
    const byCiting = (a: PaperCitation, b: PaperCitation) =>
      byDate(a, b) ||
      a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }) ||
      a.claimId.localeCompare(b.claimId);
    const citations = (cites.get(id) ?? []).map(citing).sort(byCiting);
    return {
      documentId: id,
      name: e.document.name,
      subtype: e.document.subtype ?? '',
      basis,
      date: e.date,
      precision: precisionOf(e.date),
      dateFrom: from ? versionLabel(from) : null,
      versions,
      authors: byline?.authors ?? [],
      persons: [
        ...new Map(
          (authored.get(id) ?? []).map((c) => [
            c.subject,
            {
              id: c.subject,
              name: entities.get(c.subject)?.name ?? c.subject,
            },
          ]),
        ).values(),
      ].sort((a, b) => a.name.localeCompare(b.name, 'en')),
      citations,
      citingCount: e.citingDocuments.length,
      index,
      contributions: (contributions.get(id) ?? []).map((c) => ({
        claimId: c.id,
        statement: c.statement,
        priority: c.attributes?.priorityClaim === true,
      })),
      credits: (credits.get(id) ?? [])
        .map((c) => ({
          ...citing(c),
          statement: c.statement,
          kind: c.attributes?.attribution
            ? attributionLabels[c.attributes.attribution]
            : 'Credits the work',
        }))
        .sort(byCiting),
      thought: thought.get(id) ?? [],
    };
  };
  return [
    ...list.basis1.map((e) => row(e, 1, null)),
    ...list.basis2.map((e) =>
      row(e, 2, {
        name: keyPapers.basis2.index,
        rank: e.rank,
        citationCount: e.citationCount,
        retrievedAt: keyPapers.basis2.retrievedAt,
      }),
    ),
  ];
}

/** "1960s", or "No dated version" for a work without one. */
export const paperDecade = (r: Pick<PaperRow, 'date'>) =>
  r.date ? `${r.date.slice(0, 3)}0s` : 'No dated version';

/** A row's date as shown: "2020-05-28 · arXiv", or "no dated version recorded". */
export const paperDateText = (r: Pick<PaperRow, 'date' | 'dateFrom'>) =>
  r.date
    ? `${r.date}${r.dateFrom ? ` · ${r.dateFrom}` : ''}`
    : 'no dated version recorded';
