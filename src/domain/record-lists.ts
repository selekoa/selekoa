import type { Dataset } from './schema';
import { nameCollator } from './people-index';
import type { RecordIndexId } from '../reading/record-index-page';

/** One line of an A–Z list: the record, its name and its stored subtype. */
export type RecordListEntry = { id: string; name: string; subtype: string };
export type RecordLists = Record<RecordIndexId, RecordListEntry[]>;

/** Opening quotation marks and brackets, which a name is not filed by. */
const leading = /^[\s“"‘'([]+/u;

/** The initial a name is filed under: its first letter, or "#" for a digit or sign. */
export function fileLetter(name: string) {
  const first = name
    .replace(leading, '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .charAt(0)
    .toLocaleUpperCase('en');
  return /\p{L}/u.test(first) ? first : '#';
}

/**
 * Every organisation and every document, A–Z by stored name, with nothing
 * ranked or left out. Built once by the build (`virtual:record-lists`), so
 * the lists load with their own page and with no record.
 */
export function recordLists(data: Dataset): RecordLists {
  const of = (type: 'organisation' | 'document') =>
    data.entities
      .filter((e) => e.type === type)
      .map((e) => ({ id: e.id, name: e.name, subtype: e.subtype ?? '' }))
      .sort(
        (a, b) =>
          nameCollator.compare(
            a.name.replace(leading, ''),
            b.name.replace(leading, ''),
          ) || a.id.localeCompare(b.id),
      );
  return { organisations: of('organisation'), documents: of('document') };
}
