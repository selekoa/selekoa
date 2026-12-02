/**
 * The frame of "People and labs" and the claims it resolves to, apart from
 * the page's rows (./people-and-labs.ts), so that shared code (the release
 * collections, "Appears in") and the dossiers' link load only this.
 */
import type { Dataset } from './schema';

export type PeopleAndLabsFrame = {
  id: string;
  version: number;
  title: string;
  question: string;
  editorialStatus: 'machine-proposed';
  /** The record IDs of the collection begin with one of these. */
  claimIdPrefixes: string[];
};

/** The collection's records: those with one of its ID prefixes. */
export function peopleAndLabsClaimIds(
  data: Pick<Dataset, 'claims'>,
  frame: Pick<PeopleAndLabsFrame, 'claimIdPrefixes'>,
): string[] {
  return data.claims
    .filter((c) => frame.claimIdPrefixes.some((p) => c.id.startsWith(p)))
    .map((c) => c.id);
}

/**
 * A laboratory with its units and parents, as the lab genealogy packs group
 * them, so that a change between a lab and one of its own units is not read
 * as a change between labs.
 */
export type LabFamily = {
  id: string;
  name: string;
  includes?: string[];
  note?: string;
};

/** Lab family of each organisation that belongs to one. */
export function familyIndex(families: LabFamily[]) {
  const index = new Map<string, string>();
  for (const f of families)
    for (const id of [f.id, ...(f.includes ?? [])])
      if (!index.has(id)) index.set(id, f.id);
  return index;
}
