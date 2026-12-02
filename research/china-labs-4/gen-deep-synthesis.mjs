// Builds drafts/deep-synthesis.json from the cached CAC deep-synthesis batch pages and lists.
// Usage: node research/china-labs-4/gen-deep-synthesis.mjs
// The rule it applies is stated in scope.md ("Deep-synthesis batches"); the counts it leaves
// out are written into the draft's `searched` note and `omitted` table.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const ROOT = join(DIR, '..', '..');
const CACHE = join(ROOT, '.local', 'china-labs-4', 'doc');
const txt = (k) => readFileSync(join(CACHE, `${k}.txt`), 'utf8');
const meta = (k) => JSON.parse(readFileSync(join(CACHE, `${k}.json`), 'utf8'));
const pad = (n) => String(n).padStart(2, '0');
const CN = [
  '',
  '一',
  '二',
  '三',
  '四',
  '五',
  '六',
  '七',
  '八',
  '九',
  '十',
  '十一',
  '十二',
  '十三',
  '十四',
  '十五',
  '十六',
  '十七',
  '十八',
  '十九',
];
const ORD = [
  '',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
];
const MONTHS = [
  '',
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
const words = (s) =>
  s
    .replace(/[㐀-䶿一-鿿]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length +
  (s.match(/[㐀-䶿一-鿿]/g) ?? []).length;
const tr = (text) => ({
  text,
  method: 'machine',
  humanVerified: false,
  by: 'Selekoa',
});

// Batches already recorded in the dataset (third collection): publication and count exist.
const EXISTING_DOC = {
  1: 'cn-cac-deep-synthesis-list-2023-06',
  18: 'cn-cac-deep-synthesis-list-2026-07',
};

// Covered developers: the dataset record and the exact name a list prints (a dataset alias or
// the record's own name). Brand: the model family named in the dataset's records, used for the
// second entry of the rule.
const COVERED = [
  {
    id: 'zhipu',
    names: ['北京智谱华章科技有限公司'],
    brand: /智谱|ChatGLM/,
    label: 'Zhipu AI',
  },
  {
    id: 'minimax',
    names: ['上海稀宇科技有限公司'],
    brand: null,
    label: 'MiniMax',
  },
  {
    id: 'moonshot-ai',
    names: ['北京月之暗面科技有限公司'],
    brand: /Moonshot|月之暗面|Kimi/,
    label: 'Moonshot AI',
  },
  {
    id: 'baidu',
    names: ['北京百度网讯科技有限公司'],
    brand: /文心/,
    label: 'Baidu',
  },
  {
    id: 'stepfun',
    names: ['上海阶跃星辰智能科技有限公司', '上海阶跃星辰智能科技股份有限公司'],
    brand: /Step|阶跃/,
    label: 'StepFun',
  },
  {
    id: 'zero-one-ai',
    names: ['北京零一万物科技有限公司', '北京零一万物信息技术有限公司'],
    brand: /零一万物/,
    label: '01.AI',
  },
  {
    id: 'deepseek',
    names: ['北京深度求索人工智能基础技术研究有限公司'],
    brand: /DeepSeek|深度求索/,
    label: 'DeepSeek',
  },
  {
    id: 'iflytek',
    names: ['科大讯飞股份有限公司'],
    brand: /星火/,
    label: 'iFlytek',
  },
  {
    id: 'shanghai-sensetime',
    names: ['上海商汤智能科技有限公司'],
    brand: /商量|日日新/,
    label: 'Shanghai SenseTime',
  },
  {
    id: 'shenzhen-tencent-computer-systems',
    names: ['深圳市腾讯计算机系统有限公司'],
    brand: /混元/,
    label: 'Shenzhen Tencent Computer Systems',
  },
  {
    id: 'baai',
    names: ['北京智源人工智能研究院'],
    brand: /Emu|智源/,
    label: 'BAAI',
  },
  {
    id: 'shanghai-ai-lab',
    names: ['上海人工智能实验室', '上海人工智能创新中心'],
    brand: null,
    label: 'Shanghai AI Laboratory',
  },
];
// Names searched but not mapped to a dataset record (the legal-names group decides them).
const UNMAPPED = [
  {
    key: 'bytedance',
    names: [
      '北京抖音信息服务有限公司',
      '北京字节跳动科技有限公司',
      '北京火山引擎科技有限公司',
      '北京春田知韵科技有限公司',
    ],
  },
  {
    key: 'alibaba',
    names: [
      '阿里巴巴达摩院（杭州）科技有限公司',
      '通义云启（杭州）信息技术有限公司',
      '阿里云计算有限公司',
      '阿里巴巴（中国）有限公司',
      '杭州阿里巴巴人工智能科技有限公司',
    ],
  },
  {
    key: 'deepseek-hangzhou',
    names: ['杭州深度求索人工智能基础技术研究有限公司'],
  },
];

function rows(n) {
  const lines = txt(`ds-list${pad(n)}`).split('\n');
  const h = lines.findIndex((l) => l.startsWith('序号'));
  const body = lines
    .slice(h + 1)
    .filter((l) => /服务提供者|服务技术支持者/.test(l));
  const numbered = body.every((l) => /^\d+ /.test(l));
  return {
    numbered,
    rows: body.map((l, i) => ({
      no: numbered ? Number(l.split(' ')[0]) : i + 1,
      text: l,
    })),
  };
}
// Batch 19 is a PDF whose plain text layer breaks table cells across lines. It is counted from
// the layout text layer (pdftotext -layout): one filing number (网信算备…) per row, and the role
// cells (服务提供者; 服务技术支持者, often broken as 服务技术支持 / 者).
function batch19Count() {
  const out = join(ROOT, '.local', 'china-labs-4', 'ds-list19-layout.txt');
  execFileSync('pdftotext', [
    '-layout',
    '-enc',
    'UTF-8',
    join(CACHE, 'ds-list19.pdf'),
    out,
  ]);
  const t = readFileSync(out, 'utf8');
  const sq = t.replace(/\s+/g, '');
  return {
    provider: (sq.match(/服务提供者/g) ?? []).length,
    supporter: (t.match(/服务技术支持/g) ?? []).length,
    filingNumbers: (t.match(/网信算备/g) ?? []).length,
    lastRow: Math.max(
      ...[...t.matchAll(/^\s*(\d{1,4}) \S/gm)]
        .map((m) => Number(m[1]))
        .filter((x) => x < 2000),
    ),
  };
}

function page(n) {
  const t = txt(`ds-batch${pad(n)}`);
  const date = /(\d{4})年(\d{2})月(\d{2})日 (\d{2}:\d{2})/.exec(t);
  const att =
    /附件：(境内深度合成服务算法备案清单（(\d{4}) ?年 ?(\d{1,2}) ?月）)/.exec(
      t,
    );
  const source = /来源：\s*(\S+)/.exec(t)?.[1];
  const pub = /现公开发布[^，]*/.exec(t)[0];
  return {
    date: `${date[1]}-${date[2]}-${date[3]}`,
    time: date[4],
    title: att[1].replace(/ /g, ''),
    ym: `${att[2]}-${pad(att[3])}`,
    year: att[2],
    month: Number(att[3]),
    source,
    pub,
  };
}

const out = {
  group: 'deep-synthesis',
  searched: '',
  existingUsed: [],
  entities: [],
  sources: [],
  claims: [],
  omitted: [],
};
const ents = new Map([
  [
    'cyberspace-administration-of-china',
    { id: 'cyberspace-administration-of-china', existing: true },
  ],
]);
const counts = [];
const allHits = [];

for (let n = 1; n <= 19; n++) {
  const p = page(n);
  const bm = meta(`ds-batch${pad(n)}`);
  const lm = meta(`ds-list${pad(n)}`);
  const docId = EXISTING_DOC[n] ?? `cn-cac-deep-synthesis-list-${p.ym}`;
  const isPdf = n === 19;
  const pageSrc = `c4-src-cac-ds-batch${pad(n)}`;
  const listSrc = `c4-src-cac-ds-list${pad(n)}`;
  const ordinal = n === 1 ? 'first' : ORD[n];
  const cnTitle =
    n === 1
      ? '国家互联网信息办公室关于发布深度合成服务算法备案信息的公告'
      : `国家互联网信息办公室关于发布第${CN[n]}批深度合成服务算法备案信息的公告`;
  out.sources.push({
    id: pageSrc,
    cacheKey: `ds-batch${pad(n)}`,
    title:
      n === 1
        ? 'Announcement of the Cyberspace Administration of China publishing information on filed deep-synthesis service algorithms'
        : `Announcement of the Cyberspace Administration of China publishing the ${ordinal} batch of information on filed deep-synthesis service algorithms`,
    originalTitle: cnTitle,
    authors: ['国家互联网信息办公室'],
    publisher:
      '中央网络安全和信息化委员会办公室 / 国家互联网信息办公室 (cac.gov.cn)',
    publicationDate: p.date,
    kind: 'announcement',
    url: bm.requestedUrl,
    route: 'direct',
    language: 'zh-Hans',
    sourceClass: 'primary',
    ...(n === 1
      ? { datasetSourceId: 'c3-src-cac-deep-synthesis-batch01' }
      : n === 18
        ? { datasetSourceId: 'c3-src-cac-deep-synthesis-batch18' }
        : {}),
    version: {
      kind: 'mutable-page',
      note: `CAC page dated ${p.date} ${p.time} (来源: ${p.source}), read as it stood on ${bm.retrievedAt.slice(0, 10)}.`,
    },
  });
  out.sources.push({
    id: listSrc,
    cacheKey: `ds-list${pad(n)}`,
    title: `List of filed domestic deep-synthesis service algorithms (${MONTHS[p.month]} ${p.year})`,
    originalTitle: p.title,
    authors: ['国家互联网信息办公室'],
    publisher:
      '国家互联网信息办公室 (cac.gov.cn, attachment to the announcement page)',
    publicationDate: p.ym,
    kind: 'report',
    url: lm.requestedUrl,
    route: 'direct',
    language: 'zh-Hans',
    sourceClass: 'primary',
    ...(n === 1
      ? { datasetSourceId: 'c3-src-cac-deep-synthesis-list-01' }
      : n === 18
        ? { datasetSourceId: 'c3-src-cac-deep-synthesis-list-18' }
        : {}),
    documentWords: {
      count: isPdf ? 16000 : null,
      basis: isPdf
        ? 'Approximate: the PDF text layer as extracted (about 74,000 tokens with each CJK character counted as one word); taken conservatively as 16,000, the limit is then 800.'
        : 'Approximate: words in text lines of ten or more words of the .docx text layer (each table row is one line), each CJK character counted as one word.',
    },
    version: {
      kind: 'pdf',
      id: `${p.title}.${isPdf ? 'pdf' : 'docx'} (served by downloadfile.jsp; SHA-256 ${lm.sha256})`,
      note: isPdf
        ? `A PDF attachment, retrieved ${lm.retrievedAt.slice(0, 10)} through the downloadfile.jsp link on the announcement page. Its text layer breaks table cells across lines, so rows were counted from the role cells and no row is quoted.`
        : `A Word (.docx) attachment, retrieved ${lm.retrievedAt.slice(0, 10)} through the downloadfile.jsp link on the announcement page; its text layer was made with research/china-labs-4/docx2txt.py, one line per table row. version.kind 'pdf' is the tool's label for a fixed file.`,
    },
  });
  if (!isPdf) delete out.sources.at(-1).documentWords.count;
  if (isPdf) out.sources.at(-1).documentWords.count = 16000;

  let total;
  let provider;
  let supporter;
  let numbered = false;
  let list = [];
  if (isPdf) {
    const c = batch19Count();
    provider = c.provider;
    supporter = c.supporter;
    total = provider + supporter;
    if (total !== c.filingNumbers || total !== c.lastRow)
      throw new Error(
        `batch 19 counts disagree: roles ${total}, filing numbers ${c.filingNumbers}, last row ${c.lastRow}`,
      );
  } else {
    const r = rows(n);
    list = r.rows;
    numbered = r.numbered;
    total = list.length;
    provider = list.filter(
      (x) => /服务提供者/.test(x.text) && !/服务技术支持者/.test(x.text),
    ).length;
    supporter = list.filter((x) => /服务技术支持者/.test(x.text)).length;
  }
  counts.push({
    batch: n,
    date: p.date,
    list: p.title,
    rows: total,
    provider,
    supporter,
    numbered: isPdf ? 'pdf' : numbered,
  });

  if (!EXISTING_DOC[n]) {
    ents.set(docId, {
      id: docId,
      type: 'document',
      documentKind: 'listing',
      name: `${p.title} — CAC list of filed deep-synthesis service algorithms, ${MONTHS[p.month]} ${p.year}`,
      subtype: 'Regulator listing',
      aliases: [p.title],
      description: `${isPdf ? 'PDF' : 'Word'} attachment to the CAC announcement of ${p.date} (the ${ordinal} batch) listing deep-synthesis service algorithms filed under the Provisions on the Administration of Deep Synthesis of Internet Information Services, by algorithm name, role (service provider or technical supporter), entity, product, use and filing number.`,
      sourceIds: [listSrc, pageSrc],
    });
    out.claims.push({
      id: `c4-ds-batch${pad(n)}-published`,
      subject: 'cyberspace-administration-of-china',
      predicate: 'published',
      object: { kind: 'entity', entityId: docId },
      topic: 'governance',
      statement: `On ${Number(p.date.slice(8))} ${MONTHS[Number(p.date.slice(5, 7))]} ${p.date.slice(0, 4)} the CAC published the ${ordinal} batch of filed domestic deep-synthesis service algorithms, with the attached list ${p.title}.`,
      time: {
        kind: 'event',
        date: p.date,
        basis: 'publication',
        note: `Date shown on the CAC announcement page (${p.time}); the attachment carries the month in its title.`,
      },
      derivation: 'explicit',
      resolution: 'supported',
      qualification:
        'An algorithm filing (算法备案) records that a provider or technical supporter completed the filing procedure under the Provisions on the Administration of Deep Synthesis of Internet Information Services; it is not an approval or assessment of the algorithm. The announcement directs queries to the algorithm filing system and invites objections; neither is recorded.',
      evidence: [
        {
          id: `c4-ev-ds-batch${pad(n)}-published`,
          sourceId: pageSrc,
          sourceRole: 'primary',
          support: 'supports',
          locator: 'Body, first paragraph',
          passageType: 'quote',
          passage: p.pub,
          translation: tr(
            `information on the ${ordinal} batch of filed domestic deep-synthesis service algorithms is hereby published`,
          ),
        },
        {
          id: `c4-ev-ds-batch${pad(n)}-attachment`,
          sourceId: listSrc,
          sourceRole: 'primary',
          support: 'supports',
          locator: 'Title of the attachment',
          passageType: 'quote',
          passage: p.title,
          translation: tr(
            `List of filed domestic deep-synthesis service algorithms (${MONTHS[p.month]} ${p.year})`,
          ),
        },
      ],
    });
    const roleNote = `${provider} with the role of service provider (服务提供者) and ${supporter} of technical supporter (服务技术支持者)`;
    out.claims.push({
      id: `c4-ds-batch${pad(n)}-count`,
      subject: docId,
      predicate: 'lists_participants',
      object: {
        kind: 'literal',
        value: `${total} filed deep-synthesis service algorithms`,
      },
      topic: 'governance',
      statement: `The CAC's ${ordinal}-batch list of ${p.date} of filed deep-synthesis service algorithms has ${total} rows, ${roleNote} (count made by the preparer; the list states no total).`,
      time: {
        kind: 'snapshot',
        date: p.ym,
        note: `Month in the attachment title; the announcement page is dated ${p.date}.`,
      },
      derivation: 'explicit',
      resolution: 'supported',
      qualification: isPdf
        ? `Count made by the preparer from the PDF's layout text layer (pdftotext -layout): ${total} role cells (服务提供者; 服务技术支持者, often broken across lines), ${total} filing numbers (网信算备…) and a last row numbered ${total} agree. An earlier count from the plain text layer gave 795, because broken role cells were missed; it was corrected before the pack was merged. The rows are the algorithms in this batch, not a cumulative total. An algorithm filing is not an approval or assessment of the algorithm. This batch was published after the pack was scoped (batches 2 to 17); it is recorded because it is the latest located.`
        : `Count made by the preparer from the table rows of the .docx attachment${numbered ? ', whose rows are numbered 1 to ' + total : ', whose rows carry no printed numbers (the numbering column is empty in the text layer); every row has a filing number (网信算备…号)'}. The rows are the algorithms in this batch, not a cumulative total. An algorithm filing is not an approval or assessment of the algorithm.`,
      evidence: [
        {
          id: `c4-ev-ds-batch${pad(n)}-count`,
          sourceId: listSrc,
          sourceRole: 'primary',
          support: 'supports',
          locator: isPdf ? 'Whole table (PDF), role column' : 'Whole table',
          passageType: 'paraphrase',
          passage: `The attached list is a table with the columns 序号, 算法名称, 角色, 主体名称, 应用产品, 主要用途, 备案编号${isPdf ? '' : ', 备注'}; it has ${total} rows (${roleNote}), counted by the preparer.`,
          anchor: isPdf
            ? p.title
                .replace('（', '（')
                .replace(/(\d{4})年(\d+)月/, '$1 年 $2 月')
            : '序号 算法名称 角色 主体名称 应用产品 主要用途 备案编号 备注',
          translation: tr(
            isPdf
              ? `List of filed domestic deep-synthesis service algorithms (${MONTHS[p.month]} ${p.year})`
              : 'No., algorithm name, role, entity name, application product, main use, filing number, remarks',
          ),
        },
      ],
      attributes: {
        listing: { count: total, countBasis: 'counted' },
        countNote: `filed (备案) deep-synthesis service algorithms in this batch (not cumulative), counted by the preparer: ${roleNote}`,
      },
    });
  } else {
    out.existingUsed.push(
      n === 1
        ? 'c3-governance-cac-deep-synthesis-list-2023-06-published'
        : 'c3-governance-cac-deep-synthesis-list-2026-07-published',
    );
    out.existingUsed.push(
      n === 1
        ? 'c3-governance-cac-deep-synthesis-list-2023-06-count'
        : 'c3-governance-cac-deep-synthesis-list-2026-07-count',
    );
    ents.set(docId, { id: docId, existing: true });
  }
  if (isPdf) continue;
  for (const x of list) {
    const sq = x.text.replace(/\s+/g, '');
    for (const c of COVERED)
      if (c.names.some((nm) => sq.includes(nm)))
        allHits.push({
          batch: n,
          p,
          docId,
          listSrc,
          numbered,
          x,
          c,
          nm: [...c.names]
            .sort((a, b) => b.length - a.length)
            .find((nm) => sq.includes(nm)),
        });
    for (const u of UNMAPPED) {
      const nm = u.names.find((m) => sq.includes(m));
      if (nm)
        out.omitted.push({
          batch: n,
          row: x.no,
          key: u.key,
          entity: nm,
          algorithm: x.text.split(/ 服务/)[0].replace(/^\d+ /, ''),
        });
    }
  }
}

// Rows whose remarks column (备注) records a later amendment (cross-family check of 2026-11-18,
// items X015, X019, X024, X026, X027, X029; adjudication of 2026-11-19). The lists are read as
// served, so the amended wording is what the row prints; the batch month does not date it.
// quote: the remark (shortened with … where long); en: its translation; summary: for the
// statement; dated: the month the remark gives, or null.
const AMEND = {
  'c4-ds-batch01-entry-zhipu': {
    quote: '2023年8月更新应用产品，新增写作蛙网站和小程序',
    en: 'In August 2023 the application products were updated, adding the 写作蛙 (Writing Frog) website and mini-program',
    summary:
      'an update of the products in August 2023 (adding the 写作蛙 website and mini-program)',
    dated: 'August 2023',
  },
  'c4-ds-batch01-entry-baidu': {
    quote: '2023年8月更新应用产品，新增文心一言APP和网站',
    en: 'In August 2023 the application products were updated, adding the 文心一言 (Wenxin Yiyan) app and website',
    summary:
      'an update of the products in August 2023 (adding the 文心一言 app and website)',
    dated: 'August 2023',
  },
  'c4-ds-batch05-entry-moonshot-ai': {
    quote:
      '2024年8月，变更内容：算法名称由月之暗面Moonshot-1语言模型算法变更为月之暗面Moonshot语言模型算法-1，新增关联产品',
    en: 'August 2024, change: the algorithm name was changed from 月之暗面Moonshot-1语言模型算法 to 月之暗面Moonshot语言模型算法-1, and associated products were added',
    summary:
      'a change in August 2024 of the algorithm name (from 月之暗面Moonshot-1语言模型算法) and the addition of the Kimi products',
    dated: 'August 2024',
  },
  'c4-ds-batch05-entry-stepfun': {
    quote:
      '变更内容：原主体名称“上海阶跃星辰智能科技有限公司”变更为“上海阶跃星辰智能科技股份有限公司”',
    en: 'Change: the original entity name 上海阶跃星辰智能科技有限公司 was changed to 上海阶跃星辰智能科技股份有限公司',
    summary:
      'an undated change of the entity name from 上海阶跃星辰智能科技有限公司 (a limited liability company) to the joint-stock name printed',
    dated: null,
  },
  'c4-ds-batch02-entry-tencent-model': {
    quote:
      '变更内容：原算法名称“腾讯混元助手大模型”变更为“腾讯混元大模型算法”，原算法输出模态由单模态变更为多模态',
    en: 'Change: the original algorithm name 腾讯混元助手大模型 was changed to 腾讯混元大模型算法, and the output modality from single-modal to multimodal',
    summary:
      'an undated change of the algorithm name (from 腾讯混元助手大模型), of its output modality (to multimodal) and of its stated main use',
    dated: null,
  },
  'c4-ds-batch14-entry-baai': {
    quote: '变更内容：产品变更',
    en: 'Change: product change',
    summary: 'an undated change of the products',
    dated: null,
  },
};

// The rule: per covered developer, its earliest row in batches 1–18; and, where that row does
// not name the developer's model family, the earliest row whose algorithm name does.
const chosen = [];
for (const c of COVERED) {
  const hits = allHits.filter((h) => h.c.id === c.id);
  if (!hits.length) continue;
  const first = hits[0];
  chosen.push({ ...first, why: 'earliest' });
  const alg = (h) => h.x.text.split(/ 服务/)[0];
  if (c.brand && !c.brand.test(alg(first))) {
    const b = hits.find((h) => c.brand.test(alg(h)));
    if (b) chosen.push({ ...b, why: 'brand' });
  }
}
for (const h of chosen) {
  const { x, c, p, n = h.batch } = h;
  ents.set(c.id, { id: c.id, existing: true });
  const t = x.text.replace(/^\d+ /, '');
  const role = /服务技术支持者/.test(t) ? '服务技术支持者' : '服务提供者';
  const algorithm = t.split(` ${role}`)[0].trim();
  const filing = /网信算备\s*\d+\s*号/.exec(x.text)?.[0].replace(/\s/g, '');
  const after = t.split(h.nm)[1] ?? '';
  const product =
    role === '服务技术支持者' ? '--' : after.trim().split(' 应用于')[0].trim();
  const quote = `${h.numbered ? x.no + ' ' : ''}${algorithm} ${role} ${h.nm}${filing ? ' … ' + filing : ''}`;
  const roleEn =
    role === '服务提供者' ? 'service provider' : 'technical supporter';
  const slug = c.id
    .replace(/^shenzhen-tencent-computer-systems$/, 'tencent')
    .replace(/^shanghai-sensetime$/, 'sensetime');
  const id = `c4-ds-batch${pad(n)}-entry-${slug}${h.why === 'brand' ? '-model' : ''}`;
  const count = allHits.filter((y) => y.c.id === c.id).length;
  const am = AMEND[id];
  const remark = (x.text.split(/网信算备\s*\d+\s*号/)[1] ?? '').trim();
  if (remark && !am)
    throw new Error(`${id}: row has remarks but no AMEND entry`);
  if (
    am &&
    !remark
      .replace(/\s/g, '')
      .includes(am.quote.split('…')[0].replace(/\s/g, ''))
  )
    throw new Error(`${id}: AMEND quote not in the row's remarks`);
  out.claims.push({
    id,
    subject: h.docId,
    predicate: 'lists_participants',
    object: {
      kind: 'literal',
      value: `${algorithm} — ${roleEn} — ${h.nm}${filing ? ' — ' + filing : ''}`,
    },
    topic: 'governance',
    statement: `The CAC's list of filed deep-synthesis service algorithms of batch ${n} (${p.title}) includes, as ${roleEn} (row ${x.no}${h.numbered ? '' : ', counted'}), the algorithm ${algorithm} of ${h.nm}${product && product !== '--' ? ', for the product(s) ' + product : ''}${filing ? ', filing number ' + filing : ''}.${am ? ` The list is read as served on 18 November 2026; the row's remarks record ${am.summary}, so the wording above is the amended row, not necessarily the row as published in ${MONTHS[p.month]} ${p.year}.` : ''}`,
    time: {
      kind: 'snapshot',
      date: p.ym,
      note: `Month of the list as its title gives it; the announcement page is dated ${p.date}. The deep-synthesis lists give no filing date per row.${am ? ` The month dates the batch, not the amended wording: the row's remarks ${am.dated ? `date the change to ${am.dated}` : 'give no date for the change'}.` : ''}`,
    },
    derivation: 'explicit',
    resolution: 'supported',
    qualification: `${h.why === 'earliest' ? `The earliest row naming ${h.nm} in batches 1 to 18 as retrieved` : `The earliest row naming ${h.nm} whose algorithm name carries the model family recorded in the dataset; an earlier row of the same entity is recorded separately`}. ${h.nm} is ${c.id === 'shanghai-sensetime' || c.id === 'shenzhen-tencent-computer-systems' ? 'the name of the dataset record ' + c.id : 'an alias of the dataset record ' + c.id} (exact name). The same entity appears in ${count} rows of batches 1 to 18; the others are not recorded (rule in scope.md). A filing (备案) listed by the CAC records that a provider or technical supporter completed the procedure; it is not an approval or assessment of the algorithm, and absence from a list is not recorded. 服务技术支持者 is rendered 'technical supporter' (a supplier of the algorithm to business customers); 服务提供者 'service provider'.${am ? ` The row carries an amendment remark (second evidence item); the names and products quoted are those of the list as served on 18 November 2026, and the row's earlier wording is not recorded.` : ''}`,
    evidence: [
      {
        id: `c4-ev-${id.slice(3)}`,
        sourceId: h.listSrc,
        sourceRole: 'primary',
        support: 'supports',
        locator: `Table row ${x.no}${h.numbered ? '' : ' (counted; the row carries no printed number)'}`,
        passageType: 'quote',
        passage: quote,
        translation: tr(
          `${h.numbered ? x.no + ' ' : ''}${algorithm} — ${roleEn} — ${h.nm}${filing ? ' … ' + filing : ''}`,
        ),
      },
      ...(am
        ? [
            {
              id: `c4-ev-${id.slice(3)}-remark`,
              sourceId: h.listSrc,
              sourceRole: 'primary',
              support: 'context',
              locator: `Table row ${x.no}${h.numbered ? '' : ' (counted)'}, remarks column (备注)`,
              passageType: 'quote',
              passage: am.quote,
              translation: tr(am.en),
            },
          ]
        : []),
    ],
    attributes: {
      listedEntity: c.id,
      legalEntityName: h.nm,
      algorithmName: algorithm,
      role: roleEn,
      ...(filing ? { filingNumber: filing } : {}),
    },
  });
  if (words(quote) > 50) console.log(`long quote ${id}: ${words(quote)}`);
  if (am && words(am.quote) > 50)
    console.log(`long remark quote ${id}: ${words(am.quote)}`);
}

const hitCounts = Object.fromEntries(
  COVERED.map((c) => [c.id, allHits.filter((h) => h.c.id === c.id).length]),
);
const recorded = chosen.length;
const unmappedCounts = {};
for (const o of out.omitted)
  unmappedCounts[o.entity] = (unmappedCounts[o.entity] ?? 0) + 1;
out.counts = counts;
out.coveredRows = hitCounts;
out.unmappedRows = unmappedCounts;
out.entities = [...ents.values()];
const totalRows = counts.reduce((a, c) => a + c.rows, 0);
out.searched = `Retrieved ${meta('ds-batch01').retrievedAt.slice(0, 10)}, sequentially and directly from cac.gov.cn (no relay, no archive, no browser), about 8 seconds between requests; every request was served (HTTP 200), with no connection reset. The batch announcement URLs were located by a web search restricted to cac.gov.cn; the CAC's own search page was not used. Nineteen batch announcements were found (20 June 2023 to 30 October 2026); batches 1 and 18 are already in the dataset and were retrieved again to apply one rule to every batch. Each announcement links one list; batches 1 to 18 are .docx files read through a text layer with one line per table row (research/china-labs-4/docx2txt.py), batch 19 is a PDF whose text layer breaks table cells across lines. Rows were counted per batch (batches 1 and 18 give 41 and 706, as the third collection counted): ${counts.map((c) => `${c.batch}: ${c.rows}`).join('; ')}; ${totalRows} rows in all. Rule for entries: for each covered developer whose exact legal name (a dataset alias or record name) appears in a list, the earliest row in batches 1 to 18, and, where that row does not name the developer's model family, also the earliest row that does; batch 19 is counted but not searched row by row. Covered rows found in batches 1 to 18: ${Object.entries(
  hitCounts,
)
  .map(([k, v]) => `${k} ${v}`)
  .join(
    ', ',
  )}; ${recorded} are recorded and ${Object.values(hitCounts).reduce((a, b) => a + b, 0) - recorded} left out. Shanghai AI Laboratory's names were not found. Rows of entities not mapped to a dataset record are counted in the draft's omitted table and left to the legal-names group: ${Object.entries(
  unmappedCounts,
)
  .map(([k, v]) => `${k} ${v}`)
  .join(
    ', ',
  )}. Not searched: provincial lists (see the provincial group), the algorithm filing system (beian.cac.gov.cn), and any name of a covered developer other than those listed.`;
writeFileSync(
  join(DIR, 'drafts', 'deep-synthesis.json'),
  JSON.stringify(out, null, 1) + '\n',
);
console.log(
  `${out.claims.length} claims, ${out.sources.length} sources, ${out.entities.length} entities; covered rows`,
  hitCounts,
  'unmapped',
  unmappedCounts,
);
console.table(counts);
