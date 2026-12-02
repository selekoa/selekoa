import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderPage } from './render';
import { repository } from '../domain/repository';
import { resolveReference } from '../domain/deep-links';
import { dossierSections, institutionalDossier } from '../domain/dossier';

/*
 * Content first (review/reading-first-2026-11-23.md): long reading pages put
 * a short lead and one visible limit line before the content, and their
 * method in closed drawers that the pre-rendered HTML still carries.
 */

const template = readFileSync('index.html', 'utf8');
const base = 'https://example.org/';

async function html(path: string) {
  const page = await renderPage(path, template, base);
  expect(page, path).not.toBeNull();
  const root = page!.slice(page!.indexOf('<div id="root"'));
  return root.replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
}

/** The summaries of the page's method drawers, in order. */
function drawers(page: string) {
  return [
    ...page.matchAll(
      /<details class="method-drawer[^"]*"><summary>([^<]+)<\/summary>/g,
    ),
  ].map((m) => m[1]);
}

const pages: {
  path: string;
  drawers: string[];
  /** Text inside a drawer, present although the drawer is closed. */
  inside: string;
  /** The first content after the lead: a heading, table or list. */
  content: string;
}[] = [
  {
    path: '/propositions/yudkowsky-arguments',
    drawers: [
      'How we searched',
      'Known gaps',
      'How to read a record',
      'Limits of this page',
    ],
    inside: 'Not searched: comments on LessWrong',
    content: 'id="prop-group-',
  },
  {
    path: '/propositions/ai-bio-arguments',
    drawers: [
      'How we searched',
      'Known gaps',
      'How to read a record',
      'Limits of this page',
    ],
    inside: 'Each argument is recorded as a proposition with one criterion.',
    content: 'id="prop-group-',
  },
  {
    path: '/predictions/predictions-on-record',
    drawers: [
      'How the records are dated and drawn',
      'What this page does not show',
    ],
    inside: 'It does not rank predictors or combine estimates.',
    content: 'pred-controls',
  },
  {
    path: '/guide/frontier-frameworks-and-law',
    drawers: ['How to read the standings', 'Limits of this page'],
    inside: 'Each text carries one standing',
    content: 'id="fl-timeline-title"',
  },
  {
    path: '/guide/frontier-frameworks-by-edition',
    drawers: [
      'How to read the differences',
      'How to read the statuses',
      'Limits of this page',
    ],
    inside: 'Consecutive means next in that order',
    content: 'fc-family',
  },
  {
    path: '/documents/frontier-safety-frameworks',
    drawers: ['How to read an edition', 'Limits of this history'],
    inside: 'Date order alone never implies replacement.',
    content: 'doc-timeline',
  },
  {
    path: '/control/openai',
    drawers: ['Limits of this page'],
    inside: 'Tax filings report relationships',
    content: 'control-summary',
  },
  {
    path: '/commitments/external-commitments',
    drawers: ['Limits of this page'],
    inside: 'A listing is the convener',
    content: 'commit-matrix',
  },
  {
    path: '/kinds/technical-history',
    drawers: [
      'How to read a record',
      'Families and names without an earliest located use',
    ],
    inside: 'A criterion is not a definition of the family',
    content: 'labs-view',
  },
  {
    path: '/labs/people-and-labs',
    drawers: ['How to read a row'],
    inside: 'It is not necessarily the day a role began or ended.',
    content: 'labs-view',
  },
];

describe('reading pages put their content first', () => {
  for (const p of pages)
    it(`${p.path}: lead, main limit, closed drawers, then content`, async () => {
      const page = await html(p.path);
      expect(drawers(page)).toEqual(p.drawers);
      // Closed: no drawer carries the open attribute.
      expect(page).not.toMatch(/<details class="method-drawer[^"]*" open/);
      // The method text stays in the pre-rendered page, inside a drawer.
      const first = page.indexOf('class="method-drawers"');
      expect(page.indexOf(p.inside)).toBeGreaterThan(first);
      // One visible limit line comes before the drawers, and the content
      // after them.
      const limit = page.indexOf('class="page-limit"');
      expect(limit).toBeGreaterThan(-1);
      expect(limit).toBeLessThan(first);
      expect(page.indexOf(p.content, first)).toBeGreaterThan(first);
    });

  it('keeps the compare pages’ status and limit drawers closed above the table', async () => {
    for (const path of [
      '/compare/frontier-safety-frameworks',
      '/compare/laws-compared',
      '/compare/model-release-terms',
      '/compare/model-cards',
    ]) {
      const page = await html(path);
      const limit = page.indexOf('class="page-limit cmp-scope"');
      const legend = page.indexOf('<summary>What the statuses mean</summary>');
      const table = page.indexOf('class="cmp-table');
      expect(limit, path).toBeGreaterThan(-1);
      expect(legend, path).toBeGreaterThan(limit);
      expect(table, path).toBeGreaterThan(legend);
    }
  });
});

describe('dossiers show their structure', () => {
  it('counts the records on each section tab', async () => {
    const page = await html('/dossier/openai');
    const dossier = institutionalDossier(repository.data, 'openai')!;
    for (const [id, label] of Object.entries(dossierSections)) {
      const groups = dossier.sections[id as keyof typeof dossier.sections];
      const n = new Set(groups.flatMap((g) => g.claims.map((c) => c.id))).size;
      expect(page).toContain(
        `${label}<!-- --> <span class="dossier-count">(${n})</span>`,
      );
    }
  });

  it('links the legal entities of one organisation only where a record states the relation', async () => {
    const links = (id: string) =>
      institutionalDossier(repository.data, id)!.institutionLinks.map(
        (l) => l.entity.id,
      );
    // OpenAI, Inc. holds control rights over OpenAI Group PBC; OpenAI LP
    // was converted into OpenAI OpCo, LLC.
    expect(links('openai-group-pbc')).toContain('openai-inc');
    expect(links('openai-inc')).toContain('openai-group-pbc');
    expect(links('openai-opco-llc')).toContain('openai-lp');
    // No chain is followed: OpCo is not linked to the PBC.
    expect(links('openai-opco-llc')).not.toContain('openai-group-pbc');
    const page = await html('/dossier/openai-group-pbc');
    expect(page).toContain('href="/dossier/openai-inc"');
    // The links come before the dossier's scope note.
    expect(page.indexOf('dossier-institutions')).toBeLessThan(
      page.indexOf('dossier-method'),
    );
  });
});

describe('every organisation and every document is on an A–Z list', () => {
  for (const [path, type, prefix] of [
    ['/organisations', 'organisation', '/dossier/'],
    ['/documents-index', 'document', '/document/'],
  ] as const)
    it(`${path} links every ${type}`, async () => {
      expect(resolveReference(path, repository.data).target).toEqual({
        kind: 'index',
        id: type === 'organisation' ? 'organisations' : 'documents',
      });
      const page = await html(path);
      const ids = repository.data.entities
        .filter((e) => e.type === type)
        .map((e) => e.id);
      for (const id of ids) expect(page, id).toContain(`href="${prefix}${id}"`);
    });

  it('links both lists from the institutions hub and the full-text search from the explorer', async () => {
    const hub = await html('/institutions');
    expect(hub).toContain('href="/organisations"');
    expect(hub).toContain('href="/documents-index"');
    const explore = await html('/explore');
    expect(explore).toMatch(
      /search-full-text"[^>]*href="\/search"|href="\/search"[^>]*search-full-text/,
    );
    expect(explore).toContain('The numbers count claims.');
  });
});
