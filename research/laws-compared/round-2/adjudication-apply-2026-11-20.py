# Applies the adjudication of the cross-family check of round 2
# (../cross-family-check-2-2026-11-19.json, Codex) to the drafts. Run once from
# research/laws-compared/round-2/; each edit asserts the text it replaces, so a second run fails.
# The adjudication is recorded in review/laws-compared-2-adjudication-2026-11-20.md.
# Rule (2026-11-02, first round): the drafting family does not overrule the checker on a cell's
# status; it applies the checker's status or holds the cell with both reasons.
import json


def load(g):
    return json.load(open(f'drafts/{g}.json', encoding='utf8'))


def save(g, d):
    with open(f'drafts/{g}.json', 'w', encoding='utf8', newline='\n') as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
        f.write('\n')


def cell(d, i, q):
    return next(c for c in d['cells'] if c['instrument'] == i and c['question'] == q)


def sub(obj, key, old, new):
    assert obj[key].count(old) == 1, (key, old[:60])
    obj[key] = obj[key].replace(old, new)


# ---------- Korea ----------
kr = load('korea')
# L2-153: the "enacted" page (efYd 2026-01-22) is the version in force on 22 January 2026; it
# already carries Act No. 21065's change to Article 38(1) and the supplementary provisions of
# Acts Nos. 21065 and 21311. Its header names the enacting act, so the quotations stand.
for q in ('Q10', 'Q11'):
    for p in cell(kr, 'kr-ai-basic-act', q)['passages']:
        if p['locator'] == 'Version header of the enacted text':
            p['locator'] = 'Version header of the version in force from 22 January 2026'
save('korea', kr)

src = json.load(open('drafts/sources.json', encoding='utf8'))
s = next(x for x in src if x['key'] == 'kr-aibasic-enacted')
sub(s, 'title', 'as enacted (법률 제20676호, 2025. 1. 21.)',
    'version in force from 22 January 2026, headed with the enacting act (법률 제20676호, 2025. 1. 21.)')
sub(s, 'version', 'Used to read the enacted wording of Articles 32, 40 and 43 (identical to the consolidated text) and the enacting act\'s supplementary provisions.',
    'Not a snapshot of the act as promulgated: this version already carries Act No. 21065\'s change to Article 38(1) (국가데이터처장) and the supplementary provisions of Acts Nos. 21065 and 21311 (cross-family check, 2026-11-19). Used for the version header and the enacting act\'s supplementary provisions; Articles 32, 40 and 43 read the same here and in the consolidated text, and neither later act marks them as amended.')
sub(s, 'role', 'the act as enacted, for its promulgation and effect provisions',
    'the version in force from 22 January 2026, for the enacting act\'s promulgation and effect provisions')
with open('drafts/sources.json', 'w', encoding='utf8', newline='\n') as f:
    json.dump(src, f, ensure_ascii=False, indent=2)
    f.write('\n')

# ---------- Japan ----------
jp = load('japan')
# L2-021: status kept (not found); the note carries the borderline itself.
c = cell(jp, 'jp-ai-promotion-act', 'Q06')
assert c['status'] == 'not-found'
sub(c, 'note', 'by anyone other than the developer was found.',
    'by anyone other than the developer was found. Borderline: the state\'s research and analysis of cases of rights infringement, followed by guidance to businesses (Article 16), could be read as an outside look at developers\' practices; it is set aside below because it names no assessment of a model or of a developer.')
save('japan', jp)

# ---------- China ----------
cn = load('china')
# L2-031: Article 23 defines the technology first; providers and supporters are the second and third.
c = cell(cn, 'cn-deep-synthesis', 'Q01')
assert c['passages'][0]['locator'] == 'Article 23, third and fourth definitions (第二十三条)'
c['passages'][0]['locator'] = 'Article 23, second and third definitions (第二十三条)'

# L2-035: Article 20 says "develop and launch"; it does not say "before".
c = cell(cn, 'cn-deep-synthesis', 'Q05')
sub(c, 'note', 'Article 20 adds a security assessment, under relevant state provisions, before new products, applications or functions with public-opinion attributes or social mobilisation capacity are launched.',
    'Article 20 adds a security assessment, under relevant state provisions, where providers develop and launch (开发上线) new products, applications or functions with public-opinion attributes or social mobilisation capacity; it does not say whether before or after launch.')

# L2-036: held. Checker stated; preparer partly, as the first round read the same wording.
c = cell(cn, 'cn-deep-synthesis', 'Q06')
assert c['status'] == 'partly'
sub(c, 'note', 'This is an inspection of the service, not a required assessment of the model.',
    'This is an inspection of the service, not a required assessment of the model; the first round read the same wording in the Interim Measures (Article 19) as partly.')
c['note'] += ' Held: see the cell’s held record.'
c['held'] = {
    'preparerStatus': 'partly',
    'checkerStatus': 'stated',
    'checkerReason': 'Article 21(1) assigns the cyberspace, telecommunications and public-security authorities supervision and inspection of deep-synthesis services, and providers and technical supporters must cooperate with technical and data support. Q06 covers assessment of a developer’s practices as well as of the model, so rejecting stated because the object is the service is too narrow (cross-family check 2026-11-19, L2-036 and L2-111).',
    'preparerReason': 'Supervision and inspection (监督检查) is the general supervisory power of the authorities; it names no assessment of a model or of risk practices, unlike Article 28 of the Algorithmic Recommendation Provisions, which names security assessment (安全评估). The first round read the same wording in Article 19 of the Interim Measures, with the same duty to cooperate, as partly, and that cell is admitted.',
    'recommendation': 'Partly, so that the same wording has one status in both Chinese rows that use it. If the maintainer reads supervisory inspection of a service as an assessment of practices, apply stated here and revisit the admitted Interim Measures Q06 in the same way.',
}

# L2-037: checker's status applied (stated), on the reading that rule 3 covers 及时 where it
# qualifies the report itself; decision 7 asks the maintainer to confirm that reading.
c = cell(cn, 'cn-deep-synthesis', 'Q07')
assert c['status'] == 'partly'
c['status'] = 'stated'
c['note'] = ('A duty of providers to report discovered illegal and harmful information to the cyberspace departments and other competent departments “promptly” (及时), a word that here qualifies the report itself (Article 10(3)). Stated on the reading that rule 3, under which “without undue delay” counts as a stated deadline, covers 及时 where it qualifies the report: a qualitative deadline, not a number of hours or days. The Provisions do not define incidents; the reports concern discovered content. Article 11 adds a report of false information, where 及时 stands before the rebuttal measures. In the Interim Measures, which the first round read as partly, 及时 qualifies the disposal measures, not the report. '
             'If the maintainer does not extend rule 3 to 及时, this cell is partly (decision 7).')

# L2-046: quote the duty-bearer's term (Article 7); qualify "no tiers". The Article 2 quotation is
# shortened to keep the source within its 400-character budget.
c = cell(cn, 'cn-algorithm-recommendation', 'Q01')
p = c['passages'][0]
assert p['quote'].startswith('应用算法推荐技术提供互联网信息服务')
p['quote'] = '应用算法推荐技术提供互联网信息服务（以下简称算法推荐服务） … 利用生成合成类…等算法技术向用户提供信息'
p['translation'] = 'using algorithmic recommendation technology to provide internet information services (algorithmic recommendation services) … providing information to users with generative and synthetic … and other algorithmic technologies'
c['passages'].append({
    'source': 'cn-algorec',
    'locator': 'Article 7 (第七条)',
    'quote': '算法推荐服务提供者应当落实算法安全主体责任',
    'translation': 'Providers of algorithmic recommendation services shall fulfil their primary responsibility for algorithm security',
})
c['note'] = ('The duties fall on 算法推荐服务提供者 (providers of algorithmic recommendation services), a term the Provisions use without a separate definition; Article 7, quoted, is the first duty addressed to them. Article 2(2) names generative and synthetic, personalised push, ranking and selection, search and filtering, and scheduling and decision-making algorithms. '
             'There are no model-scale tiers. Article 23 provides for graded and classified management (分级分类管理) of providers by public-opinion attributes or social mobilisation capacity, content category, user scale, importance of the data processed and degree of intervention in user behaviour; Articles 24 and 27 add duties for providers with public-opinion attributes or social mobilisation capacity.')

# L2-052: status unchanged; the reason for partly is the missing deadline alone.
c = cell(cn, 'cn-algorithm-recommendation', 'Q07')
sub(c, 'note', 'Partly: the report concerns content, not incidents involving the model or algorithm, and no deadline is stated for the report (“immediately”, 立即, qualifies stopping transmission).',
    'Partly: no deadline is stated for the report (“immediately”, 立即, qualifies stopping transmission). The Provisions do not define incidents; the report concerns discovered illegal information.')

# L2-053: checker's status applied (partly). The filing documents the service and its algorithm.
c = cell(cn, 'cn-algorithm-recommendation', 'Q08')
assert c['status'] == 'stated'
c['status'] = 'partly'
sub(c, 'note', 'Applies to providers with public-opinion attributes or social mobilisation capacity; the filing is of the algorithm and service, and includes an algorithm self-assessment report.',
    'Applies to providers with public-opinion attributes or social mobilisation capacity; the filing is of the algorithm and service, and includes an algorithm self-assessment report. Partly: information about the service and its algorithm, not documentation of each model; the deep-synthesis row and the first round’s Interim Measures row read the same filing as partly.')

# L2-058: "per case" is not in Article 31.
c = cell(cn, 'cn-algorithm-recommendation', 'Q13')
sub(c, 'note', 'a fine of up to 100,000 yuan per case.', 'a fine of not less than 10,000 and not more than 100,000 yuan; the article states no unit (such as per case or per day).')

cn['openQuestions'] = [
    'Deep Synthesis Q06 is held (adjudication 2026-11-20): the checker reads Article 21’s supervision and inspection as an assessment of practices (stated); the preparer keeps partly, as the first round read the same wording in the Interim Measures. Recommendation: partly.',
    'Algorithmic Recommendation Q06 is stated because Article 28(1) makes security assessment of the service a task of the authorities (依法开展); both families read it so. The assessment is of the service and its timing is not stated.',
    'Deep Synthesis Q07 is stated on the reading that rule 3 covers 及时 where it qualifies the report (adjudication 2026-11-20, the checker’s status); partly if the maintainer does not extend rule 3. Algorithmic Recommendation Q07 stays partly: no deadline qualifies its report.',
    'The Algorithmic Recommendation Provisions address services that rank, push, filter or generate information; whether a page about frontier and general-purpose models should show them is a decision for the maintainer. Recommendation: show both Chinese rows, because the Interim Measures and the Deep Synthesis Provisions route generative-AI filing through Article 24 of the Algorithmic Recommendation Provisions; the standing notes say whom they address.',
]
save('china', cn)

# ---------- Colorado ----------
co = load('colorado')
# L2-062: the listed technologies are excluded only unless they make or substantially contribute.
c = cell(co, 'co-sb24-205', 'Q02')
sub(c, 'note', 'with listed exclusions (6-1-1701 (9)(b)), including natural-language technology that informs, refers or answers questions under an accepted use policy prohibiting discriminatory or harmful content.',
    'with listed exclusions (6-1-1701 (9)(b)), including natural-language technology that informs, refers or answers questions under an accepted use policy prohibiting discriminatory or harmful content; the listed technologies are excluded unless, when deployed, they make or are a substantial factor in making a consequential decision (6-1-1701 (9)(b)(II)).')

# L2-068: the developer-deployer exception.
c = cell(co, 'co-sb24-205', 'Q08')
sub(c, 'note', 'Trade secrets are excepted (6-1-1702 (6)).',
    'Trade secrets are excepted (6-1-1702 (6)). A developer that is also the deployer need not generate the documentation unless the system is provided to an unaffiliated deployer (6-1-1702 (3)(b)).')

# L2-073: no private right of action under the part; other-law rights preserved.
c = cell(co, 'co-sb24-205', 'Q13')
sub(c, 'note', 'There is no private right of action (6-1-1706 (6)).',
    'The part provides no basis for a private right of action (6-1-1706 (6)) and does not affect rights, claims or remedies available at law or in equity (6-1-1706 (5)). SB 26-189 gives its re-enacted 6-1-1706 (6), a joinder rule, effect on passage (14 May 2026); the acts do not say how that bears on this subsection before 1 January 2027 (see the versions).')

# L2-076: the preceding-developer exclusion is conditional; the component limb is wider.
c = cell(co, 'co-sb26-189', 'Q01')
sub(c, 'note', 'Also developers of a component designed or contracted for use in a covered ADMT,',
    'Also developers of a component designed, marketed, intended, documented, advertised, configured or contracted to be used as part of a covered ADMT,')
sub(c, 'note', 'a preceding developer whose ADMT an unaffiliated person modifies,',
    'a preceding developer whose ADMT an unaffiliated person modifies in a manner that changes its intended, documented, marketed, advertised, configured or contracted use,')

# L2-146: the awareness limb and both limbs of "materially influence".
c = cell(co, 'co-sb26-189', 'Q02')
sub(c, 'note', 'The documentation duty applies only where the ADMT was marketed, configured, contracted, sold or licensed for that use (6-1-1702 (3)).',
    '“Materially influence” requires both that an output is a non-de-minimis factor used in making the decision and that it affects the outcome (6-1-1701 (13)(a)). The documentation duty applies only where the ADMT was marketed, advertised, configured, contracted, sold or licensed for that use (6-1-1702 (3)); the section applies where a developer creates a covered ADMT intended or contracted for consequential decisions, or becomes aware that it is so used consistently with its intended and contracted uses (6-1-1702 (5)).')

# L2-083: retention is a minimum.
c = cell(co, 'co-sb26-189', 'Q08')
sub(c, 'note', 'records kept for three years (6-1-1702 (4)).',
    'records kept for at least three years after their creation, or longer where other law requires (6-1-1702 (4)).')

# L2-088: cure and knowing violations as the act words them.
c = cell(co, 'co-sb26-189', 'Q13')
sub(c, 'note', 'Before an action, the Attorney General issues a notice of violation where a cure is possible, and may sue if the violation is not cured within sixty days; no cure period for knowing or repeated violations (6-1-1706 (3), repealed 1 January 2030). No new private right of action (6-1-1709 (1)).',
    'Before an action, the Attorney General issues a notice of violation if the Attorney General deems a cure possible, and may sue if the violation is not cured within sixty days; no cure period is required where the Attorney General finds and can demonstrate a knowing or repeated violation (6-1-1706 (3), repealed 1 January 2030). No new private right of action (6-1-1706 (4), 6-1-1709 (1)); existing rights and remedies are not limited (6-1-1706 (4)).')

# L2-090: conditions on the other-law routes.
c = cell(co, 'co-sb26-189', 'Q15')
sub(c, 'note', 'Notices under federal credit law (6-1-1704 (6)) and FERPA processes (6-1-1704 (9), 6-1-1705 (2)) also satisfy the act\'s notice duties.',
    'The deemed compliance does not extend to insurers\' uses of covered ADMT in employment (6-1-1708 (2)). A creditor\'s notice under federal credit law satisfies the act\'s notice or disclosure duties only if it also meets them (6-1-1704 (6)(a)); FERPA processes are recognised on the terms of 6-1-1704 (9) and 6-1-1705 (2).')

co['openQuestions'] = [
    co['openQuestions'][0],
    'SB 24-205 Q05 stays partly (adjudication 2026-11-20): a duty of care and a duty to document how the system was evaluated, read as the first round read the framework-based assessments of SB 53 and New York; EO 14110 Q05 (not found) concerned reporting the results of any testing conducted. Both families agree.',
    co['openQuestions'][2],
    'How SB 26-189 relates to SB 24-205 (adjudication 2026-11-20): SB 26-189 repeals and re-enacts part 17 from 1 January 2027 and applies to consequential decisions made on or after that date (Section 5 (1), (3)); three re-enacted subsections take effect on passage (Section 5 (2)), among them 6-1-1706 (6), which replaces SB 24-205\'s bar on a private right of action with a joinder rule. The acts do not say how those subsections operate beside part 17 as SB 24-205 left it before 1 January 2027. Recommendation: record the provisions and add no statement of which text applies.',
]
save('colorado', co)

# ---------- Instruments ----------
ins = json.load(open('drafts/instruments.json', encoding='utf8'))
by = {i['id']: i for i in ins['instruments']}
v = by['kr-ai-basic-act']['versions']
i = next(n for n, x in enumerate(v) if x.startswith('Administrative rules (고시)'))
v[i] += (' A draft of the Article 32 notice, 인공지능 안전성 확보 의무 이행방법에 관한 고시(안), is the subject of an industry association\'s consultation comment of 24 August 2026 (found by a web search on 2026-11-20; a lead, not evidence). Neither the draft nor a final notice was read.')
v = by['cn-deep-synthesis']['versions']
i = next(n for n, x in enumerate(v) if x.startswith('The Measures for Labelling'))
v[i] = v[i].rstrip('.') + ' (read in the first round; not re-read for this pack).'
v = by['co-sb24-205']['versions']
i = next(n for n, x in enumerate(v) if x.startswith('SB 26-189 (Chapter 131'))
v[i] = v[i].rstrip('.') + '. Three re-enacted subsections take effect on passage (its Section 5 (2)): 6-1-1704 (4) and 6-1-1705 (3) (Attorney General rules) and 6-1-1706 (6), a joinder rule, where SB 24-205\'s 6-1-1706 (6) bars a private right of action. The acts do not say how those subsections operate beside part 17 as SB 24-205 left it before 1 January 2027; this pack does not resolve it.'
v = by['co-sb26-189']['versions']
v[0] = v[0].rstrip('.') + '. Section 5 (3): the act applies to consequential decisions made on or after 1 January 2027.'
with open('drafts/instruments.json', 'w', encoding='utf8', newline='\n') as f:
    json.dump(ins, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('applied')
