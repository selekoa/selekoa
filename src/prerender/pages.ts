import {
  recordIndexIds,
  recordIndexQuestions,
  recordIndexTitles,
} from '../reading/record-index-page';
/**
 * The pages Selekoa builds as HTML, and each page's title and description.
 * Pure: the same functions serve the build and, later, rendering on request.
 * See docs/architecture.md ("Addresses and pre-rendered pages").
 */
import type { Dataset } from '../domain/schema';
import { referencePath, resolveReference } from '../domain/deep-links';
import { hubIds, startPath, type ReferenceTarget } from '../domain/addresses';
import { researchPaths } from '../domain/research-path';
import { landingSummary } from '../domain/landing';
import { documentHistoryFrames } from '../reading/frontier-safety-frameworks-frame';
import { frameworkComparison } from '../reading/framework-comparison';
import { facetById, comparisonFacets } from '../domain/framework-comparison';
import {
  cardFacetById,
  cardFacetNumber,
  cardFacets,
} from '../domain/model-card-facets';
// The page's address, title and question only, as for control timelines.
import {
  modelCardsId,
  modelCardsQuestion,
  modelCardsTitle,
} from '../reading/model-cards-page';
import { lawFacetById, lawFacets } from '../domain/law-questions';
import {
  lawsComparedId,
  lawsComparedQuestion,
  lawsComparedTitle,
} from '../reading/laws-compared-page';
import {
  releaseTermsId,
  releaseTermsQuestion,
  releaseTermsTitle,
} from '../reading/release-terms-page';
import {
  releaseTermsFacetById,
  releaseTermsFacetsFor,
  releaseTermsKindsCompared,
} from '../domain/release-terms-questions';
import {
  predictionsId,
  predictionsQuestion,
  predictionsTitle,
} from '../reading/predictions-page';
import {
  peopleAndLabsId,
  peopleAndLabsQuestion,
  peopleAndLabsTitle,
  peopleIndexQuestion,
  peopleIndexTitle,
} from '../reading/people-and-labs-page';
import {
  kindsOfAiId,
  kindsOfAiQuestion,
  kindsOfAiTitle,
} from '../reading/kinds-of-ai-page';
import {
  keyPapersId,
  keyPapersQuestion,
  keyPapersTitle,
} from '../reading/key-papers-page';
import { controlStructureFrames } from '../reading/control-structures-frame';
// The page's address, title and question only: the browser reads this
// module (the document title), and the definition stays with the page.
import {
  controlTimelinesId,
  controlTimelinesQuestion,
  controlTimelinesTitle,
} from '../reading/control-timelines-page';
import {
  stancesQuestion,
  stancesTitle,
} from '../reading/proposition-stances-page';
import { commitmentFrames } from '../reading/commitments-frame';
import { guideById, guideIds } from '../reading/guides';
import { questionStarterFrames } from '../reading/self-governance-frame';
import { propositionFrames } from '../reading/proposition-frames';
import { hubOutline, hubTitles } from '../ui/Hub';
import {
  chronicleIndexOf,
  chronicleTopicLabels,
  parseYearPageId,
  yearPageIds,
  yearTotal,
} from '../domain/chronicle-index';
import { chronicleText, yearCounts } from '../reading/chronicle';

export const siteName = 'Selekoa';
export const siteTagline = 'A documentary history of machine intelligence';
export const siteDescription =
  'A documentary history of machine intelligence. Records of people, institutions, documents, capital and governance, each linked to its source passage.';

/**
 * Every page address the build writes, start page first. Search and the
 * explorer are built once, without a query; a query opens in the browser.
 * The earlier `reading` address is not built: it resolves to its question.
 */
export function pagePaths(data: Dataset): string[] {
  const of = (targets: ReferenceTarget[]) => targets.map(referencePath);
  const entities = (type: string) =>
    data.entities.filter((e) => e.type === type).map((e) => e.id);
  return [
    startPath,
    ...of(hubIds.map((id) => ({ kind: 'hub', id }))),
    ...of([{ kind: 'about' }, { kind: 'search' }, { kind: 'explore' }]),
    ...of(documentHistoryFrames.map((c) => ({ kind: 'documents', id: c.id }))),
    ...of([{ kind: 'compare', id: frameworkComparison.id }]),
    ...of(
      comparisonFacets.map((f) => ({
        kind: 'compare',
        id: frameworkComparison.id,
        facet: f.id,
      })),
    ),
    ...of([{ kind: 'compare', id: lawsComparedId }]),
    ...of(
      lawFacets.map((f) => ({
        kind: 'compare',
        id: lawsComparedId,
        facet: f.id,
      })),
    ),
    ...of([{ kind: 'compare', id: releaseTermsId }]),
    ...of(
      releaseTermsFacetsFor(releaseTermsKindsCompared).map((f) => ({
        kind: 'compare',
        id: releaseTermsId,
        facet: f.id,
      })),
    ),
    ...of([{ kind: 'compare', id: modelCardsId }]),
    ...of(
      cardFacets.map((f) => ({
        kind: 'compare',
        id: modelCardsId,
        facet: f.id,
      })),
    ),
    ...of(controlStructureFrames.map((c) => ({ kind: 'control', id: c.id }))),
    ...of([{ kind: 'control', id: controlTimelinesId }]),
    ...of(commitmentFrames.map((c) => ({ kind: 'commitments', id: c.id }))),
    ...of(guideIds.map((id) => ({ kind: 'guide', id }))),
    ...of(propositionFrames.map((c) => ({ kind: 'propositions', id: c.id }))),
    ...of([{ kind: 'predictions', id: predictionsId }]),
    ...of([{ kind: 'stances' }]),
    ...of(propositionFrames.map((c) => ({ kind: 'stances', id: c.id }))),
    ...of([{ kind: 'years' }]),
    ...of(yearPageIds(data).map((id) => ({ kind: 'year', id }))),
    // After the years, so that the pages before them keep their order in
    // the build (a page's slice can depend on which pages a worker drew
    // before it).
    ...of([{ kind: 'labs', id: peopleAndLabsId }]),
    ...of([{ kind: 'people' }]),
    ...of([{ kind: 'kinds', id: kindsOfAiId }]),
    ...of([{ kind: 'papers', id: keyPapersId }]),
    ...of(
      [...questionStarterFrames, ...researchPaths].map((c) => ({
        kind: 'question',
        id: c.id,
      })),
    ),
    // Last, so that the pages before them keep their order in the build.
    ...of(recordIndexIds.map((id) => ({ kind: 'index', id }))),
    ...of(entities('organisation').map((id) => ({ kind: 'dossier', id }))),
    ...of(entities('person').map((id) => ({ kind: 'person', id }))),
    ...of(entities('document').map((id) => ({ kind: 'document', id }))),
    ...of(data.claims.map((c) => ({ kind: 'claim', id: c.id }))),
  ];
}

/** Shortens text to at most `max` characters at a word boundary. */
export function clip(text: string, max: number) {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (
    (space > max / 2 ? cut.slice(0, space) : cut).replace(/[,;:.]$/, '') + '…'
  );
}

export type PageMeta = {
  /** The document title, ending in the site name. */
  title: string;
  /** The meta description, at most 200 characters. */
  description: string;
};

const page = (heading: string, description: string): PageMeta => ({
  title: `${heading} · ${siteName}`,
  description: clip(description, 200),
});
/**
 * A page whose description is computed when read: the browser reads only
 * the title (a hub's description counts every collection's records).
 */
const describedLater = (heading: string, describe: () => string): PageMeta => ({
  title: `${heading} · ${siteName}`,
  get description() {
    return clip(describe(), 200);
  },
});

/**
 * The title and description of the page at an address, or null when the
 * address opens no page. The query (an inspected claim, a search) does not
 * change them.
 */
export function pageMeta(data: Dataset, address: string): PageMeta | null {
  const { target, notice } = resolveReference(address.split(/[?#]/)[0], data);
  // No target and no notice: the start page.
  if (!target)
    return notice
      ? null
      : { title: `${siteName} · ${siteTagline}`, description: siteDescription };
  const entity = (id: string) => data.entities.find((e) => e.id === id);
  switch (target.kind) {
    case 'hub':
      return describedLater(
        hubTitles[target.id],
        () => hubOutline(landingSummary(data), target.id).description,
      );
    case 'about':
      return page(
        'About & method',
        'How Selekoa’s records are found, checked and labelled, what they do not cover, how to cite them and how to report a correction.',
      );
    case 'search':
      return page(
        'Search',
        'Search Selekoa’s claims, evidence passages, sources and names.',
      );
    case 'explore':
      return page(
        'Record explorer',
        'Every claim in the dataset as a list, a timeline or a map, filtered by topic, year and type of record.',
      );
    case 'documents': {
      const c = documentHistoryFrames.find((d) => d.id === target.id)!;
      return page(c.title, c.question);
    }
    case 'compare': {
      if (target.id === lawsComparedId || target.id === releaseTermsId) {
        const laws = target.id === lawsComparedId;
        const law = target.facet
          ? (laws ? lawFacetById : releaseTermsFacetById)(target.facet)
          : undefined;
        const [title, question] = laws
          ? [lawsComparedTitle, lawsComparedQuestion]
          : [releaseTermsTitle, releaseTermsQuestion];
        return law
          ? page(
              `${title}: ${law.id.slice(-3)} ${law.label.toLowerCase()}`,
              `Every compared ${laws ? 'instrument' : 'text'}’s answer to question ${law.id.slice(-3)} (${law.label.toLowerCase()}), with its quotation, or the search that found no passage. ${question}`,
            )
          : page(title, question);
      }
      if (target.id === modelCardsId) {
        const card = target.facet ? cardFacetById(target.facet) : undefined;
        return card
          ? page(
              `${modelCardsTitle}: ${cardFacetNumber(card.id)} ${card.label.toLowerCase()}`,
              `Every compared card’s answer to question ${cardFacetNumber(card.id)} (${card.label.toLowerCase()}), with its quotation, or the search that found no passage. ${modelCardsQuestion}`,
            )
          : page(modelCardsTitle, modelCardsQuestion);
      }
      const facet = target.facet ? facetById(target.facet) : undefined;
      return facet
        ? page(
            `Compare frontier safety frameworks: ${facet.label.toLowerCase()}`,
            `${facet.dimension.question} ${facet.criterion}`,
          )
        : page(
            'Compare frontier safety frameworks',
            frameworkComparison.question,
          );
    }
    case 'control': {
      if (target.id === controlTimelinesId)
        return page(controlTimelinesTitle, controlTimelinesQuestion);
      const c = controlStructureFrames.find((d) => d.id === target.id)!;
      return page(c.title, c.question);
    }
    case 'commitments': {
      const c = commitmentFrames.find((d) => d.id === target.id)!;
      return page(c.title, c.question);
    }
    case 'guide': {
      const c = guideById(target.id)!;
      return page(c.title, c.question);
    }
    case 'propositions': {
      const c = propositionFrames.find((d) => d.id === target.id)!;
      return page(c.title, c.question);
    }
    case 'predictions':
      return page(predictionsTitle, predictionsQuestion);
    case 'labs':
      return page(peopleAndLabsTitle, peopleAndLabsQuestion);
    case 'kinds':
      return page(kindsOfAiTitle, kindsOfAiQuestion);
    case 'papers':
      return page(keyPapersTitle, keyPapersQuestion);
    case 'people':
      return page(peopleIndexTitle, peopleIndexQuestion);
    case 'index':
      return page(
        recordIndexTitles[target.id],
        recordIndexQuestions[target.id],
      );
    case 'stances': {
      const c = propositionFrames.find((d) => d.id === target.id);
      return c
        ? page(`${stancesTitle}: ${c.title}`, c.question)
        : page(stancesTitle, stancesQuestion);
    }
    case 'years':
      return page(chronicleText.indexTitle, chronicleText.indexDescription);
    case 'year': {
      const { year, topic } = parseYearPageId(data, target.id)!;
      const summary = chronicleIndexOf(data).years.find(
        (y) => y.year === year,
      )!;
      return page(
        topic
          ? `Records dated ${year}: ${chronicleTopicLabels[topic].toLowerCase()}`
          : yearTotal(summary)
            ? `Records dated ${year}`
            : chronicleText.statedOnlyTitle(year),
        `${yearCounts(summary, topic)} ${chronicleText.selective}`,
      );
    }
    case 'question':
    case 'reading': {
      const c =
        questionStarterFrames.find((d) => d.id === target.id) ??
        researchPaths.find((d) => d.id === target.id)!;
      const institution =
        'institutionId' in c && c.institutionId
          ? entity(c.institutionId)?.name
          : undefined;
      return page(
        institution ? `${institution}: ${c.title.toLowerCase()}` : c.title,
        c.question,
      );
    }
    case 'dossier': {
      const e = entity(target.id)!;
      return page(`${e.name}: institutional dossier`, e.description);
    }
    case 'person':
      return page(entity(target.id)!.name, entity(target.id)!.description);
    case 'document':
      return page(entity(target.id)!.name, entity(target.id)!.description);
    case 'claim': {
      const claim = data.claims.find((c) => c.id === target.id)!;
      return page(
        `Claim: ${clip(claim.statement, 70).replace(/\.$/, '')}`,
        claim.statement,
      );
    }
  }
}
