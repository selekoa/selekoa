/**
 * "Kinds of AI": the technical-history collection (schema 2.26) read family
 * by family and name by name, and as one timeline. Every row is one stored
 * record. A record is placed under a family or name only where a stored
 * record ties it there: its object is the family or name, the collection
 * lists it among the family's attributed statements, or its text is one that
 * a naming or defining record places under the family. Nothing here adds a
 * definition, an origin or an influence. No React.
 */
import type { Claim, Dataset, Entity } from './schema';
import {
  namingConceptView,
  type NamingCollection,
  type NamingConceptView,
} from './naming';
import { kindsClaimIds } from './kinds-of-ai-ids';
import { selected } from './memo';
import { technicalHistoryFrame } from '../reading/technical-history-frame';

export { kindsClaimIds };

export type KindsRowKind =
  | 'earliest'
  | 'use'
  | 'use-title'
  | 'other-sense'
  | 'unverified'
  | 'definition'
  | 'description'
  | 'assessment'
  | 'method'
  | 'attributed'
  | 'citation'
  | 'statement'
  | 'authorship'
  | 'publication'
  | 'method-from';

export const kindsRowKindLabels: Record<KindsRowKind, string> = {
  earliest: 'Earliest located use',
  use: 'Use of the name',
  'use-title': 'Use known from a title or citation',
  'other-sense': 'Use in another sense',
  unverified: 'Use, sense not verified',
  definition: 'Defining statement',
  description: 'Description',
  assessment: 'Assessment',
  method: 'Statement of a method',
  attributed: 'Attributed statement',
  citation: 'Citation',
  statement: 'Dated statement of a text',
  authorship: 'Authorship',
  publication: 'Publication',
  'method-from': 'Use of a method from another text',
};

/** The groups the timeline's filter offers, each a set of row kinds. */
export const kindsRowGroups: {
  id: string;
  label: string;
  kinds: KindsRowKind[];
}[] = [
  {
    id: 'naming',
    label: 'Naming records',
    kinds: ['earliest', 'use', 'use-title', 'other-sense', 'unverified'],
  },
  {
    id: 'defining',
    label: 'Defining and other statements about a family',
    kinds: ['definition', 'description', 'assessment', 'method'],
  },
  {
    id: 'attributed',
    label: 'Attributed statements and citations',
    kinds: ['attributed', 'citation'],
  },
  {
    id: 'texts',
    label: 'Dated statements, authorship, publication and methods',
    kinds: ['statement', 'authorship', 'publication', 'method-from'],
  },
];

/** How a record comes to sit under a family or name. */
export type KindsPlacement = {
  conceptId: string;
  /** `record`: the record is about it; `text`: its text is recorded under it. */
  by: 'record' | 'attributed' | 'text';
  /**
   * The stored records that place it: the record itself, or the naming and
   * discussing records of its text. Empty for an attributed statement,
   * which the collection's own list places.
   */
  via: string[];
};

export type KindsRow = {
  claimId: string;
  kind: KindsRowKind;
  /** The record's own date, as stored; undefined when unknown. */
  date?: string;
  /** The date as shown: the stored date with its basis and any attestation. */
  timeText: string;
  /**
   * The date from which the quoted wording is attested, where the record
   * states one: a naming record's attestation, or, for another record, the
   * date the collection reads from its qualification or date note
   * (`wordingAttested`).
   */
  attested?: string;
  /** The precision of the record's date. */
  precision?: 'year' | 'month' | 'day';
  /** The text the record is about or quotes from. */
  documentId?: string;
  documentName?: string;
  /** For a naming record: the words as the text writes them. */
  nameAsWritten?: string;
  statement: string;
  placements: KindsPlacement[];
};

const documentOf = (
  claim: Claim,
  entities: Map<string, Entity>,
): Entity | undefined => {
  const subject = entities.get(claim.subject);
  if (subject?.type === 'document') return subject;
  if (claim.object.kind === 'entity') {
    const object = entities.get(claim.object.entityId);
    if (object?.type === 'document') return object;
  }
  return undefined;
};

function rowKind(claim: Claim): KindsRowKind {
  const naming = claim.attributes?.naming;
  switch (claim.predicate) {
    case 'uses_term':
      if (naming?.role === 'earliest-located') return 'earliest';
      if (naming?.sense === 'other-sense') return 'other-sense';
      if (naming?.sense === 'unverified') return 'unverified';
      return naming?.reading === 'indexed-title' ? 'use-title' : 'use';
    case 'discusses': {
      const kind = claim.attributes?.technical?.kind;
      return kind === 'description' ||
        kind === 'assessment' ||
        kind === 'method'
        ? kind
        : 'definition';
    }
    case 'credits_work':
    case 'explicitly_credits':
      return 'attributed';
    case 'cites':
      return 'citation';
    case 'authored':
      return 'authorship';
    case 'published':
      return 'publication';
    case 'uses_method_from':
      return 'method-from';
    default:
      return 'statement';
  }
}

/**
 * The kind of a date stored without a basis, in the words of the record's
 * own date note (a submission, a dateline, a conference the text is tied
 * to, a later account's date); "basis not stated" where the note names none.
 */
const noteKinds: [RegExp, string][] = [
  [/^(date of submission|submission date)/i, 'submission'],
  [
    /^(dates? of the conference|month of the .*conference|icslp)/i,
    'conference date',
  ],
  [/^(dateline|date on the report|date stamped)/i, 'dateline'],
  [/^date as a later account/i, 'date given by a later account'],
  [/^date of the event/i, 'event'],
  [/^the wording is read in the page as served/i, 'page as served'],
];
const noteKind = (note?: string) =>
  noteKinds.find(([re]) => re.test(note ?? ''))?.[1] ?? 'basis not stated';

/** "1997-11 · conference date · wording attested 1998-02-07": the stored date with its kind. */
export function kindsTimeText(
  claim: Claim,
  collection?: Pick<NamingCollection, 'wordingAttested'>,
): string {
  const t = claim.time;
  if (t.kind === 'unknown') return 'date unknown';
  const date =
    t.kind === 'interval' ? `${t.from ?? '?'} to ${t.until ?? '?'}` : t.date;
  const basis =
    t.kind === 'snapshot'
      ? 'snapshot'
      : t.kind === 'event'
        ? (t.basis ?? noteKind(t.note))
        : '';
  const attested = attestedOf(claim, collection);
  return [
    date,
    basis,
    attested && attested !== date ? `wording attested ${attested}` : '',
  ]
    .filter(Boolean)
    .join(' · ');
}

/** The date the record's quoted wording is attested from, where it says. */
export const attestedOf = (
  claim: Claim,
  collection?: Pick<NamingCollection, 'wordingAttested'>,
) =>
  claim.attributes?.naming?.attested?.date ??
  collection?.wordingAttested?.[claim.id]?.date;

const precisionOf = (date?: string) =>
  !date
    ? undefined
    : date.length === 4
      ? ('year' as const)
      : date.length === 7
        ? ('month' as const)
        : ('day' as const);

const sortDate = (claim: Claim) =>
  claim.time.kind === 'event' || claim.time.kind === 'snapshot'
    ? claim.time.date
    : claim.time.kind === 'interval'
      ? (claim.time.from ?? claim.time.until)
      : undefined;

const conceptIdsOf = (collection: NamingCollection) =>
  collection.groups.flatMap((g) => g.conceptIds);

/**
 * Every record of the collection as one row, with the families and names it
 * sits under, in date order (undated last, then by ID).
 */
export function kindsRows(
  data: Pick<Dataset, 'claims' | 'entities'>,
  collection: NamingCollection,
): KindsRow[] {
  const entities = new Map(data.entities.map((e) => [e.id, e]));
  const concepts = new Set(conceptIdsOf(collection));
  const ids = new Set(kindsClaimIds(data, technicalHistoryFrame));
  const claims = data.claims.filter((c) => ids.has(c.id));
  const attributedTo = new Map<string, string[]>();
  for (const [conceptId, list] of Object.entries(collection.attributed))
    for (const id of list)
      attributedTo.set(id, [...(attributedTo.get(id) ?? []), conceptId]);
  // The texts a naming or defining record places under a family or name.
  // Any stored naming or defining record counts, in this collection or not
  // (a dossier's record that a text discusses reinforcement learning).
  const textConcepts = new Map<string, Claim[]>();
  for (const c of data.claims)
    if (
      (c.predicate === 'uses_term' || c.predicate === 'discusses') &&
      c.object.kind === 'entity' &&
      concepts.has(c.object.entityId)
    )
      textConcepts.set(c.subject, [...(textConcepts.get(c.subject) ?? []), c]);
  // The records that tie a text to a family, chosen by their relations
  // alone: the page's slice must carry them (src/domain/memo.ts).
  const tying = new Map<string, Claim>();
  const order = conceptIdsOf(collection);
  const rows = claims.map((claim): KindsRow => {
    const placements: KindsPlacement[] = [];
    const add = (conceptId: string, by: KindsPlacement['by'], via: string) => {
      const held = placements.find((p) => p.conceptId === conceptId);
      if (!held) placements.push({ conceptId, by, via: via ? [via] : [] });
      else if (via && held.by === by && !held.via.includes(via))
        held.via.push(via);
    };
    if (claim.object.kind === 'entity' && concepts.has(claim.object.entityId))
      add(claim.object.entityId, 'record', claim.id);
    for (const id of attributedTo.get(claim.id) ?? [])
      add(id, 'attributed', '');
    if (!placements.length) {
      const texts = [
        claim.subject,
        ...(claim.object.kind === 'entity' ? [claim.object.entityId] : []),
      ];
      for (const t of texts)
        for (const c of textConcepts.get(t) ?? []) {
          if (c.object.kind === 'entity') add(c.object.entityId, 'text', c.id);
          tying.set(c.id, c);
        }
    }
    placements.sort(
      (a, b) => order.indexOf(a.conceptId) - order.indexOf(b.conceptId),
    );
    const document = documentOf(claim, entities);
    const date = sortDate(claim);
    return {
      claimId: claim.id,
      kind: rowKind(claim),
      date,
      precision: precisionOf(date),
      timeText: kindsTimeText(claim, collection),
      attested: attestedOf(claim, collection),
      documentId: document?.id,
      documentName: document?.name,
      nameAsWritten: claim.attributes?.naming?.string,
      statement: claim.statement,
      placements,
    };
  });
  selected('claims', [...tying.values()]);
  return rows.sort(
    (a, b) =>
      (a.date ?? '9999').localeCompare(b.date ?? '9999') ||
      a.claimId.localeCompare(b.claimId),
  );
}

/** The first and last year of the rows' dates ("1943", "2025"). */
export function rowsSpan(rows: Pick<KindsRow, 'date'>[]) {
  const years = rows.filter((r) => r.date).map((r) => r.date!.slice(0, 4));
  return {
    first: years.reduce((a, b) => (a < b ? a : b), '9999'),
    last: years.reduce((a, b) => (a > b ? a : b), '0000'),
  };
}

/** The record IDs that place a row under one family or name. */
export const placedThrough = (row: KindsRow, conceptId: string) =>
  row.placements.find((p) => p.conceptId === conceptId)?.via ?? [];

/** The decade a row is listed under on the timeline ("1950s", "Undated"). */
export const rowDecade = (r: Pick<KindsRow, 'date'>) =>
  r.date ? `${r.date.slice(0, 3)}0s` : 'Undated';

export type KindsConcept = NamingConceptView & {
  group: string;
  /** The criterion's words, as stored. */
  criterion: string;
  terms: string[];
  withheldAt?: string;
  /** Other records of the collection whose text is recorded under it. */
  related: KindsRow[];
};

/** Every family and name of the collection, in its groups' order. */
export function kindsConcepts(
  data: Pick<Dataset, 'claims' | 'entities'>,
  collection: NamingCollection,
  rows: KindsRow[] = kindsRows(data, collection),
): KindsConcept[] {
  return collection.groups.flatMap((group) =>
    group.conceptIds.map((id) => {
      const view = namingConceptView(data, collection, id);
      const naming = view.concept.naming!;
      return {
        ...view,
        group: group.id,
        criterion: naming.criterion,
        terms: naming.terms,
        withheldAt: naming.withheld?.[0]?.recordedAt,
        related: rows.filter((r) =>
          r.placements.some((p) => p.conceptId === id && p.by === 'text'),
        ),
      };
    }),
  );
}

/** Records that no stored record places under a family or name. */
export const unplacedRows = (rows: KindsRow[]) =>
  rows.filter((r) => !r.placements.length);
