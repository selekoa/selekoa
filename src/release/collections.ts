import type { Dataset } from '../domain/schema';
import { researchPaths, resolveQuestion } from '../domain/research-path';
import { documentHistory } from '../domain/document-history';
import { commitmentsView } from '../domain/commitments';
import { controlStructure } from '../domain/control-structures';
import { documentHistoryFrames } from '../reading/frontier-safety-frameworks-frame';
import { commitmentFrames } from '../reading/commitments-frame';
import { controlStructureFrames } from '../reading/control-structures-frame';
import { propositionsView } from '../domain/propositions';
import { propositionFrames } from '../reading/proposition-frames';
import { frameworkComparison } from '../reading/framework-comparison';
import { comparisonView } from '../domain/framework-comparison';
import { modelCardsClaimIds } from '../domain/model-cards';
import { modelCardsFrame } from '../reading/model-cards-frame';
import { lawsComparedClaimIds } from '../domain/law-comparison';
import { lawsComparedFrame } from '../reading/laws-compared-frame';
import { releaseTermsClaimIds } from '../domain/release-terms';
import { releaseTermsFrame } from '../reading/release-terms-frame';
import { predictionsClaimIds } from '../domain/predictions';
import { predictionsFrame } from '../reading/predictions-frame';
import { peopleAndLabsClaimIds } from '../domain/people-and-labs-ids';
import { peopleAndLabsFrame } from '../reading/people-and-labs-frame';
import { kindsClaimIds } from '../domain/kinds-of-ai-ids';
import { technicalHistoryFrame } from '../reading/technical-history-frame';
import { keyPapersClaimIds } from '../domain/key-papers-ids';
import { keyPapersFrame } from '../reading/key-papers-frame';
import { frameworksLawView } from '../domain/frameworks-law';
import { computeGuides, guides } from '../reading/guides';
import { computeBuildoutView } from '../domain/compute-buildout';

/** Collection kinds, named as in the application's page addresses. */
export const collectionKinds = [
  'question',
  'documents',
  'compare',
  'control',
  'commitments',
  'propositions',
  // From release 0.12.0: guided readings across collections (`/guide/<id>`).
  'guide',
  // From release 0.31.0: dated predictions with a chart and a table
  // (`/predictions/<id>`).
  'predictions',
  // From release 0.34.0: the lab genealogy records lab by lab, with the
  // announced joinings and departures by year (`/labs/<id>`).
  'labs',
  // From release 0.35.0: families of methods and names in the technical
  // history of machine intelligence, with a timeline (`/kinds/<id>`).
  'kinds',
  // From release 0.37.0: papers the record cites, on two stated bases, with
  // what each says it contributes (`/papers/<id>`).
  'papers',
] as const;
export type CollectionKind = (typeof collectionKinds)[number];

export type CollectionDefinition = {
  kind: CollectionKind;
  definition: { id: string; version: number; [key: string]: unknown };
};

/**
 * The authored collection definitions the application currently reads.
 * Propositions collections are their frames, without the reader text only
 * their own pages show (src/reading/proposition-frames.ts); releases read
 * them whole (`wholeCollections`, src/release/whole-collections.ts).
 */
export const applicationCollections: CollectionDefinition[] = [
  ...researchPaths.map((definition) => ({
    kind: 'question' as const,
    definition,
  })),
  ...documentHistoryFrames.map((definition) => ({
    kind: 'documents' as const,
    definition,
  })),
  { kind: 'compare' as const, definition: frameworkComparison },
  // "Model cards compared" (schema 2.30): its frame, without the reader text
  // only its own pages show (src/reading/model-cards.ts); releases record it
  // whole (src/release/whole-collections.ts).
  { kind: 'compare' as const, definition: modelCardsFrame },
  // "Laws compared" (schema 2.31), by its frame in the same way
  // (src/reading/laws-compared.ts holds the reader text).
  { kind: 'compare' as const, definition: lawsComparedFrame },
  // "Model release terms compared" (schema 2.36, release 0.42.0), by its
  // frame; the reader text (src/reading/release-terms.ts) loads only with
  // its page.
  { kind: 'compare' as const, definition: releaseTermsFrame },
  ...controlStructureFrames.map((definition) => ({
    kind: 'control' as const,
    definition,
  })),
  ...commitmentFrames.map((definition) => ({
    kind: 'commitments' as const,
    definition,
  })),
  ...propositionFrames.map((definition) => ({
    kind: 'propositions' as const,
    definition,
  })),
  ...guides.map((definition) => ({ kind: 'guide' as const, definition })),
  // "Predictions on record" (schema 2.32), by its frame; the reader text
  // (src/reading/predictions.ts) loads only with its page.
  { kind: 'predictions' as const, definition: predictionsFrame },
  // "People and labs" (release 0.34.0), by its frame; its lab families and
  // reader text (src/reading/people-and-labs.ts) load only with its page.
  { kind: 'labs' as const, definition: peopleAndLabsFrame },
  // "Kinds of AI and their names" (release 0.35.0), by its frame; its
  // families, searches and reader text (src/reading/technical-history.ts)
  // load only with its page.
  { kind: 'kinds' as const, definition: technicalHistoryFrame },
  // "Papers the record cites" (release 0.37.0), by its frame; its bases,
  // works and reader text (src/reading/key-papers.ts, key-papers-text.ts)
  // load only with its page.
  { kind: 'papers' as const, definition: keyPapersFrame },
  // The compute guide (`computeGuides`) joins here at the release that
  // registers it; `collectionClaimIds` already reads it.
];

/** The claims a collection resolves to, using the application's own readers. */
export function collectionClaimIds(
  data: Dataset,
  { kind, definition }: CollectionDefinition,
): string[] {
  // Definitions are the application's own typed objects; the casts restore them.
  if (kind === 'question')
    return resolveQuestion(
      data,
      definition as unknown as Parameters<typeof resolveQuestion>[1],
    ).items.map((i) => i.claimId);
  if (kind === 'documents')
    return documentHistory(
      data,
      definition as unknown as Parameters<typeof documentHistory>[1],
    ).claimIds;
  // "Model cards compared" by its ID: shared code carries only its frame.
  if (kind === 'compare' && definition.id === modelCardsFrame.id)
    return modelCardsClaimIds(
      data,
      definition as unknown as Parameters<typeof modelCardsClaimIds>[1],
    );
  if (kind === 'compare' && definition.id === lawsComparedFrame.id)
    return lawsComparedClaimIds(
      data,
      definition as unknown as Parameters<typeof lawsComparedClaimIds>[1],
    );
  if (kind === 'compare' && definition.id === releaseTermsFrame.id)
    return releaseTermsClaimIds(
      data,
      definition as unknown as Parameters<typeof releaseTermsClaimIds>[1],
    );
  if (kind === 'compare')
    return comparisonView(
      data,
      definition as unknown as Parameters<typeof comparisonView>[1],
    ).claimIds;
  if (kind === 'control')
    return controlStructure(
      data,
      definition as unknown as Parameters<typeof controlStructure>[1],
    ).claimIds;
  if (kind === 'guide' && computeGuides.some((g) => g.id === definition.id))
    return computeBuildoutView(
      data,
      definition as unknown as Parameters<typeof computeBuildoutView>[1],
    ).claimIds;
  if (kind === 'guide')
    return frameworksLawView(
      data,
      definition as unknown as Parameters<typeof frameworksLawView>[1],
    ).claimIds;
  if (kind === 'labs')
    return peopleAndLabsClaimIds(
      data,
      definition as unknown as Parameters<typeof peopleAndLabsClaimIds>[1],
    );
  if (kind === 'kinds')
    return kindsClaimIds(
      data,
      definition as unknown as Parameters<typeof kindsClaimIds>[1],
    );
  if (kind === 'papers')
    return keyPapersClaimIds(
      data,
      definition as unknown as Parameters<typeof keyPapersClaimIds>[1],
    );
  if (kind === 'predictions')
    return predictionsClaimIds(
      data,
      definition as unknown as Parameters<typeof predictionsClaimIds>[1],
    );
  if (kind === 'propositions')
    return propositionsView(
      data,
      definition as unknown as Parameters<typeof propositionsView>[1],
    ).claimIds;
  return commitmentsView(
    data,
    definition as unknown as Parameters<typeof commitmentsView>[1],
  ).claimIds;
}

const byClaim = new WeakMap<Dataset, Map<string, CollectionDefinition[]>>();

/** A collection's key in a stored index: `<kind>:<id>`. */
export const collectionKey = (c: CollectionDefinition) =>
  `${c.kind}:${String(c.definition.id)}`;

/**
 * Gives a dataset the collections of each claim, as computed from the whole
 * dataset (src/domain/collection-index.ts), for a page drawn from part of it.
 */
export function seedCollectionsByClaim(
  data: Dataset,
  stored: [string, string[]][],
) {
  const byKey = new Map(
    applicationCollections.map((c) => [collectionKey(c), c]),
  );
  byClaim.set(
    data,
    new Map(stored.map(([id, keys]) => [id, keys.map((k) => byKey.get(k)!)])),
  );
}

/**
 * The collections each claim appears in, in the order of
 * `applicationCollections`. Computed once per dataset.
 */
export function collectionsByClaim(
  data: Dataset,
): Map<string, CollectionDefinition[]> {
  const cached = byClaim.get(data);
  if (cached) return cached;
  const found = new Map<string, CollectionDefinition[]>();
  for (const collection of applicationCollections)
    for (const id of new Set(collectionClaimIds(data, collection)))
      found.set(id, [...(found.get(id) ?? []), collection]);
  byClaim.set(data, found);
  return found;
}
