// Build the held-persons pack from the inventory and the drafts.
// Run from the repository root: node research/held-persons/build.mjs
// Reads: inventory.json, scope.json, bylines.json, drafts/affiliations.json, drafts/pages.json,
//        drafts/roles.json, data/ (base commit) and the .local/held-persons cache (quote checks).
// Writes: pack.json, verification.json, pack.md.
import { readFileSync, writeFileSync } from 'node:fs';
import { cachedText, quoteFound, meta, words } from './tools.mjs';

const read = (f) => JSON.parse(readFileSync(f, 'utf8'));
const inv = read('research/held-persons/inventory.json');
const scope = read('research/held-persons/scope.json');
const bylines = read('research/held-persons/bylines.json');
const aff = read('research/held-persons/drafts/affiliations.json').entries;
const pages = read('research/held-persons/drafts/pages.json');
const roles = read('research/held-persons/drafts/roles.json');
const E = read('data/entities.json');
const S = read('data/sources.json');
const V = read('data/evidence.json');
const byId = new Map(E.map((e) => [e.id, e]));
const sById = new Map(S.map((s) => [s.id, s]));
const PREPARED = '2026-11-27';
const FSF_POST = 'fsf-2024-announcement';

// ---------------------------------------------------------------- institutions
const INSTITUTIONS = [
  ['OpenAI', /OpenAI|openai\.com/],
  ['Google DeepMind / DeepMind', /DeepMind/],
  ['Google', /Google(?! DeepMind)|google\.com|Brain Team/],
  ['Microsoft', /Microsoft/],
  ['Anthropic', /Anthropic/],
  ['Meta (Facebook AI)', /\bMeta\b|Facebook AI/],
  [
    'University of Washington',
    /University of Washington|Univ\. of Washington|Allen School/,
  ],
  ['Allen Institute for AI', /Allen Institute for Artificial Intelligence/],
  ['University of Toronto', /Toronto/],
  ['UC Berkeley', /UC Berkeley|University of California, Berkeley/],
  ['University of Chicago', /UChicago|University of Chicago/],
  [
    'Université de Montréal / Mila',
    /Montre|Montré|Institute for Learning Algorithms|\bMila\b/,
  ],
  ['UNC Chapel Hill', /North Carolina|UNC Chapel Hill/],
  ['University of Michigan', /University of Michigan/],
  ['Center for AI Safety', /Center for AI Safety/],
  ['UIUC', /UIUC/],
  ['NVIDIA', /NVIDIA/],
  ['Redwood Research', /Redwood Research/],
  ['New York University', /New York University/],
  ['Alibaba Group', /Alibaba/],
  ['MIRI', /Machine Intelligence Research Institute/],
  ['Future of Humanity Institute', /Future of Humanity Institute/],
  ['Centre for the Governance of AI', /Governance of AI/],
  ['Yale University', /Yale/],
  ['MIT', /Massachusetts Institute of Technology/],
  ['Vanderbilt University', /Vanderbilt/],
  ['Carnegie Mellon University', /Carnegie/],
  ['UC San Diego', /San Diego/],
  ['Hughes Aircraft Company', /Hughes Aircraft/],
  ['Seoul National University', /Seoul National University/],
  ['Isomorphic Labs', /Isomorphic Labs/],
  ['UAB (Centre de Visió per Computador)', /UAB/],
  ['Scale AI', /Scale AI/],
  ['Columbia University', /Columbia University/],
  ['Upjohn Institute', /Upjohn/],
  ['INTEC', /IN TEC/],
  ['Open Philanthropy', /Open Philanthropy/],
  ['Harvard University', /Harvard/],
  ['Texas Instruments', /Texas Instruments/],
  ['American Electric Power Company', /American Electric Power/],
];
const keysOf = (s) =>
  s ? INSTITUTIONS.filter(([, re]) => re.test(s)).map(([k]) => k) : [];

// ---------------------------------------------------------------- person groups
// Variant forms are grouped only where an identifying page or source joins them; the
// group records which forms need that join.
const VARIANTS = {
  hinton: {
    name: 'Geoffrey Hinton',
    forms: ['Geoffrey Hinton', 'Geoffrey E. Hinton', 'G. E. Hinton'],
  },
  rumelhart: {
    name: 'David E. Rumelhart',
    forms: ['David E. Rumelhart', 'D. E. Rumelhart'],
  },
  williams: {
    name: 'Ronald J. Williams',
    forms: ['Ronald J. Williams', 'R. J. Williams'],
  },
  brown: { name: 'Tom B. Brown', forms: ['Tom B. Brown', 'Tom B Brown'] },
  elshowk: {
    name: 'Sheer El-Showk',
    forms: ['Sheer El-Showk', 'Sheer El Showk'],
  },
  dafoe: { name: 'Allan Dafoe', forms: ['Allan Dafoe'] },
  // Adjudication 2026-11-27 (HP-A034, HP-A038): the Code's chapter prints each chair's name with
  // the working-group role in parentheses; the role is not part of the name and gives no alias.
  oliver: {
    name: 'Nuria Oliver',
    forms: ['Nuria Oliver (Working Group 1 Co-Chair)'],
    roleInForm: true,
  },
  bommasani: {
    name: 'Rishi Bommasani',
    forms: ['Rishi Bommasani (Working Group 1 Vice-Chair)'],
    roleInForm: true,
  },
};
const formGroup = new Map();
for (const [g, v] of Object.entries(VARIANTS))
  for (const f of v.forms) formGroup.set(f, g);
const groupOf = (form) => formGroup.get(form) ?? `form:${form}`;

// Holds decided before the identity rule runs, with the reason.
const PRE_HOLD = {
  'Jordan Hoffmann':
    'The dataset holds a person “Jordan Hoffmann” (named by Microsoft in April 2024 as leader of Microsoft AI London, described as having worked at Inflection and DeepMind). The two papers print the name with no per-author affiliation. A same name and a former employer are not identity: kept as printed until a source ties the stored person to the papers (open question 6).',
  'Yang Fan':
    'The dataset holds a person “Yang Fan” (杨帆), SenseTime’s co-founder, named in its filings. The Qwen report prints “Yang Fan” under the Qwen Team, Alibaba Group. Two candidates share the name: kept as printed.',
  'Karen Simonyan':
    'The stored person prints “Karén Simonyan” (Inflection AI and Microsoft AI announcements). The papers print “Karen Simonyan” with DeepMind’s copyright line or affiliation. No text read prints both forms or ties the stored person to the papers (open question 6).',
  'Michael I. Jordan':
    'The dataset source prints “Michael I. Jordan”; the TRPO v1 byline prints “Michael Jordan”. His Berkeley publication page lists the paper with “M. I. Jordan”, a third form, and is not headed with his name. Kept as printed (open question 6).',
  'William Saunders': null,
};

// ---------------------------------------------------------------- page coverage
const pageCover = new Map(); // `${group}|${doc}` -> {source, basis, passage, heading}
for (const it of pages.items) {
  if (it.covers)
    for (const [doc, passage] of Object.entries(it.covers))
      pageCover.set(`${it.group}|${doc}`, {
        source: it.source,
        basis: it.basis,
        passage,
        heading: it.heading,
        note: it.note ?? null,
        affiliation: it.affiliation ?? null,
      });
  if (it.forms)
    for (const f of it.forms)
      pageCover.set(`form:${f}|${it.document}`, {
        source: it.source,
        basis: it.basis,
        passage: f,
        heading: it.heading,
        note: it.note ?? null,
      });
}

// ---------------------------------------------------------------- credits
const docOf = (d) => (d === 'fsf-2024' ? FSF_POST : d);
const titleOf = (d) =>
  d === FSF_POST
    ? 'Introducing the Frontier Safety Framework'
    : (byId.get(d)?.name ?? d);
const yearOf = (d) => {
  if (d === FSF_POST) return '2024';
  const src = sById.get(bylines[d]?.source);
  return (src?.publicationDate ?? src?.versionDate ?? '').slice(0, 4) || null;
};
const STRONG = new Set(['affiliation']);
// Adjudication 2026-11-27: an institution's copyright line and its own post's byline are hosting
// or rights statements, not a personal affiliation. They neither identify a name nor join texts
// (decision 1). An institutional e-mail address printed under the name in the text's own author
// block is kept as a weak basis (decision 2).
const WEAK = new Set(['email-only']);
const NON_IDENTIFYING = new Set(['institution-byline', 'copyright-only']);
const credits = aff
  .filter((a) => !a.unresolvedId)
  .map((a) => {
    const doc = docOf(a.document);
    let keys = keysOf(a.affiliation);
    if (a.status === 'email-only') keys = keysOf(a.emailDomain ?? '');
    if (NON_IDENTIFYING.has(a.status)) keys = [];
    const group = groupOf(a.form);
    const page =
      pageCover.get(`${group}|${doc}`) ??
      pageCover.get(`form:${a.form}|${doc}`) ??
      null;
    if (page?.affiliation)
      keys = [...new Set([...keys, ...keysOf(page.affiliation)])];
    return {
      ...a,
      document: doc,
      sourceDocument: a.document,
      group,
      keys,
      page,
      weak: WEAK.has(a.status),
      strong: STRONG.has(a.status),
    };
  });

const fold = (s) => s.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
const slug = (s) =>
  fold(s)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const SORT = {
  'Diego de Las Casas': 'Las Casas, Diego de',
  'George van den Driessche': 'Driessche, George van den',
  'Ethan Bueno de Mesquita': 'Bueno de Mesquita, Ethan',
  'Simon A. A. Kohl': 'Kohl, Simon A. A.',
  'Andrew J. Ballard': 'Ballard, Andrew J.',
  'Andrew W. Senior': 'Senior, Andrew W.',
};
const sortName = (n) => {
  if (SORT[n]) return SORT[n];
  const w = n.split(' ');
  return `${w[w.length - 1]}, ${w.slice(0, -1).join(' ')}`;
};

// ---------------------------------------------------------------- identity rule
const core = new Set([
  ...inv.printed
    .filter((x) => !x.linkedToDocument)
    .map((x) => `${x.form}|${x.document}`),
  ...inv.kpHeld.flatMap((x) => x.credits.map((c) => `${x.name}|${c.document}`)),
  ...inv.kpHeld.flatMap((x) =>
    x.credits.map((c) => `${c.printed}|${c.document}`),
  ),
  ...['th-rhw-1986', 'th-pdp8-1986', 'th-dechter-1986'].flatMap((d) =>
    inv.union
      .filter((u) => u.documents.some((x) => x.document === d))
      .map((u) => `${u.form}|${d}`),
  ),
]);
const groups = new Map();
for (const c of credits) {
  if (!groups.has(c.group)) groups.set(c.group, []);
  groups.get(c.group).push(c);
}
const persons = [];
const held = [];
const proposedCredits = [];
for (const [g, cs] of groups) {
  const v = VARIANTS[g.replace(/^form:/, '')] ?? null;
  const primary = v?.name ?? cs[0].form;
  const forms = [...new Set(cs.map((c) => c.form))];
  const hold = (reason, list = cs) =>
    held.push({
      group: g,
      name: primary,
      forms,
      credits: list.map((c) => ({
        form: c.form,
        document: c.document,
        status: c.status,
        affiliation: c.affiliation ?? null,
      })),
      reason,
    });
  if (PRE_HOLD[primary]) {
    hold(PRE_HOLD[primary]);
    continue;
  }
  if (cs.every((c) => c.status === 'not-retrieved' && !c.page)) {
    hold(
      `The text read could not be retrieved in this pass (${cs.map((c) => c.note).join(' ')}).`,
    );
    continue;
  }
  // 1. page-covered credits
  const covered = cs.filter((c) => c.page);
  // 2. affiliation credits (only under the primary form unless a page joins the forms)
  const rest = cs.filter((c) => !c.page);
  const usable = rest.filter(
    (c) =>
      (c.strong || c.weak) &&
      c.keys.length &&
      (forms.length === 1 || c.form === primary || covered.length),
  );
  const variantOnly = rest.filter(
    (c) => forms.length > 1 && c.form !== primary && !covered.length,
  );
  const noTie = rest.filter(
    (c) => !usable.includes(c) && !variantOnly.includes(c),
  );
  // The in-scope credits (the D13 text, the key papers, the technical-history texts) decide the
  // person: they must share an institution (or be page-covered). Other dataset texts printing the
  // same form join only if they share that institution and fall within a six-year span.
  const isCore = (c) => core.has(`${c.form}|${c.sourceDocument}`);
  const coreUsable = usable.filter(isCore);
  let shared = null;
  for (const c of coreUsable.length ? coreUsable : usable)
    shared =
      shared == null
        ? new Set(c.keys)
        : new Set([...shared].filter((k) => c.keys.includes(k)));
  if (covered.length && shared == null)
    shared = new Set(covered.flatMap((c) => c.keys));
  let subcluster = null;
  if (
    (coreUsable.length > 1 || (!coreUsable.length && usable.length > 1)) &&
    shared &&
    shared.size === 0 &&
    !covered.length
  ) {
    // Adjudication 2026-11-27 (HP-A015): where the in-scope credits print different institutions,
    // a unique largest group of two or more credits naming one institution within six years, one
    // of them in scope, is still one person; the other credits stay printed.
    const byKey = new Map();
    for (const c of usable)
      for (const k of c.keys) byKey.set(k, [...(byKey.get(k) ?? []), c]);
    const groupsBy = [...byKey.entries()]
      .map(([k, xs]) => ({
        k,
        xs,
        ys: xs.map((c) => Number(yearOf(c.document))),
      }))
      .filter(
        (g) =>
          g.xs.length >= 2 &&
          g.xs.some(isCore) &&
          Math.max(...g.ys) - Math.min(...g.ys) <= 6,
      )
      .sort((a, b) => b.xs.length - a.xs.length);
    if (
      groupsBy.length &&
      (groupsBy.length === 1 || groupsBy[0].xs.length > groupsBy[1].xs.length)
    )
      subcluster = groupsBy[0];
  }
  if (subcluster) shared = new Set([subcluster.k]);
  if (
    !subcluster &&
    (coreUsable.length > 1 || (!coreUsable.length && usable.length > 1)) &&
    shared &&
    shared.size === 0 &&
    !covered.length
  ) {
    const list = usable
      .map((c) => `${titleOf(c.document)}: ${c.affiliation ?? c.status}`)
      .join('; ');
    hold(
      `The affiliation lines differ (${list}). Two texts with different affiliations and no page listing both are not joined; kept as printed.`,
    );
    continue;
  }
  const years = (xs) =>
    xs.map((c) => Number(yearOf(c.document))).filter(Boolean);
  // Adjudication 2026-11-27 (HP-A006): where pages identify the person, the pages decide; every
  // other credit, in scope or not, joins only by the six-year rule below.
  const base = subcluster
    ? [...subcluster.xs]
    : covered.length
      ? [...covered]
      : [
          ...(coreUsable.length
            ? coreUsable
            : usable.length === 1
              ? usable
              : []),
        ];
  const extra = subcluster
    ? []
    : usable.filter(
        (c) =>
          !base.includes(c) &&
          (!shared?.size || c.keys.some((k) => shared.has(k))),
      );
  const accepted = [...base];
  for (const c of extra) {
    // Adjudication 2026-11-27 (HP-A001, HP-A006): where pages identify the person, a further
    // credit joins only within six years of an accepted credit naming the same institution (a
    // page-covered credit counts with the affiliation its text or its page prints).
    if (covered.length) {
      const y = Number(yearOf(c.document));
      if (
        accepted.some(
          (a) =>
            a.keys.some((k) => c.keys.includes(k)) &&
            Math.abs(Number(yearOf(a.document)) - y) <= 6,
        )
      )
        accepted.push(c);
      continue;
    }
    const ys = years([...accepted.filter((a) => !a.page), c]);
    if (ys.length && Math.max(...ys) - Math.min(...ys) <= 6) accepted.push(c);
  }
  if (
    !coreUsable.length &&
    usable.length > 1 &&
    !covered.length &&
    shared?.size
  )
    for (const c of usable) if (!accepted.includes(c)) accepted.push(c);
  if (!accepted.length) {
    hold(
      noTie.length || variantOnly.length
        ? `No identifying source: ${[...noTie, ...variantOnly].map((c) => `${titleOf(c.document)} (${c.note ?? c.status}${NON_IDENTIFYING.has(c.status) ? ' A copyright line or the byline of an institution’s own post identifies no author: adjudication, decision 1.' : ''})`).join('; ')}`
        : 'No identifying source located.',
    );
    continue;
  }
  const notJoined = cs.filter((c) => !accepted.includes(c));
  const notJoinedKey =
    notJoined.length > 1
      ? notJoined[0].keys.find((k) =>
          notJoined.every((c) => c.keys.includes(k)),
        )
      : null;
  if (notJoined.length)
    hold(
      `${notJoinedKey ? `These ${notJoined.length} credits name one institution (${notJoinedKey}) and form one group; no source read joins them to the person’s other credits. ` : ''}Credits not joined to the person: ${notJoined
        .map(
          (c) =>
            `${titleOf(c.document)} prints “${c.form}” — ${
              variantOnly.includes(c)
                ? 'a variant form that no identifying source joins'
                : c.keys.length
                  ? `with the affiliation “${c.affiliation ?? c.institution ?? c.status}”, not joined (another institution, or more than six years from the person’s other credits)`
                  : NON_IDENTIFYING.has(c.status)
                    ? `${c.status === 'copyright-only' ? 'the institution’s copyright line' : 'the byline of the institution’s own post'} only, which identifies no author (adjudication, decision 1)`
                    : (c.note ?? c.status)
            }`,
        )
        .join('; ')}.`,
      notJoined,
    );
  const basis = [
    ...new Set(
      accepted.map((c) =>
        c.page
          ? c.page.basis
          : c.weak
            ? {
                'email-only': 'institutional e-mail address in the byline',
                'institution-byline': 'byline of the institution’s own post',
                'copyright-only':
                  'institution’s own publication (copyright line)',
              }[c.status]
            : 'affiliation line',
      ),
    ),
  ];
  const id = slug(primary);
  const existing = byId.get(id);
  persons.push({
    id: existing ? `${id}-hp` : id,
    idNote: existing
      ? `The slug “${id}” is taken by another entity (${existing.name}); suffixed.`
      : null,
    name: primary,
    sortName: sortName(primary),
    subtype: 'Writer',
    aliases: v?.roleInForm
      ? []
      : forms.filter(
          (f) => f !== primary && accepted.some((c) => c.form === f),
        ),
    forms,
    basis,
    weak: accepted.every((c) => c.weak && !c.page),
    institutions:
      shared && shared.size
        ? [...shared]
        : [...new Set(accepted.flatMap((c) => c.keys))],
    credits: accepted,
    scope: [
      ...new Set(
        inv.union.filter((u) => forms.includes(u.form)).flatMap((u) => u.scope),
      ),
    ],
  });
  for (const c of accepted)
    proposedCredits.push({ person: persons.at(-1), credit: c });
}

// ---------------------------------------------------------------- the twelve admitted persons
// Adjudication 2026-11-27: qualifications the cross-family check found (HP-B004, B006, B008).
const ADMITTED_NOTES = {
  'adam-roberts':
    'LaMDA is tied by Google Research’s profile headed with his name, which lists it (HP-B004), not by the publication page.',
  'dehao-chen':
    'GPipe prints Google; GShard prints only a google.com address under the name (a weak basis, decision 2); LaMDA is tied by no source: the publication page identifies no author (decision 1) and no profile was found. Keep the admitted record; add a qualification to the LaMDA credit (decision 6).',
  'yoshua-bengio':
    'The 2014 papers print Université de Montréal; GAT (2017) prints “Montréal Institute for Learning Algorithms”. Mila’s profile headed with his name states that he is a full professor at Université de Montréal and the founder of Mila, but no source read states that the 2017 name is Mila’s; the GAT credit keeps a qualification (HP-B008, decision 6).',
};
const admitted = inv.unresolvedAdmitted.map((u) => {
  const rows = aff
    .filter((a) => a.unresolvedId === u.id)
    .map((a) => {
      const page = pageCover.get(`form:${u.name}|${a.document}`) ?? null;
      let keys = keysOf(a.affiliation);
      if (a.status === 'email-only') keys = keysOf(a.emailDomain ?? '');
      return {
        document: a.document,
        title: titleOf(a.document),
        status: page ? page.basis : a.status,
        affiliation:
          a.affiliation ??
          (page ? `${page.affiliation ?? ''} (${page.basis})`.trim() : null),
        keys: page ? keysOf(page.affiliation ?? '') : keys,
        fragments: a.fragments ?? [],
        key: a.key ?? null,
        matched: a.matched,
        page,
      };
    });
  let shared = null;
  for (const r of rows.filter((r) => r.keys.length))
    shared =
      shared == null
        ? new Set(r.keys)
        : new Set([...shared].filter((k) => r.keys.includes(k)));
  const tied = rows.filter(
    (r) => r.keys.length && shared?.size && r.keys.some((k) => shared.has(k)),
  );
  const untied = rows.filter((r) => !tied.includes(r));
  let finding;
  if (untied.length === 0)
    finding = `Every admitted credit carries an affiliation naming ${[...shared].join(', ')}: identity supported on the rule of this pack.`;
  else if (tied.length >= 2 && untied.every((r) => !r.keys.length))
    finding = `${tied.length} credits share ${[...shared].join(', ')}; ${untied.map((r) => `“${r.title}”`).join(' and ')} ${untied.length === 1 ? 'prints' : 'print'} no affiliation.`;
  else {
    const byKey = {};
    for (const r of rows)
      for (const k of r.keys.length ? r.keys : ['(none)'])
        (byKey[k] ??= []).push(r.title);
    finding = `The affiliations differ across the admitted credits: ${Object.entries(
      byKey,
    )
      .map(([k, t]) => `${k} (${t.join('; ')})`)
      .join(' / ')}.`;
  }
  return {
    id: u.id,
    name: u.name,
    credits: rows,
    finding,
    allTied: untied.length === 0,
    adjudication: ADMITTED_NOTES[u.id] ?? null,
  };
});

// ---------------------------------------------------------------- sources
const sources = new Map();
const addSource = (key, extra = {}) => {
  if (!key || sources.has(key)) return key;
  const m = meta(key);
  const text = cachedText(key) ?? '';
  sources.set(key, {
    key,
    cacheKey: key,
    datasetSource: extra.datasetSource ?? null,
    title: extra.title ?? null,
    publisher: extra.publisher ?? null,
    url: m?.requestedUrl ?? null,
    finalUrl:
      m?.finalUrl && m.finalUrl !== m.requestedUrl
        ? m.finalUrl.replace(/\?.*$/, '')
        : null,
    httpStatus: m?.httpStatus ?? null,
    sha256: m?.sha256 ?? null,
    retrievedAt: m?.retrievedAt?.slice(0, 10) ?? null,
    publicationDate: extra.publicationDate ?? null,
    capturedAt: extra.capturedAt ?? null,
    language: extra.language ?? 'en',
    kind: extra.kind ?? null,
    words: {
      count: words(text),
      basis:
        'Words in the text layer of the retrieval (page text including navigation for web pages), counted with tools.mjs words; an upper bound for the document.',
    },
    note: extra.note ?? null,
  });
  return key;
};
for (const b of Object.values(bylines)) {
  if (!b.key) continue;
  const s = sById.get(b.source);
  addSource(b.key, {
    datasetSource: b.source,
    title: s?.title,
    publisher: s?.publisher,
    publicationDate: s?.publicationDate ?? null,
    language: s?.language ?? 'en',
    kind: s?.kind,
    note:
      b.sameBytes === true
        ? 'Same bytes as the dataset source (SHA-256 recorded in its version note).'
        : b.sameBytes === false
          ? 'Bytes differ from the SHA-256 the dataset source records (a web page served again, or a different file); the byline was read in this retrieval.'
          : null,
  });
}
const EXTRA = {
  'x-tensor-programs-v-pdf': {
    title: 'Tensor Programs V (arXiv:2203.03466v1, PDF)',
    publisher: 'arXiv',
    publicationDate: '2022-03-07',
    kind: 'paper',
    note: 'The dataset source is the abstract page, which prints no affiliations; the v1 PDF is read for them.',
  },
  'x-nber-w35276': {
    title: 'The AGI Race and Existential Risk (NBER Working Paper 35276, PDF)',
    publisher: 'National Bureau of Economic Research',
    publicationDate: '2026-05',
    kind: 'paper',
  },
  'x-nber-w34243': {
    title:
      'Do Markets Believe in Transformative AI? (NBER Working Paper 34243, PDF)',
    publisher: 'National Bureau of Economic Research',
    publicationDate: '2025-09',
    kind: 'paper',
    note: 'Labelled “September 2025, Revised July 2026”.',
  },
  'x-nature-rhw': {
    title:
      'Learning representations by back-propagating errors (Nature article page)',
    publisher: 'Nature (Springer Nature)',
    publicationDate: '1986-10-09',
    kind: 'webpage',
    note: 'Read for “Authors and Affiliations”; the scanned PDF the dataset records has no text layer.',
  },
  // Adjudication 2026-11-27: texts read in place of sources that failed at the pack's pass.
  'adj-afdb2024-xml': {
    title:
      'AlphaFold Protein Structure Database in 2024 (Europe PMC full-text XML, PMC10767828)',
    publisher: 'Europe PMC (deposited article of Nucleic Acids Research)',
    publicationDate: '2024',
    kind: 'paper',
    note: 'The same deposited article as the dataset’s PubMed Central page; the XML keys each author to an affiliation.',
  },
  'adj-alphamissense-xml': {
    title:
      'Accurate proteome-wide missense variant effect prediction with AlphaMissense (PubMed record 37733863, XML)',
    publisher:
      'PubMed (National Library of Medicine), through NCBI E-utilities',
    publicationDate: '2023-09-22',
    kind: 'record',
    note: 'The PubMed record the dataset cites, in its XML form; the web page served HTTP 203 at the pack’s pass.',
  },
  'adj-eric022857': {
    title:
      'Technology and the American Economy, Appendix Volume II (ERIC ED022857), Internet Archive OCR text',
    publisher:
      'National Commission on Technology, Automation, and Economic Progress (1966); Internet Archive item ERIC_ED022857',
    publicationDate: '1966',
    kind: 'report',
    note: 'OCR text of the same ERIC scan; the ERIC text refused at the pack’s pass.',
  },
  'adj-eric023803': {
    title:
      'Technology and the American Economy (ERIC ED023803), Internet Archive OCR text',
    publisher:
      'National Commission on Technology, Automation, and Economic Progress (1966); Internet Archive item ERIC_ED023803',
    publicationDate: '1966',
    kind: 'report',
    note: 'OCR text of the same ERIC scan; the ERIC text refused at the pack’s pass.',
  },
  'x-levitan': {
    title:
      'Technology and Social Change (Bowen and Mangum, eds.), Internet Archive OCR text',
    publisher:
      'Prentice-Hall (A Spectrum Book), 1966; Internet Archive scan automationeconom00unit',
    publicationDate: '1966',
    kind: 'book',
    note: 'OCR text; read for its table of contents.',
  },
};
for (const [k, x] of Object.entries(EXTRA)) addSource(k, x);
for (const s of pages.sources) addSource(s.key, s);
for (const s of roles.sources) addSource(s.key, s);

// ---------------------------------------------------------------- claims and person records
const claims = [];
const authorsCount = (doc) =>
  sById.get(bylines[doc === FSF_POST ? 'fsf-2024' : doc]?.source)?.authors
    ?.length ?? null;
// The authorship evidence is the byline of the text the dataset records: the printed name,
// with its mark where the byline prints one. Where that text was not readable for the name,
// the identifying text read in its place is cited and the note says so.
function bylineEvidence(c, by) {
  const base = {
    locator: 'Byline of the text read',
    passageType: 'quote',
    sourceRole: 'primary',
    support: 'supports',
  };
  const text = by?.key ? cachedText(by.key) : null;
  // Adjudication 2026-11-27 (HP-A025): the dataset already quotes 32 of the reply's 332 words,
  // which leaves no room for the byline; the author's own list of writings is cited instead.
  if (c.document === 'hibbard-2006-reply-to-airisk' && c.page)
    return {
      ...base,
      locator: 'Page headed with his name; list of writings',
      source: c.page.source,
      datasetSource: null,
      passage: `Bill Hibbard … ${c.page.passage}`,
      note: 'The reply prints the name under its heading; its quotation budget is used by the dataset’s own quotations, so the author’s list of his writings, which lists the reply, is cited.',
    };
  if (['D. E. Rumelhart', 'G. E. Hinton', 'R. J. Williams'].includes(c.form))
    return {
      ...base,
      source: by.key,
      datasetSource: by.source,
      passage: 'D. E. RUMELHART, G. E. HINTON, and R. J. WILLIAMS',
    };
  const frag =
    c.bylinePassage ?? c.fragments?.find((f) => fold(f).includes(fold(c.form)));
  if (
    text &&
    frag &&
    quoteFound(frag, text) === true &&
    (c.bylinePassage || frag.split(' ').length <= c.form.split(' ').length + 2)
  )
    return { ...base, source: by.key, datasetSource: by.source, passage: frag };
  if (text && quoteFound(c.form, text) === true)
    return {
      ...base,
      source: by.key,
      datasetSource: by.source,
      passage: c.form,
    };
  return {
    ...base,
    source: c.key,
    datasetSource: null,
    passage: frag ?? c.form,
    note: 'The name is quoted from the text read for its affiliation; the dataset source’s own retrieval did not print the byline in its text layer.',
  };
}
const personRecords = persons.map((p) => {
  const bare = (d) => titleOf(d).replace(/ \((?:\d{4})\)$/, '');
  const titles = p.credits.map(
    (c) => `“${bare(c.document)}” (${yearOf(c.document) ?? 'undated'})`,
  );
  const printed = [
    ...new Set(
      p.credits
        .filter((c) => !c.page && c.affiliation)
        .map((c) => c.affiliation),
    ),
  ];
  const how = p.credits.some((c) => c.page)
    ? `; identified by ${[...new Set(p.credits.filter((c) => c.page).map((c) => pages.sources.find((s) => s.key === c.page.source)?.title ?? c.page.source))].join(' and ')}`
    : printed.length
      ? `; ${p.credits.length === 1 ? 'its byline prints' : 'the bylines print'} the affiliation${printed.length > 1 ? 's' : ''} ${printed
          .slice(0, 2)
          .map((a) => `“${a}”`)
          .join(' and ')}`
      : p.credits.some((c) => c.status === 'copyright-only')
        ? '; the texts are DeepMind publications that print no per-author affiliation'
        : p.credits.some((c) => c.status === 'institution-byline')
          ? `; ${p.credits.length === 1 ? 'a post' : 'posts'} on ${p.credits.find((c) => c.institution)?.institution}’s own site`
          : '';
  const description =
    p.credits.length === 1
      ? `Credited as “${p.credits[0].form}” on ${titles[0]}${how}. No role is recorded.`
      : `Credited on ${p.credits.length} dataset texts, among them ${titles.slice(0, 2).join(' and ')}${how}. No role is recorded.`;
  const identity = [];
  for (const c of p.credits) {
    if (c.page)
      identity.push({
        source: c.page.source,
        basis: c.page.basis,
        document: c.document,
        locator: c.page.heading
          ? `Page headed “${c.page.heading}”; list entry`
          : 'List entry',
        passage: c.page.passage,
        heading: c.page.heading,
        note: c.page.note,
      });
    else
      identity.push({
        source: c.key,
        datasetSource: bylines[c.sourceDocument]?.source ?? null,
        basis: c.weak
          ? {
              'email-only': 'institutional e-mail address',
              'institution-byline': 'institution’s own byline',
              'copyright-only': 'institution’s own publication',
            }[c.status]
          : 'affiliation line',
        document: c.document,
        locator:
          'Byline and affiliations (first page, or the page’s author list)',
        passage: (c.fragments ?? []).join(' … '),
        affiliation: c.affiliation ?? c.institution ?? null,
        note: c.note ?? null,
      });
  }
  // Adjudication 2026-11-27: a page that bridges the person's pages (HP-A001).
  const pgroup = p.credits[0]?.group;
  for (const it of pages.items.filter((x) => x.group === pgroup && x.bridges))
    identity.push({
      source: it.source,
      basis: it.basis,
      document: null,
      locator: it.heading
        ? `Document headed “${it.heading}”; references`
        : 'References',
      passage: it.bridges.join(' … '),
      heading: it.heading ?? null,
      note: it.note ?? null,
    });
  for (const c of p.credits) {
    const n = authorsCount(c.document);
    const by = bylines[c.sourceDocument];
    claims.push({
      id: `hp-au-${p.id}-${c.document}`.slice(0, 120),
      group: 'authors',
      subject: p.id,
      predicate: 'authored',
      object: { kind: 'entity', entityId: c.document },
      statement: `“${titleOf(c.document)}” (${yearOf(c.document) ?? 'undated'}) credits ${c.form} as ${n ? `one of its ${n} authors` : 'an author'}.`,
      time: {
        kind: yearOf(c.document) ? 'event' : 'unknown',
        date:
          sById.get(by?.source)?.publicationDate ??
          yearOf(c.document) ??
          undefined,
        basis: 'publication',
        note: 'Date the dataset source of the text read gives; the admission dates authorship by the work’s earliest recorded version, as the key papers admission did.',
      },
      derivation: 'explicit',
      resolution: 'supported',
      qualification:
        'Credited authorship as printed in the byline of the text read; it allocates no part of the text and implies no role. The identifying source establishes no role.',
      evidence: [bylineEvidence(c, by)],
    });
  }
  return {
    id: p.id,
    existing: false,
    idNote: p.idNote,
    name: p.name,
    sortName: p.sortName,
    subtype: p.subtype,
    aliases: p.aliases,
    aliasNote: p.aliases.length
      ? 'Forms joined by an identifying page that lists the works whose bylines print them.'
      : null,
    description,
    basis: p.basis,
    weakBasisOnly: p.weak,
    scope: p.scope,
    identity,
    credits: p.credits.map((c) => ({ form: c.form, document: c.document })),
  };
});

// FSF split: the announcement post as its own document, and its three credits.
const fsfDoc = {
  id: FSF_POST,
  title: 'Introducing the Frontier Safety Framework',
  subtype: 'Blog post',
  publisherId: 'google-deepmind',
  publishedAt: '2024-05-17',
  language: 'en',
  source: 'source-fsf-announcement',
  change:
    'Move source-fsf-announcement from fsf-2024’s sourceIds to this document (set its documentId). The evidence item on deepmind-fsf-2024 (“Today, we are introducing our Frontier Safety Framework”) stays where it is: it is the post’s statement that the framework was introduced, and the source keeps its row.',
  relation:
    'A `discusses` or `announces` record from the post to fsf-2024 is not proposed: the dataset’s `published` record already rests on the post’s passage.',
};
const dragan = { id: 'anca-dragan', form: 'Anca Dragan' };
claims.push({
  id: `hp-au-anca-dragan-${FSF_POST}`,
  group: 'fsf',
  subject: dragan.id,
  predicate: 'authored',
  object: { kind: 'entity', entityId: FSF_POST },
  statement:
    '“Introducing the Frontier Safety Framework” (17 May 2024) credits Anca Dragan as one of its 3 authors.',
  time: {
    kind: 'event',
    date: '2024-05-17',
    basis: 'publication',
    note: 'The post’s date as printed.',
  },
  derivation: 'explicit',
  resolution: 'supported',
  qualification:
    'Credited authorship of the post as printed in its byline. Anca Dragan is the stored person (identified by her homepage); the post is a Google DeepMind post, which ties the byline to her stated role there.',
  evidence: [
    {
      source: 'by-fsf-2024',
      datasetSource: 'source-fsf-announcement',
      locator: 'Byline',
      passage: 'Anca Dragan, Helen King and Allan Dafoe',
      passageType: 'quote',
      sourceRole: 'primary',
      support: 'supports',
    },
  ],
});

// roles
for (const c of roles.claims)
  claims.push({
    ...c,
    group:
      c.id.includes('miri') || c.id.includes('stanford')
        ? 'writer-roles'
        : 'chinese-heads',
    derivation: 'explicit',
    resolution: 'supported',
    evidence: c.evidence.map((e) => ({ passageType: 'quote', ...e })),
  });
const rolePersons = roles.persons.map((p) => ({
  ...p,
  existing: false,
  group: 'chinese-heads',
}));

// ---------------------------------------------------------------- verification
const checks = [];
const check = (where, key, passage) => {
  const text = cachedText(key);
  const frags = String(passage)
    .split(/\s*…\s*/)
    .filter(Boolean);
  const ok = text != null && frags.every((f) => quoteFound(f, text) === true);
  checks.push({
    where,
    source: key,
    passage,
    ok,
    problem: text == null ? 'source not in cache' : ok ? null : 'not found',
  });
};
for (const p of personRecords)
  for (const i of p.identity)
    check(`identity ${p.id} ${i.document}`, i.source, i.passage);
for (const p of rolePersons)
  for (const i of p.identity) check(`identity ${p.id}`, i.source, i.passage);
for (const c of claims)
  for (const e of c.evidence) check(`claim ${c.id}`, e.source, e.passage);
for (const it of pages.items)
  if (it.heading) check(`page heading ${it.source}`, it.source, it.heading);
// quotation budget per source: distinct passages, counted once, plus the dataset's own quotations of the same source
const qwords = (s) =>
  s.replace(/…/g, ' ').trim().split(/\s+/).filter(Boolean).length;
const budget = [];
const bySource = new Map();
for (const c of checks) {
  if (!bySource.has(c.source)) bySource.set(c.source, new Set());
  for (const f of String(c.passage).split(/\s*…\s*/))
    bySource.get(c.source).add(f.trim());
}
for (const [key, set] of bySource) {
  const src = sources.get(key);
  const ds = src?.datasetSource;
  const existing = ds
    ? V.filter((v) => v.sourceId === ds && v.passageType === 'quote').map(
        (v) => v.passage,
      )
    : [];
  const ours = [...set].filter((p) => !existing.includes(p));
  const w =
    ours.reduce((a, p) => a + qwords(p), 0) +
    [...new Set(existing)].reduce((a, p) => a + qwords(p), 0);
  const docWords =
    (ds && sById.get(ds)?.documentWords?.count) || src?.words?.count || 0;
  const limit =
    docWords >= 2000
      ? Math.min(800, Math.max(400, Math.round(docWords * 0.05)))
      : Math.max(25, Math.round(docWords * 0.1));
  const over = w > limit;
  const longest = Math.max(0, ...ours.map(qwords));
  budget.push({
    source: key,
    datasetSource: ds ?? null,
    documentWords: docWords,
    quotedWords: w,
    datasetQuotedWords: [...new Set(existing)].reduce(
      (a, p) => a + qwords(p),
      0,
    ),
    limit,
    longestPassage: longest,
    ok: !over && longest <= 50,
  });
}
const problems = [
  ...checks.filter((c) => !c.ok),
  ...budget.filter((b) => !b.ok),
];
writeFileSync(
  'research/held-persons/verification.json',
  JSON.stringify(
    {
      checkedAt: PREPARED,
      method:
        'tools.mjs quoteFound against the cached retrieval of each source (NFKC, quotes, dashes, hyphenation and whitespace normalised; “…” separates fragments that must occur in order); quotation budget per source under the editorial policy’s short-quotation rule, counting distinct passages once and adding the dataset’s existing quotations of the same source.',
      passages: checks.length,
      problems: problems.length,
      checks,
      budget,
    },
    null,
    2,
  ) + '\n',
);

// ---------------------------------------------------------------- pack
const tally = (xs, f) =>
  xs.reduce((a, x) => ((a[f(x)] = (a[f(x)] ?? 0) + 1), a), {});
const pack = {
  title:
    'Held persons: identifying sources for key-paper and people-collection names (backlog D12, D13)',
  status: 'candidate pack; nothing admitted',
  prepared: PREPARED,
  preparedBy: 'Claude (Opus 5.5)',
  checkedBy:
    'GPT-6 (Codex), blind on the sealed brief, 27 November 2026 (150 items: 94 agree, 34 partly, 22 disagree); adjudicated by Claude (Opus 5.5) on 27 November 2026, outcomes applied here: review/held-persons-adjudication-2026-11-27.md. The sealed verdicts file is unchanged.',
  base: inv.base,
  rule: scope.rule,
  cutoff: scope.cutoff,
  counts: {
    personsProposed: personRecords.length,
    personsProposedOnWeakBasisOnly: personRecords.filter((p) => p.weakBasisOnly)
      .length,
    executivesProposed: rolePersons.length,
    authoredClaims: claims.filter((c) => c.predicate === 'authored').length,
    roleClaims: claims.filter((c) => c.predicate !== 'authored').length,
    heldGroups: held.length,
    heldCredits: held.reduce((a, h) => a + h.credits.length, 0),
    admittedReviewed: admitted.length,
    admittedAllTied: admitted.filter((a) => a.allTied).length,
    sources: sources.size,
    passagesChecked: checks.length,
    verificationProblems: problems.length,
    byBasis: tally(
      personRecords.flatMap((p) => p.basis),
      (b) => b,
    ),
  },
  sources: [...sources.values()],
  documents: [fsfDoc],
  persons: [...personRecords, ...rolePersons],
  existingPersons: [
    ...roles.existingPersons,
    { id: 'anca-dragan', note: 'Gains the FSF post’s authorship record.' },
  ],
  claims,
  held,
  admitted,
  excluded: scope.excludedPenNamesAndListSenders,
  belowCutoff: scope.belowCutoff,
  chineseHeadsNotFound: roles.notFound,
};
writeFileSync(
  'research/held-persons/pack.json',
  JSON.stringify(pack, null, 2) + '\n',
);
console.log(JSON.stringify(pack.counts, null, 1));
if (problems.length)
  console.log('PROBLEMS', JSON.stringify(problems.slice(0, 15), null, 1));
