/**
 * The part files the browser has fetched in this visit, or is fetching, by
 * address (src/ui/records.ts). A dossier's map slice shares its file with
 * the map's stored layouts, which the map reads from the same fetch
 * (src/ui/map-layout.ts). A module of its own, without imports, so that the
 * map's code does not take in the records store.
 */
import type { PlacedSlice } from '../domain/slices';
import type { Tracked } from './tracked';

export const fetchedParts = new Map<string, Tracked<PlacedSlice>>();
