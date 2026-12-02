# Applies the same-family audit's corrections (audit/findings.json, 2026-11-24)
# and the adjudication of its uncertain cases to the drafts. Run once, from the
# repository root: python -I research/model-release-terms/pack-1/audit/apply-fixes.py
import json
from pathlib import Path

D = Path('research/model-release-terms/pack-1/drafts')


def load(g):
    return json.loads((D / f'{g}.json').read_text(encoding='utf8'))


def save(g, d):
    with open(D / f'{g}.json', 'w', encoding='utf8', newline='\n') as f:
        f.write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')


def cell(d, text, q):
    return next(c for c in d['cells'] if c['text'] == text and c['question'] == q)


# Meta: Q14 of both statements stays partly (uncertain; adjudicated), note extended.
d = load('meta')
for t in ['meta-llama-national-security-2024-11', 'meta-llama-national-security-2025-09']:
    c = cell(d, t, 'Q14')
    c['note'] += ' The uses it describes (defence and national-security applications) are of the kind the Acceptable Use Policy lists under military and warfare; the statement does not mention the policy. Kept as partly, the same for both statements; raised for the cross-family check.'
ch = next(x for x in d['changes'] if x['id'] == 'meta-llama-aup-2024-09-changes-weapons-statutes')
ch['premises'] = [
    ch['premises'][0],
    ch['premises'][1],
    'The change is attested in the three GitHub files of the 2024 wording; the live Llama 3.2 page as served on 2026-11-24 (live-llama3_2) omits the two statutes (see the text\'s silent-edit record).',
    'The two editions are not successive: each is incorporated by its own model generation\'s licence (read in Pack 2), so neither supersedes the other.',
]
save('meta', d)

# Mistral: in the February and May 2025 primary captures the high-risk item is the second example.
d = load('mistral')
for t in ['mistral-usage-policy-2025-02', 'mistral-usage-policy-2025-05']:
    for q in ['Q11', 'Q12', 'Q14']:
        c = cell(d, t, q)
        for p in c.get('passages', []):
            p['locator'] = p['locator'].replace('third example', 'second example')
        for s in c.get('search', {}).get('setAside', []):
            s['locator'] = s['locator'].replace('third example', 'second example')
save('mistral', d)

# OpenAI.
d = load('openai')
c = cell(d, 'openai-department-of-war-agreement-2026-03-02', 'Q14')
c['passages'].append({'source': 'o10-dow', 'locator': 'Update on March 2, 2026, second paragraph', 'quote': 'Any services to those agencies would require a new agreement.'})
c['note'] += ' The update adds agreed language barring intentional domestic surveillance of US persons and nationals (Q13), and says the department affirmed that its intelligence agencies, such as the NSA, will not use the services; services to them would need a new agreement.'
c = cell(d, 'openai-department-of-war-agreement-2026-03-02', 'Q12')
c['note'] += ' The update of March 2 says the services will not be used by the department\'s intelligence agencies such as the NSA without a new agreement.'
c = cell(d, 'openai-national-security-principles-2026-07', 'Q14')
c['passages'][0]['locator'] = 'p. 2, first paragraph (after the p. 1 list of uses not supported)'
c['passages'][1]['locator'] = 'pp. 2–3, principle 2'
c = cell(d, 'openai-national-security-principles-2026-07', 'Q12')
c['passages'][0]['locator'] = 'p. 5, end of the section on uses not supported'
save('openai', d)

# Anthropic.
d = load('anthropic')
c = cell(d, 'anthropic-usage-policy-2024-06-06', 'Q14')
for p in c['passages']:
    if p['locator'] == 'Same section, last item':
        p['locator'] = 'Do Not Use for Criminal Justice, Law Enforcement, Censorship or Surveillance Purposes, last item'
c['note'] = c['note'].replace(' Whether any such contract exists is not recorded.', ' This edition has no passage on contracts with governmental customers.')
c = cell(d, 'anthropic-usage-policy-2024-06-26', 'Q14')
for p in c['passages']:
    if p['locator'] == 'Same section, last item':
        p['locator'] = 'Do Not Use for Criminal Justice, Law Enforcement, Censorship or Surveillance Purposes, last item'
c = cell(d, 'anthropic-department-of-war-statement-2026-02', 'Q14')
c['note'] = 'Describes contract terms with a defence user: the statement says two uses (mass domestic surveillance, fully autonomous weapons) have never been included in Anthropic\'s contracts with the department and should not be, and that its models will be available on the terms it has proposed; it does not set out the other terms. It says the department seeks \"any lawful use\". Whether the contracts contain these terms is not recorded.'
c = cell(d, 'anthropic-department-of-war-statement-2026-02', 'Q12')
c['passages'][0]['locator'] = 'Second paragraph'
c = cell(d, 'anthropic-usage-policy-2026-11', 'Q11')
c['passages'][1]['paraphrase'] = c['passages'][1]['paraphrase'].replace('and any work on biological, chemical, radiological or nuclear weapons', 'and designing, synthesising, producing, acquiring, operating, testing, deploying or planning the deployment of biological, chemical, radiological or nuclear weapons')
chs = d['changes']
i = next(k for k, x in enumerate(chs) if x['id'] == 'anthropic-usage-policy-2025-09-changes-law-enforcement')
old = chs[i]
old['summary'] = 'Anthropic\'s post of 15 August 2025 says the law-enforcement language, which listed exceptions for back-office and analytical applications, was rewritten to be clearer, does not change what is allowed or prohibited, and keeps support for the back-office and analytical uses already permitted.'
chs.insert(i + 1, {
    'id': 'anthropic-usage-policy-2025-09-changes-law-enforcement-text',
    'from': old['from'],
    'to': old['to'],
    'basis': 'document_comparison',
    'derivation': 'inferred',
    'questions': ['Q13', 'Q14'],
    'summary': 'By comparison of the texts, the September 2025 edition replaces the prohibition on any official local, state or national law-enforcement application, with its listed permitted applications, by a prohibition on law-enforcement applications that violate or impair liberty, civil liberties or human rights.',
    'premises': ['Both editions read in full.', 'The June 2024 list of permitted law-enforcement applications has no counterpart in the September 2025 text.', 'The publisher\'s statement that this does not change what is allowed is recorded separately (anthropic-usage-policy-2025-09-changes-law-enforcement); this record describes only the wording.'],
    'evidence': [
        {'source': 'cap-ant-20240627141051', 'locator': 'Do Not Use for Criminal Justice, Law Enforcement, Censorship or Surveillance Purposes, last item', 'quote': 'Use the model for any official local, state or national law enforcement application.'},
        {'source': 'cap-ant-20250918204733', 'locator': 'Do Not Use for Criminal Justice, Censorship, Surveillance, or Prohibited Law Enforcement Purposes, last item', 'quote': 'Utilize models as part of any law enforcement application that violates or impairs the liberty, civil liberties, or human rights of natural persons'},
    ],
})
old['questions'] = ['Q13', 'Q14']
save('anthropic', d)

# xAI: Q13 (uncertain; adjudicated as stated where a passage names spying or stalking of people),
# applied to every edition that names them; Q15 notes.
d = load('xai')
for t, quote, loc in [
    ('xai-aup-2025-01', 'Espionage, spying, stalking', '\"Comply with the law\", last example'),
    ('xai-aup-2026-06', 'Engaging in stalking, doxing, or phishing', '\"Causing harm or engaging in abusive activity\", stalking item'),
    ('xai-aup-2026-08', 'Engaging in stalking, doxing, or phishing', '\"Causing harm or engaging in abusive activity\", stalking item'),
]:
    c = cell(d, t, 'Q13')
    c.clear()
    c.update({
        'text': t,
        'question': 'Q13',
        'status': 'stated',
        'passages': [{'source': next(x for x in d['texts'] if x['id'] == t)['primary'], 'locator': loc, 'quote': quote}],
        'note': 'Spying on and stalking people are listed among illegal or abusive activities, read here as surveillance and tracking of people; the policy names no policing, law-enforcement or biometric use. Espionage is also listed. Adjudicated after the same-family audit (uncertain case); raised for the cross-family check.',
    })
for t in ['xai-aup-2026-06', 'xai-aup-2026-08']:
    c = cell(d, t, 'Q15')
    c['note'] = ('Restricts operating in regions where the Service is not offered' if t.endswith('06') else 'Restricts offering the Service in regions where it is not offered') + ' (the regions are not named) and forbids violating laws on exporting data or software to and from the United States or other countries; no excluded place and no export-control or sanctions list is named.'
d['openQuestions'] = ['xAI lists spying and stalking (2025) and stalking (2026) among illegal or abusive activities. After the same-family audit the pack reads them as surveillance and tracking of people (Q13 stated); espionage alone is not counted under Q12 or Q13. The September 2024 edition names doxing only and stays not found.']
save('xai', d)
print('applied')
