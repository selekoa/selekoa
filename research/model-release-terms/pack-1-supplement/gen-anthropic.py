# Writes the first draft of drafts/anthropic.json once (kept as the record of how it was made;
# corrections are made in the draft, never here). Run from the repository root with python -I.
# Cells are added by gen-anthropic-cells.py.
import json

E1 = 'anthropic-supported-regions-2023-05'
E2 = 'anthropic-supported-regions-2025-09'
E3 = 'anthropic-supported-regions-2026-11'
SC = 'https://www.anthropic.com/supported-countries'
SR = 'https://www.anthropic.com/legal/supported-regions'
END_OLD = '\\n- (Product|Claude)\\s*\\n|&copy;|©'
END_FOOT = '\\nFooter\\s*\\n|\\nProducts\\s*\\n'
END_NEW = '\\nResearch\\s*\\n\\s*Policy|\\nProducts\\s*\\n'


def cap(ts, addr, text, heading, start, end, extra=''):
    d = f'{ts[:4]}-{ts[4:6]}-{ts[6:8]}'
    u = f'https://web.archive.org/web/{ts}/{addr}'
    short = 'sc' if addr == SC else 'sr'
    return {
        'key': f'cap-s-ant-{short}-{ts}',
        'text': text,
        'title': f'Anthropic, “{heading}”, {addr.replace("https://www.", "")}, Internet Archive capture of {d}{extra}',
        'publisher': 'Anthropic',
        'url': u,
        'officialUrl': addr,
        'archive': {'capture': u, 'capturedAt': d, 'checked': True},
        'language': 'en',
        'slice': [start, end],
    }


S1 = 'Supported countries and regions(: API)?\\s*\\n\\s*Here are'
S1b = 'Supported\\s*\\n?\\s*countries & regions\\s*\\n\\s*Commercial'
S2 = 'Supported (countries & regions|Regions Policy)\\s*\\n\\s*Commercial API access'
S3 = 'Supported Regions Policy\\s*\\n'
sources = [
    cap('20230512025920', SC, E1, 'Supported countries and regions', S1, END_OLD, ' (earliest capture)'),
    cap('20231129211156', SC, E1, 'Supported countries and regions: API', S1, END_OLD),
    cap('20240304143944', SC, E1, 'Supported countries and regions: API', S1, END_OLD),
    cap('20240510191701', SC, E1, 'Supported countries & regions', S1b, END_OLD),
    cap('20240705114722', SC, E1, 'Supported countries & regions', S1b, END_OLD),
    cap('20250902022623', SC, E1, 'Supported countries & regions', S1b, END_FOOT, ' (last capture before the version of 2025-09-04)'),
    cap('20250905013855', SC, E2, 'Supported countries & regions', S2, END_FOOT, ' (earliest capture with the ownership sentence)'),
    cap('20250917191444', SC, E2, 'Supported countries & regions', S2, END_FOOT),
    cap('20260320131510', SC, E2, 'Supported countries & regions', S2, END_FOOT),
    cap('20260604075830', SC, E2, 'Supported countries & regions', S2, END_FOOT),
    cap('20260930072935', SC, E2, 'Supported Regions Policy', S2, END_FOOT),
    cap('20261008070755', SC, E2, 'Supported Regions Policy', S2, END_FOOT, ' (last capture with this wording)'),
    cap('20261008201228', SC, E3, 'Supported Regions Policy', S3, END_NEW, ' (earliest capture with this wording)'),
    cap('20261013221611', SR, E3, 'Supported Regions Policy', S3, END_NEW, ' (prints “Effective May 12, 2026”)'),
    cap('20261016222506', SR, E3, 'Supported Regions Policy', S3, END_NEW, ' (prints “Effective May 12, 2026”)'),
    cap('20261023022444', SR, E3, 'Supported Regions Policy', S3, END_NEW, ' (earliest capture read that prints Nov 12, 2026)'),
    cap('20261112230232', SR, E3, 'Supported Regions Policy', S3, END_NEW),
    cap('20261124081636', SR, E3, 'Supported Regions Policy', S3, END_NEW),
    {
        'key': 's-ant-regions-live',
        'text': E3,
        'title': 'Anthropic, “Supported Regions Policy” (Effective Nov 12, 2026), anthropic.com/legal/supported-regions, as served on 2026-11-25',
        'publisher': 'Anthropic',
        'url': SR,
        'archive': {'capture': 'https://web.archive.org/web/20261124081636/https://www.anthropic.com/legal/supported-regions', 'capturedAt': '2026-11-24', 'checked': True},
        'language': 'en',
        'slice': [S3, END_NEW],
        'note': 'Served with a version history of three entries and the country code FI in the page data; the former address anthropic.com/supported-countries answers HTTP 308 to this address (2026-11-25).',
    },
    {
        'key': 's-ant-regions-pdf',
        'text': E3,
        'title': 'Anthropic, “Supported Regions Policy”, PDF linked from the page (prints no date)',
        'publisher': 'Anthropic',
        'url': 'https://assets.claude.com/0afd254f607bb70d9c013c98f556cb7de9f275f8.pdf',
        'archive': None,
        'language': 'en',
    },
    {
        'key': 's-ant-post-regions-2025-09',
        'text': None,
        'title': '“Updating restrictions of sales to unsupported regions”, Anthropic, Sep 4, 2025 (announces the version of 2025-09-04)',
        'publisher': 'Anthropic',
        'url': 'https://www.anthropic.com/news/updating-restrictions-of-sales-to-unsupported-regions',
        'archive': None,
        'language': 'en',
        'slice': ['Updating restrictions of sales to unsupported regions\\s*\\n', 'Anthropic is a Public Benefit Corporation'],
    },
    {
        'key': 's-ant-post-usage-2026-10',
        'text': None,
        'title': '“2026 Usage Policy update”, Anthropic, Oct 8, 2026 (announces the November 2026 Usage Policy and the updated Supported Regions page)',
        'publisher': 'Anthropic',
        'url': 'https://www.anthropic.com/news/2026-usage-policy-update',
        'archive': None,
        'language': 'en',
        'slice': ['2026 Usage Policy update\\s*\\n', 'Anthropic is a Public Benefit Corporation'],
    },
]
FAM = 'anthropic-supported-regions'
FAML = 'Anthropic Supported Regions Policy (earlier “Supported countries and regions”)'
VH = 'Anthropic’s version history for the page (served with the live page, 2026-11-25)'


def expr(t):
    return [s['key'] for s in sources if s['text'] == t]


texts = [
    {
        'id': E1,
        'inventory': ['D07'],
        'family': FAM,
        'familyLabel': FAML,
        'developer': 'anthropic',
        'kind': 'policy',
        'subtype': 'Usage policy',
        'label': '“Supported countries and regions” (version history: effective 12 May 2023)',
        'dates': {
            'printed': None,
            'effective': {'date': '2023-05-12', 'precision': 'day', 'basis': f'{VH}: a version titled “Supported countries and regions”, effective 2023-05-12, the first entry'},
            'published': {'date': '2023-05-12', 'precision': 'day', 'basis': 'attested: earliest capture of anthropic.com/supported-countries, 2023-05-12 02:59 (UTC)'},
        },
        'expressions': expr(E1),
        'primary': 'cap-s-anthropic-placeholder',
        'status': 'confirmed',
    },
    {
        'id': E2,
        'inventory': ['D07'],
        'family': FAM,
        'familyLabel': FAML,
        'developer': 'anthropic',
        'kind': 'policy',
        'subtype': 'Usage policy',
        'label': 'Supported Regions Policy (version history: effective 4 September 2025; page headed “Supported countries & regions”)',
        'dates': {
            'printed': None,
            'effective': {'date': '2025-09-04', 'precision': 'day', 'basis': f'{VH}: a version titled “Supported Regions Policy”, effective 2025-09-04'},
            'published': {'date': '2025-09-04', 'precision': 'day', 'basis': 'Anthropic’s post “Updating restrictions of sales to unsupported regions”, published Sep 4, 2025; the wording is first attested in the capture of 2025-09-05 01:38 (absent from that of 2025-09-02)'},
        },
        'expressions': expr(E2),
        'primary': 'cap-s-ant-sc-20250905013855',
        'status': 'confirmed',
    },
    {
        'id': E3,
        'inventory': ['D07'],
        'family': FAM,
        'familyLabel': FAML,
        'developer': 'anthropic',
        'kind': 'policy',
        'subtype': 'Usage policy',
        'label': 'Supported Regions Policy (Effective Nov 12, 2026)',
        'dates': {
            'printed': {'date': '2026-11-12', 'label': 'Effective (page header; captures of 13–16 October 2026 print “Effective May 12, 2026” over the same wording)'},
            'effective': {'date': '2026-11-12', 'precision': 'day', 'basis': f'printed; {VH}'},
            'published': {'date': '2026-10-08', 'precision': 'day', 'basis': 'Anthropic’s post “2026 Usage Policy update” of Oct 8, 2026 says the Supported Regions page has been updated; the wording is first attested in the capture of 2026-10-08 20:12 (absent from that of 2026-10-08 07:07)'},
        },
        'expressions': expr(E3),
        'primary': 's-ant-regions-live',
        'status': 'confirmed',
    },
]
texts[0]['primary'] = 'cap-s-ant-sc-20230512025920'
d = {
    'group': 'anthropic',
    'drafter': 'Claude (Opus 5.5), 2026-11-25',
    'texts': texts,
    'sources': sources,
    'cells': [],
    'published': [],
    'supersedes': [],
    'changes': [],
    'editions': [],
    'omissions': [],
    'retrievalFailures': [],
    'openQuestions': [],
}
with open('research/model-release-terms/pack-1-supplement/drafts/anthropic.json', 'w', encoding='utf8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
