import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { repository } from '../domain/repository';
import { peopleAndLabsRows } from '../domain/people-and-labs';
import {
  peopleAndLabsCsv,
  peopleAndLabsCsvColumns,
} from '../domain/people-and-labs-csv';
import { peopleAndLabs } from '../reading/people-and-labs';
import { PeopleAndLabs } from './PeopleAndLabs';
import {
  labStarter,
  labStarterMarkdown,
} from '../domain/people-and-labs-starter';

const data = repository.data;
const rows = peopleAndLabsRows(data, peopleAndLabs);
/** The page as the build draws it, lab by lab. */
const page = () =>
  renderToStaticMarkup(
    createElement(PeopleAndLabs, {
      repository,
      selectedClaimId: null,
      onClaim: () => {},
      onPerson: () => {},
      onDossier: () => {},
    }),
  );

/** Splits CSV text into rows of fields (RFC 4180 quoting). */
function parseCsv(text: string) {
  const out: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && text[i + 1] === '\n') {
      row.push(field);
      out.push(row);
      row = [];
      field = '';
      i++;
    } else field += ch;
  }
  return out;
}

describe('People and labs: the page and its CSV', () => {
  it('builds its CSV from the page’s rows, one line per record in page order', () => {
    const csv = parseCsv(peopleAndLabsCsv(data, peopleAndLabs));
    expect(csv[0]).toEqual([...peopleAndLabsCsvColumns]);
    const record = csv[0].indexOf('record');
    expect(csv.slice(1).map((r) => r[record])).toEqual(
      rows.map((r) => `/claim/${r.claimId}`),
    );
    // The page, drawn as the build draws it, lists the same records in the
    // same order.
    const html = page();
    const onPage = [...html.matchAll(/data-claim-id="([^"]+)"/g)].map(
      (m) => m[1],
    );
    expect(onPage).toEqual(rows.map((r) => r.claimId));
    const next = csv[0].indexOf('dated_record_elsewhere_link');
    for (const [i, r] of rows.entries())
      expect(csv[i + 1][next]).toBe(
        r.datedRecordElsewhere
          ? `/claim/${r.datedRecordElsewhere.claimId}`
          : '',
      );
  });

  it('names the target of a relation, not the lab, in the CSV and the starter', async () => {
    // The blind reader test of 2026-11-16, finding A: "combined into xAI".
    const csv = parseCsv(peopleAndLabsCsv(data, peopleAndLabs));
    const col = (name: string) => csv[0].indexOf(name);
    const line = (id: string) =>
      csv.find((r) => r[col('record')] === `/claim/${id}`)!;
    const spacex = line('lg-mx-xai-into-spacex-announced-2026');
    expect(spacex[col('person_or_subject')]).toBe('xAI');
    expect(spacex[col('relation')]).toBe('announced its combination into');
    expect(spacex[col('object')]).toBe('SpaceX');
    expect(spacex[col('date_as_shown')]).toBe('2026-05-06 · announced');
    expect(line('lg-deal-amazon-adept-agreement-2024')[col('object')]).toBe(
      'Adept',
    );
    for (const r of rows) {
      const c = repository.claims.get(r.claimId)!;
      if (c.object.kind === 'entity')
        expect(r.objectText, r.claimId).toBe(
          repository.entities.get(c.object.entityId)!.name,
        );
    }
    const md = labStarterMarkdown(
      await labStarter(data, peopleAndLabs, 'xai'),
      peopleAndLabs,
    );
    expect(md).toContain('xAI | announced its combination into SpaceX');
    expect(md).not.toContain('combined into xAI');
    expect(md).not.toContain('new name as xAI');
  });

  it('never words a pair of records as a move', () => {
    const csv = peopleAndLabsCsv(data, peopleAndLabs);
    const html = page();
    const reader = JSON.stringify(peopleAndLabs);
    for (const text of [reader, csv.split('\r\n')[0]])
      expect(text).not.toMatch(/\bmoved?\b|\bmoves\b|went to|joined from/i);
    // The page's own lines beside a departure carry no arrow.
    for (const m of html.matchAll(/<div class="labs-next">(.*?)<\/div>/g))
      expect(m[1]).not.toMatch(/→|->|⟶/);
  });
});
