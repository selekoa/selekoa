import type { Evidence, Source } from '../domain/schema';

/**
 * The label of Selekoa's working English translation of a quotation in
 * another language (schema 2.31, `evidence.translation`; docs/style-guide.md).
 * No person has checked the translation.
 */
export const translationLabel =
  'Selekoa’s translation, not checked by a person';

/**
 * The language of a quotation that carries Selekoa's translation, as its
 * source records it, for the quotation's `lang` attribute. A quotation
 * without a translation keeps the page's language.
 */
export function quotationLang(evidence: Evidence, source: Source | undefined) {
  return evidence.translation ? source?.language : undefined;
}

/**
 * Selekoa's translation, shown after the quotation in its own language: a
 * labelled paragraph in the evidence panel, or a line of its own inside a
 * record row (`inline`), where the row is one link or button. It is not in
 * quotation marks: it is not the source's wording.
 */
export function Translation({
  evidence,
  inline = false,
}: {
  evidence: Evidence;
  inline?: boolean;
}) {
  if (!evidence.translation) return null;
  if (inline)
    return (
      <span className="translation" lang="en">
        <span className="translation-label">{translationLabel}: </span>
        {evidence.translation}
      </span>
    );
  return (
    <>
      <span className="eyebrow passage-label">{translationLabel}</span>
      <p className="passage translation" lang="en">
        {evidence.translation}
      </p>
    </>
  );
}
