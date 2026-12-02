# Applies the preparer's dispositions of the same-family audit (audit/findings.json) to the drafts.
# Run once from the repository root with python -I, then build.mjs all.
import json

D = 'research/model-release-terms/pack-1-supplement/drafts/'


def load(g):
    return json.load(open(D + g + '.json', encoding='utf8'))


def save(g, d):
    json.dump(d, open(D + g + '.json', 'w', encoding='utf8'), ensure_ascii=False, indent=2)


# xAI: renaming count and where the later date form first appears.
x = load('xai')
t = x['texts'][0]
t['silentEdits'] = (
    'Compared after normalisation (tools.mjs cmp) across the captures of 2025-07-14 (two), 2025-07-28, 2025-09-09, 2025-10-12, '
    '2026-04-23 and 2026-11-16 and the page served on 2026-11-25. The captures up to 2025-09-09 name the offering “Grok for Government” '
    'in the title and “Grok For Government” three times in the text; from the capture of 2025-10-12 the four places read “xAI for Government” '
    '(“xAI For Government”). The rest of the wording is unchanged; the change is to the offering’s name and bears on no question’s status. '
    'The cells read the earliest capture. The capture of 2026-11-16 and the page served on 2026-11-25 print the date as “Jul 14, 2025” '
    'and have a SpaceX Super Intelligence LLC footer (the capture of 2026-04-23 still prints “July 14, 2025”).'
)
x['openQuestions'][0] = x['openQuestions'][0].replace('between the captures', 'in four places between the captures')
save('xai', x)

a = load('anthropic')
T = {t['id']: t for t in a['texts']}
T['anthropic-supported-regions-2023-05']['silentEdits'] = (
    'Compared across the captures of 2023-05-12, 2023-11-29, 2024-03-04, 2024-05-10, 2024-07-05 and 2025-09-02 (tools.mjs cmp; lists by '
    'regions-lists.mjs). By 2023-11-29 the heading reads “Supported countries and regions: API” and the sentence “… support commercial API '
    'access from”. By 2024-05-10 the page has two lists, for commercial API access and for Claude.ai access. The lists change between captures '
    '(159 places in 2023; 175 and 175 by 2025-09-02; see regions-lists.json). None of these edits changes a status; the cells read the capture '
    'of 2023-05-12 and the notes give the later wordings.'
)
T['anthropic-supported-regions-2025-09']['silentEdits'] = (
    'Compared across the captures of 2025-09-05, 2025-09-17, 2026-03-20, 2026-06-04, 2026-09-30 and 2026-10-08 07:07. The heading '
    '“Supported countries & regions” reads “Supported Regions Policy” by 2026-09-30 (still the old heading on 2026-06-04). Both lists grow '
    'from 175 to 185 places (nine added between 2026-03-20 and 2026-06-04, one by 2026-09-30; see regions-lists.json). The sentences are '
    'unchanged. None of these edits changes a status.'
)
T['anthropic-supported-regions-2026-11']['silentEdits'] = (
    'The policy wording is the same from the capture of 2026-10-08 20:12 to the page served on 2026-11-25 and in the PDF (tools.mjs cmp). '
    'The page header differs: the capture of 2026-10-08 (at anthropic.com/supported-countries) prints no date; the captures of 13 and 16 '
    'October 2026 (at anthropic.com/legal/supported-regions) print “Effective May 12, 2026”; from the capture of 23 October the header prints '
    '“Effective” Nov 12, 2026 with a version history. The page data records the current version as last updated on 2026-11-20; the wording '
    'served before and after that date is the same. The PDF prints no date.'
)
for c in a['cells']:
    if c['text'] == 'anthropic-supported-regions-2026-11' and c['question'] == 'Q15':
        c['note'] = (
            'Restricts availability to the listed places, and classes as unsupported any use by persons located outside them, by entities '
            'incorporated or headquartered outside them, and by entities majority-owned or controlled from unsupported regions, whatever the '
            'user’s own location. The Usage Policy effective 12 November 2026 forbids access “in violation of our Supported Regions Policy” '
            'and links this page.'
        )
for s in a['supersedes']:
    if s['newer'] == 'anthropic-supported-regions-2026-11':
        s['evidence'] = [
            s['evidence'][0],
            {'source': 'cap-s-ant-sc-20261008201228', 'locator': 'Capture of 2026-10-08 20:12', 'paraphrase': 'anthropic.com/supported-countries serves the new wording in place of the 2025 wording.'},
            {'source': 's-ant-regions-live', 'locator': 'Retrieval of 2026-11-25', 'paraphrase': 'Requested on 2026-11-25, anthropic.com/supported-countries answers HTTP 308 with anthropic.com/legal/supported-regions as the new address (a request made by the preparer; no capture records it).'},
        ]
for ch in a['changes']:
    for e in ch['evidence']:
        if e.get('quote', '').startswith('We’ve updated'):
            e['quote'] = e['quote'].replace('’', "'")
    if ch['id'] == 'anthropic-supported-regions-2026-11-changes-text':
        ch['premises'][2] = ch['premises'][2].replace(
            'only the printed effective date changes (May 12, 2026 in captures of 13 and 16 October; Nov 12, 2026 from 23 October).',
            'only the page header changes: no date in the capture of 2026-10-08, “Effective May 12, 2026” in the captures of 13 and 16 October, Nov 12, 2026 from 23 October.',
        )
for p in a['published']:
    for e in p['evidence']:
        if e.get('quote', '').startswith('We’ve updated'):
            e['quote'] = e['quote'].replace('’', "'")
save('anthropic', a)
