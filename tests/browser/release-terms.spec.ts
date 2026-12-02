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

const developers = [
  'Meta',
  'Google',
  'Mistral AI',
  'OpenAI',
  'Anthropic',
  'xAI',
  'Cohere',
  'Microsoft',
  'Alibaba (Qwen)',
  'DeepSeek',
  'Tencent',
  '01.AI',
  'StepFun',
  'MiniMax',
  'Moonshot AI',
  'iFlytek',
  'Shared open licences',
];

test('the table opens from the Governance hub: questions as rows, each family’s latest text a column', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/governance');
  await page
    .getByRole('link', { name: 'Model release terms compared', exact: true })
    .click();
  await expect(page).toHaveURL(/\/compare\/model-release-terms$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Model release terms compared',
  );
  const table = page.locator('.lc-table table');
  // Developers, then their licences, policies and statements, then the
  // text shown.
  const groupRows = table.locator('.lc-group-row');
  await expect(groupRows).toHaveCount(2);
  await expect(groupRows.first().locator('th')).toHaveText(developers);
  await expect(groupRows.nth(1).locator('th')).toHaveCount(43);
  await expect(groupRows.nth(1).locator('th').nth(1)).toHaveText(
    'Meta Llama Acceptable Use Policy',
  );
  const heads = table.locator('thead tr:last-child th');
  await expect(heads).toHaveCount(1 + 43);
  await expect(heads.nth(1)).toContainText('Llama 3.2, 3.3 and 4');
  await expect(heads.nth(2)).toContainText('September 2024 wording');
  await expect(page.locator('.cmp-controls p[role="status"]')).toContainText(
    'Each column shows its family’s latest text.',
  );
  // All nineteen questions, now that licences are compared.
  const rows = table.locator('tbody th[scope="row"]');
  await expect(rows).toHaveCount(19);
  await expect(rows.first()).toContainText('Q01');
  await expect(rows.nth(2)).toContainText('Q03 Commercial use');
  // The table is on the first screen.
  const box = await table.locator('thead').boundingBox();
  expect(box!.y).toBeLessThan(1000);
  expect(errors).toEqual([]);
});

test('a cell opens below its row, a record opens in the drawer, and a statement’s licence question says why it does not arise', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/compare/model-release-terms');
  // An earlier edition is chosen behind one control, as on Compare frameworks.
  const toggle = page.getByRole('button', { name: /^Choose editions/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  // The label wraps its select, so its name includes the option shown.
  const openai = page
    .locator('.cmp-editions label')
    .filter({ hasText: /^OpenAI Usage Policies/ })
    .locator('select');
  await expect(openai).toHaveValue('openai-usage-policies-2026-11');
  await openai.selectOption('openai-usage-policies-2023-02');
  await expect(page).toHaveURL(/\?edition=openai-usage-policies-2023-02$/);
  await expect(page.locator('.cmp-controls p[role="status"]')).toContainText(
    'Showing an earlier text: OpenAI Usage Policies · February 2023.',
  );
  const cell = page.getByRole('button', {
    name: /^Stated ?: OpenAI Usage Policies · February 2023, Q12 Military and warfare$/,
  });
  await cell.click();
  await expect(cell).toHaveAttribute('aria-expanded', 'true');
  const detail = page.locator('.mc-detail');
  await expect(detail.locator('h3')).toContainText('Q12 Military and warfare');
  await expect(detail.locator('blockquote').first()).toBeVisible();
  await expect(detail.locator('.cmp-locator').first()).not.toBeEmpty();
  await detail.locator('.doc-inspect').click();
  await expect(page.locator('.cmp-drawer #inspector')).toBeVisible();
  await expect(page).toHaveURL(/inspect=rt-cell-openai-usage-policies-2023-02/);
  await page.keyboard.press('Escape');
  await detail.getByRole('button', { name: 'Close' }).click();
  await expect(detail).toHaveCount(0);
  await expect(cell).toBeFocused();
  // A licence cell read with its incorporated policy says so, and names it.
  await page
    .getByRole('button', {
      name: /^Stated with policy ?: Llama 3\.2 Community License · 2024, Q11 Weapons$/,
    })
    .click();
  await expect(detail.getByText('Read with:')).toBeVisible();
  await expect(
    detail.getByRole('link', {
      name: 'Llama Acceptable Use Policy · September 2024',
    }),
  ).toHaveAttribute('href', '/document/meta-llama-aup-2024-09');
  await detail.getByRole('button', { name: 'Close' }).click();
  // The January 2024 edition dropped the term: a recorded search.
  await openai.selectOption('openai-usage-policies-2024-01');
  await expect(page).toHaveURL(/\?edition=openai-usage-policies-2024-01$/);
  await page
    .getByRole('button', {
      name: /^Not found ?: OpenAI Usage Policies · January 2024, Q12 Military and warfare$/,
    })
    .click();
  await expect(detail.locator('.mc-search')).toContainText('Terms searched');
  await page
    .getByRole('button', {
      name: /^Does not apply ?: Anthropic statement on the Department of War · 2026, Q03 Commercial use$/,
    })
    .click();
  await expect(detail).toContainText(
    'The question is put to licences and usage policies, not to statements on government and defence users.',
  );
  // Back to the latest: the address drops the choice.
  await openai.selectOption('openai-usage-policies-2026-11');
  await expect(page).toHaveURL(/\/compare\/model-release-terms$/);
  expect(errors).toEqual([]);
});

test('each question has a page, edition by edition, without the texts it is not put to', async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto('/compare/model-release-terms');
  await page.getByRole('link', { name: 'Q12 Military and warfare' }).click();
  await expect(page).toHaveURL(/\/compare\/model-release-terms\/rt-q12$/);
  await expect(page.locator('#lc-question-title')).toContainText(
    'Military and warfare',
  );
  // Put to every kind: all 91 texts, developer by developer.
  await expect(page.locator('.cmp-question .mc-group-name')).toHaveText(
    developers,
  );
  await expect(page.locator('.cmp-question .cmp-rows > li')).toHaveCount(91);
  const nav = page.getByRole('navigation', { name: 'Every question' });
  await expect(nav.getByRole('link')).toHaveCount(19);
  await nav.getByRole('link', { name: 'Q03 Commercial use' }).click();
  await expect(page).toHaveURL(/\/rt-q03$/);
  // Put to licences and policies: the twelve statements are left out, and
  // the page says so.
  await expect(page.locator('.cmp-question .cmp-rows > li')).toHaveCount(79);
  await expect(page.locator('.cmp-question')).toContainText(
    'it does not arise for statements on government and defence users, which are left out here.',
  );
  expect(errors).toEqual([]);
});

test('every cell of the texts shown is also listed text by text, by keyboard', async ({
  page,
}) => {
  await page.goto('/compare/model-release-terms');
  const list = page.locator('.mc-list');
  await list.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(list).toHaveAttribute('open', '');
  await expect(list.locator('h2')).toHaveText(developers);
  await expect(list.locator('.mc-list-card')).toHaveCount(43);
  // The questions each text shown is put to: 26 licences by 19 questions,
  // 11 policies by 13 and 6 statements by 6, none "does not apply".
  await expect(list.locator('.mc-list-card > dl > div > dt')).toHaveCount(
    26 * 19 + 11 * 13 + 6 * 6,
  );
  const text = list
    .locator('.mc-list-card')
    .filter({ hasText: 'xAI Acceptable Use Policy · August 2026' });
  await expect(text.locator(':scope > dl > div > dt')).toHaveCount(13);
  // The list's copy of a cell links to its record.
  await text
    .locator('.doc-inspect')
    .filter({ hasText: /Open the search record: .* Q12/ })
    .click();
  await expect(page).toHaveURL(/inspect=rt-cell-xai-aup-2026-08-q12$/);
});

test('the legend, limits, search scope and questions are on the page', async ({
  page,
}) => {
  await page.goto('/compare/model-release-terms');
  await page.getByText('How we searched').click();
  // The three texts the check found are read; no known gap is listed.
  await expect(
    page.getByText(/That check found three texts in scope/),
  ).toBeVisible();
  await expect(
    page.getByText('Known to be in scope and not yet read:'),
  ).toHaveCount(0);
  await page.getByText('The questions', { exact: true }).click();
  await expect(page.getByText(/^Q14 Does the text/)).toBeVisible();
  await expect(page.getByText(/^Q02 What rights in the model/)).toBeVisible();
});

test('the CSV link downloads one row per text and question shown', async ({
  page,
  request,
}) => {
  await page.goto('/compare/model-release-terms');
  const link = page.getByRole('link', { name: 'Download every cell as CSV' });
  await expect(link).toHaveAttribute(
    'href',
    '/compare/model-release-terms.csv',
  );
  const response = await request.get('/compare/model-release-terms.csv');
  expect(response.ok()).toBe(true);
  const text = await response.text();
  expect(text.startsWith('developer,terms,text_kind,text,')).toBe(true);
  // A header row and 91 texts by 19 questions.
  expect(text.split('\r\n')).toHaveLength(1 + 91 * 19 + 1);
});

for (const width of [1440, 390])
  test(`release terms page at ${width}px: layout and accessibility`, async ({
    page,
  }) => {
    const errors = collectErrors(page);
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/compare/model-release-terms');
    // A phone starts with one question at a time, as Laws compared does.
    if (width === 390)
      await expect(page.locator('.cmp-rows').first()).toBeVisible();
    else await expect(page.locator('.lc-table')).toBeVisible();
    expect(await fitsViewport(page)).toBe(true);
    expect(await axe(page)).toEqual([]);
    await page
      .getByRole('button', {
        name: width === 390 ? 'All questions' : 'One question',
      })
      .click();
    expect(await fitsViewport(page)).toBe(true);
    if (width === 390) {
      await page
        .getByRole('button', {
          name: /^Stated ?: Mistral AI Usage Policy · June 2026, Q11 Weapons$/,
        })
        .click();
      await expect(page.locator('.mc-detail')).toBeVisible();
      expect(await fitsViewport(page)).toBe(true);
    }
    expect(await axe(page)).toEqual([]);
    expect(errors).toEqual([]);
  });

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the built page carries its table and list, and a question page its quotations', async ({
    page,
  }) => {
    await page.goto('/compare/model-release-terms');
    await expect(page.locator('.lc-table tbody th[scope="row"]')).toHaveCount(
      19,
    );
    await expect(page.locator('.lc-table tbody td')).toHaveCount(19 * 43);
    await expect(page.locator('.mc-list .mc-list-card')).toHaveCount(43);
    await expect(
      page.locator('.mc-list .mc-list-card > dl > div > dt'),
    ).toHaveCount(26 * 19 + 11 * 13 + 6 * 6);
    await page.goto('/compare/model-release-terms/rt-q14');
    await expect(
      page.locator('.cmp-question blockquote').first(),
    ).toBeVisible();
  });
});
