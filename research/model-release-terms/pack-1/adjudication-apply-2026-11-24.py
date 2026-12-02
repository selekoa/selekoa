# Applies the maintainer's decisions of 2026-11-24 on the adjudication of the
# cross-family check (review/model-release-terms-pack-1-adjudication-2026-11-24.md,
# decisions 1-4 and 6, answered "All as recommended") to the drafts. Decision 5
# (texts left out) adds known-gap entries to the omissions. Run once, from the
# repository root, then rebuild:
#   python -I research/model-release-terms/pack-1/adjudication-apply-2026-11-24.py
#   node research/model-release-terms/pack-1/build.mjs check
#   node research/model-release-terms/pack-1/build.mjs all
# Every replaced value is asserted first, so a second run fails instead of
# applying twice.
import json
from pathlib import Path

D = Path('research/model-release-terms/pack-1/drafts')
DECISION = 'maintainer decision of 2026-11-24 on the cross-family check'


def load(g):
    return json.loads((D / f'{g}.json').read_text(encoding='utf8'))


def save(g, d):
    with open(D / f'{g}.json', 'w', encoding='utf8', newline='\n') as f:
        f.write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')


def cell(d, text, q):
    return next(c for c in d['cells'] if c['text'] == text and c['question'] == q)


def change(d, cid):
    return next(c for c in d['changes'] if c['id'] == cid)


def set_not_found(c, read, set_aside):
    assert c['status'] == 'stated', c
    for k in ('passages', 'note'):
        c.pop(k, None)
    c['status'] = 'not-found'
    c['search'] = {'read': read, 'setAside': set_aside}


# Decision 1: Meta's two statements, Q14 stated.
d = load('meta')
OLD_TAIL = ' Kept as partly, the same for both statements; raised for the cross-family check.'
for t in ['meta-llama-national-security-2024-11', 'meta-llama-national-security-2025-09']:
    c = cell(d, t, 'Q14')
    assert c['status'] == 'partly' and c['note'].endswith(OLD_TAIL), c
    c['status'] = 'stated'
    c['note'] = c['note'][: -len(OLD_TAIL)] + (
        ' Stated because the statement makes the model available to a named class of government and defence'
        ' users for uses the policy forbids, which the criterion counts as permitting uses otherwise forbidden;'
        ' the statement itself names neither the policy nor an exception. It is Meta\'s account, not evidence'
        f' of a contract. The cross-family check read stated; the pack had partly ({DECISION}, decision 1).'
    )
save('meta', d)

# Decision 2: three government offerings, Q14 partly (checker read stated).
TAIL2 = (
    ' The cross-family check read stated, taking a separate route or offering as enough; partly is kept so'
    f' that stated means an exception or different terms, as the criterion is worded ({DECISION}, decision 2).'
)
d = load('openai')
for t in ['openai-national-security-approach-2024-10', 'openai-for-government-2025-06']:
    c = cell(d, t, 'Q14')
    assert c['status'] == 'partly' and 'decision 2' not in c['note'], c
    c['note'] += TAIL2
save('openai', d)
d = load('anthropic')
c = cell(d, 'anthropic-claude-gov-2025-06', 'Q14')
assert c['status'] == 'partly' and 'decision 2' not in c['note'], c
c['note'] += TAIL2
save('anthropic', d)

# Decision 3: xAI Q13 not found in three editions, the items set aside by name.
REASON3 = (
    'names no surveillance, tracking, monitoring, biometric identification or policing use, as the criterion'
    f' requires ({DECISION}, decision 3; the pack had read these items as surveillance and tracking).'
)
d = load('xai')
set_not_found(
    cell(d, 'xai-aup-2025-01', 'Q13'),
    'Whole policy (introduction, rules with their examples, closing lines).',
    [
        {
            'locator': '"Comply with the law", last example',
            'reason': 'Lists "Espionage, spying, stalking, hacking, doxing, or phishing" among illegal or abusive activities; '
            + REASON3,
        },
        {
            'locator': '"Comply with the law", second example',
            'reason': "Violating a person's privacy or right to publicity; " + REASON3,
        },
    ],
)
for t, src in [('xai-aup-2026-06', 'xa3-prev'), ('xai-aup-2026-08', 'xa3-live')]:
    set_not_found(
        cell(d, t, 'Q13'),
        'Whole policy (introduction, rules with their examples, closing lines).',
        [
            {
                'locator': '"Causing harm or engaging in abusive activity", stalking item',
                'reason': 'Lists "stalking, doxing, or phishing"; ' + REASON3,
            },
            {
                'locator': '"Causing harm or engaging in abusive activity", espionage item',
                'reason': 'Lists espionage with hacking, fraud, defamation, scams and spam; ' + REASON3,
            },
            {
                'locator': '"Causing harm or engaging in abusive activity", privacy item',
                'reason': "Violating a person's privacy or right to publicity (with examples on likeness and impersonation); "
                + REASON3,
            },
        ],
    )

# Decision 6: xAI change records and the added capture of the August 2026 edition.
ch = change(d, 'xai-aup-2026-06-changes-competing-models')
assert 'items on offering the Service in regions' in ch['summary'], ch
ch['summary'] = (
    'The June 2026 edition adds a list of activities that detrimentally impact the Service, including using the'
    ' Service or Outputs to develop competing models and distilling, and items on operating in a region where'
    ' xAI does not offer the Service and on export laws. The January 2025 edition has no item on competing'
    ' models, distillation or export, and only a general item on operating in a regulated industry or region'
    ' without complying with its regulations.'
)
ch['premises'] = [
    'Both editions compared after normalisation.',
    'The June 2026 regions item reads "Operating in a region"; "Offering the Service" is the August 2026 wording.',
]
ch['evidence'][0] = {
    'source': 'cap-xai-20250124093424',
    'locator': '"Comply with the law", fifth example',
    'quote': 'Operating in a regulated industry or region without complying with those regulations',
}
ch['evidence'].append(
    {
        'source': 'xa3-prev',
        'locator': '"Not complying with laws or regulations", third item',
        'quote': 'Operating in a region where we do not offer the Service',
    }
)
ch = change(d, 'xai-aup-2026-08-changes-competing-models')
assert len(ch['premises']) == 1, ch
ch['premises'].append(
    'The June 2026 wording is read from xAI\'s previous-version page and the August 2026 wording from the live'
    ' page, both on 2026-11-24; an Internet Archive capture of 2026-11-03 has the August wording unchanged.'
    ' Neither wording is attested from a copy of its own month.'
)
t = next(x for x in d['texts'] if x['id'] == 'xai-aup-2026-08')
assert t['expressions'] == ['xa3-live'], t
t['expressions'].append('cap-xai-20261103074846')
assert not any(s['key'] == 'cap-xai-20261103074846' for s in d['sources'])
live = next(s for s in d['sources'] if s['key'] == 'xa3-live')
d['sources'].append(
    {
        'key': 'cap-xai-20261103074846',
        'text': 'xai-aup-2026-08',
        'title': 'SpaceXSI Acceptable Use Policy (Effective: August 14, 2026), Internet Archive capture of 2026-11-03',
        'publisher': 'xAI',
        'url': 'https://web.archive.org/web/20261103074846/https://x.ai/legal/acceptable-use-policy',
        'officialUrl': 'https://x.ai/legal/acceptable-use-policy',
        'archive': {
            'capture': 'https://web.archive.org/web/20261103074846/https://x.ai/legal/acceptable-use-policy',
            'capturedAt': '2026-11-03',
            'checked': True,
        },
        'language': 'en',
        'slice': live['slice'],
    }
)
d['omissions'].append(
    {
        'text': 'Known gap (decision 5, 2026-11-24): xAI\'s government announcement of 14 July 2025 (x.ai/news/government,'
        ' linked from x.ai/grok/government), found by the cross-family check, is an in-scope qualifying statement'
        ' not read here; left for a supplement pack with its own check.'
    }
)
save('xai', d)

# Decision 4: Cohere Usage Guidelines Q08 partly.
d = load('cohere')
c = cell(d, 'cohere-usage-guidelines-2023', 'Q08')
assert c['status'] == 'not-found', c
c.pop('search')
c['status'] = 'partly'
c['passages'] = [
    {
        'source': 'cap-co0-20230521043346',
        'locator': '2. Document your Application',
        'quote': 'if you trained a downstream classifier using the embed endpoint, users should be provided with thorough documentation',
    }
]
c['note'] = (
    'Attaches a documentation expectation ("should") to training a downstream classifier on the embed'
    ' endpoint: a recommendation rather than a requirement on using outputs to train another model; no general'
    f' permission to train is read in. The cross-family check read partly; the pack had not found ({DECISION}, decision 4).'
)
# Decision 6: Cohere C4AI change premise.
ch = change(d, 'cohere-c4ai-aup-2024-04-changes-synthetic-data')
assert ch['premises'][0].endswith('the only other difference is a spelling correction.'), ch
ch['premises'][0] = (
    'The two captures compared after normalisation; besides the added item they differ only in the site'
    ' navigation and the page\'s "updated … days ago" line. The spelling correction ("carring" to "carrying")'
    ' comes later, between the captures of 2024-05-07 and 2024-08-07, and is recorded with the April'
    ' edition\'s silent edits.'
)
save('cohere', d)

# Decision 6: Mistral scope change premise and evidence.
d = load('mistral')
ch = change(d, 'mistral-usage-policy-2025-11-changes-scope')
assert ch['premises'][1].endswith('the other differences are layout and the names of the products listed.'), ch
ch['premises'][1] = (
    'The scope sentence has no counterpart in the May 2025 wording. The other differences are layout, the'
    ' names of the products listed, and the item on content that infringes third parties\' rights, which the'
    ' May 2025 edition already has in its later wording (capture of 2025-11-01; see its silent edits).'
)
ch['evidence'].insert(
    1,
    {
        'source': 'cap-x8-20251101101906',
        'locator': 'Usage Policy, Scope',
        'paraphrase': 'The May 2025 edition as served on 2025-11-01: the same scope without the exclusion, and the illegal-activities list already with the item on third parties\' rights.',
    },
)
save('mistral', d)

# Decision 6: OpenAI biometric change split into the change log's account and the text comparison.
d = load('openai')
ch = change(d, 'openai-usage-policies-2025-01-changes-biometric')
assert ch['derivation'] == 'explicit' and len(ch['evidence']) == 2, ch
text_quote = ch['evidence'].pop(1)
ch['summary'] = (
    'The change log says the January 2025 update to the universal policies clarifies prohibitions under'
    ' applicable laws. It names no particular prohibition; the added wording is recorded separately'
    ' (openai-usage-policies-2025-01-changes-biometric-text).'
)
i = d['changes'].index(ch)
d['changes'].insert(
    i + 1,
    {
        'id': 'openai-usage-policies-2025-01-changes-biometric-text',
        'from': 'openai-usage-policies-2024-01',
        'to': 'openai-usage-policies-2025-01',
        'basis': 'document_comparison',
        'derivation': 'inferred',
        'questions': ['Q13'],
        'summary': 'By comparison of the texts, the January 2025 universal policies add prohibitions on creating or'
        ' expanding facial recognition databases without consent, real-time remote biometric identification in'
        ' public spaces for law enforcement, assessing or predicting the risk of a person committing a criminal'
        ' offence based solely on personal traits or profiling, and inferring sensitive attributes from biometric'
        ' data. In the January 2024 edition biometric identification appears only in the sections for the API'
        ' Platform and ChatGPT.',
        'premises': [
            'Both editions read in full.',
            'The change log\'s statement is recorded separately (openai-usage-policies-2025-01-changes-biometric);'
            ' this record describes only the wording.',
        ],
        'evidence': [
            {
                'source': 'cap-oai-20240110213750',
                'locator': 'Building with the OpenAI API Platform',
                'quote': 'Using biometric systems for identification or assessment, including facial recognition',
            },
            text_quote,
        ],
    },
)
d['omissions'].append(
    {
        'text': 'Known gap (decision 5, 2026-11-24): OpenAI\'s post on bringing ChatGPT to GenAI.mil, an in-scope'
        ' qualifying statement found by the cross-family check, is not read here (its oversight post is context'
        ' only); left for a supplement pack with its own check.'
    }
)
save('openai', d)

d = load('anthropic')
d['omissions'].append(
    {
        'text': 'Known gap (decision 5, 2026-11-24): Anthropic\'s Supported Regions Policy (anthropic.com/legal/'
        'supported-regions; edition effective 12 November 2026 read by the cross-family check), a separate policy'
        ' the Usage Policy links to and which bears on Q15, is not read here; its earlier editions would need'
        ' their own captures. Left for a supplement pack with its own check.'
    }
)
save('anthropic', d)
print('applied')
