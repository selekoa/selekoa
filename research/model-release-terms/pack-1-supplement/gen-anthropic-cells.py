# Adds the first-draft cells and records to drafts/anthropic.json once (kept as the record of how
# they were made; corrections are made in the draft, never here). Run after gen-anthropic.py,
# from the repository root, with python -I.
import json

PATH = 'research/model-release-terms/pack-1-supplement/drafts/anthropic.json'
d = json.load(open(PATH, encoding='utf8'))
E1 = 'anthropic-supported-regions-2023-05'
E2 = 'anthropic-supported-regions-2025-09'
E3 = 'anthropic-supported-regions-2026-11'
P1 = 'cap-s-ant-sc-20230512025920'
P2 = 'cap-s-ant-sc-20250905013855'
P3 = 's-ant-regions-live'
POST25 = 's-ant-post-regions-2025-09'
POST26 = 's-ant-post-usage-2026-10'

READ = {
    E1: 'Whole page text (heading, one sentence, list of places) in the capture of 2023-05-12; the later wordings of this edition (captures of 2023-11-29, 2024-03-04, 2024-05-10, 2024-07-05 and 2025-09-02) were also read.',
    E2: 'Whole page text (heading, two sentences, two lists of places) in the capture of 2025-09-05; the later wordings of this edition (captures of 2025-09-17, 2026-03-20, 2026-06-04, 2026-09-30 and 2026-10-08 07:07) were also read.',
    E3: 'Whole policy text (header with effective date, two paragraphs, three listed cases, list of places) as served on 2026-11-25; the PDF and the captures from 2026-10-08 to 2026-11-24 have the same wording.',
}
COMM = {'locator': 'Sub-heading and list headings (“Commercial API access and Claude.ai”; “… where we currently offer commercial API access”)', 'reason': 'Names the commercial API as the product whose access is listed; does not permit, forbid or condition commercial use as such.'}


def nf(t, q, setAside=None, **kw):
    c = {'text': t, 'question': q, 'status': 'not-found', 'search': {'read': READ[t], 'setAside': setAside or []}}
    c['search'].update(kw)
    return c


cells = []
# E1: Supported countries and regions (2023-05-12)
cells += [
    nf(E1, 'Q01', matchesNote='The page prints no date; the version history’s date (2023-05-12) is recorded in the text’s dates, not here.'),
    nf(E1, 'Q03', [{'locator': 'Heading and list heading, from the capture of 2023-11-29 (“Supported countries and regions: API”; “… support commercial API access from”)', 'reason': COMM['reason']}]),
    nf(E1, 'Q08'),
    nf(E1, 'Q09'),
    nf(E1, 'Q11'),
    nf(E1, 'Q12'),
    nf(E1, 'Q13'),
    nf(E1, 'Q14'),
    {
        'text': E1,
        'question': 'Q15',
        'status': 'stated',
        'passages': [
            {'source': P1, 'locator': 'Sentence under the heading', 'quote': 'Here are the countries, regions, and territories we can currently support access from:'},
            {'source': P1, 'locator': 'List of places, entry for Ukraine', 'quote': 'Ukraine (except Crimea, Donetsk, and Luhansk regions)'},
            {'source': P1, 'locator': 'List of places', 'paraphrase': 'The list that follows names 159 countries, regions and territories (count in regions-lists.json).'},
            {'source': 'cap-s-ant-sc-20240510191701', 'locator': 'Headings “API” and “Claude.ai” and their lists', 'paraphrase': 'From the capture of 2024-05-10 the page has two lists: places where Anthropic offers commercial API access (161) and places where it offers Claude.ai access (97); in the capture of 2024-07-05 the lists name 175 and 174 places.'},
        ],
        'note': 'Restricts access by place: the page names the places from which access is supported and names three regions of Ukraine as excepted. It does not itself say that use elsewhere is forbidden, and it has no test of establishment or ownership. Anthropic’s Usage Policy of 2024 forbids giving account access to persons or entities located in unsupported locations, without naming them or linking this page.',
    },
    nf(E1, 'Q16'),
    nf(E1, 'Q17'),
    nf(E1, 'Q18'),
    nf(E1, 'Q19'),
]
OWN = 'To the extent permitted by law, Anthropic reserves the right to not provide its products or services to entities whose majority direct or indirect ownership is attributable to nations other than those listed in our Supported Regions Policy.'
cells += [
    nf(E2, 'Q01', matchesNote='The page prints no date; the version history’s date (2025-09-04) is recorded in the text’s dates, not here.'),
    nf(E2, 'Q03', [COMM]),
    nf(E2, 'Q08'),
    nf(E2, 'Q09', [{'locator': 'Sentence under the sub-heading', 'reason': '“Ownership” refers to the ownership of entities, not to rights in outputs.'}]),
    nf(E2, 'Q11'),
    nf(E2, 'Q12'),
    nf(E2, 'Q13'),
    nf(E2, 'Q14'),
    {
        'text': E2,
        'question': 'Q15',
        'status': 'stated',
        'passages': [
            {'source': P2, 'locator': 'Sentence under the sub-heading', 'quote': OWN},
            {'source': P2, 'locator': 'Heading “API”, list heading', 'quote': 'Countries, regions, and territories where we currently offer commercial API access:'},
            {'source': P2, 'locator': 'Lists of places, entry for Ukraine', 'quote': 'Ukraine (except Crimea, Donetsk, Kherson, Luhansk, and Zaporizhzhia regions)'},
            {'source': P2, 'locator': 'Lists under “API” and “Claude.ai”', 'paraphrase': 'Each list names 175 countries, regions and territories in the capture of 2025-09-05, and 185 in the capture of 2026-09-30 (counts in regions-lists.json).'},
        ],
        'note': 'Restricts access by place: the lists name the places where Anthropic offers API and Claude.ai access, with five regions of Ukraine excepted. The ownership sentence reserves a right to refuse service to entities whose majority ownership is attributable to unlisted nations; it is a reserved right, not a prohibition. The Usage Policy effective 15 September 2025 forbids access “in violation of our Supported Regions Policy” and links this page.',
    },
    nf(E2, 'Q16', [{'locator': 'Sentence under the sub-heading', 'reason': 'Reserves a right not to provide products or services to entities by ownership; it states no condition on which existing access ends and nothing about what follows.'}]),
    nf(E2, 'Q17'),
    nf(E2, 'Q18'),
    nf(E2, 'Q19'),
]
cells += [
    {'text': E3, 'question': 'Q01', 'status': 'stated', 'passages': [{'source': P3, 'locator': 'Page header, “Effective”', 'quote': 'Nov 12, 2026'}], 'note': 'Effective date, printed in the page header with the label “Effective”. The captures of 13 and 16 October 2026 print “Effective May 12, 2026” over the same wording (a date in no entry of the version history); the capture of 23 October and later ones print Nov 12, 2026. The PDF prints no date.'},
    nf(E3, 'Q03'),
    nf(E3, 'Q08'),
    nf(E3, 'Q09'),
    nf(E3, 'Q11'),
    nf(E3, 'Q12'),
    nf(E3, 'Q13'),
    nf(E3, 'Q14'),
    {
        'text': E3,
        'question': 'Q15',
        'status': 'stated',
        'passages': [
            {'source': P3, 'locator': 'First paragraph', 'quote': 'are available only in the countries and regions listed below'},
            {'source': P3, 'locator': 'Second paragraph, first listed case', 'paraphrase': 'Unsupported use includes use by persons while physically located in an unsupported region, including users and personnel of otherwise supported entities.'},
            {'source': P3, 'locator': 'Second paragraph, second listed case', 'quote': 'Use by entities incorporated or headquartered in an unsupported region'},
            {'source': P3, 'locator': 'Second paragraph, third listed case', 'quote': 'Use by entities that are majority-owned or controlled, directly or indirectly, by persons or entities in unsupported regions'},
            {'source': P3, 'locator': 'List of places, entry for Ukraine', 'quote': 'Ukraine (except Crimea, Donetsk, Kherson, Luhansk, and Zaporizhzhia regions)'},
            {'source': P3, 'locator': 'List of places', 'paraphrase': 'One list of 185 countries and regions for all products (apps, API and developer platform, models through cloud platforms and authorised resellers); territories and dependencies of a listed country are also supported (count in regions-lists.json).'},
        ],
        'note': 'Forbids use outside the listed places by location, by place of incorporation or headquarters, and by majority ownership or control, whatever the user’s own location. The Usage Policy effective 12 November 2026 forbids access “in violation of our Supported Regions Policy” and links this page.',
    },
    nf(E3, 'Q16', [{'locator': 'Heading of the list (“where we currently offer access to our products and services”)', 'reason': 'Describes where access is offered; states no condition on which access ends.'}]),
    nf(E3, 'Q17', [], matchesNote='The page header has a “Version history” link (navigation, not a statement in the text about changes).'),
    nf(E3, 'Q18'),
    nf(E3, 'Q19'),
]
d['cells'] = cells
VHL = 'Version history (page data of anthropic.com/legal/supported-regions, 2026-11-25)'
d['published'] = [
    {'text': E1, 'date': '2023-05-12', 'dateBasis': 'version history (effective date of the first version); attested by the capture of the same day', 'evidence': [
        {'source': P3, 'locator': VHL, 'paraphrase': 'The first entry, “Supported countries and regions”, is effective 2023-05-12.'},
        {'source': P1, 'locator': 'Capture of 2023-05-12 02:59', 'paraphrase': 'anthropic.com/supported-countries serves the page with its list of places.'}]},
    {'text': E2, 'date': '2025-09-04', 'dateBasis': 'version history (effective date) and Anthropic’s post of the same day; first attested 2025-09-05', 'evidence': [
        {'source': P3, 'locator': VHL, 'paraphrase': 'The second entry, “Supported Regions Policy”, is effective 2025-09-04.'},
        {'source': POST25, 'locator': 'Date line', 'quote': 'Sep 4, 2025'}]},
    {'text': E3, 'date': '2026-10-08', 'dateBasis': 'announcement (Anthropic’s post of Oct 8, 2026); first attested 2026-10-08; effective 2026-11-12 (printed)', 'evidence': [
        {'source': POST26, 'locator': '“Clarifying our Supported Regions Policy”', 'quote': 'We’ve updated our Supported Regions page to clarify how we enforce this policy.'},
        {'source': 'cap-s-ant-sc-20261008201228', 'locator': 'Capture of 2026-10-08 20:12', 'paraphrase': 'anthropic.com/supported-countries serves the new wording, which the capture of 2026-10-08 07:07 does not have.'}]},
]
d['supersedes'] = [
    {'newer': E2, 'older': E1, 'basis': 'the version history names the 2023 version as the previous version; the same address serves the new text', 'evidence': [
        {'source': P3, 'locator': VHL, 'paraphrase': 'The version effective 2025-09-04 names the version effective 2023-05-12 as its previous version.'},
        {'source': P2, 'locator': 'Capture of 2025-09-05', 'paraphrase': 'anthropic.com/supported-countries serves the page with the ownership sentence, absent from the capture of 2025-09-02.'}]},
    {'newer': E3, 'older': E2, 'basis': 'the version history names the 2025 version as the previous version; the former address now redirects to the new one', 'evidence': [
        {'source': P3, 'locator': VHL, 'paraphrase': 'The version effective 2026-11-12 names the version effective 2025-09-04 as its previous version.'},
        {'source': 'cap-s-ant-sc-20261008201228', 'locator': 'Capture of 2026-10-08 20:12', 'paraphrase': 'anthropic.com/supported-countries serves the new wording; on 2026-11-25 that address answers HTTP 308 to anthropic.com/legal/supported-regions.'}]},
]
d['changes'] = [
    {'id': 'anthropic-supported-regions-2025-09-changes-ownership-statement', 'from': E1, 'to': E2, 'basis': 'publisher_statement', 'derivation': 'explicit', 'questions': ['Q15'],
     'summary': 'Anthropic’s post of 4 September 2025 says it is strengthening its regional restrictions to cover companies whose ownership subjects them to control from jurisdictions where its products are not permitted, including entities more than 50% owned by companies headquartered in unsupported regions. The post names its Terms of Service, not this page; the page’s new wording is recorded separately (…-ownership-text).',
     'premises': [],
     'evidence': [{'source': POST25, 'locator': 'Third paragraph', 'quote': 'This includes entities that are more than 50% owned, directly or indirectly, by companies headquartered in unsupported regions.'}]},
    {'id': 'anthropic-supported-regions-2025-09-changes-ownership-text', 'from': E1, 'to': E2, 'basis': 'document_comparison', 'derivation': 'inferred', 'questions': ['Q15'],
     'summary': 'The September 2025 version adds a sentence reserving a right not to provide products or services to entities whose majority ownership is attributable to nations not listed, and widens the exception for Ukraine from Crimea, Donetsk and Luhansk to Crimea, Donetsk, Kherson, Luhansk and Zaporizhzhia.',
     'premises': [
         'The last capture before the version date (2025-09-02) and the first after it (2025-09-05) were compared after normalisation (tools.mjs cmp) and by their lists (regions-lists.mjs).',
         'The ownership sentence is absent on 2025-09-02 and present on 2025-09-05; the Ukraine entry changes in both lists; no other place is added or removed.',
         'The version history dates the new version 2025-09-04, the date of Anthropic’s post.'],
     'evidence': [
         {'source': 'cap-s-ant-sc-20250902022623', 'locator': 'Lists under “API” and “Claude.ai”, entry for Ukraine', 'quote': 'Ukraine (except Crimea, Donetsk, and Luhansk regions)'},
         {'source': P2, 'locator': 'Sentence under the sub-heading', 'quote': OWN}]},
    {'id': 'anthropic-supported-regions-2026-11-changes-statement', 'from': E2, 'to': E3, 'basis': 'publisher_statement', 'derivation': 'explicit', 'questions': ['Q15'],
     'summary': 'Anthropic’s post of 8 October 2026 on its Usage Policy update says it has updated its Supported Regions page to clarify how it enforces the policy, which prohibits use by people located in an unsupported region, by entities incorporated or headquartered in one, and by entities majority-owned or controlled from those regions.',
     'premises': [],
     'evidence': [
         {'source': POST26, 'locator': '“Clarifying our Supported Regions Policy”', 'quote': 'We’ve updated our Supported Regions page to clarify how we enforce this policy.'},
         {'source': POST26, 'locator': '“Clarifying our Supported Regions Policy”', 'paraphrase': 'The post says the policy prohibits use by people physically located in an unsupported region, by entities incorporated or headquartered in one, and by entities majority-owned or controlled by persons or entities in those regions.'}]},
    {'id': 'anthropic-supported-regions-2026-11-changes-text', 'from': E2, 'to': E3, 'basis': 'document_comparison', 'derivation': 'inferred', 'questions': ['Q01', 'Q15'],
     'summary': 'The November 2026 version replaces the separate API and Claude.ai lists with one list for all products, says the products are available only in the listed places, adds that territories and dependencies of a listed country are supported, and replaces the reserved right on ownership with three cases of unsupported use: physical location, incorporation or headquarters, and majority ownership or control. It prints an effective date; the earlier versions print none.',
     'premises': [
         'The last capture with the 2025 wording (2026-10-08 07:07) and the first with the new wording (2026-10-08 20:12) were compared after normalisation (tools.mjs cmp) and by their lists (regions-lists.mjs).',
         'The 185 places of the new list are the 185 places of each 2025 list in the capture of 2026-10-08 07:07; no place is added or removed.',
         'The new wording is the same from 2026-10-08 to the page served on 2026-11-25 and in the PDF; only the printed effective date changes (May 12, 2026 in captures of 13 and 16 October; Nov 12, 2026 from 23 October).'],
     'evidence': [
         {'source': 'cap-s-ant-sc-20261008070755', 'locator': 'Sentence under the sub-heading', 'paraphrase': 'The 2025 wording reserves a right not to provide products or services to entities by majority ownership, above separate lists for the API and Claude.ai.'},
         {'source': P3, 'locator': 'First paragraph', 'quote': 'are available only in the countries and regions listed below'}]},
]
d['editions'] = [
    {'inventory': 'D07', 'decision': 'three editions confirmed', 'text': f'{E1}, {E2}, {E3}', 'note': 'Lead from the Pack 1 cross-family check (Part D, D07), which read the edition effective 12 November 2026. The page’s version history lists three versions (2023-05-12, 2025-09-04, 2026-11-12), each recorded as an edition; the earlier two have no PDF and no address of their own, so their texts come from captures of anthropic.com/supported-countries. The live page was served with the country code FI; the version history names one region identifier for all three versions, so no region-specific edition was found.'},
]
d['omissions'] = [
    'The lists of places are not reproduced; regions-lists.json records their counts and the places added or removed between the captures read. Changes between captures that were not read (about 450 captures of anthropic.com/supported-countries, 2023–2026) are not recorded; the list changes are therefore bounded by the captures read, not dated.',
    'The page anthropic.com/supported-countries before 2023-05-12 (no capture) and any Anthropic list of supported places for Claude.ai before the capture of 2024-05-10 (the earlier captures have one list) were not found.',
    'Anthropic’s Terms of Service, which the post of 4 September 2025 names as the place of the restriction, are out of scope (scope decision on general terms).',
]
d['retrievalFailures'] = []
d['openQuestions'] = [
    'Kind of text: Anthropic labels the page “Type: Policy, Audience: All users”, and the Usage Policy of 2025 and 2026 forbids access in violation of it and links it. Recommended: a policy (13 questions), as its own column, subtype Usage policy; not a qualifying statement (it names no government or defence users).',
    'The 2023 version as an edition: it is a list of places under the heading “Supported countries and regions”, which the version history counts as the first version of the policy. Recommended: record it as the first edition of the column, as the version history does.',
    'Q15 of the 2023 version: it names the places from which access is supported and three excepted regions of Ukraine, but does not say that use elsewhere is forbidden. Recommended: stated (it restricts access by named place); partly if a list of supported places without a prohibition is read as weaker than the criterion.',
    'The admitted Q15 cells of Anthropic’s Usage Policy (records in data/claims.json from Pack 1): recommended no change of status; at the admission of this supplement, a note correction (patch) naming the Supported Regions Policy edition each Usage Policy edition links or does not link. See the review note.',
]
json.dump(d, open(PATH, 'w', encoding='utf8'), ensure_ascii=False, indent=2)
