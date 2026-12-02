import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { repository } from '../domain/repository';
import { Inspector } from './Inspector';
import { quotationLang, translationLabel } from './Translation';

const translated = [...repository.evidence.values()].filter(
  (e) => e.translation,
);

const inspect = (claimId: string) =>
  renderToStaticMarkup(
    createElement(Inspector, {
      repository,
      claimId,
      entityId: null,
      visibleClaims: [],
      onClaim() {},
      onEntity() {},
      onClose() {},
      onTopic() {},
    }),
  );

describe('Selekoa’s translation of a quotation', () => {
  it('marks a translated quotation with its source’s language', () => {
    expect(translated.length).toBeGreaterThan(0);
    for (const e of translated) {
      const lang = quotationLang(e, repository.sources.get(e.sourceId));
      expect(lang, e.id).toBeTruthy();
      expect(lang!.startsWith('en'), e.id).toBe(false);
    }
    // A quotation without a translation keeps the page's language.
    const plain = [...repository.evidence.values()].find(
      (e) => !e.translation,
    )!;
    expect(
      quotationLang(plain, repository.sources.get(plain.sourceId)),
    ).toBeUndefined();
  });

  it('shows the translation after the quotation in the evidence panel', () => {
    // The German Ethics Council's report (philosophy extension, 2026-11-18).
    const e = translated.find((t) => /ethikrat/.test(t.id))!;
    const lang = repository.sources.get(e.sourceId)!.language!;
    const html = inspect(e.claimId);
    const quote = html.indexOf(`<blockquote lang="${lang}">`);
    const label = html.indexOf(translationLabel);
    const translation = html.indexOf(
      `<p class="passage translation" lang="en">${e.translation!.replace(/'/g, '&#x27;')}`,
    );
    expect(quote, 'quotation').toBeGreaterThan(-1);
    expect(label, 'label').toBeGreaterThan(quote);
    expect(translation, 'translation').toBeGreaterThan(label);
  });

  it('shows no translation or language mark for an English quotation', () => {
    const claim = [...repository.claims.values()].find((c) =>
      c.evidenceIds.every((id) => {
        const e = repository.evidence.get(id)!;
        return e.passageType === 'quote' && !e.translation;
      }),
    )!;
    const html = inspect(claim.id);
    expect(html).toContain('<blockquote>');
    expect(html).not.toContain(translationLabel);
  });
});
