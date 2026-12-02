import {
  test as base,
  expect,
  type BrowserContext,
  type Locator,
} from '@playwright/test';

/**
 * Analytics hosts the production build may load (see analyticsTag in
 * src/site/site-config.ts). Their beacons fail CORS from 127.0.0.1 and would
 * trip the specs' no-console-errors checks whenever the network is reachable,
 * so every page gets an empty script instead. analytics.spec.ts checks that
 * the real build still carries the tag.
 */
const analyticsHosts =
  /^https:\/\/([^/]+\.)?(cloudflareinsights\.com|goatcounter\.com|gc\.zgo\.at)\//;

/** Stubs the analytics hosts in a context the spec creates itself. */
export async function stubAnalytics(context: BrowserContext) {
  await context.route(analyticsHosts, (route) =>
    route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }),
  );
}

export const test = base.extend({
  context: async ({ context }, use) => {
    await stubAnalytics(context);
    await use(context);
  },
  // A page arrives as built HTML and then runs in the browser. Unless a test
  // asks for an earlier moment (waitUntil), goto waits until it runs, so
  // that a click is handled by the application rather than the browser.
  page: async ({ page, javaScriptEnabled }, use) => {
    const ready = async (options?: { waitUntil?: string }) => {
      if (javaScriptEnabled !== false && !options?.waitUntil)
        await page.waitForSelector('html[data-selekoa-ready]', {
          state: 'attached',
        });
    };
    const goto = page.goto.bind(page);
    page.goto = async (url, options) => {
      const response = await goto(url, options);
      await ready(options);
      return response;
    };
    const reload = page.reload.bind(page);
    page.reload = async (options) => {
      const response = await reload(options);
      await ready(options);
      return response;
    };
    await use(page);
  },
});

export { expect };
export type { Page } from '@playwright/test';

/**
 * The explorer map lays out the whole dataset on the main thread before its
 * first draw (docs/roadmap.md, Explorer map speed); after the 2026-10-31
 * admissions this takes about 16 s on four processors. A test setting until
 * that task is done, not a size budget.
 */
export const MAP_FIRST_DRAW_TIMEOUT = 60_000;

/**
 * A search result group with every hit listed. A group shows its first 20
 * hits and a “Show all” button; which hits make the first 20 depends on
 * ranking across the whole corpus, so a test that looks for one record
 * expands the group first rather than relying on its rank (whistleblower,
 * 2026-11-20). Whether the button appears is itself a corpus fact. Call it
 * once the search status names the query: earlier results stay in view
 * while a new query is looked up.
 */
export async function allHits(group: Locator) {
  const more = group.getByRole('button', { name: /^Show all/ });
  const hits = group.locator(':scope > ol > li');
  // The full list holds as many hits as the group's heading counts.
  await expect(async () => {
    if (await more.count()) await more.click({ timeout: 5_000 });
    const total = Number(
      await group.locator('h2 .search-count').textContent({ timeout: 5_000 }),
    );
    expect(total).toBeGreaterThan(0);
    await expect(more).toHaveCount(0, { timeout: 1_000 });
    await expect(hits).toHaveCount(total, { timeout: 1_000 });
  }).toPass();
  return group;
}
