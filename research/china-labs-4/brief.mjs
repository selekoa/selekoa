// Builds the blind cross-family brief as separate files opened in order, and the pack's
// answers in a separate verdicts file. Usage: node research/china-labs-4/brief.mjs 2026-11-18
// The brief never prints the pack's answer to a Part A question; Part B shows the record.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, '..', '..');
const date = process.argv[2] ?? '2026-11-18';
const pack = JSON.parse(readFileSync(join(DIR, 'pack.json'), 'utf8'));
const data = new Map(
  JSON.parse(readFileSync(join(ROOT, 'data', 'claims.json'), 'utf8')).map(
    (c) => [c.id, c],
  ),
);
const srcs = new Map(pack.sources.map((s) => [s.id, s]));
const OUT = join(DIR, `cross-family-brief-${date}`);
mkdirSync(OUT, { recursive: true });

// Reproducible sample of deep-synthesis batches (seed 20261118; see README) plus batch 19 (targeted).
const SAMPLE_BATCHES = [3, 7, 8, 12, 14, 17, 19];
const pad = (n) => String(n).padStart(2, '0');
const link = (s) =>
  s.canonicalUrl ? `${s.url} (capture of ${s.canonicalUrl})` : s.url;
const srcLine = (id) => {
  const s = srcs.get(id);
  return `${s.originalTitle ?? s.title} — ${link(s)}`;
};
const claim = (id) => pack.claims.find((c) => c.id === id);

const items = [];
let n = 0;
const add = (part, file, id, question, sources, verdict) => {
  n += 1;
  items.push({
    key: `X${String(n).padStart(3, '0')}`,
    part,
    file,
    id,
    question,
    sources,
    verdict,
  });
};
const expect = (c) => ({
  statement: c.statement,
  object: c.object.kind === 'entity' ? c.object.entityId : c.object.value,
  time: c.time,
  attributes: c.attributes ?? null,
  passages: c.evidence.map((e) => ({
    id: e.id,
    source: e.sourceId,
    locator: e.locator,
    type: e.passageType,
    text: e.passage,
    anchor: e.anchor ?? null,
  })),
});

// A1: sampled deep-synthesis batches, blind.
for (const b of SAMPLE_BATCHES) {
  const pub = claim(`c4-ds-batch${pad(b)}-published`);
  const cnt = claim(`c4-ds-batch${pad(b)}-count`);
  add(
    'A',
    1,
    pub.id,
    `Open the CAC announcement page of the ${b === 19 ? 'nineteenth' : `batch ${b}`} deep-synthesis algorithm filings. What date and time does the page print, which batch does its body say it publishes, and what is the attachment's title?`,
    [pub.evidence[0].sourceId],
    expect(pub),
  );
  add(
    'A',
    1,
    cnt.id,
    `Open the attached list of the same batch (${srcs.get(cnt.evidence[0].sourceId).originalTitle}). How many table rows does it have (one per filing number 网信算备…号), and how many have the role 服务提供者 and how many 服务技术支持者? Say how you counted.${b === 19 ? ' This list is a PDF whose cells break across lines; count with care.' : ''}`,
    [cnt.evidence[0].sourceId],
    expect(cnt),
  );
}
// A2: every developer entry in the deep-synthesis lists, blind.
const BRAND = {
  baidu: '文心',
  iflytek: '星火',
  sensetime: '商量 or 日日新',
  tencent: '混元',
};
for (const c of pack.claims.filter((x) =>
  /^c4-ds-batch\d+-entry-/.test(x.id),
)) {
  const s = srcs.get(c.evidence[0].sourceId);
  const nm = c.attributes.legalEntityName;
  const b = Number(/batch(\d+)/.exec(c.id)[1]);
  const model = /-model$/.test(c.id);
  add(
    'A',
    2,
    c.id,
    `In ${s.originalTitle} (batch ${b}), find the ${model ? 'earliest row naming ' + nm + ' whose algorithm name contains ' + BRAND[/entry-([a-z]+)-model/.exec(c.id)[1]] : 'earliest row naming ' + nm}. Give its position (the printed number, or the count from the first data row if rows carry none), algorithm name, role, product column and filing number.${b > 1 ? ` Then check the lists of batches 1 to ${b - 1} (00-start.md lists them): does any earlier row name ${nm}${model ? ' with such an algorithm' : ''}?` : ''}`,
    [s.id],
    expect(c),
  );
}
// A3: legal names and funding, blind.
const A3Q = {
  'c4-legal-moonshot-name-2024':
    "Which company does Kimi's user privacy agreement name as the party processing users' information, with what legal form, and what update date does the page print?",
  'c4-legal-moonshot-name-2026':
    "Which company does Kimi's algorithm and model filing disclosure name as operating Kimi, and with what legal form? What update date does it print? Does the paid-service agreement name the same company? Does any page read say the company changed its legal form?",
  'c4-legal-cac-genai-2024-04-entry-moonshot':
    "In the April 2024 CAC list of filed generative AI services, which row names the model Moonshot? Give the filing entity and filing number. Does Kimi's filing disclosure give the same number?",
  'c4-legal-cac-genai-2024-04-entry-douyin':
    'In the April 2024 CAC list, which row lists 云雀大模型? Give the filing entity and the filing number (the numbers sit in a separate column of the text layer; say how you aligned them).',
  'c4-legal-ds-batch02-entry-douyin':
    'In the batch 2 deep-synthesis list, which row lists 豆包大模型算法? Give its role, entity, filing number and whether 豆包 (网站) is among the products.',
  'c4-legal-chuntian-doubao-terms':
    "Which company does Doubao's user agreement (doubao.com/legal/terms) name as providing the Doubao software and services, and what update and effective dates does it print? Does it name ByteDance?",
  'c4-legal-chuntian-seed-privacy':
    'Whose privacy policy is the one on seed.bytedance.com/zh/privacy-policy, what collective name does it give, for which website, and from what date is it effective? Does it state any ownership relation?',
  'c4-legal-cac-genai-2026-08-entry-chuntian':
    'In the August 2026 CAC list, which row lists 豆包手机助手, and which filing entity does it name? Can its filing number be aligned with confidence?',
  'c4-legal-cac-genai-2024-04-entry-damo':
    'In the April 2024 CAC list, which row lists 通义千问大模型? Give the filing entity and filing number.',
  'c4-legal-damo-qwen-statement':
    'What does the Qwen algorithm and model filing statement (terms.alicdn.com) give as filing entity and number for 通义千问大模型, live and in the capture of 19 July 2025? Does the statement name its publisher? Who holds the app registration it lists?',
  'c4-legal-ds-batch01-entry-damo':
    'In the batch 1 deep-synthesis list, which row has the filing number 网信算备330110507206401230035号? Give algorithm, role and entity. Does the Qwen filing statement give the same algorithm and number?',
  'c4-fund-stepfun-b-2024':
    "What does Jiemian's report state about StepFun's round: round name, amount wording, stage, date of the report, investors named and their roles, and whether StepFun itself announced it?",
  'c4-fund-01ai-alibaba-cloud-2023':
    "What does 36Kr's report of November 2023 state about 01.AI's round: who led it, the amount, the stage, the basis of the information, and the date?",
  'c4-fund-01ai-2024-08':
    "What does 36Kr's report of August 2024 state about 01.AI's round: amount wording, participants, the basis of the information, and 01.AI's response?",
  'c4-fund-01ai-hangzhou-2026':
    'What does the 智东西 report of 30 October 2026 state about the Hangzhou investment: who invests, how much, the date of the agreement, whether it is announced or completed, and whose announcement it reports?',
};
for (const [id, q] of Object.entries(A3Q)) {
  const c = claim(id);
  add(
    'A',
    3,
    id,
    q,
    [...new Set(c.evidence.map((e) => e.sourceId))],
    expect(c),
  );
}
// A4: Chinese quotations from captures, blind.
const A4Q = {
  'c4-quotations-baai-ethics-centre':
    "In BAAI's release post (capture of 23 August 2019), what does the first paragraph say about a research centre? Give the centre's Chinese name, what happened to it and on what day, and who is named as its director.",
  'c4-quotations-yi-commercial-published':
    'In the Yi commercial agreement capture of 5 December 2023, what version and release date does the Chinese text print, and which company is the party to it?',
  'c4-quotations-yi-commercial-two-year-notice':
    'In the same capture, Attachment 1 item (5) 许可有效期: from when is the commercial licence valid, for how long, and on what conditions? (Do not copy the e-mail address.) How does the web form at the top of the page describe obtaining the licence?',
  'c4-quotations-yi-commercial-no-military':
    'In the same capture, what does section 3.7 of the Chinese text say? How does the English text render its verb?',
  'c4-quotations-yi-commercial-china-data':
    'In the same capture, what does section 3.6 of the Chinese text say?',
  'c4-quotations-yi-commercial-no-competing':
    'In the same capture, what does section 3.3 of the Chinese text say?',
};
for (const [id, q] of Object.entries(A4Q)) {
  const c = claim(id);
  add(
    'A',
    4,
    id,
    q,
    [...new Set(c.evidence.map((e) => e.sourceId))],
    expect(c),
  );
}
for (const e of pack.evidenceAdditions) {
  const dc = data.get(e.claimId);
  add(
    'A',
    4,
    e.id,
    `For the dataset record ${e.claimId} ("${dc.statement}"): at ${e.locator} of ${srcs.get(e.sourceId).originalTitle} (${link(srcs.get(e.sourceId))}), transcribe the Chinese wording that bears on this record (at most 50 characters; no e-mail addresses), give your own English rendering, and say whether it supports the record, adds context, or differs from the English wording the record quotes, and how.`,
    [e.sourceId],
    {
      claimId: e.claimId,
      replaces: e.replaces ?? null,
      support: e.support,
      type: e.passageType,
      text: e.passage,
      anchor: e.anchor ?? null,
      translation: e.translation?.text,
      note: e.note ?? null,
    },
  );
}
// A5: commitments and provincial announcements, blind.
const A5Q = {
  'c4-cm-framework-published':
    "On what day and at which event was the China AI Security and Safety Commitments Framework released, by whom (as CAICT tells it), and who does the framework's own preamble say launched it? What does CAICT's industry report of January 2026 say about the release?",
  'c4-cm-framework-builds-on-aiia':
    "What does CAICT's announcement say about the framework's relation to AIIA's AI Safety Commitments of December 2024? Does it say the framework replaces them?",
  'c4-cm-framework-frontier-research':
    'What does Commitment VI (承诺六) of the framework say?',
  'c4-cm-framework-international-cooperation':
    'What does Commitment VII (承诺七) of the framework say?',
  'c4-cm-aiia-signatories-22':
    "How many companies have signed AIIA's AI Safety Commitments according to CAICT's AI security governance report of January 2026, and according to the 人民网 report of 18 July 2025? Does either name the signatories beyond the first seventeen? Try the disclosure website the report cites (and its archive captures): what does it show?",
  'c4-prov-bj-registrations-2025-03-published':
    'What is the WeChat post of 网信北京 at https://mp.weixin.qq.com/s/i5yoxXyN2JUFJ4oT7Eajog: its title, its date (with year), and which office it names as source?',
  'c4-prov-bj-registrations-2025-03-count':
    'In the same post, how many generative AI services had completed registration in Beijing as of the date given, and how many were added? Is the list itself in text or images?',
  'c4-prov-bj-filings-2026-10-count':
    'What does the Beijing government portal page of 29 October 2026 state about filed generative AI services in Beijing (date, added, cumulative), and what source does the page name?',
};
for (const [id, q] of Object.entries(A5Q)) {
  const c = claim(id);
  add(
    'A',
    5,
    id,
    q,
    [...new Set(c.evidence.map((e) => e.sourceId))],
    expect(c),
  );
}
// B: the remaining records, shown with the pack's statement and passages, for a direct check.
const inA = new Set(items.map((i) => i.id));
for (const c of pack.claims.filter((x) => !inA.has(x.id))) {
  add(
    'B',
    6,
    c.id,
    `Record: ${c.statement}\n  Passages: ${c.evidence.map((e) => (e.passageType === 'quote' ? `“${e.passage}”` : `paraphrase “${e.passage}” (anchor “${e.anchor}”)`) + ` [${e.locator}]`).join('; ')}\n  Check the passages against the source and say whether they support the record as stated (date, count, role split, title).`,
    [...new Set(c.evidence.map((e) => e.sourceId))],
    expect(c),
  );
}

const FILES = {
  1: [
    '01-part-a-batches.md',
    'Part A, file 1 of 5: deep-synthesis batches (blind)',
  ],
  2: [
    '02-part-a-entries.md',
    'Part A, file 2 of 5: developer rows in the deep-synthesis lists (blind)',
  ],
  3: [
    '03-part-a-names-and-funding.md',
    'Part A, file 3 of 5: legal names and funding (blind)',
  ],
  4: [
    '04-part-a-quotations.md',
    'Part A, file 4 of 5: Chinese wording in archive captures (blind)',
  ],
  5: [
    '05-part-a-commitments-and-beijing.md',
    'Part A, file 5 of 5: commitments and Beijing announcements (blind)',
  ],
  6: [
    '06-part-b-direct.md',
    "Part B: the remaining records, shown with the pack's wording (direct)",
  ],
};
const answerForm = (i) =>
  `- **${i.key}** Answer: … · Retrieval: (URL opened, HTTP status, capture used) · Verdict once compared (filled in the comparison step only): …`;
for (const [f, [file, title]] of Object.entries(FILES)) {
  const its = items.filter((i) => i.file === Number(f));
  const next = FILES[Number(f) + 1]?.[0];
  const body = [
    `# ${title}`,
    '',
    `Brief of ${date} for the blind cross-family check of a candidate research pack; see [00-start.md](00-start.md) for the rules. ${its.length} items.`,
    '',
    Number(f) <= 5
      ? `Answer each item from the source alone, in your report file under the heading "${title}". Then **commit your answers** before you open ${next ? `[${next}](${next})` : 'the next file'}. Do not revise them after you have opened a later file; add later thoughts in the comparison step.`
      : "Part B shows the pack's own wording. Check each record against its source and record agree, partly or disagree with a reason. Commit, then go to the comparison step in 00-start.md.",
    '',
  ];
  for (const i of its) {
    body.push(
      `## ${i.key}`,
      '',
      i.question,
      '',
      'Sources:',
      ...i.sources.map((s) => `- ${srcLine(s)}`),
      '',
    );
  }
  body.push('## Answer form', '', ...its.map(answerForm), '');
  writeFileSync(join(OUT, file), body.join('\n'));
}
// Source index for the earlier-row checks.
const lists = pack.sources.filter((s) =>
  /c4-src-cac-ds-(list|batch)/.test(s.id),
);
const start = readFileSync(join(DIR, 'brief-start.md'), 'utf8')
  .replaceAll('{{DATE}}', date)
  .replace('{{COUNT}}', String(items.length))
  .replace('{{COUNT_A}}', String(items.filter((i) => i.part === 'A').length))
  .replace('{{COUNT_B}}', String(items.filter((i) => i.part === 'B').length))
  .replace(
    '{{LISTS}}',
    lists.map((s) => `- ${s.originalTitle}: ${s.url}`).join('\n'),
  );
writeFileSync(join(OUT, '00-start.md'), start);
writeFileSync(
  join(DIR, `cross-family-verdicts-${date}.json`),
  JSON.stringify(
    {
      note: "The pack's answers to the brief. For the checker: open only after every answer of Parts A and B is committed.",
      date,
      items: items.map((i) => ({
        key: i.key,
        part: i.part,
        file: FILES[i.file][0],
        record: i.id,
        pack: i.verdict,
      })),
    },
    null,
    1,
  ) + '\n',
);
console.log(
  `${items.length} items: A ${items.filter((i) => i.part === 'A').length}, B ${items.filter((i) => i.part === 'B').length}`,
);
for (const f of Object.keys(FILES))
  console.log(FILES[f][0], items.filter((i) => i.file === Number(f)).length);
