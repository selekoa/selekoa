/**
 * The frame of "Papers the record cites" and the claims it resolves to,
 * apart from the page's rows (./key-papers.ts) and the list of works
 * (src/reading/key-papers.ts), so that shared code (the release collections,
 * "Appears in") loads only this.
 */
import type { Dataset } from './schema';

export type KeyPapersFrame = {
  id: string;
  version: number;
  title: string;
  question: string;
  editorialStatus: 'machine-proposed';
  /** The record IDs of the collection begin with one of these. */
  claimIdPrefixes: readonly string[];
};

/** The collection's records: those with one of its ID prefixes, in stored order. */
export function keyPapersClaimIds(
  data: Pick<Dataset, 'claims'>,
  frame: Pick<KeyPapersFrame, 'claimIdPrefixes'>,
): string[] {
  return data.claims
    .filter((c) => frame.claimIdPrefixes.some((p) => c.id.startsWith(p)))
    .map((c) => c.id);
}

/** Every listed work, basis 1 then basis 2, in the definition's order. */
export const keyPaperIds = (definition: {
  basis1: { documentIds: readonly string[] };
  basis2: { papers: readonly { documentId: string }[] };
}) => [
  ...definition.basis1.documentIds,
  ...definition.basis2.papers.map((p) => p.documentId),
];
