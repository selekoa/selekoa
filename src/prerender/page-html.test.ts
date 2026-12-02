import { describe, expect, it } from 'vitest';
import { pageHtml, siteJsonLd, sourceRepository } from './page-html';
import type { PageMeta } from './pages';

const template = `<!doctype html>
<html lang="en">
  <head>
    <meta name="description" content="x" />
    <title>x</title>
  </head>
  <body>
    <div id="root"></div>
    <noscript><p>x</p></noscript>
  </body>
</html>`;

const meta: PageMeta = {
  title: 'Selekoa · A documentary history of machine intelligence',
  description: 'A documentary history of machine intelligence.',
};

const draw = (path: string | null, baseUrl: string | null) =>
  pageHtml({
    template,
    path,
    body: '<main></main>',
    meta,
    baseUrl,
  });

const jsonLd = (html: string) =>
  [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),
  ].map((m) => JSON.parse(m[1]) as { '@graph': Record<string, unknown>[] });

describe('start page structured data', () => {
  it('names the website and its source repository on the start page only', () => {
    const [data, ...more] = jsonLd(draw('/', 'https://selekoa.org/'));
    expect(more).toHaveLength(0);
    const [site, project] = data['@graph'];
    expect(site).toMatchObject({
      '@type': 'WebSite',
      name: 'Selekoa',
      url: 'https://selekoa.org/',
      description: meta.description,
    });
    expect(project).toMatchObject({
      '@type': 'Organization',
      url: 'https://selekoa.org/',
      sameAs: [sourceRepository],
    });
    expect(jsonLd(draw('/about', 'https://selekoa.org/'))).toHaveLength(0);
    expect(jsonLd(draw(null, 'https://selekoa.org/'))).toHaveLength(0);
  });

  it('is left out without a public address', () => {
    expect(jsonLd(draw('/', null))).toHaveLength(0);
  });

  it('cannot close its script element', () => {
    expect(siteJsonLd('https://selekoa.org/', '</script><b>')).not.toContain(
      '<',
    );
  });
});
