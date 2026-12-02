import type { LandingSummary } from '../domain/landing';
import type { HubId } from '../domain/deep-links';
import { startHref, type StartAction } from './SiteChrome';
import { NavLink } from './NavLink';
import { peopleAndLabsId } from '../reading/people-and-labs-page';
import { kindsOfAiId } from '../reading/kinds-of-ai-page';
import './reading-first.css';
import './control-commitments.css';

/*
 * What the start page draws of the hubs: their titles, outlines and cards.
 * A hub's own page is src/ui/HubPage.tsx, which loads when it opens.
 */

export const hubTitles: Record<HubId, string> = {
  governance: 'Governance',
  ideas: 'Ideas & debates',
  institutions: 'Institutions & people',
};

/** The research programme each hub belongs to, shown under its title. */
export const hubSubtitles: Record<HubId, string> = {
  governance: 'Frontier AI governance',
  ideas: 'Human thought and institutions around machine intelligence',
  institutions: 'The institutional history of machine intelligence',
};

type Example = { question: string; action: StartAction };

/** The question People and labs answers, as the start page and hub offer it. */
const labsExample: Example = {
  question: 'Who is recorded as founding, joining and leaving each AI lab?',
  action: { kind: 'labs', id: peopleAndLabsId },
};

/** The question Kinds of AI answers, as the start page and hub offer it. */
const kindsExample: Example = {
  question:
    'Which text is the earliest located use of “artificial general intelligence”, “deep learning” and other names of the field?',
  action: { kind: 'kinds', id: kindsOfAiId },
};

/** The questions the start page's "Ways in" panel offers as readings. */
export function startExamples(summary: LandingSummary): Example[] {
  return [
    ...(summary.controls.some((c) => c.id === 'openai')
      ? [
          {
            question: 'Who controlled OpenAI, and when?',
            action: { kind: 'control', id: 'openai' } as StartAction,
          },
        ]
      : []),
    ...(summary.propositions.some((p) => p.id === 'risk-debate')
      ? [
          {
            question:
              'Which texts argue for and against catastrophic risk from advanced AI?',
            action: { kind: 'propositions', id: 'risk-debate' } as StartAction,
          },
        ]
      : []),
    labsExample,
    kindsExample,
  ];
}

const sameAction = (a: StartAction, b: StartAction) =>
  a.kind === b.kind && ('id' in a ? a.id : '') === ('id' in b ? b.id : '');

/** What each hub covers, in one sentence, with example questions it can answer. */
export function hubOutline(summary: LandingSummary, hub: HubId) {
  const has = <T extends { id: string }>(list: T[], id: string) =>
    list.some((item) => item.id === id);
  const examples: Example[] =
    hub === 'governance'
      ? [
          {
            question:
              'How did each developer’s safety framework change between editions?',
            action: { kind: 'documents' },
          },
          {
            question:
              'What does each framework say about pausing development or deployment?',
            // The comparison's own page for this question, not the whole grid.
            action: {
              kind: 'compare',
              id: 'frontier-safety-frameworks',
              facet: 'D3.halt',
            } as StartAction,
          },
          ...(has(summary.controls, 'openai')
            ? [
                {
                  question:
                    'Who has controlled OpenAI, and through which instrument?',
                  action: { kind: 'control', id: 'openai' } as StartAction,
                },
              ]
            : []),
          ...summary.questions.slice(0, 1).map((q) => ({
            question: q.question,
            action: { kind: 'question', id: q.id } as StartAction,
          })),
          ...summary.guides.slice(0, 1).map((g) => ({
            question:
              'Which laws and government texts address frontier AI developers, with what standing, and which frameworks name them?',
            action: { kind: 'guide', id: g.id } as StartAction,
          })),
        ]
      : hub === 'ideas'
        ? [
            ...(has(summary.propositions, 'superintelligence')
              ? [
                  {
                    question:
                      'Which text is the earliest located for each proposition about superintelligence?',
                    action: {
                      kind: 'propositions',
                      id: 'superintelligence',
                    } as StartAction,
                  },
                ]
              : []),
            ...(has(summary.propositions, 'risk-debate')
              ? [
                  {
                    question:
                      'Which published texts argue for and against catastrophic risk from advanced AI, and which answer one another?',
                    action: {
                      kind: 'propositions',
                      id: 'risk-debate',
                    } as StartAction,
                  },
                ]
              : []),
            ...(has(summary.propositions, 'yudkowsky-arguments')
              ? [
                  {
                    question:
                      'Which of his earlier views did Eliezer Yudkowsky later contest?',
                    action: {
                      kind: 'propositions',
                      id: 'yudkowsky-arguments',
                    } as StartAction,
                  },
                ]
              : []),
            ...(has(summary.propositions, 'economics-of-machine-intelligence')
              ? [
                  {
                    question:
                      'How did economists take up explosive growth and risk from AI?',
                    action: {
                      kind: 'propositions',
                      id: 'economics-of-machine-intelligence',
                    } as StartAction,
                  },
                ]
              : []),
          ]
        : [
            labsExample,
            kindsExample,
            {
              question: summary.reading.question,
              action: { kind: 'reading' },
            },
            ...summary.dossiers
              .filter((d) => d.group !== 'Core institutions')
              .slice(0, 1)
              .map((d) => ({
                question: `What do the records show about ${d.label}?`,
                action: { kind: 'dossier', id: d.id } as StartAction,
              })),
          ];
  const description =
    hub === 'governance'
      ? `Safety frameworks edition by edition, who controls the labs, and ${summary.commitments.texts === 1 ? 'one external commitment or law' : `${summary.commitments.texts} external commitments and laws`}.`
      : hub === 'ideas'
        ? `${summary.propositions.length} collections of propositions about machine intelligence, with the texts that state, dispute or bear on them.`
        : `${summary.dossiers.length} institutional dossiers, among them Chinese AI histories, a guided reading on Anthropic and an index of ${summary.people} people named in the records.`;
  return { title: hubTitles[hub], description, examples };
}

/** The three hub cards on the start page. */
export function HubCards({
  summary,
  onAction,
}: {
  summary: LandingSummary;
  onAction: (action: StartAction) => void;
}) {
  const hubs: HubId[] = ['governance', 'ideas', 'institutions'];
  return (
    <ul className="hub-cards">
      {hubs.map((hub) => {
        const outline = hubOutline(summary, hub);
        // The start page's "Ways in" panel already offers its questions.
        const featured = startExamples(summary);
        const examples = outline.examples.filter(
          (e) => !featured.some((f) => sameAction(f.action, e.action)),
        );
        return (
          <li className="hub-card" key={hub}>
            <h3>
              <NavLink
                className="text-button"
                href={startHref({ kind: 'hub', id: hub }, summary)}
                onOpen={() => onAction({ kind: 'hub', id: hub })}
              >
                {outline.title}
              </NavLink>
            </h3>
            <p>{outline.description}</p>
            <ul
              className="hub-examples"
              aria-label={`${outline.title}: example questions`}
            >
              {examples.map((e) => (
                <li key={e.question}>
                  <NavLink
                    className="text-button"
                    href={startHref(e.action, summary)}
                    onOpen={() => onAction(e.action)}
                  >
                    {e.question}
                  </NavLink>
                </li>
              ))}
            </ul>
            <NavLink
              className="landing-action"
              href={startHref({ kind: 'hub', id: hub }, summary)}
              onOpen={() => onAction({ kind: 'hub', id: hub })}
            >
              All of {outline.title} →
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}
