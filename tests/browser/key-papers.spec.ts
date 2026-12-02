import { test, expect, type Page } from './fixtures';
import AxeBuilder from '@axe-core/playwright';
import { keyPapers } from '../../src/reading/key-papers';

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

const path = '/papers/key-papers';
const title = 'Papers the record cites';
const works =
  keyPapers.basis1.documentIds.length + keyPapers.basis2.papers.length;
// Priority, origin and importance words the page's own text never uses.
const banned =
  /\b(first|landmark|pioneer\w*|coined|originat\w*|invent\w*|breakthrough|seminal|influential|most important|key papers?)\b/i;

test('the page opens from the Institutions hub, with every work listed', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/institutions');
  await page
    .locator('#papers-the-record-cites')
    .getByRole('link', { name: `Read ${title} →` })
    .click();
  await expect(page).toHaveURL(new RegExp(`${path}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  await expect(page.locator('li.papers-entry')).toHaveCount(works);
  await expect(page.locator('#papers-basis-1 li.papers-entry')).toHaveCount(
    keyPapers.basis1.documentIds.length,
  );
  await expect(page.locator('#papers-basis-2 li.papers-entry')).toHaveCount(
    keyPapers.basis2.papers.length,
  );
  expect(errors).toEqual([]);
});

test('each entry gives its basis, versions and what it says it contributes', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto(path + '#paper-kp-language-models-few-shot-learners-2020');
  const gpt3 = page.locator('#paper-kp-language-models-few-shot-learners-2020');
  await expect(gpt3.locator(':scope > .labs-meta')).toContainText(
    '2020-05-28 · arXiv · earliest recorded version',
  );
  await expect(gpt3.locator('.papers-facts')).toContainText(
    /Basis 1 · cited by \d+ dataset documents in the stored citation records/,
  );
  await expect(gpt3.locator('.papers-facts')).toContainText(
    'Neural Information Processing Systems, 2020',
  );
  // The paper's own priority claim is labelled as the paper's.
  await expect(gpt3).toContainText('Includes the work’s own priority claim');
  const llama = page.locator('#paper-llama-paper');
  await expect(llama.locator('.papers-facts')).toContainText(
    'Basis 2 · Semantic Scholar: rank 50 · 22,221 citations on 2026-10-28',
  );
  // A credit names its kind and the crediting text.
  await expect(
    page.locator('#paper-kp-superintelligence-paths-dangers-strategies-2014'),
  ).toContainText('Attributes a term or concept to the work');
  // A year-only date is shown as stored, never padded.
  await expect(page.locator('#paper-good-1965 > .labs-meta')).toContainText(
    /^1965 · Academic Press/,
  );
  expect(errors).toEqual([]);
});

test('a citing document opens its citation record', async ({ page }) => {
  await page.goto(path + '#paper-good-1965');
  const good = page.locator('#paper-good-1965');
  await good.getByText(/^Citing dataset documents: \d+/).click();
  const citations = good.locator('.papers-citations li');
  expect(await citations.count()).toBeGreaterThanOrEqual(5);
  await citations.first().locator('[data-claim-id]').click();
  const inspector = page.getByRole('complementary', {
    name: 'Evidence inspector',
  });
  await expect(inspector).toContainText('Speculations Concerning the First');
});

test('a work that is a proposition’s text links into the thought spine', async ({
  page,
}) => {
  await page.goto(path + '#paper-good-1965');
  const link = page
    .locator('#paper-good-1965 .papers-thought')
    .getByRole('link', { name: /^Propositions about superintelligence/ });
  await expect(link).toHaveAttribute(
    'href',
    /^\/propositions\/superintelligence\?inspect=/,
  );
  await link.click();
  await expect(page).toHaveURL(/\/propositions\/superintelligence/);
});

test('the page’s own words state bases, not importance', async ({ page }) => {
  await page.goto(path);
  const own = await page
    .locator(
      '.doc-lede .eyebrow, .doc-lede .doc-intro, .papers-index, .papers-basis > h2, .papers-basis > p, .papers-query, .labs-notes',
    )
    .allInnerTexts();
  const text = own.join(' ');
  expect(text).not.toMatch(banned);
  for (const sentence of text.split(/(?<=\.)\s+/))
    if (/importan|influen/i.test(sentence))
      expect(sentence).toMatch(/\b(not|neither|nothing)\b/i);
});

test('the CSV holds one line per work', async ({ page, request }) => {
  await page.goto(path);
  const link = page.getByRole('link', { name: 'Download every work as CSV' });
  await expect(link).toHaveAttribute('href', `${path}.csv`);
  const csv = await (await request.get(`${path}.csv`)).text();
  const lines = csv.match(/\/document\/[^,\r\n"]+\r?\n/g) ?? [];
  expect(lines.length).toBe(works);
  expect(csv).not.toMatch(/[^:]\/\/(claim|document|person|propositions)\//);
  expect(csv.split('\n')[0]).toContain('citing_dataset_documents');
});

test('a document page lists the page where it holds its records', async ({
  page,
}) => {
  await page.goto('/document/good-1965');
  await expect(page.locator('.record-appears')).toContainText(title);
});

test('the page passes the accessibility check and fits a phone', async ({
  page,
}) => {
  await page.goto(path);
  expect(await axe(page)).toEqual([]);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(path);
  await page.reload();
  expect(await fitsViewport(page)).toBe(true);
});
