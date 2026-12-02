import {
  recordIndexIds,
  recordIndexQuestions,
} from '../reading/record-index-page';
/**
 * The reading pages search lists above the records, with the text search
 * reads on each (its question and introduction): computed by the build for
 * the search facets (src/ui/search-facets.ts), from whole collections.
 */
import type { Dataset } from '../domain/schema';
import type { PageEntry } from '../domain/search';
import { referencePath } from '../domain/deep-links';
import { hubIds, type ReferenceTarget } from '../domain/addresses';
import { researchPaths } from '../domain/research-path';
import { landingSummary } from '../domain/landing';
import { documentHistories } from '../reading/frontier-safety-frameworks';
import { frameworkComparison } from '../reading/framework-comparison';
import { modelCards } from '../reading/model-cards';
import { controlStructures } from '../reading/control-structures';
import { controlTimelines } from '../reading/control-timelines';
import { commitmentCollections } from '../reading/commitments';
// The guides whole: shared code reads their frames (../reading/guides.ts).
import { frontierFrameworksAndLaw } from '../reading/frameworks-and-law';
import { frameworkChanges } from '../reading/framework-changes';
import { computeBuildout } from '../reading/compute-buildout';
import { questionStarters } from '../reading/self-governance';
import { propositionCollections } from '../reading/human-thought';
import { stancesQuestion } from '../reading/proposition-stances-page';
import { predictionsOnRecord } from '../reading/predictions';
import { peopleAndLabs } from '../reading/people-and-labs';
import { peopleIndexQuestion } from '../reading/people-and-labs-page';
import { technicalHistory } from '../reading/technical-history';
import { kindsGuide } from '../reading/kinds-of-ai-guide';
import { keyPapers } from '../reading/key-papers';
import { keyPapersText } from '../reading/key-papers-text';
import { hubOutline, hubSubtitles } from '../ui/Hub';
import { chronicleIndexOf } from '../domain/chronicle-index';
import { chronicleText } from '../reading/chronicle';
import { pageMeta, siteName } from './pages';

const passageText = (text: string | { text: string }[]) =>
  typeof text === 'string' ? text : text.map((p) => p.text).join(' ');

/**
 * The reading pages search lists above the records: hubs, About & method,
 * the record explorer, collections, guided readings, question starters and
 * control structures. Titles are the pages' own (`pageMeta`).
 */
export function searchablePages(data: Dataset): PageEntry[] {
  const entry = (
    target: ReferenceTarget,
    kind: string,
    question?: string,
    summary?: string,
  ): PageEntry => {
    const path = referencePath(target);
    const title = pageMeta(data, path)!.title.replace(` · ${siteName}`, '');
    return { path, kind, title, question, summary };
  };
  const summary = landingSummary(data);
  return [
    ...hubIds.map((id) =>
      entry(
        { kind: 'hub', id },
        'Hub',
        hubSubtitles[id],
        hubOutline(summary, id).description,
      ),
    ),
    entry(
      { kind: 'about' },
      'About & method',
      undefined,
      pageMeta(data, '/about')!.description,
    ),
    entry(
      { kind: 'explore' },
      'Record explorer',
      undefined,
      pageMeta(data, '/explore')!.description,
    ),
    ...[frontierFrameworksAndLaw].map((c) =>
      entry(
        { kind: 'guide', id: c.id },
        'Guided reading',
        c.question,
        [c.coverage, ...c.orientation.map((o) => o.text)].join(' '),
      ),
    ),
    ...[frameworkChanges].map((c) =>
      entry(
        { kind: 'guide', id: c.id },
        'Guided reading',
        c.question,
        c.reading.join(' '),
      ),
    ),
    ...[computeBuildout].map((c) =>
      entry(
        { kind: 'guide', id: c.id },
        'Guided reading',
        c.question,
        [c.bounds, ...c.orientation.map((o) => o.text)].join(' '),
      ),
    ),
    ...questionStarters.map((c) =>
      entry(
        { kind: 'question', id: c.id },
        'Research question',
        c.question,
        c.scope,
      ),
    ),
    ...researchPaths.map((c) =>
      entry(
        { kind: 'question', id: c.id },
        'Guided reading',
        c.question,
        passageText(c.introduction),
      ),
    ),
    ...controlStructures.map((c) =>
      entry(
        { kind: 'control', id: c.id },
        'Control structure',
        c.question,
        c.introduction,
      ),
    ),
    entry(
      { kind: 'control', id: controlTimelines.id },
      'Control structure',
      controlTimelines.question,
      controlTimelines.introduction,
    ),
    ...documentHistories.map((c) =>
      entry(
        { kind: 'documents', id: c.id },
        'Document history',
        c.question,
        c.introduction,
      ),
    ),
    entry(
      { kind: 'compare', id: frameworkComparison.id },
      'Comparison',
      frameworkComparison.question,
      frameworkComparison.introduction + ' ' + frameworkComparison.reading,
    ),
    entry(
      { kind: 'compare', id: modelCards.id },
      'Comparison',
      modelCards.question,
      modelCards.introduction,
    ),
    ...commitmentCollections.map((c) =>
      entry(
        { kind: 'commitments', id: c.id },
        'Commitments',
        c.question,
        c.introduction,
      ),
    ),
    ...propositionCollections.map((c) =>
      entry(
        { kind: 'propositions', id: c.id },
        'Propositions',
        c.question,
        c.introduction,
      ),
    ),
    entry(
      { kind: 'predictions', id: predictionsOnRecord.id },
      'Predictions',
      predictionsOnRecord.question,
      predictionsOnRecord.introduction,
    ),
    entry(
      { kind: 'labs', id: peopleAndLabs.id },
      'People and labs',
      peopleAndLabs.question,
      peopleAndLabs.introduction,
    ),
    entry(
      { kind: 'kinds', id: technicalHistory.id },
      'Kinds of AI',
      technicalHistory.question,
      [
        technicalHistory.introduction,
        ...technicalHistory.groups.map((g) => g.description),
      ].join(' '),
    ),
    entry(
      { kind: 'guide', id: kindsGuide.id },
      'Guided reading',
      kindsGuide.question,
      [kindsGuide.introduction, ...kindsGuide.steps.map((s) => s.title)].join(
        ' ',
      ),
    ),
    entry(
      { kind: 'papers', id: keyPapers.id },
      'Papers the record cites',
      keyPapers.question,
      [
        keyPapersText.introduction,
        keyPapersText.basis1Label,
        keyPapers.basis1.definition,
        keyPapersText.basis2Label,
        keyPapers.basis2.definition,
      ].join(' '),
    ),
    entry({ kind: 'people' }, 'People', peopleIndexQuestion),
    ...recordIndexIds.map((id) =>
      entry({ kind: 'index', id }, 'Records', recordIndexQuestions[id]),
    ),
    entry({ kind: 'stances' }, 'Propositions', stancesQuestion),
    entry(
      { kind: 'years' },
      'Chronicle',
      undefined,
      chronicleText.indexDescription,
    ),
    // Each year by its title alone; the index's entry describes them.
    ...chronicleIndexOf(data).years.map((y) =>
      entry({ kind: 'year', id: String(y.year) }, 'Chronicle'),
    ),
  ];
}
