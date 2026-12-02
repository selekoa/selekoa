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

// The stored records, read as the tests' fixed expectations: every lab
// genealogy record, and the announced joinings and departures.
const claims: {
  id: string;
  predicate: string;
  attributes?: { activityStage?: string };
}[] = JSON.parse(
  readFileSync(new URL('../../data/claims.json', import.meta.url), 'utf8'),
);
const lab = claims.filter((c) => /^lg2?-/.test(c.id));
const announced = lab.filter(
  (c) =>
    c.predicate === 'departure_announced' ||
    (c.predicate === 'held_role' &&
      c.attributes?.activityStage === 'announced'),
);
const path = '/labs/people-and-labs';
const title = 'People and labs: founders, roles, arrivals and departures';

test('the page opens from the Institutions hub, above People A–Z', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/institutions');
  const block = page.locator('#people-and-labs');
  const az = page.locator('#people-az');
  expect(
    await block.evaluate(
      (a, b) =>
        !!(a.compareDocumentPosition(b!) & Node.DOCUMENT_POSITION_FOLLOWING),
      await az.elementHandle(),
    ),
  ).toBe(true);
  await block.getByRole('link', { name: 'Read People and labs →' }).click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  // Every record of the collection is one row, lab by lab.
  await expect(page.locator('li.labs-row')).toHaveCount(lab.length);
  expect(errors).toEqual([]);
});

test('the start page offers the page as a way in', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('.ways-in-questions').getByRole('link', {
    name: 'Who is recorded as founding, joining and leaving each AI lab?',
  });
  await expect(link).toHaveAttribute('href', path);
});

test('a lab family opens from the index, with founders, roles and departures', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto(path);
  await page
    .locator('.labs-index')
    .getByRole('link', { name: 'OpenAI', exact: true })
    .click();
  const openai = page.locator('#lab-openai');
  await expect(openai.locator(':scope > details')).toHaveAttribute('open', '');
  await expect(openai.getByRole('heading', { level: 3 })).toContainText([
    'Founders and founding dates',
    'Roles on record',
    'Roles and departures announced',
  ]);
  // A stated reason is collapsed and names who stated it.
  const reason = openai.locator('details.stated-reason').first();
  await expect(reason).not.toHaveAttribute('open', '');
  await expect(reason.locator('summary')).toContainText('as given by');
  // The family's research starter is offered.
  await expect(
    openai.getByText('Download research starter').first(),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test('the list by year answers who left OpenAI in 2024 and where each is next recorded', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto(path + '#by-year');
  await expect(
    page.getByRole('heading', {
      name: 'Roles and departures announced, by year',
    }),
  ).toBeVisible();
  await expect(page.locator('.labs-years li.labs-row')).toHaveCount(
    announced.length,
  );
  await page.getByLabel('Lab family').selectOption({ label: 'OpenAI' });
  await page
    .getByLabel('Show')
    .selectOption({ label: 'Departures or step-downs only' });
  const year = page.locator('.labs-year', {
    has: page.getByRole('heading', { name: '2024', exact: true }),
  });
  const rows = year.locator('li.labs-row');
  expect(await rows.count()).toBeGreaterThan(3);
  // Each departure says what the next dated record is, or that there is none.
  for (const row of await rows.all())
    await expect(row.locator('.labs-next')).toContainText(
      /Later dated record elsewhere:|Other dated record elsewhere:|No later dated record outside this lab family/,
    );
  const leike = rows.filter({ hasText: 'Jan Leike' });
  await expect(leike.locator('.labs-next')).toContainText(
    'Later dated record elsewhere: announced role at Anthropic',
  );
  await expect(leike.locator('.labs-next')).toContainText(
    'gap between the dates',
  );
  // The page's own words never call two records a move, and no arrow joins
  // two labs. (Stored role texts are shown as stored: one reads "she moved
  // to earlier".)
  const own = await page
    .locator(
      '.labs-years > h2, .labs-years > .small-note, .labs-meta, .labs-next-label, .labs-status',
    )
    .allInnerTexts();
  expect(own.join(' ')).not.toMatch(/\bmove(d|s)?\b|went to/i);
  for (const next of await page.locator('.labs-next').allInnerTexts())
    expect(next).not.toMatch(/→/);
  expect(errors).toEqual([]);
});

test('the CSV holds one line per record', async ({ page, request }) => {
  await page.goto(path);
  const link = page.getByRole('link', { name: 'Download every record as CSV' });
  await expect(link).toHaveAttribute('href', '/labs/people-and-labs.csv');
  const csv = await (await request.get('/labs/people-and-labs.csv')).text();
  const records = csv.match(/\/claim\/lg2?-[^,\r\n"]+\r\n/g) ?? [];
  expect(records.length).toBe(lab.length);
});

test('a lab dossier links to its family on the page', async ({ page }) => {
  await page.goto('/dossier/anthropic');
  await page
    .getByRole('link', { name: /^People and founding: founders, roles/ })
    .click();
  await expect(page).toHaveURL(new RegExp(`${path}`));
  await expect(page.locator('#lab-anthropic > details')).toHaveAttribute(
    'open',
    '',
  );
});

test('the People index lists counts and latest dated roles, with filters', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/institutions');
  await page
    .getByRole('link', { name: /^The People index, with record counts/ })
    .click();
  await expect(page).toHaveURL(/\/people$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'People index',
  );
  await page.getByLabel('Name contains').fill('Leike');
  const row = page.locator('.people-list li', { hasText: 'Jan Leike' });
  await expect(row).toContainText(/\d+ records/);
  await expect(row).toContainText('Latest dated role on record:');
  await expect(page.locator('.people-index')).not.toContainText(/\bcurrent\b/i);
  await page.getByLabel('Name contains').fill('');
  await page
    .getByLabel('Named with organisation')
    .selectOption({ label: 'Anthropic' });
  await expect(page.locator('.labs-status')).toContainText(/^Showing \d+ of/);
  expect(errors).toEqual([]);
});

test('a person page lists People and labs and the dossiers', async ({
  page,
}) => {
  await page.goto('/person/jan-leike');
  const appears = page.locator('.record-appears');
  await expect(appears).toContainText(title);
  await expect(appears).toContainText('Institutional dossiers:');
  await expect(appears).not.toContainText('No collection');
});

test('both pages pass the accessibility check and fit a phone', async ({
  page,
}) => {
  for (const p of [path, '/people']) {
    await page.goto(p);
    expect(await axe(page), p).toEqual([]);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  for (const p of [path, path + '#by-year', '/people']) {
    await page.goto(p);
    await page.reload();
    expect(await fitsViewport(page), p).toBe(true);
  }
});
