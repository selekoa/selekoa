# Applies the maintainer's decisions of 2026-11-25 on the adjudication of the
# supplement's cross-family check
# (review/model-release-terms-supplement-adjudication-2026-11-25.md, decisions 1-6,
# answered "all as rec.") to the drafts. Decision 5 (note-only patch to four
# admitted Anthropic Q15 records) belongs to the admission and is not applied here;
# decision 6 confirms the pack as it stands. Run once, from the repository root,
# then rebuild:
#   python -I research/model-release-terms/pack-1-supplement/adjudication-apply-2026-11-25.py
#   node research/model-release-terms/pack-1-supplement/build.mjs check
#   node research/model-release-terms/pack-1-supplement/build.mjs all
# Every replaced value is asserted first, so a second run fails instead of
# applying twice.
import json
from pathlib import Path

D = Path('research/model-release-terms/pack-1-supplement/drafts')
DECISION = 'maintainer decision of 2026-11-25 on the supplement’s cross-family check'


def load(g):
    return json.loads((D / f'{g}.json').read_text(encoding='utf8'))


def save(g, d):
    with open(D / f'{g}.json', 'w', encoding='utf8', newline='\n') as f:
        f.write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')


def cell(d, text, q):
    return next(c for c in d['cells'] if c['text'] == text and c['question'] == q)


def text(d, tid):
    return next(t for t in d['texts'] if t['id'] == tid)


def published(d, tid):
    return next(p for p in d['published'] if p['text'] == tid)


# Decision 1: Q14 partly for the two statements (checker read stated / not found blind).
for g, tid, blind in [
    ('openai', 'openai-genai-mil-2026-02', 'stated'),
    ('xai', 'xai-government-announcement-2025-07', 'not found'),
]:
    d = load(g)
    c = cell(d, tid, 'Q14')
    assert c['status'] == 'partly' and 'decision 1' not in c['note'], c
    c['note'] += (
        f' The cross-family check read {blind} blind and preferred partly after comparison;'
        f' partly is kept ({DECISION}, decision 1).'
    )
    save(g, d)

# Decision 2: Q03 not found for the 2023 and 2025 regions editions, passage set aside.
d = load('anthropic')
for tid in ['anthropic-supported-regions-2023-05', 'anthropic-supported-regions-2025-09']:
    c = cell(d, tid, 'Q03')
    assert c['status'] == 'not-found' and len(c['search']['setAside']) == 1, c
    sa = c['search']['setAside'][0]
    assert 'decision 2' not in sa['reason'], sa
    sa['reason'] += (
        ' The cross-family check read stated blind and preferred not found after comparison;'
        f' not found is kept, so that stated means a text that addresses commercial use as such ({DECISION}, decision 2).'
    )

# Decision 3: date the 2023 and 2025 editions by their version-history effective dates only.
t = text(d, 'anthropic-supported-regions-2023-05')
assert t['dates']['published']['date'] == '2023-05-12', t['dates']
t['dates']['published'] = None
t['dates']['effective']['basis'] += (
    '; attested by the earliest capture of anthropic.com/supported-countries, 2023-05-12 02:59 (UTC).'
    f' The page prints no date and no issue date is recorded ({DECISION}, decision 3)'
)
p = published(d, 'anthropic-supported-regions-2023-05')
assert p['dateBasis'].startswith('version history (effective date of the first version)'), p
p['dateBasis'] = (
    'effective date (version history); attested by the capture of the same day; no issue date'
    f' ({DECISION}, decision 3)'
)
t = text(d, 'anthropic-supported-regions-2025-09')
assert t['dates']['published']['date'] == '2025-09-04', t['dates']
t['dates']['published'] = None
t['dates']['effective']['basis'] += (
    '. Anthropic’s post “Updating restrictions of sales to unsupported regions” of Sep 4, 2025'
    ' announces the restriction and names the Terms of Service, not this page; the wording is first attested'
    ' in the capture of 2025-09-05 01:38 (absent from that of 2025-09-02). No issue date is recorded'
    f' ({DECISION}, decision 3)'
)
p = published(d, 'anthropic-supported-regions-2025-09')
assert p['dateBasis'].startswith('version history (effective date) and Anthropic'), p
p['dateBasis'] = (
    'effective date (version history); Anthropic’s post of the same day announces the restriction;'
    f' first attested 2025-09-05; no issue date ({DECISION}, decision 3)'
)

# Decision 4: the Help Center list of Claude.ai locations as a context source of the 2023 edition.
HELP = 'https://support.anthropic.com/en/articles/8461763-where-can-i-access-claude-ai'
keys = {s['key'] for s in d['sources']}
for key, stamp, day, n in [
    ('cap-s-ant-help-20231012152716', '20231012152716', '2023-10-12', 95),
    ('cap-s-ant-help-20240424023610', '20240424023610', '2024-04-24', 97),
]:
    assert key not in keys, key
    cap = f'https://web.archive.org/web/{stamp}/{HELP}'
    d['sources'].append({
        'key': key,
        'text': None,
        'title': (
            f'“Where can I access Claude.ai?”, Anthropic Help Center, Internet Archive capture of {day}'
            f' ({n} places; context of the 2023 edition, not a text)'
        ),
        'publisher': 'Anthropic',
        'url': cap,
        'officialUrl': HELP,
        'archive': {'capture': cap, 'capturedAt': day, 'checked': True},
        'language': 'en',
        'slice': ['You can access Claude\\.ai in the following locations:', 'Related Articles'],
    })
t = text(d, 'anthropic-supported-regions-2023-05')
assert 'Help Center' not in t['silentEdits'], t
t['silentEdits'] += (
    ' Before the page had a Claude.ai list, Anthropic’s Help Center article “Where can I access Claude.ai?”'
    ' listed Claude.ai locations: 95 places in the capture of 2023-10-12 and 97 in that of 2024-04-24, which marks'
    ' entries “Currently not available for Claude Pro”. The article is a support page, not in the policy’s'
    ' version history, and is recorded as context, not as an edition'
    f' ({DECISION}, decision 4; found by the cross-family check).'
)
OLD_OM = 'and any Anthropic list of supported places for Claude.ai before the capture of 2024-05-10 (the earlier captures have one list) were not found.'
i = next(i for i, o in enumerate(d['omissions']) if o.endswith(OLD_OM))
d['omissions'][i] = d['omissions'][i][: -len(OLD_OM)] + (
    'was not found. The page itself has no Claude.ai list before the capture of 2024-05-10 (the earlier captures have'
    ' one list), but Anthropic’s Help Center listed Claude.ai locations by 2023-10-12 (context sources'
    f' cap-s-ant-help-*; {DECISION}, decision 4). Help Center captures between 2023-10-12 and 2024-04-24 were not compared.'
)
save('anthropic', d)
print('decisions 1-4 applied; decision 5 left to the admission; decision 6 confirms the pack')
