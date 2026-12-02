import { readFileSync } from 'node:fs';
import { test, expect, type Page } from './fixtures';
import AxeBuilder from '@axe-core/playwright';

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

const fitsViewport = (page: Page) =>
  page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );

const axe = async (page: Page) =>
  (
    await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
  ).violations;

// The stored records, read as the tests' fixed expectations: every record of
// the technical-history admission.
const claims: { id: string }[] = JSON.parse(
  readFileSync(new URL('../../data/claims.json', import.meta.url), 'utf8'),
);
const records = claims.filter((c) => c.id.startsWith('th-'));
const path = '/kinds/technical-history';
const guide = '/guide/kinds-of-ai';
const title = 'Kinds of AI and their names';
// Priority, origin and influence words the page's own text never uses.
const banned =
  /\b(first|landmark|pioneer\w*|coined|originat\w*|invent\w*|led to|influenc\w*|inspired|breakthrough|seminal)\b/i;

test('the page opens from the Institutions hub, with every record on its timeline', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/institutions');
  await page
    .locator('#kinds-of-ai')
    .getByRole('link', { name: 'Read Kinds of AI →' })
    .click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  await page.getByLabel('Timeline: every record by date').check();
  await expect(page.locator('.kinds-timeline li.labs-row')).toHaveCount(
    records.length,
  );
  await expect(page.locator('.labs-status')).toHaveText(
    `Showing ${records.length} records of ${records.length}.`,
  );
  expect(errors).toEqual([]);
});

test('the start page offers the page as a way in', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('.ways-in-questions').getByRole('link', {
    name: /earliest located use of “artificial general intelligence”/,
  });
  await expect(link).toHaveAttribute('href', path);
});

test('the thought hub links each name to its section', async ({ page }) => {
  await page.goto('/ideas');
  const block = page.locator('#names-of-the-field');
  await expect(
    block.getByRole('link', { name: 'artificial general intelligence' }),
  ).toHaveAttribute('href', `${path}#kind-th-term-agi`);
  await block
    .getByRole('link', { name: 'artificial general intelligence' })
    .click();
  await expect(page.locator('#kind-th-term-agi > details')).toHaveAttribute(
    'open',
    '',
  );
});

test('a name shows its earliest located use with both dates', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto(path + '#kind-th-term-agi');
  const agi = page.locator('#kind-th-term-agi');
  await expect(agi.locator(':scope > details')).toHaveAttribute('open', '');
  const headline = agi.locator('.kinds-headline');
  await expect(headline).toContainText('Earliest located');
  await expect(headline).toContainText(
    '1997-11 · conference date · wording attested 1998-02-07',
  );
  await expect(headline).toContainText(
    'Nanotechnology and International Security',
  );
  // How it was searched is one click away.
  await expect(agi.getByText('How we searched for')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the seven withheld families and names say so, with no headline of their own', async ({
  page,
}) => {
  await page.goto(path);
  const withheld = [
    'th-fam-symbolic-ai',
    'th-fam-search-planning',
    'th-fam-connectionism',
    'th-fam-evolutionary',
    'th-fam-statistical-learning',
    'th-fam-neurosymbolic',
    'th-term-machine-learning',
  ];
  for (const id of withheld) {
    const section = page.locator(`#kind-${id}`);
    await section.locator('summary').first().click();
    const headline = section.locator('.kinds-headline');
    await expect(headline).toContainText('Earliest located: withheld');
    await expect(headline.locator('li.labs-row')).toHaveCount(0);
  }
  await expect(
    page.locator('.kinds-index').getByText('earliest located: withheld'),
  ).toHaveCount(withheld.length);
  // A headline names what it dates: the Transformers family's is the use of
  // "the Transformer", not of "large language model".
  await expect(page.locator('.kinds-index')).toContainText(
    'earliest located use of “the Transformer”',
  );
  // Each criterion is labelled as the collection's rule for placing texts,
  // in the page's closed "How to read a record" drawer.
  await expect(page.locator('.method-drawers')).toContainText(
    'not a definition of the family',
  );
});

test('the timeline filters by family or name and by kind of record', async ({
  page,
}) => {
  await page.goto(path + '#timeline');
  await page
    .getByLabel('Family or name')
    .selectOption({ label: "'artificial general intelligence' / 'AGI'" });
  await page
    .getByLabel(/^Kind of record/)
    .selectOption({ label: 'Naming records' });
  const rows = page.locator('.kinds-timeline li.labs-row');
  expect(await rows.count()).toBeGreaterThan(3);
  for (const meta of await rows.locator('.labs-meta').allInnerTexts())
    expect(meta).toMatch(/'artificial general intelligence'/);
  // The page's own words claim no priority, origin or influence.
  const own = await page
    .locator(
      '.doc-lede .eyebrow, .labs-view, .kinds-timeline > h2, .kinds-timeline > .small-note, .labs-status, .labs-notes > h2',
    )
    .allInnerTexts();
  // The required negation "establishes no influence" is allowed.
  expect(own.join(' ').replace(/establishes no influence/gi, '')).not.toMatch(
    banned,
  );
});

test('the CSV holds one line per record', async ({ page, request }) => {
  await page.goto(path);
  const link = page.getByRole('link', { name: 'Download every record as CSV' });
  await expect(link).toHaveAttribute('href', `${path}.csv`);
  const csv = await (await request.get(`${path}.csv`)).text();
  const lines = csv.match(/\/claim\/th-[^,\r\n"]+\r?\n/g) ?? [];
  expect(lines.length).toBe(records.length);
  expect(csv).not.toContain('//claim/');
  expect(csv.split('\n')[0]).toContain('placed_by_record');
});

test('the guide keeps its text apart from the records and links the page', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/institutions');
  await page
    .locator('#kinds-of-ai')
    .getByRole('link', { name: /^Guided reading: Kinds of AI/ })
    .click();
  await expect(page).toHaveURL(new RegExp(`${guide}$`));
  const steps = page.locator('.kinds-guide-step');
  expect(await steps.count()).toBeGreaterThan(5);
  // Every step's own text is boxed and labelled as guide text.
  for (const step of await steps.all())
    await expect(step.locator('.kinds-guide-label')).toHaveText(
      'Guide text · a reading aid, not a record',
    );
  const text = (await page.locator('.kinds-guide-text p').allInnerTexts()).join(
    ' ',
  );
  expect(text).not.toMatch(banned);
  // A link to another page names the record that supports it.
  const links = page.locator('.kinds-guide-links li');
  expect(await links.count()).toBeGreaterThan(3);
  await expect(links.first()).toContainText(
    'holds a record about the same text',
  );
  // The Transformers step links the papers page directly (backlog I18).
  const papers = page
    .locator('.kinds-guide-step', { has: page.locator('#step-transformers') })
    .locator('.kinds-guide-links')
    .getByRole('link', { name: 'Papers the record cites →' });
  await expect(papers).toHaveAttribute('href', '/papers/key-papers');
  await papers.click();
  await expect(page).toHaveURL(/\/papers\/key-papers$/);
  await expect(page.locator('h1')).toHaveText('Papers the record cites');
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`${guide}$`));
  await page
    .locator('.kinds-guide-step')
    .first()
    .locator('.small-note a')
    .first()
    .click();
  await expect(page).toHaveURL(new RegExp(`${path}`));
  expect(errors).toEqual([]);
});

test('a document page lists Kinds of AI where it holds its records', async ({
  page,
}) => {
  await page.goto('/document/th-gubrud-1997');
  await expect(page.locator('.record-appears')).toContainText(title);
});

test('both pages pass the accessibility check and fit a phone', async ({
  page,
}) => {
  for (const p of [path, path + '#timeline', guide]) {
    await page.goto(p);
    expect(await axe(page), p).toEqual([]);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  for (const p of [path, path + '#timeline', guide]) {
    await page.goto(p);
    await page.reload();
    expect(await fitsViewport(page), p).toBe(true);
  }
});
