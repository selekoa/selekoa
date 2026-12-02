// Writes the authored map of part 6 of the model-cards admission
// (review/model-cards-admission-6-map-2026-11-16.json) from the corrected
// pack: one entry per card, with its document, source, publication record
// and citations of framework editions already in the dataset. The wording
// follows the maps of parts 4 and 5. Run after build.mjs; the admission
// script (scripts/model-cards-admission.ts --part 6) reads the map.
//
//   node research/model-cards-6/admission-map.mjs           write the map
//   node research/model-cards-6/admission-map.mjs --check   compare with the stored map
import fs from 'node:fs';
import path from 'node:path';
import { dir, root, read } from './tools.mjs';

const date = '2026-11-16';
const out = path.join(root, `review/model-cards-admission-6-map-${date}.json`);
const pack = read(path.join(dir, 'pack.json'));
const sourceOf = new Map(pack.sources.map((s) => [s.key, s]));
const cellOf = (card, q) =>
  pack.cells.find((c) => c.card === card && c.question === q);

const publisherOf = {
  Anthropic: 'anthropic',
  'Google DeepMind': 'google-deepmind',
  Meta: 'meta',
  OpenAI: 'openai',
  xAI: 'xai',
};
// Document ids: new documents, in the collection's naming.
const entityOf = {
  'anthropic-claude-sonnet-4-6': 'claude-sonnet-4-6-system-card',
  'anthropic-claude-mythos-preview': 'claude-mythos-preview-system-card',
  'anthropic-claude-opus-4-7': 'claude-opus-4-7-system-card',
  'anthropic-claude-opus-4-8': 'claude-opus-4-8-system-card',
  'anthropic-claude-fable-5-and-claude-mythos-5':
    'claude-fable-5-mythos-5-system-card',
  'anthropic-claude-sonnet-5': 'claude-sonnet-5-system-card',
  'anthropic-claude-opus-5': 'claude-opus-5-system-card',
  'anthropic-claude-fable-5-1-and-claude-mythos-5-1':
    'claude-fable-5-1-mythos-5-1-system-card',
  'anthropic-claude-opus-5-5': 'claude-opus-5-5-system-card',
  'anthropic-claude-sonnet-5-5': 'claude-sonnet-5-5-system-card',
  'anthropic-claude-fable-5-2-and-claude-mythos-5-2':
    'claude-fable-5-2-mythos-5-2-system-card',
  'gdm-paligemma': 'paligemma-model-card',
  'gdm-gemini-2-5-computer-use': 'gemini-2-5-computer-use-model-card',
  'gdm-gemini-3-pro-report': 'gemini-3-pro-fsf-report',
  'gdm-gemini-3-pro': 'gemini-3-pro-model-card',
  'gdm-gemini-3-1-pro': 'gemini-3-1-pro-model-card',
  'gdm-gemini-3-1-flash-lite': 'gemini-3-1-flash-lite-model-card',
  'gdm-gemini-3-5-flash': 'gemini-3-5-flash-model-card',
  'gdm-gemini-3-5-flash-lite': 'gemini-3-5-flash-lite-model-card',
  'gdm-gemini-3-6-flash': 'gemini-3-6-flash-model-card',
  'gdm-gemini-3-7-flash-report': 'gemini-3-7-flash-fsf-report',
  'gdm-gemini-3-7-flash': 'gemini-3-7-flash-model-card',
  'gdm-gemini-3-8-flash': 'gemini-3-8-flash-model-card',
  'gdm-gemini-4-argon-report': 'gemini-4-argon-safety-security-report',
  'gdm-gemini-4-carbon-report': 'gemini-4-carbon-safety-security-report',
  'gdm-gemini-4-hydrogen': 'gemini-4-hydrogen-model-card',
  'meta-muse-spark-contemplating': 'muse-spark-contemplating-report',
  'openai-codex': 'codex-1-system-card-addendum',
  'openai-o3-operator': 'o3-operator-system-card-addendum',
  'openai-chatgpt-agent': 'openai-chatgpt-agent-system-card-2025',
  'openai-gpt-oss': 'gpt-oss-model-card',
  'openai-gpt-5': 'openai-gpt5-system-card-2025',
  'openai-gpt-5-codex': 'gpt-5-codex-system-card-addendum',
  'openai-gpt-5-1': 'gpt-5-1-system-card-addendum',
  'openai-gpt-5-1-codex-max': 'gpt-5-1-codex-max-system-card',
  'openai-gpt-5-2': 'gpt-5-2-system-card-update',
  'openai-gpt-5-3-codex': 'gpt-5-3-codex-system-card',
  'openai-gpt-5-4-thinking': 'gpt-5-4-thinking-system-card',
  'openai-gpt-5-5': 'gpt-5-5-system-card',
  'openai-gpt-5-5-instant': 'gpt-5-5-instant-system-card',
  'openai-gpt-rosalind-5-5': 'gpt-rosalind-5-5-system-card',
  'openai-gpt-5-6-preview': 'gpt-5-6-preview-system-card',
  'openai-gpt-5-6': 'gpt-5-6-system-card',
  'openai-gpt-5-6-august-update': 'gpt-5-6-august-update-addendum',
  'openai-gpt-6-astra': 'gpt-6-astra-system-card',
  'openai-gpt-6-1-sol': 'gpt-6-1-sol-addendum',
  'openai-gpt-6-october': 'gpt-6-october-7-system-card',
  'openai-gpt-6-1-terra': 'gpt-6-1-terra-addendum',
  'openai-gpt-6-cyber': 'gpt-6-cyber-system-card',
  'xai-grok-1': 'grok-1-model-card',
};
// Cards already in the dataset with the very expression read (same
// SHA-256): document, source and publication record are used unchanged.
const existing = {
  'gdm-gemini-3-pro': {
    source: 'source-ab-gemini3-card',
    published: 'ab-ev-gemini3-card-published',
    from: 'the frontier capabilities admission',
  },
  'openai-gpt-5': {
    source: 'source-ab-gpt5-card',
    published: 'ab-ev-gpt5-card-published',
    from: 'the frontier capabilities admission',
  },
};
// A card whose document is in the dataset under another retrieval: the
// expression read becomes a new source of that document.
const reuse = {
  'openai-chatgpt-agent': {
    published: 'ab-ev-chatgpt-agent-card-published',
    reason:
      'the document and its earlier source (source-openai-chatgpt-agent-system-card, read on 2026-10-04 without a recorded SHA-256) were already in the dataset; the expression read for the pack is added as a source of the same document, and its printed date as evidence of the publication record.',
  },
};
// The edition's file, as the dataset's own source gives it.
const editionFile = {
  'preparedness-v2':
    'https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf',
  'fsf-v3-0':
    'https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3.pdf',
  'fsf-v3-1':
    'https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/strengthening-our-frontier-safety-framework/frontier-safety-framework_3-1.pdf',
};
const editionName = {
  'rsp-v3-1': 'version 3.1 of Anthropic’s Responsible Scaling Policy',
  'rsp-v3-3': 'version 3.3 of Anthropic’s Responsible Scaling Policy',
  'fsf-v3-0': 'version 3.0 of Google DeepMind’s Frontier Safety Framework',
  'fsf-v3-1': 'version 3.1 of Google DeepMind’s Frontier Safety Framework',
  'preparedness-v2': 'version 2 of OpenAI’s Preparedness Framework',
};
// Editions the card identifies in its text, not only by a link.
const editionInText = {
  'anthropic-claude-mythos-preview': 'by “RSP v3.0 (and v3.1)”',
  'anthropic-claude-opus-4-7': 'by “RSP v3.1”',
  'anthropic-claude-opus-4-8': 'by “version 3.3”',
  'anthropic-claude-fable-5-and-claude-mythos-5': 'by “version 3.3 of our RSP”',
  'gdm-gemini-3-pro-report': 'by “FSF v3”',
  'gdm-gemini-3-pro': 'by its date, “September-2025”',
  'gdm-gemini-3-7-flash-report': 'by “April 2026 (v3.1)”',
  'gdm-gemini-3-7-flash': 'by its date, “April-2026”',
  'gdm-gemini-3-8-flash': 'by its date, “April-2026”',
  'gdm-gemini-4-argon-report': 'by “FSF v3.1”',
  'gdm-gemini-4-carbon-report': 'by “April 2026 (v3.1)”',
  'gdm-gemini-4-hydrogen': 'by its date, “April 2026”',
};

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const fmt = (d) => {
  const [y, m, day] = d.split('-');
  if (!m) return y;
  return day
    ? `${months[m - 1]} ${Number(day)}, ${y}`
    : `${months[m - 1]} ${y}`;
};
const precision = (d) =>
  d.split('-').length === 3 ? 'day precision' : 'month precision';
const isRevision = (k) => /revision/.test(k);

const cards = {};
for (const card of pack.cards) {
  const s = sourceOf.get(card.source);
  const publisherId = publisherOf[card.developer];
  const entity = entityOf[card.id];
  if (!entity || !publisherId) throw Error('No entity for ' + card.id);
  const slug = entity.replace(
    /-(system-card-addendum|system-card-update|system-card|model-card|addendum|report)(-\d{4})?$/,
    '',
  );
  const q01 = cellOf(card.id, 'Q01');
  const q01Passages = (q01.passages ?? []).map((_, i) => ({
    cell: 'Q01',
    index: i + 1,
  }));
  const printed = s.printedDates.filter((d) => !isRevision(d.kind));
  const revisions = s.printedDates
    .filter((d) => isRevision(d.kind))
    .map((d) => d.date);
  const main = printed[0]?.date ?? null;
  const html = s.extension !== 'pdf';
  const where = html ? 'on its page' : 'on its cover';
  const archived = s.archive.url
    ? {
        url: s.archive.url,
        at: `${s.archive.capture.slice(0, 4)}-${s.archive.capture.slice(4, 6)}-${s.archive.capture.slice(6, 8)}`,
        note: `The expression read is the Internet Archive capture of ${s.archive.capture.slice(0, 4)}-${s.archive.capture.slice(4, 6)}-${s.archive.capture.slice(6, 8)} of the developer’s page. The live page is a later expression and is not read here.`,
      }
    : undefined;

  // Citations of framework editions.
  const cites = card.frameworkEditions.map((edition) => {
    const q03 = cellOf(card.id, 'Q03');
    const inText = editionInText[card.id];
    const file = editionFile[edition];
    const linked =
      !inText &&
      file &&
      s.frameworkLinks.some((l) => l.url === file) &&
      q03.status === 'stated';
    if (!inText && !linked)
      throw Error('No passage identifies the edition: ' + card.id);
    const pdfPage = (s.frameworkLinks.find((l) => l.url === file) ?? {}).page;
    return {
      id: `mc-${slug}-cites-${edition}`,
      edition,
      statement: `${s.title} cites ${editionName[edition]}.`,
      qualification: inText
        ? `The card identifies the edition in its text, ${inText}. A citation is not evidence that the evaluations followed the framework.`
        : `The card identifies the edition by link annotation (maintainer decision 4a): the hyperlink on the framework’s name${pdfPage ? ` (PDF p. ${pdfPage})` : ''} points to the edition’s file, the address of the dataset’s source for it. A citation is not evidence that the evaluations followed the framework.`,
      passages: [
        {
          cell: 'Q03',
          index: 1,
          ...(linked ? { link: file } : {}),
        },
      ],
    };
  });

  if (existing[card.id]) {
    const x = existing[card.id];
    cards[card.id] = {
      entity,
      existing: true,
      source: { id: x.source },
      existingPublished: {
        id: x.published,
        passages: [],
        reason: `The card, its expression read (the same SHA-256) and its publication record are already in the dataset from ${x.from}; they are used unchanged.`,
      },
      ...(cites.length ? { cites } : {}),
    };
    continue;
  }

  // Dates of the document and its source.
  let version, time, statementDate, versionDate;
  const revisionText = revisions.length
    ? ` The expression read also records ${revisions.length === 1 ? 'a revision' : 'revisions'} of ${revisions.map(fmt).join(', ')}${/changelog/.test(s.printedDates.find((d) => isRevision(d.kind))?.kind ?? '') ? ' in its changelog' : ''}.`
    : '';
  const earlier =
    card.earliestLocated && main && card.earliestLocated < main
      ? ` An earlier date, ${fmt(card.earliestLocated)}, is given by ${/publisher|index|page|announcement/.test(card.dateKind) ? 'a separate publisher page' : 'another witness'} (${card.dateKind}); it is not a source of this record, so the card keeps its own date.`
      : '';
  if (main) {
    const kind = printed[0].kind;
    const ambiguous = /ambiguous|report date/.test(kind);
    version = {
      label: `As dated ${fmt(main)} ${where}${revisions.length ? `, revised ${fmt(revisions.at(-1))}` : ''}`,
      publishedAt: main,
      ...(revisions.length ? { revisedAt: revisions.at(-1) } : {}),
      dateNote: `The date printed ${where}, ${precision(main)}${ambiguous ? '; the card does not say whether it is a first publication or a revision' : ''}.${revisionText}${earlier}`,
    };
    time = {
      kind: 'event',
      date: main,
      basis: 'publication',
      note: `The date printed ${where}${ambiguous ? '; the card does not say whether it is a first publication or a revision' : ''}.`,
    };
    statementDate = `dated ${fmt(main)} ${where}`;
    versionDate = revisions.at(-1);
  } else if (revisions.length) {
    const r = revisions.at(-1);
    version = {
      label: `As dated by its revision of ${fmt(r)}`,
      revisedAt: r,
      dateNote: `The card prints a revision date only, ${precision(r)}. No first publication date is printed, and none is recorded.${archived ? ` The wording read was available by the Internet Archive capture of ${archived.at}; that does not establish its earliest publication.` : ''}`,
    };
    time = {
      kind: 'event',
      date: r,
      basis: 'revision',
      note: 'The revision date printed on the card; the card prints no first publication date.',
    };
    statementDate = `the expression read revised on ${fmt(r)}`;
    versionDate = r;
  } else {
    version = undefined;
    time = {
      kind: 'unknown',
      note: archived
        ? `The card prints no date of its own. Its wording was available by the Internet Archive capture of ${archived.at}; a capture date is not a card date.`
        : `The card prints no date of its own. ${card.expressionNote ?? ''} No other page is a source of this record.`.replace(
            /\s+/g,
            ' ',
          ),
    };
    statementDate = null;
  }
  const kindWord =
    s.kind === 'safety report'
      ? 'report'
      : s.kind === 'addendum'
        ? 'system card addendum'
        : s.kind;
  const description = `${card.developer}’s ${kindWord}, “${s.title}”${statementDate ? `, ${statementDate}` : ', which prints no date of its own'}.${revisions.length && main ? ` The expression read includes the revision of ${fmt(revisions.at(-1))}.` : ''}`;
  const passages = q01Passages.length
    ? q01Passages
    : // An undated card: the passage that names it as the developer's.
      [{ cell: 'Q02', index: 1 }];
  if (!cellOf(card.id, passages[0].cell).passages?.length)
    throw Error('No passage for the publication record of ' + card.id);
  const src = {
    id: `mc-src-${slug}`,
    publicationDate: main,
    ...(versionDate ? { versionDate } : {}),
    ...(card.expressionNote ? { versionNote: card.expressionNote } : {}),
    ...(archived
      ? {
          canonicalUrl: s.url,
          evidenceUrl: s.archive.url,
          archived,
        }
      : {}),
  };
  const published = {
    id: `mc-${slug}-card-published`,
    statement: `${card.developer} published “${s.title}”${statementDate ? `, ${statementDate}` : ''}.`,
    time,
    qualification: [
      !main && revisions.length
        ? 'The date recorded is the card’s revision date, not a first publication date.'
        : '',
      'Publication is not evidence that the evaluations described were carried out as described.',
    ]
      .filter(Boolean)
      .join(' '),
    passages,
  };
  cards[card.id] = {
    entity,
    ...(reuse[card.id] ? { reuse: true } : {}),
    ...(reuse[card.id]
      ? {}
      : {
          name: s.title,
          subtype: s.kind === 'safety report' ? 'Report' : 'Model card',
          description,
          family: `${publisherId}-${entity}`,
          ...(version ? { version } : {}),
        }),
    source: src,
    ...(reuse[card.id]
      ? {
          existingPublished: {
            id: reuse[card.id].published,
            passages: q01Passages,
            reason: reuse[card.id].reason,
          },
        }
      : { published }),
    ...(cites.length ? { cites } : {}),
  };
}

const map = {
  admissionDate: date,
  part: 6,
  files: {
    dir: 'research/model-cards-6',
    pack: 'research/model-cards-6/pack.json',
    verification: 'research/model-cards-6/verification.json',
    questions: 'research/model-cards/questions.json',
    check: 'research/model-cards-6/check/findings.json',
    reviewNote: 'review/model-cards-6-check-2026-11-16.md',
  },
  crossFamily: {
    date: '2026-11-16',
    adjudicatedOn: '2026-11-16',
    findingText:
      'the check’s adjudication of 2026-11-16 decided its finding, and the corrections it called for were applied before admission',
  },
  decidedOn: '2026-11-16',
  checkedAt: '2026-11-16',
  matchedAgain:
    'and matched again on 2026-11-16, after the corrections, against the same saved copy (its SHA-256 recomputed)',
  retrievedAgain:
    'The cross-family check of 2026-11-16 recomputed the saved copy’s SHA-256, and the admission rebuild recomputed it again; no fresh retrieval was made.',
  defaultTextLayer: 'PyMuPDF / source order',
  linkText:
    'The quotation check cannot verify a link: the link was read from the saved file’s link annotations, and its target is the address of the dataset’s own source for the edition.',
  roles:
    'The pack was prepared by a model of the GPT family (Codex) under the maintainer’s decision H9 of 2026-11-16 and checked by a Claude model.',
  absenceBy:
    'by an automated research assistant (Codex, a GPT-family model); the cross-family check is by a Claude model, and the corrections after it re-searched the remaining absences on questions 2, 13, 15 and 16',
  correctionText: 'Corrected on 2026-11-16 after the cross-family check',
  // Stated cells the pack left without a note take one sentence per question,
  // which restates what the stated status means for it.
  emptyStatedNotes: {
    Q05: 'The quoted passage states the outcome in the framework’s own categories.',
    Q06: 'The quoted passage names safeguards applied because of, or in line with, the determination or threshold.',
    Q07: 'The quoted passage reports chemical and biological evaluations with an outcome or threshold language.',
    Q08: 'The quoted passage reports evaluations of offensive cyber capability with an outcome or threshold language.',
    Q09: 'The quoted passage reports evaluations of autonomy or AI research and development with an outcome or threshold language.',
    Q10: 'The quoted passage reports evaluations of persuasive or manipulative capability with an outcome or conclusion.',
    Q11: 'The quoted passage reports evaluations of the model’s own deception, scheming, reward hacking, sabotage or undermining of oversight, with a conclusion.',
    Q12: 'The quoted passage reports adversarial testing described as red-teaming, with its scope.',
    Q13: 'The quoted passage names an external organisation as having tested or evaluated the model.',
    Q14: 'The quoted passage names a government body as having tested, evaluated or received access to the model.',
    Q15: 'The quoted passage describes a decision to release or deploy, with its maker identifiable.',
    Q16: 'The quoted passage states a limitation, gap or uncertainty of the evaluations reported in the card.',
  },
  emptyStatedNoteCount: 95,
  held: [],
  snapshotDescription:
    'Before the sixth part of the model-cards admission (2026-11-16): the fifty cards of the sixth candidate pack (prepared by Codex under decision H9, checked by Claude) with their documents, sources, publication records, citations of framework editions and cells, under the maintainer’s answers of 2026-11-16.',
  scope:
    'The sixth part of the model-cards admission (2026-11-16) adds the fifty remaining cards of the population to the collection “Model cards compared”: forty-seven new card documents, the ChatGPT agent card’s document with a new source, and the Gemini 3 Pro and GPT-5 cards already in the dataset, under the maintainer’s answers of 2026-11-16.',
  cards,
};
const text = JSON.stringify(map, null, 2) + '\n';
if (process.argv.includes('--check')) {
  const stored = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (JSON.stringify(JSON.parse(stored || '{}')) !== JSON.stringify(map)) {
    console.error('The stored map differs from the pack.');
    process.exitCode = 1;
  } else console.log('The stored map matches the pack.');
} else {
  fs.writeFileSync(out, text);
  console.log(Object.keys(cards).length + ' cards written to ' + out);
}
