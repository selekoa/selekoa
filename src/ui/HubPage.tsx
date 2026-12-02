import type { ReactNode } from 'react';
import hubSummary from 'virtual:hub-summary';
import type { LandingSummary } from '../domain/landing';
import { listedPerson } from '../domain/people-index';
import type { HubId } from '../domain/deep-links';
import { startHref, type StartAction } from './SiteChrome';
import { NavLink } from './NavLink';
import { toolById, ToolLink } from './tools';
import { stancesTitle } from '../reading/proposition-stances-page';
import { comparisonFacets } from '../domain/framework-comparison';
import { cardDevelopers, cardFacets } from '../domain/model-card-facets';
import { modelCardsTitle } from '../reading/model-cards-page';
import { lawsComparedTitle } from '../reading/laws-compared-page';
import { releaseTermsTitle } from '../reading/release-terms-page';
import { predictionsTitle } from '../reading/predictions-page';
import {
  peopleAndLabsId,
  peopleAndLabsShortTitle,
  peopleAndLabsTitle,
} from '../reading/people-and-labs-page';
import {
  kindsGuideId,
  kindsGuideTitle,
  kindsOfAiId,
  kindsOfAiNames,
  kindsOfAiShortTitle,
  kindsOfAiTitle,
} from '../reading/kinds-of-ai-page';
import { lawFacets } from '../domain/law-questions';
import { chinaScopeNote } from '../reading/china-scope';
import { hubOutline, hubSubtitles } from './Hub';

/*
 * A hub's page: its collections, dossiers and indexes, with the lists that
 * grow with the records (virtual:hub-summary). It loads when a hub opens,
 * not with the start page (src/ui/page-modules.tsx).
 */

/** A line under the subtitle where a word in it needs defining. */
const hubScopeNotes: Partial<Record<HubId, string>> = {
  ideas:
    'Institutions here are the forums, journals, mailing lists and organisations where the debates took place.',
};

function GovernanceEntries({
  summary,
  onAction,
}: {
  summary: LandingSummary;
  onAction: (action: StartAction) => void;
}) {
  const { history, controls, commitments, questions, guides, editionGuides } =
    summary;
  const publishers = history.publishers;
  return (
    <>
      <li className="landing-entry landing-entry-lead">
        <span className="eyebrow">Document history</span>
        <h3>{history.title}</h3>
        <p>
          {history.editions} editions of {history.frameworks} safety frameworks
          from{' '}
          {publishers.slice(0, -1).join(', ') + ' and ' + publishers.at(-1)}.
          Each edition shows its dates, what replaced it, quoted provisions and
          the changes recorded since the previous edition. The page can be
          downloaded as a research starter, a file of the claims, sources and
          open questions.
        </p>
        <NavLink
          className="landing-action"
          href={startHref({ kind: 'documents' }, summary)}
          onOpen={() => onAction({ kind: 'documents' })}
        >
          Read the document histories →
        </NavLink>
      </li>
      <li className="landing-entry">
        <span className="eyebrow">Tool · comparison</span>
        <h3>Compare frameworks</h3>
        <p>
          The same {comparisonFacets.length} questions put to every framework:
          which risks it covers, how thresholds are set, what must happen when
          one is reached, who decides, when models are evaluated, where the
          framework allows exceptions, what is reported and how the framework is
          revised. Each cell quotes or paraphrases the chosen edition with its
          page, or records that no passage was found in a stated search. It
          shows what the documents state, not what any developer did, and ranks
          no one.
        </p>
        <ToolLink
          tool={toolById('compare')}
          ids={summary}
          onAction={onAction}
          described={false}
        />
      </li>
      <li className="landing-entry">
        <span className="eyebrow">Tool · comparison</span>
        <h3>{modelCardsTitle}</h3>
        <p>
          The same {cardFacets.length} questions put to system cards, model
          cards and safety reports from{' '}
          {cardDevelopers
            .slice(0, -1)
            .map((d) => d.name)
            .join(', ') +
            ' and ' +
            cardDevelopers.at(-1)!.name}
          : the card’s dates, the framework it cites and any determination under
          it, dangerous-capability and alignment evaluations, red-teaming,
          external and government testers, the release decision and the limits
          the card states. Each cell quotes the card with its locator, or
          records the search that found no passage. A card is the developer’s
          own account of its model, and the table ranks no one.
        </p>
        <ToolLink
          tool={toolById('model-cards')}
          ids={summary}
          onAction={onAction}
          described={false}
        />
      </li>
      <li className="landing-entry">
        <span className="eyebrow">Tool · comparison</span>
        <h3>{lawsComparedTitle}</h3>
        <p>
          The same {lawFacets.length} questions put to binding texts that
          address developers or providers of frontier and general-purpose AI
          models in the European Union, California, New York, Illinois and
          China. The EU Code of Practice is shown as a compliance route, and two
          US federal texts, one revoked and one with a rescission announced,
          close the table. The questions cover who is covered, thresholds,
          safety frameworks, risk evaluation, outside assessment, incident
          reporting, whistleblowers, dates, penalties and the enforcer. Each
          cell quotes the text with its locator, or records the search that
          found no passage. A cell records what a text requires, not who
          complied, and the table ranks no one.
        </p>
        <ToolLink
          tool={toolById('laws-compared')}
          ids={summary}
          onAction={onAction}
          described={false}
        />
      </li>
      <li className="landing-entry">
        <span className="eyebrow">Tool · comparison</span>
        <h3>{releaseTermsTitle}</h3>
        <p>
          Every located edition of the usage policies of Meta, Google, Mistral
          AI, OpenAI, Anthropic, xAI and Cohere since 2023, and the developers’
          statements on government and defence users, put the same questions:
          weapons, military use, surveillance, government users, training other
          models, changes to the terms and more. Each cell quotes the text with
          its locator, or records the search that found no passage. A policy
          says what it forbids, not that it is enforced.
        </p>
        <ToolLink
          tool={toolById('model-release-terms')}
          ids={summary}
          onAction={onAction}
          described={false}
        />
      </li>
      {guides.map((g) => (
        <li className="landing-entry" key={g.id}>
          <span className="eyebrow">Guided reading</span>
          <h3>{g.title}</h3>
          <p>
            {g.editions} framework editions and {g.texts} laws and government
            texts from {g.jurisdictions} jurisdictions and forums, on one
            timeline built from the records. Each text shows its standing
            (binding, required by law, voluntary, announced or revoked), its
            dates and what it states; {g.links} framework statements name a law
            or commitment. It shows what the documents state, not compliance.
          </p>
          <NavLink
            className="landing-action"
            href={startHref({ kind: 'guide', id: g.id }, summary)}
            onOpen={() => onAction({ kind: 'guide', id: g.id })}
          >
            Read frameworks and law →
          </NavLink>
        </li>
      ))}
      {editionGuides.map((g) => (
        <li className="landing-entry" key={g.id}>
          <span className="eyebrow">Guided reading</span>
          <h3>{g.title}</h3>
          <p>
            The comparison read edition by edition: {g.editions} editions of{' '}
            {g.frameworks} frameworks against the same {g.questions} questions.
            For each framework, its editions in order, the status of every
            question in every edition, and where two consecutive editions’ cells
            differ, with both passages. For each question, the earliest compared
            edition of each framework that records it. A difference is between
            recorded cells; the page gives no reason for it.
          </p>
          <NavLink
            className="landing-action"
            href={startHref({ kind: 'guide', id: g.id }, summary)}
            onOpen={() => onAction({ kind: 'guide', id: g.id })}
          >
            Read the frameworks edition by edition →
          </NavLink>
        </li>
      ))}
      <li className="landing-entry">
        <span className="eyebrow">
          {controls.length ? 'Control and commitments' : 'Commitments'}
        </span>
        <h3>
          {controls.length
            ? 'Who controls the labs, and what they committed to'
            : 'What external commitments and laws require'}
        </h3>
        <p>
          {controls.length > 0 &&
            'Dated timelines of who holds which control right over which organisation, through which instrument, and whether it was announced or in effect. '}
          {commitments.texts === 1
            ? 'One external commitment or law so far'
            : `The commitments page covers ${commitments.texts} external commitments and laws`}
          {commitments.organisations > 0 &&
            `, with signatory or refusal records for ${commitments.organisations} organisations`}
          .{' '}
          {commitments.texts === 1
            ? 'The page quotes its provisions, gives its dates and lists the published frameworks that link themselves to it.'
            : 'It quotes their provisions, gives their dates and lists the published frameworks that link themselves to them.'}{' '}
          A commitment or legal duty is never evidence of compliance.
        </p>
        {controls.length > 0 && (
          <ul className="landing-control">
            {controls.map((c) => (
              <li key={c.id}>
                <NavLink
                  className="text-button"
                  href={startHref({ kind: 'control', id: c.id }, summary)}
                  onOpen={() => onAction({ kind: 'control', id: c.id })}
                >
                  {c.title}
                </NavLink>{' '}
                <span className="small-note">{c.records} records</span>
              </li>
            ))}
            <li>
              <ToolLink
                tool={toolById('control-timelines')}
                ids={summary}
                onAction={onAction}
              />
            </li>
          </ul>
        )}
        <NavLink
          className="landing-action"
          href={startHref({ kind: 'commitments' }, summary)}
          onOpen={() => onAction({ kind: 'commitments' })}
        >
          Read {commitments.title.toLowerCase()} →
        </NavLink>
      </li>
      {questions.map((q) => (
        <li className="landing-entry" key={q.id}>
          <span className="eyebrow">Research question</span>
          <h3>{q.title}</h3>
          <p>
            {q.question} A chronology and {q.records} existing records, each
            linked to its original source, with a list of what the records
            cannot answer. No essay or conclusion is added.
          </p>
          <NavLink
            className="landing-action"
            href={startHref({ kind: 'question', id: q.id }, summary)}
            onOpen={() => onAction({ kind: 'question', id: q.id })}
          >
            Open the research question →
          </NavLink>
        </li>
      ))}
    </>
  );
}

function IdeasEntries({
  summary,
  onAction,
}: {
  summary: LandingSummary;
  onAction: (action: StartAction) => void;
}) {
  return (
    <>
      {hubSummary.propositions.map((p) => (
        <li className="landing-entry" key={p.id}>
          <span className="eyebrow">Propositions</span>
          <h3>{p.title}</h3>
          {p.landing ? (
            <p>
              {p.landing
                .replace('{propositions}', String(p.propositions))
                .replace('{records}', String(p.records))
                .replace('{texts}', String(p.texts))}
            </p>
          ) : (
            <p>
              {p.propositions} propositions about machine intelligence, each
              with one criterion, and {p.records} records from {p.texts} texts
              that state, dispute or bear on them. Each proposition names its
              earliest located text, and fiction and satire are labelled. The
              page can be downloaded as a research starter, with the original
              sources first.
            </p>
          )}
          <NavLink
            className="landing-action"
            href={startHref({ kind: 'propositions', id: p.id }, summary)}
            onOpen={() => onAction({ kind: 'propositions', id: p.id })}
          >
            {p.action}
          </NavLink>
        </li>
      ))}
      <li className="landing-entry" id="names-of-the-field">
        <span className="eyebrow">Names</span>
        <h3>The names the field goes by</h3>
        <p>
          For each name, the texts that use it in date order, the earliest
          located use or why none is given, and how it was searched, on the
          Kinds of AI page:{' '}
          {kindsOfAiNames.map((n, i) => (
            <span key={n.conceptId}>
              {i > 0 && ' · '}
              <NavLink
                className="text-button kinds-wrap"
                href={startHref(
                  { kind: 'kinds', id: kindsOfAiId, concept: n.conceptId },
                  summary,
                )}
                onOpen={() =>
                  onAction({
                    kind: 'kinds',
                    id: kindsOfAiId,
                    concept: n.conceptId,
                  })
                }
              >
                {n.label}
              </NavLink>
            </span>
          ))}
          .
        </p>
      </li>
      <li className="landing-entry">
        <span className="eyebrow">Tool · predictions</span>
        <h3>{predictionsTitle}</h3>
        <p>
          Dated predictions about machine intelligence from 1950 to 2026:
          forecasts in papers, essays and posts, expert surveys, a public bet
          and a forecasting platform’s figure. Each record gives the text’s own
          words for the event, the horizon and any probability, and is dated by
          when the prediction was made. A chart places predictions with a
          printed target year; a table lists every record. The collection does
          not say whether any prediction came true.
        </p>
        <ToolLink
          tool={toolById('predictions')}
          ids={summary}
          onAction={onAction}
          described={false}
        />
      </li>
      <li className="landing-entry">
        <span className="eyebrow">Tool · propositions</span>
        <h3>{stancesTitle}</h3>
        <p>
          For each proposition, the texts that articulate, contest or bear on
          it, with their bylines and dates; or, for each author, the
          propositions their texts take a stance on. Built from the stored
          records alone, with a CSV of each collection.
        </p>
        <ToolLink
          tool={toolById('stances')}
          ids={summary}
          onAction={onAction}
          described={false}
        />
      </li>
    </>
  );
}

function InstitutionEntries({
  summary,
  onAction,
  extra,
}: {
  summary: LandingSummary;
  onAction: (action: StartAction) => void;
  extra?: ReactNode;
}) {
  const { dossiers, reading } = summary;
  const { people } = hubSummary;
  const groups = [...new Set(dossiers.map((d) => d.group))];
  return (
    <>
      <li className="landing-entry">
        <span className="eyebrow">Institutional dossiers</span>
        <h3>Selected institutional histories</h3>
        <p>
          Each dossier gathers one institution’s claims under chronology,
          people, documents, capital and governance. The groups below are for
          navigation and imply no shared ownership, strategy or lineage.
        </p>
        {groups.map((group) => (
          <div className="landing-dossiers" key={group}>
            <span className="landing-dossier-group">{group}</span>
            <ul>
              {dossiers
                .filter((d) => d.group === group)
                .map((d) => (
                  <li key={d.id}>
                    <NavLink
                      className="text-button"
                      href={startHref({ kind: 'dossier', id: d.id }, summary)}
                      onOpen={() => onAction({ kind: 'dossier', id: d.id })}
                    >
                      {d.label}
                    </NavLink>
                  </li>
                ))}
            </ul>
            {group === 'Chinese AI histories' && (
              <p className="small-note" id="china-scope">
                {chinaScopeNote(summary.china)}
              </p>
            )}
          </div>
        ))}
        <p className="landing-dossier-all">
          <NavLink
            className="text-button"
            href={startHref({ kind: 'index', id: 'organisations' }, summary)}
            onOpen={() => onAction({ kind: 'index', id: 'organisations' })}
          >
            Every organisation in the records, A–Z →
          </NavLink>{' '}
          ·{' '}
          <NavLink
            className="text-button"
            href={startHref({ kind: 'index', id: 'documents' }, summary)}
            onOpen={() => onAction({ kind: 'index', id: 'documents' })}
          >
            Every document, A–Z →
          </NavLink>
        </p>
      </li>
      {summary.computeGuides.map((g) => (
        <li className="landing-entry" key={g.id}>
          <span className="eyebrow">Guided reading</span>
          <h3>{g.title}</h3>
          <p>
            {g.records} records of data-centre sites, power agreements, chip
            supply, government measures, export-control rules and computing in
            orbit, on one timeline dated by the records themselves. Each figure
            is given as its source words it, with what it measures; targets and
            deadlines are listed apart from events. An announcement records what
            a party stated, not what was built.
          </p>
          <NavLink
            className="landing-action"
            href={startHref({ kind: 'guide', id: g.id }, summary)}
            onOpen={() => onAction({ kind: 'guide', id: g.id })}
          >
            Read the compute records →
          </NavLink>
        </li>
      ))}
      <li className="landing-entry">
        <span className="eyebrow">Guided reading</span>
        <h3>Anthropic: {reading.title.toLowerCase()}</h3>
        <p>{reading.question}</p>
        <NavLink
          className="landing-action"
          href={startHref({ kind: 'reading' }, summary)}
          onOpen={() => onAction({ kind: 'reading' })}
        >
          Open the guided reading →
        </NavLink>
      </li>
      <li className="landing-entry" id="people-and-labs">
        <span className="eyebrow">People and labs</span>
        <h3>{peopleAndLabsTitle}</h3>
        <p>
          Who is credited as a founder of each AI lab, who is recorded in which
          role and when, and whose new role, departure or step-down was
          announced, with any reason the person or the lab stated. Read lab by
          lab, or year by year across labs. Each row is one record; a CSV and a
          research starter per lab are on the page.
        </p>
        <NavLink
          className="landing-action"
          href={startHref({ kind: 'labs', id: peopleAndLabsId }, summary)}
          onOpen={() => onAction({ kind: 'labs', id: peopleAndLabsId })}
        >
          Read {peopleAndLabsShortTitle} →
        </NavLink>
      </li>
      <li className="landing-entry" id="kinds-of-ai">
        <span className="eyebrow">Kinds of AI</span>
        <h3>{kindsOfAiTitle}</h3>
        <p>
          Families of methods and the names the field goes by: which located
          texts name and define each, which is the earliest located use, and
          what texts say about who named or devised something. Where no earliest
          located use can be named yet, the page says why. Read family by family
          or as one timeline; a CSV and a research starter are on the page.
        </p>
        <NavLink
          className="landing-action"
          href={startHref({ kind: 'kinds', id: kindsOfAiId }, summary)}
          onOpen={() => onAction({ kind: 'kinds', id: kindsOfAiId })}
        >
          Read {kindsOfAiShortTitle} →
        </NavLink>
        <p>
          <NavLink
            className="text-button kinds-wrap"
            href={startHref({ kind: 'guide', id: kindsGuideId }, summary)}
            onOpen={() => onAction({ kind: 'guide', id: kindsGuideId })}
          >
            Guided reading: {kindsGuideTitle} →
          </NavLink>
        </p>
      </li>
      {extra}
      <li className="landing-entry landing-entry-wide" id="people-az">
        <span className="eyebrow">People</span>
        <h3>People, A–Z</h3>
        <p>
          {people.reduce((n, g) => n + g.people.length, 0)} people named in
          recorded claims, filed by family name as in a library index. Each page
          lists the claims about that person, with their sources. A person
          appears here because a record names them. That says nothing about
          their importance.{' '}
          <NavLink
            className="text-button people-index-link"
            href={startHref({ kind: 'people' }, summary)}
            onOpen={() => onAction({ kind: 'people' })}
          >
            The People index, with record counts, latest dated roles and filters
            →
          </NavLink>
        </p>
        <div className="people-az">
          {people.map((group) => (
            <div key={group.letter}>
              <h4>{group.letter}</h4>
              <ul>
                {group.people.map(listedPerson).map((p) => (
                  <li key={p.id}>
                    <NavLink
                      className="text-button"
                      href={startHref({ kind: 'person', id: p.id }, summary)}
                      onOpen={() => onAction({ kind: 'person', id: p.id })}
                    >
                      {p.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </li>
    </>
  );
}

/** A topic hub: the collections, dossiers and indexes in one area. */
export function HubPage({
  hub,
  summary,
  onAction,
  extra,
}: {
  hub: HubId;
  summary: LandingSummary;
  onAction: (action: StartAction) => void;
  /**
   * Further entries after the hub's own, from code that loads with the
   * workspace rather than the start page (src/ui/HubPapers.tsx).
   */
  extra?: ReactNode;
}) {
  const outline = hubOutline(summary, hub);
  const Entries =
    hub === 'governance'
      ? GovernanceEntries
      : hub === 'ideas'
        ? IdeasEntries
        : InstitutionEntries;
  return (
    <main className="landing hub" id="hub" tabIndex={-1}>
      <section className="landing-lede" aria-labelledby="hub-title">
        <h1 id="hub-title">{outline.title}</h1>
        <p className="hub-subtitle">{hubSubtitles[hub]}</p>
        {hubScopeNotes[hub] && (
          <p className="hub-scope-note">{hubScopeNotes[hub]}</p>
        )}
        <p className="landing-deck">{outline.description}</p>
      </section>
      <section className="landing-entries" aria-label={outline.title}>
        <ol>
          {hub === 'institutions' ? (
            <InstitutionEntries
              summary={summary}
              onAction={onAction}
              extra={extra}
            />
          ) : (
            <Entries summary={summary} onAction={onAction} />
          )}
          <li className="landing-entry">
            <span className="eyebrow">Tool · chronicle</span>
            <h3>Browse by year</h3>
            <p>
              Every dated record, one page per year, in date order and grouped
              by topic, each with its date as its source gives it. Targets and
              other stated dates are listed apart from the records. Selective:
              what the records hold, not a history of any year.
            </p>
            <ToolLink
              tool={toolById('years')}
              ids={summary}
              onAction={onAction}
              described={false}
            />
          </li>
        </ol>
      </section>
    </main>
  );
}
