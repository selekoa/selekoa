# Blind answers: 03-chinese-heads

Checker: OpenAI GPT-6 (Codex; exact serving build not exposed). Date: 2026-11-27.

Eight items, including all five uncovered developers, checked. Dates retain the statement’s precision and kind. A future term limit is not a realized departure. Chinese passages have translations explicitly marked as the checker’s. Name glyphs and the combined Chinese term row received visual inspection.

## HP-C001

**source**

```json
"https://www.sec.gov/Archives/edgar/data/1329099/000119312526109289/d38065d20f.htm"
```

**documentDate**

```json
"2026-03-17"
```

**persons**

```json
[
  {
    "name": "Robin Yanhong Li",
    "forms": [
      "Robin Yanhong Li"
    ],
    "formsQualification": "The filing text inspected does not print 李彦宏. Do not attribute that form to the filing.",
    "roles": [
      {
        "role": "co-founder",
        "date": "2026-03-17",
        "dateKind": "documentSnapshot",
        "passage": "Robin Yanhong Li is our co-founder, chief executive officer and chairman of our board of directors",
        "locator": "Item 6.A, Directors and Executive Officers biography",
        "qualification": "The founding relationship is stated; the biography’s explicit January 2000 boundary is attached to chairmanship, not separately to this role."
      },
      {
        "role": "chairman of the board",
        "date": "January 2000",
        "dateKind": "since",
        "passage": "Mr. Li has been serving as the chairman since our inception in January 2000",
        "locator": "Item 6.A, biography"
      },
      {
        "role": "chief executive officer",
        "date": "February 2004",
        "dateKind": "since",
        "passage": "as our chief executive officer since February 2004",
        "locator": "Item 6.A, biography"
      },
      {
        "role": "president",
        "date": {
          "from": "February 2000",
          "until": "December 2003"
        },
        "dateKind": "statedInterval",
        "passage": "Mr. Li served as our president from February 2000 to December 2003.",
        "locator": "Item 6.A, biography"
      }
    ]
  }
]
```

**storedPersonJoin**

```json
{
  "verdict": "supported",
  "sources": [
    {
      "url": "https://ir.baidu.com/management/robin-li",
      "passage": "Robin Li … Robin Yanhong Li is our co-founder, chief executive officer and chairman of our board of directors",
      "basis": "One official biography prints Robin Li as heading and Robin Yanhong Li in its body."
    },
    {
      "url": "https://www.biomap.com/company",
      "contentUrl": "https://statics.biomap-inc.com/biomap-portal-web/assets/index-I9oYGVER.js",
      "passage": "Robin LI … Founder of Baidu … 李彦宏 … 百度创始人",
      "translation": "Robin Li … founder of Baidu; Li Yanhong … Baidu founder.",
      "translationBy": "checker",
      "basis": "The company page is a JavaScript shell. Its directly retrieved public content bundle uses the same first-member name/description keys in the English and Chinese localizations. This is an inspected content source, not a search snippet."
    }
  ],
  "note": "The official Baidu page resolves the English full/short forms; BioMap’s paired localization identifies the Chinese form and Baidu-founder context. No role dates are taken from the undated BioMap profile."
}
```

## HP-C002

**source**

```json
"https://www.sec.gov/Archives/edgar/data/1577552/000119312526231755/baba-20260331.htm"
```

**documentDate**

```json
"2026-05-20"
```

**persons**

```json
[
  {
    "name": "Joseph C. TSAI",
    "forms": [
      "Joseph C. TSAI",
      "Joseph C. Tsai",
      "Joe",
      "蔡崇信"
    ],
    "roles": [
      {
        "role": "Alibaba founding-team member",
        "date": "1999",
        "dateKind": "joined",
        "passage": "joined our company in 1999 as a member of the Alibaba founding team",
        "locator": "Item 6.A, Joseph C. TSAI biography"
      },
      {
        "role": "board director",
        "date": "since our inception",
        "dateKind": "sinceInception",
        "passage": "has served on our board of directors since our inception",
        "locator": "Item 6.A, biography",
        "qualification": "Do not manufacture a calendar start from a different clause."
      },
      {
        "role": "chief financial officer",
        "date": {
          "from": null,
          "until": "2013"
        },
        "dateKind": "until",
        "passage": "He was chief financial officer until 2013",
        "locator": "Item 6.A, biography"
      },
      {
        "role": "executive vice chairman",
        "date": {
          "from": null,
          "until": "September 2023"
        },
        "dateKind": "until",
        "passage": "our executive vice chairman until September 2023",
        "locator": "Item 6.A, biography"
      },
      {
        "role": "Chairman",
        "date": "2026-05-20",
        "dateKind": "documentSnapshot",
        "passage": "currently serves as our Chairman",
        "locator": "Item 6.A, biography",
        "qualification": "This clause does not itself say appointed in September 2023."
      },
      {
        "role": "Alibaba Partnership founding member",
        "date": "2026-05-20",
        "dateKind": "documentSnapshot",
        "passage": "Joe is a founding member of the Alibaba Partnership",
        "locator": "Item 6.A, biography",
        "qualification": "Affiliated partnership responsibility, distinct from a corporate-office appointment."
      }
    ]
  }
]
```

**note**

```json
"The biography also names an Ant Group board role; it is at another entity and is not recorded here as an Alibaba office. Chinese name is 蔡崇信 (checker transliteration: Cai Chongxin); the source supplies the English form."
```

## HP-C003

**source**

```json
"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0428/2026042800526.pdf"
```

**documentDate**

```json
"2026-03-24"
```

**persons**

```json
[
  {
    "name": "Lei Jun",
    "forms": [
      "Lei Jun",
      "雷軍"
    ],
    "roles": [
      {
        "role": "Founder",
        "date": "2026-03-24",
        "dateKind": "documentSnapshot",
        "passage": "is the Founder, an executive Director, the Chairman, the CEO of the Company, and the CEO of the smart electric vehicle business.",
        "locator": "PDF p. 58 / printed p. 56, biography",
        "qualification": "The opening name-and-age clause is omitted from the quote. No appointment start is supplied by this sentence."
      },
      {
        "role": "executive Director",
        "date": "2026-03-24",
        "dateKind": "documentSnapshot",
        "passage": "is the Founder, an executive Director, the Chairman, the CEO of the Company, and the CEO of the smart electric vehicle business.",
        "locator": "PDF p. 58 / printed p. 56, biography",
        "qualification": "The opening name-and-age clause is omitted from the quote. No appointment start is supplied by this sentence."
      },
      {
        "role": "Chairman",
        "date": "2026-03-24",
        "dateKind": "documentSnapshot",
        "passage": "is the Founder, an executive Director, the Chairman, the CEO of the Company, and the CEO of the smart electric vehicle business.",
        "locator": "PDF p. 58 / printed p. 56, biography",
        "qualification": "The opening name-and-age clause is omitted from the quote. No appointment start is supplied by this sentence."
      },
      {
        "role": "CEO of the Company",
        "date": "2026-03-24",
        "dateKind": "documentSnapshot",
        "passage": "is the Founder, an executive Director, the Chairman, the CEO of the Company, and the CEO of the smart electric vehicle business.",
        "locator": "PDF p. 58 / printed p. 56, biography",
        "qualification": "The opening name-and-age clause is omitted from the quote. No appointment start is supplied by this sentence."
      },
      {
        "role": "CEO of the smart electric vehicle business",
        "date": "2026-03-24",
        "dateKind": "documentSnapshot",
        "passage": "is the Founder, an executive Director, the Chairman, the CEO of the Company, and the CEO of the smart electric vehicle business.",
        "locator": "PDF p. 58 / printed p. 56, biography",
        "qualification": "The opening name-and-age clause is omitted from the quote. No appointment start is supplied by this sentence."
      },
      {
        "role": "Remuneration Committee member",
        "date": "2026-03-24",
        "dateKind": "documentSnapshot",
        "passage": "He is also a member of the Remuneration Committee.",
        "locator": "PDF p. 58 / printed p. 56"
      }
    ]
  }
]
```

**note**

```json
"The Chinese name was read visually from the rendered page as 雷軍 (checker romanization: Lei Jun). Extraction incorrectly produced 暹序 even with bundled CMaps; that extraction is not evidence of a name variant. Report date is the directors’ report signature date, printed p. 87; this is a snapshot, not a term beginning. Other-company offices are excluded."
```

## HP-C004

**source**

```json
"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400179.pdf"
```

**documentDate**

```json
"2026-03-26"
```

**persons**

```json
[
  {
    "name": "Wang Xing",
    "forms": [
      "Wang Xing",
      "王興"
    ],
    "roles": [
      {
        "role": "founder of meituan.com",
        "date": "2010",
        "dateKind": "foundingYear",
        "passage": "Wang Xing founded meituan.com in 2010",
        "locator": "PDF p. 39 / printed p. 38",
        "qualification": "This is the website/business founding statement, not an invented incorporation date."
      },
      {
        "role": "executive Director",
        "date": "2026-03-26",
        "dateKind": "documentSnapshot",
        "passage": "is the founder, an executive Director, the Chief Executive Officer and Chairman of the Board.",
        "locator": "PDF p. 39 / printed p. 38",
        "qualification": "Biography expressly says as at the date of the annual report; no office start is given here."
      },
      {
        "role": "Chief Executive Officer",
        "date": "2026-03-26",
        "dateKind": "documentSnapshot",
        "passage": "is the founder, an executive Director, the Chief Executive Officer and Chairman of the Board.",
        "locator": "PDF p. 39 / printed p. 38",
        "qualification": "Biography expressly says as at the date of the annual report; no office start is given here."
      },
      {
        "role": "Chairman of the Board",
        "date": "2026-03-26",
        "dateKind": "documentSnapshot",
        "passage": "is the founder, an executive Director, the Chief Executive Officer and Chairman of the Board.",
        "locator": "PDF p. 39 / printed p. 38",
        "qualification": "Biography expressly says as at the date of the annual report; no office start is given here."
      },
      {
        "role": "authorized representative",
        "date": "2026-03-26",
        "dateKind": "documentSnapshot",
        "passage": "AUTHORIZED REPRESENTATIVES … Mr. Wang Xing (王興)",
        "locator": "PDF p. 3 / printed p. 2"
      }
    ]
  }
]
```

**note**

```json
"王興 is printed beside the English name (checker romanization: Wang Xing). The report states its date as March 26, 2026, printed p. 4. Roles at other companies are outside this item."
```

## HP-C005

**source**

```json
"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0429/2026042900039.pdf"
```

**documentDate**

```json
"2026-03-30"
```

**documentIdentity**

```json
{
  "printedTitle": "Phancy Group Co., Ltd. Annual Report 2025",
  "formerName": "Beijing Fourth Paradigm Technology Co., Ltd.",
  "passage": "The English name of the Company has been changed from “Beijing Fourth Paradigm Technology Co., Ltd.” to “Phancy Group Co., Ltd.”, with effect from January 7, 2026.",
  "locator": "PDF p. 23 / printed p. 22"
}
```

**persons**

```json
[
  {
    "name": "Dai Wenyuan",
    "forms": [
      "Dai Wenyuan",
      "戴文淵"
    ],
    "roles": [
      {
        "role": "Chief Executive Officer",
        "date": "January 2015",
        "dateKind": "since",
        "passage": "Dr. Dai has been our Chief Executive Officer since January 2015",
        "locator": "PDF p. 24 / printed p. 23"
      },
      {
        "role": "Chairman of the Board",
        "date": "August 2015",
        "dateKind": "since",
        "passage": "Chairman of the Board since August 2015",
        "locator": "PDF p. 24 / printed p. 23"
      },
      {
        "role": "executive Director",
        "date": "July 16, 2021",
        "dateKind": "redesignation",
        "passage": "He was re-designated as our executive Director on July 16, 2021.",
        "locator": "PDF p. 24 / printed p. 23",
        "qualification": "Redesignation is not the first date he became a director."
      },
      {
        "role": "General Manager",
        "date": "2026-03-30",
        "dateKind": "documentSnapshot",
        "passage": "is the Chairman of the Board, an executive Director, Chief Executive Officer and General Manager of our Company.",
        "locator": "PDF p. 24 / printed p. 23",
        "qualification": "No General Manager appointment date in this sentence."
      },
      {
        "role": "Nomination Committee chairman",
        "date": "2026-03-30",
        "dateKind": "documentSnapshot",
        "passage": "NOMINATION COMMITTEE … Dr. Dai Wenyuan (戴文淵) (Chairman)",
        "locator": "PDF p. 3 / printed p. 2"
      }
    ]
  }
]
```

**note**

```json
"戴文淵 is the printed traditional Chinese form (checker romanization: Dai Wenyuan). Company identity is documented by the report’s explicit renaming statement. Document date is the directors’ report signature, PDF p. 59 / printed p. 58."
```

## HP-C006

**source**

```json
"https://static.cninfo.com.cn/finalpage/2026-04-30/1225257356.PDF"
```

**documentDate**

```json
"2026-04-30 (date in source publication URL)"
```

**persons**

```json
[
  {
    "name": "周鸿祎",
    "forms": [
      "周鸿祎"
    ],
    "formsQualification": "Zhou Hongyi is the lookup romanization in the brief, not a printed English name found in the Chinese report.",
    "roles": [
      {
        "role": "董事长 (chairman)",
        "date": {
          "from": "2018-2-22",
          "termEnd": "2027-5-9"
        },
        "dateKind": "reportedTerm",
        "passage": "周鸿祎 … 董事长、总经理 … 2018-2-22 … 2027-5-9",
        "locator": "PDF/printed p. 45, named row under 职务 / 任期起始日期 / 任期终止日期",
        "qualification": "Rendered row inspected. Future term-end date is the reported term boundary, not proof of an eventual departure.",
        "translation": "Zhou Hongyi … chairman and general manager … term starts 2018-2-22 … term ends 2027-5-9.",
        "translationBy": "checker"
      },
      {
        "role": "总经理 (general manager)",
        "date": {
          "from": "2018-2-22",
          "termEnd": "2027-5-9"
        },
        "dateKind": "reportedTerm",
        "passage": "现任三六零董事长、总经理。",
        "locator": "PDF/printed p. 45, biography and role-term row",
        "qualification": "Do not silently translate 总经理 into CEO; the same row states both roles and their term columns.",
        "translation": "Currently chairman and general manager of 360.",
        "translationBy": "checker"
      },
      {
        "role": "法定代表人 (legal representative)",
        "date": "2026-04-30 (publication URL date)",
        "dateKind": "documentSnapshot",
        "passage": "公司的法定代表人 周鸿祎",
        "locator": "PDF/printed p. 7",
        "qualification": "No appointment date is supplied.",
        "translation": "The company’s legal representative: Zhou Hongyi.",
        "translationBy": "checker"
      },
      {
        "role": "360 创始人 (360 founder)",
        "date": "2026-04-30 (publication URL date)",
        "dateKind": "documentSnapshot",
        "passage": "360 创始人。",
        "locator": "PDF/printed p. 45, biography",
        "qualification": "Group/brand founding description; do not infer the listed legal entity’s founding event or a start date.",
        "translation": "Founder of 360.",
        "translationBy": "checker"
      }
    ]
  }
]
```

**note**

```json
"All translations above are the checker’s. The report separately describes former Qihoo 360 chair/CEO offices; they are not presented as current offices at the listed company. No personal ages, family details, addresses or holdings are retained."
```

## HP-C007

**source**

```json
"https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf"
```

**documentDate**

```json
"2026-03-26"
```

**persons**

```json
[
  {
    "name": "Chen Zhongyue",
    "forms": [
      "CHEN Zhongyue",
      "Chen Zhongyue"
    ],
    "roles": [
      {
        "role": "executive director",
        "date": "22 December 2025",
        "dateKind": "appointmentEffective",
        "passage": "Mr. CHEN Zhongyue was appointed as an executive director and the Chairman of the Company with effect from 22 December 2025.",
        "locator": "PDF p. 44 / printed p. 42"
      },
      {
        "role": "Chairman",
        "date": "22 December 2025",
        "dateKind": "appointmentEffective",
        "passage": "Mr. CHEN Zhongyue was appointed as an executive director and the Chairman of the Company with effect from 22 December 2025.",
        "locator": "PDF p. 44 / printed p. 42"
      }
    ]
  },
  {
    "name": "Yang Jie",
    "forms": [
      "YANG Jie",
      "Yang Jie"
    ],
    "roles": [
      {
        "role": "executive director",
        "date": {
          "from": null,
          "until": "22 December 2025"
        },
        "dateKind": "resignationEffective",
        "passage": "Mr. YANG Jie resigned from his positions as an executive director and the Chairman of the Company with effect from 22 December 2025.",
        "locator": "PDF p. 45 / printed p. 43, footnote 2"
      },
      {
        "role": "Chairman",
        "date": {
          "from": null,
          "until": "22 December 2025"
        },
        "dateKind": "resignationEffective",
        "passage": "Mr. YANG Jie resigned from his positions as an executive director and the Chairman of the Company with effect from 22 December 2025.",
        "locator": "PDF p. 45 / printed p. 43, footnote 2"
      }
    ]
  },
  {
    "name": "He Biao",
    "forms": [
      "HE Biao",
      "He Biao"
    ],
    "roles": [
      {
        "role": "executive director",
        "date": {
          "from": "26 April 2024",
          "until": "12 February 2026"
        },
        "dateKind": "appointmentAndResignation",
        "passage": "On 26 April 2024, Mr. He Biao was appointed as an Executive Director and the Chief Executive Officer of the Company",
        "locator": "PDF p. 115 / printed p. 113, 2024 comparative-table footnote 1",
        "qualification": "End boundary explicitly stated on PDF p. 44 / printed p. 42."
      },
      {
        "role": "Chief Executive Officer",
        "date": {
          "from": "26 April 2024",
          "until": "12 February 2026"
        },
        "dateKind": "appointmentAndResignation",
        "passage": "Mr. HE Biao has resigned from his positions as an executive director, the Chief Executive Officer and a member of the Sustainability Committee of the Company … with effect from 12 February 2026.",
        "locator": "PDF p. 44 / printed p. 42",
        "qualification": "Start is explicit in the comparative-table footnote on PDF p. 115 / printed p. 113."
      },
      {
        "role": "Sustainability Committee member",
        "date": {
          "from": null,
          "until": "12 February 2026"
        },
        "dateKind": "resignationEffective",
        "passage": "a member of the Sustainability Committee of the Company … with effect from 12 February 2026.",
        "locator": "PDF p. 44 / printed p. 42"
      }
    ]
  }
]
```

**note**

```json
"No Chinese personal-name forms for these three were found in the inspected English report. Do not supply them from background knowledge. Company, CMCC parent and CMC subsidiary are distinct entities; the parent/subsidiary offices in Chen’s biography are not relabelled as listed-company appointments. The 2025 annual report includes an explicit February 2026 departure, so year-end is not its universal snapshot date."
```

## HP-C008

**developers**

```json
[
  {
    "developer": "Huawei",
    "retrievable": true,
    "kind": "Company annual report, not a listed-company filing",
    "url": "https://www-file.huawei.com/admin/asset/v1/pro/view/dec782afd1544f558c32fc76e3141334.pdf",
    "identifyingPage": "https://www.huawei.com/en/annual-report/2025",
    "document": "2025 Annual Report",
    "headNamed": "Liang Hua, Chairman of the Board",
    "passage": "Liang Hua … Chairman of the Board",
    "locator": "PDF p. 13 / printed p. 11; governance at PDF pp. 148–149 / printed pp. 146–147",
    "qualification": "Direct HTTP 200; historical 2025 report. Rotating chair and board chairman are separate roles, and no present appointment is inferred."
  },
  {
    "developer": "ByteDance",
    "retrievable": false,
    "kind": "No qualifying filing/prospectus/issuer report retrieved in the bounded search",
    "url": null,
    "checked": [
      "https://www.bytedance.com/about?locale=en"
    ],
    "qualification": "The official About page is directly retrievable but is a corporate webpage, not a filing or statutory report. Searches for a ByteDance prospectus/annual report did not produce an inspected qualifying issuer document. This is not proof no filing exists, and a subsidiary or investee report must not be attributed to the parent."
  },
  {
    "developer": "DeepSeek",
    "retrievable": "partial",
    "kind": "Third-party regulated offering due-diligence report",
    "url": "https://static.cninfo.com.cn/finalpage/2026-08-07/1225462420.PDF",
    "document": "中信证券股份有限公司关于宇树科技股份有限公司首次公开发行股票并在科创板上市参与战略配售的投资者的专项核查报告",
    "documentDate": "2026-08",
    "headNamed": null,
    "personNamed": "梁文锋",
    "passage": "梁文锋先生系深度求索的实际控制人",
    "translation": "Mr. Liang Wenfeng is DeepSeek’s actual controller.",
    "translationBy": "checker",
    "locator": "PDF/printed p. 10",
    "qualification": "Direct HTTP 200. This names a controller in a filing concerning another issuer; it does not establish CEO, chairman or another executive-head office. No DeepSeek issuer prospectus or annual report was retrieved. No holding amounts retained."
  },
  {
    "developer": "Megvii",
    "retrievable": true,
    "kind": "Historical issuer prospectus draft",
    "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202103/000858_20210312_1GCH.pdf",
    "document": "Megvii Technology Limited（旷视科技有限公司）招股说明书（申报稿）",
    "documentDate": "2021-03 (source directory/publication reference)",
    "headNamed": "印奇, 首席执行官",
    "passage": "印奇 … 首席执行官 … 2013 年 6 月 24 日",
    "translation": "Yin Qi … chief executive officer … 24 June 2013 [senior-management appointment start].",
    "translationBy": "checker",
    "locator": "PDF p. 147 / printed 1-1-146, senior-management table",
    "qualification": "Alternate official SSE URL returned HTTP 200 after the first SSE candidate URL failed. A retrievable historical draft identifies a head; it is not proof of a present office. A later retrieved third-party HKEX draft, https://www1.hkexnews.hk/app/sehk/2026/108460/documents/sehk26042702865.pdf, PDF p. 193 / printed p. 184, describes offices at the Beijing subsidiary ending in October 2024; that distinct legal-entity statement must not be silently used as the parent’s departure date."
  },
  {
    "developer": "Ant Group",
    "retrievable": true,
    "kind": "Historical issuer prospectus",
    "url": "https://www1.hkexnews.hk/listedco/listconews/sehk/2020/1026/2020102600165.pdf",
    "documentDate": "2020-10-26 (publication URL)",
    "headNamed": "Eric Jing, Executive Chairman",
    "passage": "Eric Jing … Executive Chairman … Ant Group",
    "locator": "PDF p. 12 / printed p. 3, chairman’s letter signature; definitions PDF p. 43 identify Eric Xiandong JING",
    "qualification": "Direct HTTP 200. A 2020 prospectus is admissible historical identification, not a present appointment or proof that an IPO completed."
  }
]
```

**note**

```json
"These are the five developers without their own named filing in Parts C001–C007. The other seven already have inspected statutory sources above. Discovery snippets were not treated as inspected documents. All retrieval failures are in the cumulative register."
```

## Retrieval

See the cumulative per-request register in answers.json. Cached sources were reused without new HTTP requests. Search results were discovery aids only. No bot check or CAPTCHA was passed.
