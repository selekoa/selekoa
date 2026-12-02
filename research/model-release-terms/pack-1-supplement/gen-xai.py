# Writes the first draft of drafts/xai.json once (kept as the record of how it was made;
# corrections are made in the draft, never here). Run from the repository root with python -I.
import json

T = 'xai-government-announcement-2025-07'
P = 'cap-s-xai-news-20250714182325'
SLICE = ['Jul(?:y)? 14, 2025\\s*\\n', '\\nTry Grok On|©|\\nBuilt with Grok']


def cap(ts, suffix):
    d = f'{ts[:4]}-{ts[4:6]}-{ts[6:8]}'
    u = f'https://web.archive.org/web/{ts}/https://x.ai/news/government'
    return {
        'key': f'cap-s-xai-news-{ts}',
        'text': T,
        'title': f'“Announcing xAI for Government” (first published as “Announcing Grok for Government”), xAI, July 14, 2025, Internet Archive capture of {d}{suffix}',
        'publisher': 'xAI',
        'url': u,
        'officialUrl': 'https://x.ai/news/government',
        'archive': {'capture': u, 'capturedAt': d, 'checked': True},
        'language': 'en',
        'slice': SLICE,
    }


srcs = [
    cap('20250714182325', ' (earliest capture)'),
    cap('20250909094326', ''),
    cap('20251012091951', ''),
    cap('20261116184938', ' (the capture the Pack 1 checker read)'),
    {
        'key': 's-xai-news-gov',
        'text': T,
        'title': '“Announcing xAI for Government”, xAI, Jul 14, 2025, as served on 2026-11-25',
        'publisher': 'xAI (page footer: SpaceX Super Intelligence LLC)',
        'url': 'https://x.ai/news/government',
        'archive': None,
        'language': 'en',
        'slice': SLICE,
    },
    {
        'key': 'cap-s-xai-grok-20250715201039',
        'text': None,
        'title': '“Grok for Government” product page, xAI, Internet Archive capture of 2025-07-15 (context, not a text)',
        'publisher': 'xAI',
        'url': 'https://web.archive.org/web/20250715201039/https://x.ai/grok/government',
        'officialUrl': 'https://x.ai/grok/government',
        'archive': {
            'capture': 'https://web.archive.org/web/20250715201039/https://x.ai/grok/government',
            'capturedAt': '2025-07-15',
            'checked': True,
        },
        'language': 'en',
    },
    {
        'key': 's-xai-grok-gov',
        'text': None,
        'title': '“SpaceXSI for Government” product page, as served on 2026-11-25 (context, not a text)',
        'publisher': 'xAI (page footer: SpaceX Super Intelligence LLC)',
        'url': 'https://x.ai/grok/government',
        'archive': {
            'capture': 'https://web.archive.org/web/20261116205229/https://x.ai/grok/government',
            'capturedAt': '2026-11-16',
            'checked': True,
        },
        'language': 'en',
    },
]
whole = 'Whole announcement (about 520 words from the date line to the closing paragraph), in the capture of 2025-07-14.'
LIST = 'List of capabilities for government customers'
d = {
    'group': 'xai',
    'drafter': 'Claude (Opus 5.5), 2026-11-25',
    'texts': [
        {
            'id': T,
            'inventory': ['D08'],
            'family': 'xai-government-statements',
            'familyLabel': 'xAI statements on government and national-security use',
            'developer': 'xai',
            'kind': 'qualifying statement',
            'subtype': 'Web page',
            'label': '“Announcing xAI for Government” (xAI news; first published as “Announcing Grok for Government”)',
            'dates': {
                'printed': {'date': '2025-07-14', 'label': 'date above the title (publication)'},
                'published': {'date': '2025-07-14', 'precision': 'day', 'basis': 'printed date; earliest capture 2025-07-14 18:23'},
            },
            'expressions': [s['key'] for s in srcs[:5]],
            'primary': P,
            'status': 'confirmed',
            'silentEdits': 'Compared after normalisation (tools.mjs cmp) across the captures of 2025-07-14 (two), 2025-07-28, 2025-09-09, 2025-10-12, 2026-04-23 and 2026-11-16 and the page served on 2026-11-25. The captures up to 2025-09-09 name the offering “Grok for Government” in the title (“Grok For Government” twice in the text); from the capture of 2025-10-12 the three places read “xAI for Government” (“xAI For Government”). The rest of the wording is unchanged; the change is to the offering’s name and bears on no question’s status. The cells read the earliest capture. The page served on 2026-11-25 prints the date as “Jul 14, 2025” and has a SpaceX Super Intelligence LLC footer.',
            'notes': 'The page x.ai/grok/government, which links to this announcement, is a product page (an enquiry form in July 2025; capabilities and use cases branded “SpaceXSI for Government” in November 2026). It prints no date and states no exception or terms, so it is recorded as context, not as a text. The announcement is xAI’s account of an offering; the contract it names is not recorded as a contract, an amount paid or a deployment.',
        }
    ],
    'sources': srcs,
    'cells': [
        {'text': T, 'question': 'Q01', 'status': 'stated', 'passages': [{'source': P, 'locator': 'Date line above the title', 'quote': 'July 14, 2025'}], 'note': 'Publication date. The page served on 2026-11-25 prints the same date as “Jul 14, 2025”.'},
        {'text': T, 'question': 'Q11', 'status': 'not-found', 'search': {'read': whole, 'setAside': []}},
        {
            'text': T,
            'question': 'Q12',
            'status': 'stated',
            'passages': [
                {'source': P, 'locator': f'{LIST}, first item', 'quote': 'Custom models for national security and critical science applications available to specific customers.'},
                {'source': P, 'locator': 'Fifth paragraph (“Under the umbrella of …”)', 'paraphrase': 'xAI says it will bring its AI tools to federal, local, state and national security customers.'},
                {'source': P, 'locator': 'Paragraph after the list', 'paraphrase': 'xAI announces a contract with a $200 million ceiling with the US Department of Defense, and that its products can be bought through the General Services Administration schedule.'},
            ],
            'note': 'Permits, as an offering: custom models and applications for national-security customers, cleared engineers, and models for classified and other restricted environments, announced as coming soon. The contract figure is xAI’s statement of a ceiling, not an amount paid.',
        },
        {'text': T, 'question': 'Q13', 'status': 'not-found', 'search': {'read': whole, 'setAside': []}},
        {
            'text': T,
            'question': 'Q14',
            'status': 'partly',
            'passages': [
                {'source': P, 'locator': f'{LIST}, first item', 'quote': 'Custom models for national security and critical science applications available to specific customers.'},
                {'source': P, 'locator': f'{LIST}, fourth item', 'quote': 'Models soon available in classified and other restricted environments'},
                {'source': P, 'locator': 'Paragraph after the list', 'paraphrase': 'Purchase through the General Services Administration schedule lets every federal department, agency or office access xAI’s products.'},
            ],
            'note': 'A separate offering and purchasing route for named government users (US federal, state, local and national-security customers), with custom models for specific customers. The announcement does not name xAI’s Acceptable Use Policy, and states no exception to it and no other terms. Partly, as for the government offerings in the maintainer’s decision 2 of 2026-11-24 on Pack 1, so that stated means an exception or different terms.',
        },
        {'text': T, 'question': 'Q17', 'status': 'not-found', 'search': {'read': whole, 'setAside': []}},
    ],
    'published': [{'text': T, 'date': '2025-07-14', 'dateBasis': 'printed date', 'evidence': [{'source': P, 'locator': 'Date line above the title', 'quote': 'July 14, 2025'}]}],
    'supersedes': [],
    'changes': [],
    'editions': [
        {'inventory': 'D08', 'decision': 'confirmed', 'text': T, 'note': 'Lead from the Pack 1 cross-family check (Part D, D08), which got HTTP 403 from the live x.ai pages and read captures of 2026-11-16. Here both live pages returned HTTP 200 on 2026-11-25. The first qualifying statement recorded for xAI; Pack 1 has none.'},
        {'inventory': 'D08 (product page)', 'decision': 'context, not a text', 'text': None, 'note': 'x.ai/grok/government: an undated product page (captures from 2025-07-15) that links to the announcement; it states no exception or terms.'},
    ],
    'omissions': [
        'xAI’s government product page (x.ai/grok/government) is read as context, not recorded as a text; see the inventory decision.',
        'No search was made for other xAI statements on government use beyond the two pages named by the Pack 1 check.',
    ],
    'retrievalFailures': [],
    'openQuestions': [
        'The announcement was renamed from “Grok for Government” to “xAI for Government” between the captures of 2025-09-09 and 2025-10-12. Recommended: one edition, read from the earliest capture, with the renaming recorded as a silent edit (it changes a name, not a status).'
    ],
}
with open('research/model-release-terms/pack-1-supplement/drafts/xai.json', 'w', encoding='utf8') as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
