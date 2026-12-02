# Cross-family check: Laws compared, round 2

Checker: OpenAI Codex (GPT-6 family; exact runtime version not exposed). Date: 2026-11-19.

Method: Sequential source-first blind answers, committed after each authorised brief file; independently retrieved original-language official sources over direct HTTP using curl, with byte hashes before in-memory text extraction. No excluded research, review or application data opened before all Part A/B answers were committed. Committed answers are preserved; later interpretations are comparison entries. Requests were sequential; the three Colorado bill-page requests were not explicitly gated at five seconds, so the requested minimum per-host interval cannot be certified for that batch. Source files were never saved. Full repository checks ran only after the blind boundary.

Actual coverage: 90/90 blind Part A cells, 68/68 direct Part B items (62 quoted cells, 78 quotations and six version records), 90/90 comparisons, 13/13 named official source resources. Version/implementing-instrument completeness remains bounded. Final comparison: 73 agree, 15 partly, 2 disagree. This is a machine check, not admission or human acceptance.

## Part A — file 1

### L2-001 · kr-ai-basic-act:Q01

Status: **stated**. Article 32 addresses 인공지능사업자 in the decree-defined safety tier. Separate 고영향 인공지능 (high-impact) and 생성형 인공지능 (generative) tiers have other duties; those are not substituted for Article 32.

[kr-aibasic] Arts 2(7), 32(1) (unpaginated official HTML/XML): “인공지능개발사업자: 인공지능을 개발하여 제공하는 자”

English: AI development business: develops and provides AI; AI utilisation business: supplies AI products or services using the former’s AI. [Rendering covers the excerpts together.]

[kr-aibasic] Arts 2(7), 32(1) (unpaginated official HTML/XML): “인공지능이용사업자: 가목의 사업자가 제공한 인공지능을 이용하여 인공지능제품 또는 인공지능서비스를 제공하는 자”

English: AI development business: develops and provides AI; AI utilisation business: supplies AI products or services using the former’s AI. [See rendering of companion excerpt.]

### L2-002 · kr-ai-basic-act:Q02

Status: **stated**. Compute is conjunctive with state-of-the-art technology and a risk of widespread, serious effects on life, bodily safety and fundamental rights. It is not a compute-only threshold.

[kr-decree] Art 24(1)(1)–(3) (unpaginated official HTML/XML): “다음 각 호의 기준을 모두 충족하는 인공지능시스템”

English: Systems meeting ALL following criteria; cumulative training computation at least 10^26 floating-point operations. [Rendering covers the excerpts together.]

[kr-decree] Art 24(1)(1)–(3) (unpaginated official HTML/XML): “학습에 사용된 누적 연산량이 10의 26승 부동소수점연산 이상일 것”

English: Systems meeting ALL following criteria; cumulative training computation at least 10^26 floating-point operations. [See rendering of companion excerpt.]

### L2-003 · kr-ai-basic-act:Q03

Status: **partly**. Mandatory risk-management system; Article 32 does not expressly call it a written framework. Article 34(1)(5) documents concern the separate high-impact tier.

[kr-aibasic] Art 32(1)(1)–(2) (unpaginated official HTML/XML): “인공지능 수명주기 전반에 걸친 위험의 식별ㆍ평가 및 완화”

English: Identify, assess and mitigate risks throughout the AI lifecycle; establish a risk-management system monitoring and responding to AI safety incidents. [Rendering covers the excerpts together.]

[kr-aibasic] Art 32(1)(1)–(2) (unpaginated official HTML/XML): “인공지능 관련 안전사고를 모니터링하고 대응하는 위험관리체계 구축”

English: Identify, assess and mitigate risks throughout the AI lifecycle; establish a risk-management system monitoring and responding to AI safety incidents. [See rendering of companion excerpt.]

### L2-004 · kr-ai-basic-act:Q04

Status: **partly**. Submission of results is explicit, but is not submission/publication of a written framework as asked in Q03. High-impact publication under decree Article 27 is a different tier.

[kr-aibasic] Art 32(2) (unpaginated official HTML/XML): “인공지능사업자는 제1항 각 호에 따른 사항의 이행 결과를 과학기술정보통신부장관에게 제출하여야 한다.”

English: The AI business must submit implementation results under paragraph 1 to the Minister of Science and ICT.

### L2-005 · kr-ai-basic-act:Q05

Status: **stated**. Duty applies to the Article 32 safety tier, not a claim of observed compliance.

[kr-aibasic] Art 32(1)(1) (unpaginated official HTML/XML): “인공지능 수명주기 전반에 걸친 위험의 식별ㆍ평가 및 완화”

English: Identify, assess and mitigate risks throughout the AI lifecycle.

### L2-006 · kr-ai-basic-act:Q06

Status: **partly**. Ministerial investigation is permitted on discovered/suspected breaches or complaints, including Article 32. Not a mandatory external model assessment. Voluntary certification under Article 30 is distinct.

[kr-aibasic] Art 40(1)–(2) (unpaginated official HTML/XML): “관련 자료를 제출하게 하거나, 소속 공무원으로 하여금 필요한 조사를 하게 할 수 있다.”

English: May require relevant materials or have officials conduct necessary investigations.

### L2-007 · kr-ai-basic-act:Q07

Status: **not-found**. Article 32(1)(2) requires incident monitoring and response; paragraph 2 submits implementation results, not an express incident-triggered report and deadline.

Search: Read Act Arts 1–43 and supplementary provisions; decree Arts 1–33 and supplementary provisions; searched 사고, 보고, 신고, 제출, 지체. Set aside Art 32(2) implementation reporting and Art 36 domestic-agent notification because neither states incident reporting to an authority.

### L2-008 · kr-ai-basic-act:Q08

Status: **stated**. Information concerns compliance with safety measures for qualifying systems; Article 32 itself does not state a per-model public report or precise submission trigger. Output notices under Article 31 are separate.

[kr-aibasic] Art 32(2) (unpaginated official HTML/XML): “제1항 각 호에 따른 사항의 이행 결과를 과학기술정보통신부장관에게 제출하여야 한다.”

English: Must submit implementation results for paragraph 1 to the Minister of Science and ICT.

### L2-009 · kr-ai-basic-act:Q09

Status: **not-found**. A complaint can trigger investigation under Article 40(1)(2), but this does not establish a protected whistleblower channel or prohibit retaliation.

Search: Read Act Arts 1–43, decree Arts 1–33 and supplementary provisions; searched 신고, 불이익, 보복, 제보, 보호. Set aside Art 40(1)(2) complaints (no reporter protection) and Art 16(4) procurement-official liability relief (not reporting). No conclusion about other Korean laws.

### L2-010 · kr-ai-basic-act:Q10

Status: **stated**. Official promulgation/enactment record dated 2025-01-21; not a parliamentary-passage date. The supplied as-enacted page warns that it incorporates amendments promulgated before commencement.

[kr-aibasic-enacted] Header; supplementary provisions heading (unpaginated official HTML/XML): “법률 제20676호, 2025. 1. 21., 제정”

English: Act No. 20676, 21 January 2025, enactment.

### L2-011 · kr-ai-basic-act:Q11

Status: **stated**. General commencement 2026-01-22 is confirmed by the official header, not inferred from a publication date. Digital-medical-device portion of Art 2(4)(d) separately commences 2026-01-24. Consolidated versions commence on their own amendment dates.

[kr-aibasic-enacted] Supplementary provisions Art 1 (unpaginated official HTML/XML): “이 법은 공포 후 1년이 경과한 날부터 시행한다.”

English: This Act enters into force when one year has elapsed after promulgation.

### L2-012 · kr-ai-basic-act:Q12

Status: **not-found**. No separate transition/application date for Article 32 duties was found. Commencement is not reclassified as application.

Search: Read Act supplementary provisions for Nos 20676, 21065, 21311 and decree supplementary provisions for Nos 36053, 36506, 36580; searched 시행, 적용, 유예, 경과, 기존. Set aside institutional transitional rules and the digital-medical-device definition exception, neither postponing Article 32 duties.

### L2-013 · kr-ai-basic-act:Q13

Status: **stated**. For Article 32, the stated maximum attaches to failure to obey the subsequent order, not directly every underlying safety-duty breach. Art 42 criminal confidentiality penalty is not a developer safety penalty.

[kr-aibasic] Art 43(1), item 3 (unpaginated official HTML/XML): “3천만원 이하의 과태료”

English: Administrative fine up to 30 million won; persons failing to comply with an Article 40(3) cessation or corrective order. [Rendering covers the excerpts together.]

[kr-aibasic] Art 43(1), item 3 (unpaginated official HTML/XML): “제40조제3항에 따른 중지명령이나 시정명령을 이행하지 아니한 자”

English: Administrative fine up to 30 million won; persons failing to comply with an Article 40(3) cessation or corrective order. [See rendering of companion excerpt.]

### L2-014 · kr-ai-basic-act:Q14

Status: **stated**. Ministerial investigation/correction under Article 40 and fine collection under Article 43(2).

[kr-aibasic] Art 40(1), (3) (unpaginated official HTML/XML): “과학기술정보통신부장관은”

English: The Minister of Science and ICT may order measures necessary to stop or correct the violation. [Rendering covers the excerpts together.]

[kr-aibasic] Art 40(1), (3) (unpaginated official HTML/XML): “해당 위반행위의 중지나 시정을 위하여 필요한 조치를 명할 수 있다.”

English: The Minister of Science and ICT may order measures necessary to stop or correct the violation. [See rendering of companion excerpt.]

### L2-015 · kr-ai-basic-act:Q15

Status: **stated**. Refers to standards through recommendation, not a safe harbour or equivalence rule for Article 32. Article 34(3) deemed compliance belongs to the separate high-impact tier; Article 29(5) supports voluntary safety/reliability codes.

[kr-aibasic] Art 14(2) (unpaginated official HTML/XML): “정부는 제1항제1호에 따라 제정된 표준을 고시하여 관련 사업자에게 그 준수를 권고할 수 있다.”

English: Government may publish standards established under paragraph 1(1) and recommend compliance to relevant businesses.

### L2-016 · jp-ai-promotion-act:Q01

Status: **stated**. Article 7 covers persons intending to develop/provide AI-related products or services or use AI in business; they must cooperate with national/local measures. Research institutions have separate effort duties (Art 6); government and local authorities bear policy duties (Arts 4–5). No model-scale tier is stated.

[jp-ai-act] Art 7 (unpaginated official HTML/XML): “以下「活用事業者」という。”

English: Hereafter called AI-utilising business operators.

### L2-017 · jp-ai-promotion-act:Q02

Status: **partly**. Broad activity-based class; no model-level quantitative or designation threshold.

[jp-ai-act] Art 7 (unpaginated official HTML/XML): “人工知能関連技術を事業活動において活用しようとする者”

English: Persons intending to use AI-related technologies in business activities.

### L2-018 · jp-ai-promotion-act:Q03

Status: **not-found**. Article 18 is a governmental basic plan, not an operator risk framework; Article 13 directs government to prepare guidelines without requiring operators to adopt a written framework.

Search: Read Arts 1–28 and supplementary Arts 1–2; searched 計画, 指針, リスク, 危険, 管理, 文書. Set aside Arts 13 and 18 for the reasons stated.

### L2-019 · jp-ai-promotion-act:Q04

Status: **not-applicable**. No Q03 operator framework duty was found. Article 18(4) publishes the government basic plan, which is a different document.

### L2-020 · jp-ai-promotion-act:Q05

Status: **not-found**. No operator model-risk testing duty located. Article 16 directs government research into trends and rights-infringing cases, not operator model testing.

Search: Read Arts 1–28 and supplementary Arts 1–2; searched 評価, 試験, 検証, 調査, リスク. Set aside Art 16 case analysis and Art 11 government R&D promotion.

### L2-021 · jp-ai-promotion-act:Q06

Status: **partly**. Government case analysis and optional Headquarters cooperation requests provide outside scrutiny, not mandatory independent model assessment. Art 16 is a duty on government, not permission for routine developer auditing.

[jp-ai-act] Art 16; Art 25(2) (unpaginated official HTML/XML): “国民の権利利益の侵害が生じた事案の分析”

English: Analysis of cases where citizens’ rights/interests were infringed; may request necessary cooperation. [Rendering covers the excerpts together.]

[jp-ai-act] Art 16; Art 25(2) (unpaginated official HTML/XML): “必要な協力を依頼することができる。”

English: Analysis of cases where citizens’ rights/interests were infringed; may request necessary cooperation. [See rendering of companion excerpt.]

### L2-022 · jp-ai-promotion-act:Q07

Status: **not-found**. No operator incident report to a public authority or incident deadline was located.

Search: Read Arts 1–28 and supplementary Arts 1–2; searched 報告, 届出, 事故, 通報, 事案. Set aside Art 16 governmental case analysis and Art 25 cooperation requests, neither an incident-reporting duty.

### L2-023 · jp-ai-promotion-act:Q08

Status: **not-found**. General cooperation does not expressly require information about each model or state a model-documentation trigger.

Search: Read Arts 1–28 and supplementary Arts 1–2; searched 資料, 情報, 提出, 公表, モデル. Set aside Art 11 government information provision, Art 18 government plan publication and Art 25 general cooperation requests.

### L2-024 · jp-ai-promotion-act:Q09

Status: **not-found**. No protected disclosure channel, anti-retaliation rule or protection-by-reference located.

Search: Read Arts 1–28 and supplementary Arts 1–2; searched 通報, 告発, 不利益, 保護, 相談. General protection of rights in Art 3 is not reporter protection.

### L2-025 · jp-ai-promotion-act:Q10

Status: **stated**. Promulgation date of Act No. 53 of 2025. No Diet-passage date is supplied by these two official API records.

[jp-ai-act-revisions] law_info.promulgation_date; law_num (unpaginated official HTML/XML): “2025-06-04”

English: 4 June 2025.

### L2-026 · jp-ai-promotion-act:Q11

Status: **stated**. General commencement 2025-06-04; Chapters III–IV and supplementary Arts 3–4 deferred. Official revision list confirms full commencement 2025-09-01. No calculation substituted for the rule.

[jp-ai-act] Supplementary Art 1 (unpaginated official HTML/XML): “この法律は、公布の日から施行する。”

English: Effective from promulgation; specified provisions from the date fixed by Cabinet Order within three months from promulgation. [Rendering covers the excerpts together.]

[jp-ai-act] Supplementary Art 1 (unpaginated official HTML/XML): “公布の日から起算して三月を超えない範囲内において政令で定める日から施行する。”

English: Effective from promulgation; specified provisions from the date fixed by Cabinet Order within three months from promulgation. [See rendering of companion excerpt.]

### L2-027 · jp-ai-promotion-act:Q12

Status: **not-found**. No further separate application or legacy-model transition date located beyond the staged commencement in Q11.

Search: Read supplementary Arts 1–2 and both official revision records; searched 適用, 経過, 猶予, 施行. Set aside deferred commencement for Chapters III–IV because it is entry into force, not a separate application date.

### L2-028 · jp-ai-promotion-act:Q13

Status: **not-found**. No penalty or maximum located in the retrieved Act. This finding does not address penalties under other Japanese law.

Search: Read Arts 1–28 and supplementary Arts 1–2; searched 罰, 罰金, 過料, 制裁, 命令. Guidance/advice under Art 16 is not a monetary maximum.

### L2-029 · jp-ai-promotion-act:Q14

Status: **stated**. Headquarters coordinates government policy; Art 16 gives the national government investigation, guidance and advice functions. This is supervision/policy coordination, not a regulator with a penalty power.

[jp-ai-act] Arts 16, 19, 20 (unpaginated official HTML/XML): “内閣に、人工知能戦略本部（以下「本部」という。）を置く。”

English: An AI Strategy Headquarters is established within the Cabinet.

### L2-030 · jp-ai-promotion-act:Q15

Status: **stated**. Refers to government guidelines and international norms. No operator framework mandate, named compliance code or deemed-compliance mechanism located.

[jp-ai-act] Art 13 (unpaginated official HTML/XML): “国際的な規範の趣旨に即した指針の整備その他の必要な施策を講ずるものとする。”

English: Government shall take measures including preparing guidelines consistent with the purpose of international norms.

## Part A — file 2

### L2-031 · cn-deep-synthesis:Q01

Status: **stated**. Technical supporters (深度合成服务技术支持者) also bear Arts 14–15 and 19 duties; service users and app distributors have separate obligations. Domestic internet-information-service scope, not only model developers.

[cn-deepsynth] Arts 2, 23 (unpaginated official HTML/XML): “深度合成服务提供者，是指提供深度合成服务的组织、个人。”

English: Deep-synthesis service providers are organisations or individuals providing deep-synthesis services.

### L2-032 · cn-deep-synthesis:Q02

Status: **partly**. General service class has no model-scale threshold. Providers with public-opinion attributes or social-mobilisation capacity have added filing/new-function assessment duties; Art 15(2) specifies tools with biometric or sensitive non-biometric functions.

[cn-deepsynth] Art 2; Art 19 (unpaginated official HTML/XML): “在中华人民共和国境内应用深度合成技术提供互联网信息服务”

English: Providing internet information services using deep-synthesis technology within China.

### L2-033 · cn-deep-synthesis:Q03

Status: **partly**. Risk-related management systems and technical safeguards required, but no express written model-risk framework.

[cn-deepsynth] Art 7 (unpaginated official HTML/XML): “建立健全用户注册、算法机制机理审核、科技伦理审查、信息发布审核、数据安全、个人信息保护、反电信网络诈骗、应急处置等管理制度”

English: Establish/improve management systems covering registration, algorithm review, ethics, content review, data, privacy, anti-fraud and emergency response.

### L2-034 · cn-deep-synthesis:Q04

Status: **partly**. Public rules are required; text does not identify them as the complete risk-management system under Art 7 or a model-risk framework.

[cn-deepsynth] Art 8 (unpaginated official HTML/XML): “应当制定和公开管理规则、平台公约”

English: Must formulate and publish management rules and platform conventions.

### L2-035 · cn-deep-synthesis:Q05

Status: **stated**. Paragraph 2 specifically covers biometric editing/generation tools and specified sensitive non-biometric tools. Art 20 separately addresses new services with public-opinion/social-mobilisation capacity.

[cn-deepsynth] Art 15(1)–(2) (unpaginated official HTML/XML): “定期审核、评估、验证生成合成类算法机制机理”

English: Periodically review/evaluate/verify generative algorithms; must conduct safety assessments themselves or commission professional institutions. [Rendering covers the companion excerpts.]

[cn-deepsynth] Art 15(1)–(2) (unpaginated official HTML/XML): “应当依法自行或者委托专业机构开展安全评估”

English: Periodically review/evaluate/verify generative algorithms; must conduct safety assessments themselves or commission professional institutions. [Rendering covers the companion excerpts.]

### L2-036 · cn-deep-synthesis:Q06

Status: **stated**. External public-authority inspection of provider practices is provided for. Art 15 permits self-assessment OR professional institutions; it does not independently mandate third-party testing. Art 13 app-store checks concern assessments/filings.

[cn-deepsynth] Art 21(1) (unpaginated official HTML/XML): “网信部门和电信主管部门、公安部门依据职责对深度合成服务开展监督检查。”

English: Cyberspace, telecom and public-security authorities conduct supervisory inspections within their duties.

### L2-037 · cn-deep-synthesis:Q07

Status: **stated**. 及时 (promptly/timely) is the qualitative deadline; no hour/day count. Art 11 false-information reports have no separately stated report deadline. These are content incidents, not necessarily model safety incidents.

[cn-deepsynth] Art 10(3) (unpaginated official HTML/XML): “发现违法和不良信息的，应当依法采取处置措施，保存有关记录，及时向网信部门和有关主管部门报告”

English: On discovering unlawful/harmful information, take lawful action, retain records and report promptly to cyberspace and competent authorities.

### L2-038 · cn-deep-synthesis:Q08

Status: **partly**. Service/algorithm filing by reference and publication of filing number/link, not an express report on each model. Technical supporters file by reference too. Arts 16–17 output labels do not satisfy model documentation.

[cn-deepsynth] Art 19(1)–(3) (unpaginated official HTML/XML): “具有舆论属性或者社会动员能力的深度合成服务提供者，应当按照《互联网信息服务算法推荐管理规定》履行备案和变更、注销备案手续。”

English: Providers with public-opinion attributes or social-mobilisation capacity must complete filings/changes/cancellations under the algorithm-recommendation provisions.

### L2-039 · cn-deep-synthesis:Q09

Status: **not-found**. Art 12 supplies user/public complaint and reporting entrances, not whistleblower protection or an employee risk-disclosure channel.

Search: Read Arts 1–25; searched 举报, 申诉, 报复, 不利, 保护, 员工. Set aside Art 12 general complaints and Art 21 supervisory cooperation.

### L2-040 · cn-deep-synthesis:Q10

Status: **stated**. CAC meeting approval 2022-11-03; joint order dated/issued 2022-11-25, with ministry consent. Web publication is 2022-12-11, a separate kind.

[cn-deepsynth] Order No 12 header (unpaginated official HTML/XML): “2022年11月3日”

English: 3 November 2022; 25 November 2022. [Rendering covers the companion excerpts.]

[cn-deepsynth] Order No 12 header (unpaginated official HTML/XML): “2022年11月25日”

English: 3 November 2022; 25 November 2022. [Rendering covers the companion excerpts.]

### L2-041 · cn-deep-synthesis:Q11

Status: **stated**. Express commencement, no computation.

[cn-deepsynth] Art 25 (unpaginated official HTML/XML): “本规定自2023年1月10日起施行。”

English: These provisions take effect on 10 January 2023.

### L2-042 · cn-deep-synthesis:Q12

Status: **not-found**. No separate application/transition date located.

Search: Read Arts 1–25 and order header; searched 施行, 过渡, 已经, 期限. Set aside Art 25 commencement and filing procedures under Art 19, not a general delayed application date.

### L2-043 · cn-deep-synthesis:Q13

Status: **partly**. No monetary maximum in this instrument; public-security and criminal liability are also by reference. Do not import another law’s maximum without identifying the breach and legal basis.

[cn-deepsynth] Art 22 (unpaginated official HTML/XML): “依照有关法律、行政法规的规定处罚；造成严重后果的，依法从重处罚。”

English: Penalise under relevant laws/administrative regulations; aggravate punishment for serious consequences.

### L2-044 · cn-deep-synthesis:Q14

Status: **stated**. Telecom and public-security authorities act within their competences; corresponding local authorities have territorial roles.

[cn-deepsynth] Arts 3, 21 (unpaginated official HTML/XML): “国家网信部门负责统筹协调全国深度合成服务的治理和相关监督管理工作。”

English: National cyberspace authorities coordinate nationwide deep-synthesis governance and supervision.

### L2-045 · cn-deep-synthesis:Q15

Status: **stated**. Encouragement/reference to industry standards and business norms, not a named developer safety framework or compliance equivalence.

[cn-deepsynth] Art 5 (unpaginated official HTML/XML): “鼓励相关行业组织加强行业自律，建立健全行业标准、行业准则和自律管理制度”

English: Encourages industry organisations to strengthen self-regulation and establish industry standards, rules and self-management systems.

### L2-046 · cn-algorithm-recommendation:Q01

Status: **stated**. Domestic internet information services using algorithm-recommendation technology. Art 2 includes generative/synthesis, personalised push, ranking, retrieval/filtering and scheduling/decision algorithms.

[cn-algorec] Arts 2, 7 (unpaginated official HTML/XML): “算法推荐服务提供者应当落实算法安全主体责任”

English: Algorithm-recommendation service providers must take primary responsibility for algorithm safety.

### L2-047 · cn-algorithm-recommendation:Q02

Status: **partly**. Broad service coverage, no model-level numerical threshold. Added filing/assessment scope uses public-opinion attributes or social-mobilisation capacity (Arts 24, 27).

[cn-algorec] Arts 2, 23–24 (unpaginated official HTML/XML): “根据算法推荐服务的舆论属性或者社会动员能力、内容类别、用户规模、算法推荐技术处理的数据重要程度、对用户行为的干预程度等”

English: Based on opinion attributes/mobilisation capacity, content type, user scale, data importance and behavioural intervention, among other factors.

### L2-048 · cn-algorithm-recommendation:Q03

Status: **partly**. Required risk-related systems/measures, without an express written document setting out model risk assessment and management.

[cn-algorec] Art 7 (unpaginated official HTML/XML): “建立健全算法机制机理审核、科技伦理审查、用户注册、信息发布审核、数据安全和个人信息保护、反电信网络诈骗、安全评估监测、安全事件应急处置等管理制度和技术措施”

English: Establish/improve systems and technical measures for algorithm review, ethics, registration/content, data/privacy, anti-fraud, safety evaluation/monitoring and incident response.

### L2-049 · cn-algorithm-recommendation:Q04

Status: **partly**. Service rules must be public, but the text does not expressly require publication/submission of the full risk-management system or a model framework.

[cn-algorec] Art 7 (unpaginated official HTML/XML): “制定并公开算法推荐服务相关规则”

English: Formulate and publish rules relating to algorithm-recommendation services.

### L2-050 · cn-algorithm-recommendation:Q05

Status: **stated**. Direct model-evaluation duty; Art 27 adds security assessments for services with public-opinion attributes/social-mobilisation capacity.

[cn-algorec] Art 8 (unpaginated official HTML/XML): “应当定期审核、评估、验证算法机制机理、模型、数据和应用结果等”

English: Must regularly review, evaluate and verify algorithm mechanisms, models, data and application outcomes.

### L2-051 · cn-algorithm-recommendation:Q06

Status: **stated**. Express public-authority assessment/inspection of services and provider practices; provider technical/data cooperation required under paragraph 2. No claim that every model gets an independent third-party audit.

[cn-algorec] Art 28(1) (unpaginated official HTML/XML): “网信部门会同电信、公安、市场监管等有关部门对算法推荐服务依法开展安全评估和监督检查工作”

English: Cyberspace authorities with telecom, public-security and market-regulation departments conduct safety assessments and supervisory inspections.

### L2-052 · cn-algorithm-recommendation:Q07

Status: **partly**. Named public-authority report, but no express report deadline. 立即 modifies stopping transmission; it should not silently become a reporting deadline. Content incident, not necessarily a model incident.

[cn-algorec] Art 9(2) (unpaginated official HTML/XML): “发现违法信息的，应当立即停止传输，采取消除等处置措施，防止信息扩散，保存有关记录，并向网信部门和有关部门报告。”

English: On discovering unlawful information, immediately stop transmission, act to remove/prevent spread, preserve records and report to cyberspace and relevant authorities.

### L2-053 · cn-algorithm-recommendation:Q08

Status: **partly**. Applies to opinion/mobilisation services; service/algorithm information, not expressly every model. Art 16 additionally discloses basic service principles, intentions and mechanisms to users.

[cn-algorec] Art 24(1) (unpaginated official HTML/XML): “应当在提供服务之日起十个工作日内通过互联网信息服务算法备案系统填报服务提供者的名称、服务形式、应用领域、算法类型、算法自评估报告、拟公示内容等信息”

English: Within ten working days after starting service, submit provider name, service form, field, algorithm type, self-assessment report and proposed public information through the algorithm filing system.

### L2-054 · cn-algorithm-recommendation:Q09

Status: **not-found**. General user/public complaint channels do not meet the whistleblower criterion.

Search: Read Arts 1–35; searched 举报, 投诉, 不利, 报复, 保护, 员工. Set aside Art 22 public/user complaint entrance, Art 30 general right to report to authorities and Art 29 confidentiality of assessment personnel, none protecting risk reporters against retaliation.

### L2-055 · cn-algorithm-recommendation:Q10

Status: **stated**. CAC meeting approval 2021-11-16; joint order dated/issued 2021-12-31 after ministry/market-regulator consent. Web publication 2022-01-04 is separate.

[cn-algorec] Order No 9 header (unpaginated official HTML/XML): “2021年11月16日”

English: 16 November 2021; 31 December 2021. [Rendering covers the companion excerpts.]

[cn-algorec] Order No 9 header (unpaginated official HTML/XML): “2021年12月31日”

English: 16 November 2021; 31 December 2021. [Rendering covers the companion excerpts.]

### L2-056 · cn-algorithm-recommendation:Q11

Status: **stated**. Express commencement.

[cn-algorec] Art 35 (unpaginated official HTML/XML): “本规定自2022年3月1日起施行。”

English: These provisions take effect from 1 March 2022.

### L2-057 · cn-algorithm-recommendation:Q12

Status: **not-found**. No separate application or legacy-model transition date located.

Search: Read Arts 1–35 and order header; searched 施行, 过渡, 期限, 已经. Set aside Art 24 ten-working-day filing/change and twenty-working-day cancellation clocks, which are operational triggers rather than commencement/application separation.

### L2-058 · cn-algorithm-recommendation:Q13

Status: **stated**. 100,000 yuan is the stated maximum under Art 31 fallback for its enumerated breaches where other laws/administrative regulations do not provide; Art 33 also covers serious fraudulent filings. Art 32 refers other breaches to other laws; this is not an overall maximum across all law.

[cn-algorec] Arts 31, 33 (unpaginated official HTML/XML): “拒不改正或者情节严重的，责令暂停信息更新，并处一万元以上十万元以下罚款。”

English: For refusal to correct or serious circumstances, suspend information updates and impose a fine from 10,000 to 100,000 yuan.

### L2-059 · cn-algorithm-recommendation:Q14

Status: **stated**. Telecom, public-security and market-regulation departments and corresponding local bodies exercise respective functions.

[cn-algorec] Arts 3, 28 (unpaginated official HTML/XML): “国家网信部门负责统筹协调全国算法推荐服务治理和相关监督管理工作。”

English: National cyberspace authorities coordinate nationwide algorithm-recommendation governance and supervision.

### L2-060 · cn-algorithm-recommendation:Q15

Status: **stated**. Encourages industry standards/service norms; no named safety code safe harbour or developer framework equivalence.

[cn-algorec] Art 5 (unpaginated official HTML/XML): “鼓励相关行业组织加强行业自律，建立健全行业标准、行业准则和自律管理制度”

English: Encourages industry organisations to strengthen self-regulation and establish industry standards, rules and self-management systems.

## Part A — file 3

### L2-061 · co-sb24-205:Q01

Status: **stated**. Developers are persons doing business in the state who develop or intentionally/substantially modify AI systems; deployers are distinct duty-bearers. Framework/impact-assessment duties attach to deployers, while developer documentation/reporting duties are separate.

[co-sl2024-198] §6-1-1701(6)–(7) (1200): “"DEPLOYER" MEANS A PERSON DOING BUSINESS IN THIS STATE THAT DEPLOYS A HIGH-RISK ARTIFICIAL INTELLIGENCE SYSTEM.”

English: Source is English; original text above.

### L2-062 · co-sb24-205:Q02

Status: **stated**. Use/consequence condition for a high-risk AI system, not compute or revenue. Consequential domains and substantial-factor definition are in §1701(3), (11); exclusions and §1703(6) small-deployer conditions qualify scope.

[co-sl2024-198] §6-1-1701(9)(a) (1201): “WHEN DEPLOYED, MAKES, OR IS A SUBSTANTIAL FACTOR IN MAKING, A CONSEQUENTIAL DECISION”

English: Source is English; original text above.

### L2-063 · co-sb24-205:Q03

Status: **stated**. Deployer policy/program must identify, document and mitigate algorithmic-discrimination risks, subject to subsection (6). Not a general developer frontier-model safety framework; amendment changes duty date to 2026-06-30.

[co-sl2024-198] §6-1-1703(2)(a) (1206): “A DEPLOYER OF A HIGH-RISK ARTIFICIAL INTELLIGENCE SYSTEM SHALL IMPLEMENT A RISK MANAGEMENT POLICY AND PROGRAM”

English: Source is English; original text above.

### L2-064 · co-sb24-205:Q04

Status: **stated**. Q03 policy must be supplied on AG request; it is not generally public and is exempt from open-records disclosure. Public summary under §1703(5) is narrower. Conditional duty counts as stated; date amended to 2026-06-30.

[co-sl2025b-3] §6-1-1703(9), as amended by §2 (11): “the attorney general may require that a deployer, or a third party contracted by the deployer, disclose to the attorney general, no later than ninety days after the request”

English: Source is English; original text above.

### L2-065 · co-sb24-205:Q05

Status: **stated**. Deployer or contracted party must assess systems, annually and after substantial modification; analysis concerns deployment’s discrimination risks. Developer documentation under §1702(2)(c) describes pre-supply evaluation. Duty date amended to 2026-06-30, with exemptions.

[co-sl2024-198] §6-1-1703(3)(a)(I) (1207): “SHALL COMPLETE AN IMPACT ASSESSMENT FOR THE HIGH-RISK ARTIFICIAL INTELLIGENCE SYSTEM”

English: Source is English; original text above.

### L2-066 · co-sb24-205:Q06

Status: **partly**. Optional AG evaluation of documentation/policy/impact assessments; third-party assessment is an alternative to deployer assessment, not mandatory independence.

[co-sl2024-198] §6-1-1702(7); §6-1-1703(9) (1205, 1211): “THE ATTORNEY GENERAL MAY EVALUATE SUCH STATEMENT OR DOCUMENTATION TO ENSURE COMPLIANCE WITH THIS PART 17”

English: Source is English; original text above.

### L2-067 · co-sb24-205:Q07

Status: **stated**. Developer trigger: own ongoing testing discovers deployment caused or likely caused discrimination, or credible deployer report it caused discrimination. Also disclosure to known deployers/developers. Deployer actual-discovery report under §1703(7) has same deadline; amendment date 2026-06-30.

[co-sl2024-198] §6-1-1702(5) (1205): “SHALL DISCLOSE TO THE ATTORNEY GENERAL”

English: Source is English; original text above.

[co-sl2024-198] §6-1-1702(5) (1205): “WITHOUT UNREASONABLE DELAY BUT NO LATER THAN NINETY DAYS”

English: Source is English; original text above.

### L2-068 · co-sb24-205:Q08

Status: **stated**. On supplying a high-risk system, information needed for deployer impact assessment; §1702(2) enumerates documentation and (7) permits AG request. Exceptions for protected information and developer acting as deployer without unaffiliated supply. 2026-06-30 as amended.

[co-sl2024-198] §6-1-1702(3)(a) (1204): “SHALL MAKE AVAILABLE TO THE DEPLOYER OR OTHER DEVELOPER, TO THE EXTENT FEASIBLE, THE DOCUMENTATION AND INFORMATION, THROUGH ARTIFACTS SUCH AS MODEL CARDS, DATASET CARDS, OR OTHER IMPACT ASSESSMENTS”

English: Source is English; original text above.

### L2-069 · co-sb24-205:Q09

Status: **not-found**. No whistleblower protection/channel provision found.

Search: Read all 19 original pages and four amendment pages; searched whistle, retaliat, report, employee, disclosure, complaint (case/spacing normalised). Set aside §1706(3)(a)(I) encouraged deployer/user feedback (affirmative-defence condition, not protected risk channel) and §1705(1)(c) cooperation with law enforcement (no reporter protection).

### L2-070 · co-sb24-205:Q10

Status: **stated**. Governor approval 2024-05-17; bill history corroborates signature. SB25B-004 separately approved 2025-08-28 (Ch 3 p 11); neither is a duty application date.

[co-sl2024-198] Approval line (1217): “Approved: May 17, 2024”

English: Source is English; original text above.

### L2-071 · co-sb24-205:Q11

Status: **stated**. Official bill record gives 2024-05-17. Original §3 is a safety clause. SB25B-004 §4 has a ninety-day-after-adjournment/referendum rule; its official bill record identifies 2025-11-25 as its effective date. Dates are not the later duty dates.

[co-sb205-page] Enacted summary (unpaginated): “EFFECTIVE May 17, 2024”

English: Source is English; original text above.

### L2-072 · co-sb24-205:Q12

Status: **stated**. Amendment replaces original 2026-02-01 duty dates with 2026-06-30, including assessment/deployment review and reporting/disclosure provisions. This is the amended historical regime; 2026 replacement re-enacts part 17 generally from 2027-01-01. Quotation is inserted text, excluding struck text.

[co-sl2025b-3] §§1–3, substituted date in §§6-1-1702–1704 (8–11): “JUNE 30, 2026”

English: Source is English; original text above.

### L2-073 · co-sb24-205:Q13

Status: **partly**. Enforcement by reference to consumer-protection law; no numerical maximum in these supplied Acts. No imported figure from an uninspected penalty statute.

[co-sl2024-198] §6-1-1706(2) (1215): “A VIOLATION OF THE REQUIREMENTS ESTABLISHED IN THIS PART 17 CONSTITUTES AN UNFAIR TRADE PRACTICE”

English: Source is English; original text above.

### L2-074 · co-sb24-205:Q14

Status: **stated**. Colorado Attorney General; §1706(6) denies a new private cause for violations.

[co-sl2024-198] §6-1-1706(1) (1215): “THE ATTORNEY GENERAL HAS EXCLUSIVE AUTHORITY TO ENFORCE THIS PART 17”

English: Source is English; original text above.

### L2-075 · co-sb24-205:Q15

Status: **stated**. Risk policy reasonableness considers NIST AI RMF, ISO/IEC 42001 or qualifying other frameworks. §1706(3) separately creates conditional cure-plus-framework affirmative defence; not automatic compliance. §1705(7)–(8) has sectoral deemed-compliance provisions.

[co-sl2024-198] §6-1-1703(2)(a)(I); §6-1-1706(3) (1206; 1215–1216): “THE GUIDANCE AND STANDARDS SET FORTH IN THE LATEST VERSION OF THE "ARTIFICIAL INTELLIGENCE RISK MANAGEMENT FRAMEWORK"”

English: Source is English; original text above.

### L2-076 · co-sb26-189:Q01

Status: **stated**. Developer includes covered-ADMT commercial suppliers, specified component developers and intentional/substantial modifiers, with research/internal-use, changed-use and unknowing-integration exclusions. Not identical to the 2024 developer definition.

[co-sl2026-131] §6-1-1701(7)–(8) (572–573): “"DEPLOYER" MEANS A PERSON DOING BUSINESS IN COLORADO THAT DEPLOYS A COVERED ADMT.”

English: Source is English; original text above.

### L2-077 · co-sb26-189:Q02

Status: **stated**. Use-based condition; material influence requires non-de-minimis factor affecting outcome (§1701(13)). Consequential domains/exclusions and developer intended-use limits qualify coverage. No compute threshold.

[co-sl2026-131] §6-1-1701(5) (572): “"COVERED ADMT" MEANS AUTOMATED DECISION-MAKING TECHNOLOGY THAT IS USED TO MATERIALLY INFLUENCE A CONSEQUENTIAL DECISION.”

English: Source is English; original text above.

### L2-078 · co-sb26-189:Q03

Status: **not-found**. No operator risk-framework or risk-management system mandate located in the replacement Act. Recordkeeping of mitigation changes is not itself such a mandate.

Search: Read all 17 pages; searched risk, framework, policy, program, management, mitigation. Set aside §1702(1)(c) known-risk documentation, §1702(2) updates and §1703 records because they do not require a risk-management framework/system.

### L2-079 · co-sb26-189:Q04

Status: **not-applicable**. No Q03 framework duty found. Deployer documentation and public consumer notices are different documents.

### L2-080 · co-sb26-189:Q05

Status: **not-found**. No model/system risk testing or impact-assessment duty located. Human reconsideration addresses a consequential decision, not testing the ADMT.

Search: Read all 17 pages; searched assess, evaluat, test, audit, risk, review. Set aside §1702 limitations/monitoring instructions, §1705 consumer meaningful human review and §1708 references to sectoral law, which do not impose model testing here.

### L2-081 · co-sb26-189:Q06

Status: **partly**. AG enforcement enables outside scrutiny of compliance, with cure/enforcement powers. No mandatory model/practices assessment or routine independent audit is expressly created. Consumer human review under §1705 concerns individual decisions and is not such an assessment.

[co-sl2026-131] §6-1-1706(1), (3) (579–580): “THE ATTORNEY GENERAL SHALL ENFORCE THIS PART 17 THROUGH THE "COLORADO CONSUMER PROTECTION ACT"”

English: Source is English; original text above.

### L2-082 · co-sb26-189:Q07

Status: **not-found**. No developer/deployer incident-reporting duty to a public authority located.

Search: Read all 17 pages; searched incident, report, notify, notice, attorney general, risk. Set aside §1702(2) material-update notices to deployers (not incident reports to an authority), §1704 adverse-outcome notices to consumers and §1706(3)(e) annual reports by the AG (not covered parties).

### L2-083 · co-sb26-189:Q08

Status: **stated**. System information includes intended/harmful uses, training data categories to extent known, known limitations/risks and instructions. §1702(3), (5) condition scope by marketed/intended/contracted use/awareness; protected information excluded. Updates within reasonable time and three-year records are separate duties.

[co-sl2026-131] §6-1-1702(1) (575): “ON AND AFTER JANUARY 1, 2027, A DEVELOPER SHALL MAKE AVAILABLE TO EACH DEPLOYER OF A COVERED ADMT DEVELOPED BY THE DEVELOPER”

English: Source is English; original text above.

### L2-084 · co-sb26-189:Q09

Status: **not-found**. No whistleblower protection/channel or express protection by reference located.

Search: Read all 17 pages; searched whistle, retaliat, report, complain, employee, protect. Set aside consumer review/correction rights and preservation of existing legal remedies, which do not specify protection of risk reporters.

### L2-085 · co-sb26-189:Q10

Status: **stated**. Governor approval 2026-05-14, confirmed by official bill history. The general effective date is distinct.

[co-sl2026-131] Approval line (585): “Approved: May 14, 2026”

English: Source is English; original text above.

### L2-086 · co-sb26-189:Q11

Status: **stated**. Specified rulemaking provisions (§§1704(4), 1705(3)), joinder (§1706(6)), insurance-rule authority, appropriation and §§5–6 effective upon passage; official approval record is 2026-05-14. General commencement 2027-01-01.

[co-sl2026-131] §5(1)–(2) (585): “Except as otherwise provided in subsection (2) of this section, this act takes effect January 1, 2027.”

English: Source is English; original text above.

[co-sl2026-131] §5(1)–(2) (585): “take effect upon passage.”

English: Source is English; original text above.

### L2-087 · co-sb26-189:Q12

Status: **stated**. Express applicability provision, even though it coincides with general commencement. No separate legacy-model grace period inferred.

[co-sl2026-131] §5(3) (585): “This act applies to consequential decisions made on or after January 1, 2027.”

English: Source is English; original text above.

### L2-088 · co-sb26-189:Q13

Status: **partly**. Penalties/remedies by reference, with no numerical maximum in this Act. §1706(3) generally requires a possible cure notice and sixty days; knowing/repeated violations excepted; cure subsection repealed 2030-01-01.

[co-sl2026-131] §6-1-1706(2)(a) (579): “A VIOLATION OF THIS PART 17 IS A DECEPTIVE TRADE PRACTICE AND IS SUBJECT TO THE PROVISIONS OF THE "COLORADO CONSUMER PROTECTION ACT"”

English: Source is English; original text above.

### L2-089 · co-sb26-189:Q14

Status: **stated**. Colorado Attorney General exclusively enforces specified documentation, disclosure and consumer-rights provisions. No new private action; existing-law claims remain.

[co-sl2026-131] §6-1-1706(1)(b) (579): “ENFORCEABLE EXCLUSIVELY BY THE ATTORNEY GENERAL”

English: Source is English; original text above.

### L2-090 · co-sb26-189:Q15

Status: **stated**. Sectoral deemed compliance, qualified by insurer employment carve-back in subsection (2). No NIST/ISO framework safe harbour carried over; §1704(6), (9) recognise specified existing notice procedures.

[co-sl2026-131] §6-1-1708(1)(a) (582): “AN INSURER, AS DEFINED IN SECTION 10-1-102 (13), AND AFFILIATED ENTITIES THAT ARE SUBJECT TO THE REQUIREMENTS OF SECTION 10-3-1104.9 ARE IN COMPLIANCE WITH THIS PART 17 IN THE PRACTICE OF INSURANCE.”

English: Source is English; original text above.

## Part B — direct checks

All supplied quotations were checked against independently retrieved official text. Yes means a textual match after typography/spacing normalisation; marked ellipses remain omissions. PDF checks use the printed page text and headers, not rendered visual inspection. Each entry identifies its source and locator.

### L2-091 · kr-ai-basic-act:Q01

Status: **stated**; verdict: **verified**. Both excerpts match Articles 2(7)(a) and 32(1). Note correctly includes the utilisation-business kind and extraterritorial scope; this is not a developer-only obligation.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 2(7), opening words and item (a) (제2조제7호 가목); kr-aibasic — Article 32(1), opening words (제32조제1항).

### L2-092 · kr-ai-basic-act:Q02

Status: **stated**; verdict: **verified**. Both excerpts match. The note preserves all three cumulative decree conditions and separates the high-impact tier; the ministerial compute-calculation notice remains unverified.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 32(1), opening words (제32조제1항); kr-decree — Enforcement Decree, Article 24(1), opening words and item 1 (시행령 제24조제1항제1호).

### L2-093 · kr-ai-basic-act:Q03

Status: **partly**; verdict: **verified**. Risk-management-system wording is exact; partly correctly distinguishes a required system from a written model-risk document. No claim of implementation is made.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 32(1), item 2 (제32조제1항제2호).

### L2-094 · kr-ai-basic-act:Q05

Status: **stated**; verdict: **verified**. Exact lifecycle risk-identification/evaluation/mitigation duty; note properly leaves method/timing to the unread notice.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 32(1), item 1 (제32조제1항제1호).

### L2-095 · kr-ai-basic-act:Q06

Status: **partly**; verdict: **verified**. Exact discretionary investigation power, with triggers and access scope correctly explained. Partly avoids calling this a required model audit.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 40(1), opening words (제40조제1항).

### L2-096 · kr-ai-basic-act:Q08

Status: **partly**; verdict: **verified**. Exact Article 32(2) submission duty. Partly is defensible because trigger/content are deferred to an unread notice. My earlier stated answer was broader; this direct item more explicitly applies the trigger requirement.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No concrete submission date is asserted; timing unresolved.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 32(2) (제32조제2항).

### L2-097 · kr-ai-basic-act:Q10

Status: **stated**; verdict: **verified**. Header identifies Act 20676 and 2025-01-21 enactment/promulgation, not Assembly passage. Later act/decree numbers and dates are visible in retrieved supplementary provisions.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: promulgation and later instrument dates retain their kinds.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic-enacted — Version header of the enacted text.

### L2-098 · kr-ai-basic-act:Q11

Status: **stated**; verdict: **verified**. Both quotations and digital-device exception match. 2026-01-22 is official metadata; delayed 2026-07-21 is marked computed and corroborated by the consolidated header.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: general commencement, exception and amendment commencement distinguished.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic-enacted — Supplementary provisions of Act No. 20676, Article 1 (부칙 제1조); kr-aibasic-enacted — Version header of the enacted text.

### L2-099 · kr-ai-basic-act:Q13

Status: **stated**; verdict: **verified**. Exact maximum and corrective-order basis. Correctly does not attach 30 million won directly to every Article 32 breach or turn committee confidentiality into a developer sanction.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 43(1), opening words and item 3 (제43조제1항제3호).

### L2-100 · kr-ai-basic-act:Q14

Status: **stated**; verdict: **verified**. Exact correction-order and fine-collection powers; note correctly names the Minister and delegation possibility.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 40(3) (제40조제3항); kr-aibasic — Article 43(2) (제43조제2항).

### L2-101 · kr-ai-basic-act:Q15

Status: **stated**; verdict: **verified**. Both passages match; recommendation/support are accurately distinguished from a compliance safe harbour and from the separate high-impact regime.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: kr-aibasic — Article 14(2) (제14조제2항); kr-aibasic — Article 29, item 5 (제29조제5호).

### L2-102 · jp-ai-promotion-act:Q01

Status: **stated**; verdict: **verified**. Definition and mandatory cooperation language match Article 7. Note distinguishes business effort/cooperation obligations from government measures and Article 6 research institutions.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: jp-ai-act — Article 7 (第七条); jp-ai-act — Article 7 (第七条).

### L2-103 · jp-ai-promotion-act:Q02

Status: **partly**; verdict: **verified**. Exact activity-based class. Partly correctly signals no model threshold; not evidence that every AI developer has separate safety duties.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: jp-ai-act — Article 7 (第七条).

### L2-104 · jp-ai-promotion-act:Q10

Status: **stated**; verdict: **verified**. Act number and promulgation field match the official XML/JSON. No Diet-passage date is invented.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2025-06-04 is promulgation.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: jp-ai-act — law_info, law_num and promulgation_date (e-Gov record); jp-ai-act — law_info, promulgation_date (e-Gov record).

### L2-105 · jp-ai-promotion-act:Q11

Status: **stated**; verdict: **verified**. Main/proviso excerpts and revision-list paraphrase match. Staged commencement is correctly separated from enactment; Cabinet Order itself remains uninspected.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2025-06-04 general and 2025-09-01 deferred commencement; latter from official revision metadata.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: jp-ai-act — Supplementary Provisions, Article 1, main clause (附則第一条); jp-ai-act — Supplementary Provisions, Article 1, proviso (附則第一条ただし書); jp-ai-act-revisions — Both revision entries.

### L2-106 · jp-ai-promotion-act:Q15

Status: **stated**; verdict: **verified**. Article 13 wording matches. Note correctly assigns guideline preparation to the state and does not imply an operator framework mandate or named standard.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: jp-ai-act — Article 13 (第十三条).

### L2-107 · cn-deep-synthesis:Q01

Status: **stated**; verdict: **qualified**. Quotes match Article 23, but provider and technical-supporter definitions are the second and third definitions, after deep-synthesis technology, not the stated third and fourth. Named article remains usable.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: minor; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 23, third and fourth definitions (第二十三条).

### L2-108 · cn-deep-synthesis:Q02

Status: **partly**; verdict: **verified**. Exact domestic-service scope. Note preserves added functional assessment and opinion/mobilisation filing conditions; no model-scale threshold is invented.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 2 (第二条).

### L2-109 · cn-deep-synthesis:Q03

Status: **partly**; verdict: **verified**. Marked omission is faithful; Article 7 requires management systems and safeguards, not expressly a written model-risk framework.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 7 (第七条).

### L2-110 · cn-deep-synthesis:Q05

Status: **stated**; verdict: **qualified**. Both Article 15 quotations match and support model/tool safety assessment for listed functions. Article 20 says providers developing/launching specified new functions must assess; it does not separately spell out a before-launch deadline. Treat that timing gloss as interpretation.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Both Article 15 quotations match and support model/tool safety assessment for listed functions. Article 20 says providers developing/launching specified new functions must assess; it does not separately spell out a before-launch deadline. Treat that timing gloss as interpretation. Overstatement: The Article 20 paraphrase should not imply an expressly specified pre-launch assessment deadline.

Evidence checked: cn-deepsynth — Article 15(1) (第十五条第一款); cn-deepsynth — Article 15(2), opening words (第十五条第二款).

### L2-111 · cn-deep-synthesis:Q06

Status: **stated**; verdict: **qualified**. Article 21 quotation matches and expressly assigns authorities supervisory inspections of providers’ services/practices. The Q06 criterion includes practices as well as models: rejecting stated solely because the object is a service is too narrow. No routine independent model test is implied.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Article 21 quotation matches and expressly assigns authorities supervisory inspections of providers’ services/practices. The Q06 criterion includes practices as well as models: rejecting stated solely because the object is a service is too narrow. No routine independent model test is implied. Overstatement: Understatement of outside scrutiny if inspection of practices is excluded categorically.

Evidence checked: cn-deepsynth — Article 21(1) (第二十一条第一款).

### L2-112 · cn-deep-synthesis:Q07

Status: **stated**; verdict: **qualified**. Exact prompt-report wording. Q07 expressly accepts incidents however defined, so content incidents are not a disqualifier. Whether 及时 counts like without undue delay needs a consistent deadline convention; the text supplies a qualitative promptness requirement.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Exact prompt-report wording. Q07 expressly accepts incidents however defined, so content incidents are not a disqualifier. Whether 及时 counts like without undue delay needs a consistent deadline convention; the text supplies a qualitative promptness requirement. Overstatement: The note understates the report’s qualitative timing constraint and introduces an extra model-incident restriction.

Evidence checked: cn-deepsynth — Article 10(3) (第十条第三款).

### L2-113 · cn-deep-synthesis:Q08

Status: **partly**; verdict: **verified**. Exact filing-by-reference language; note correctly limits it to algorithm/service information and identifies the filing clocks from the separately retrieved algorithm provisions.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 19(1)–(2) (第十九条).

### L2-114 · cn-deep-synthesis:Q10

Status: **stated**; verdict: **verified**. Signature date and meeting-adoption wording match. Issue/signature 2022-11-25, CAC adoption 2022-11-03 and webpage publication 2022-12-11 remain separate.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: adoption, issue/signature and publication distinguished.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Order No. 12, signature and date line (令第12号); cn-deepsynth — Order No. 12, text.

### L2-115 · cn-deep-synthesis:Q11

Status: **stated**; verdict: **verified**. Article 25 exact fixed commencement date.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2023-01-10 commencement.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 25 (第二十五条).

### L2-116 · cn-deep-synthesis:Q13

Status: **partly**; verdict: **verified**. Exact penalty referral; no unsupported maximum inferred. Suspension power is kept distinct from a monetary penalty.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 22(1) (第二十二条第一款).

### L2-117 · cn-deep-synthesis:Q14

Status: **stated**; verdict: **verified**. Exact national coordinating authority; note correctly distinguishes local and sectoral functions and does not invent a single penalty authority.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 3(1) (第三条第一款).

### L2-118 · cn-deep-synthesis:Q15

Status: **stated**; verdict: **verified**. Exact industry-standard/code reference. The encouragement is correctly not presented as a compliance route.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-deepsynth — Article 5 (第五条).

### L2-119 · cn-algorithm-recommendation:Q01

Status: **stated**; verdict: **qualified**. Quoted Article 2 defines service/technology, not the duty-bearing provider itself. Add the Article 7 duty wording naming 算法推荐服务提供者 to meet Q01’s quotation criterion. Article 23 does establish graded/classified supervision: qualify no tiers as no model-scale tiers.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Quoted Article 2 defines service/technology, not the duty-bearing provider itself. Add the Article 7 duty wording naming 算法推荐服务提供者 to meet Q01’s quotation criterion. Article 23 does establish graded/classified supervision: qualify no tiers as no model-scale tiers. Overstatement: An unqualified no tiers overlooks Article 23 graded/classified administration.

Evidence checked: cn-algorec — Article 2(1)–(2) (第二条).

### L2-120 · cn-algorithm-recommendation:Q02

Status: **partly**; verdict: **verified**. Exact narrower filing class. Note correctly says general scope has no model threshold and records Article 23 supervisory factors without invented figures.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 24(1), opening words (第二十四条第一款).

### L2-121 · cn-algorithm-recommendation:Q03

Status: **partly**; verdict: **verified**. Exact required management-system and technical-measure wording; partly correctly avoids inventing a written model-risk framework.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 7 (第七条).

### L2-122 · cn-algorithm-recommendation:Q05

Status: **stated**; verdict: **verified**. Exact Article 8 periodic review/evaluation/verification expressly includes models; narrower Art 27 assessments are correctly separated.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 8 (第八条).

### L2-123 · cn-algorithm-recommendation:Q06

Status: **stated**; verdict: **verified**. Exact Article 28 assignment of public safety assessments and inspections; stated fits Q06’s public-assessment/practices limb, without asserting every model is audited.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 28(1) (第二十八条第一款).

### L2-124 · cn-algorithm-recommendation:Q07

Status: **partly**; verdict: **qualified**. Marked omission is faithful. Note correctly confines immediately to stopping transmission and gives no report deadline. Content subject matter alone is not a reason for partly under Q07; absence of a report deadline is sufficient.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: Remove the implied extra requirement that incidents involve a model/algorithm.

Evidence checked: cn-algorec — Article 9(2) (第九条第二款).

### L2-125 · cn-algorithm-recommendation:Q08

Status: **partly**; verdict: **qualified**. Exact filing and ten-working-day trigger. The note itself says algorithm/service, while Q08 asks about each model; stated needs either an explicit unit-equivalence rationale or partly. The same filing is only partly when incorporated in the deep-synthesis row.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: yes: ten-day filing/change, twenty-day cancellation and thirty-day authority processing clocks are working days.

Standalone misleading: yes. Exact filing and ten-working-day trigger. The note itself says algorithm/service, while Q08 asks about each model; stated needs either an explicit unit-equivalence rationale or partly. The same filing is only partly when incorporated in the deep-synthesis row. Overstatement: Algorithm/service filing should not silently become model-by-model documentation.

Evidence checked: cn-algorec — Article 24(1) (第二十四条第一款).

### L2-126 · cn-algorithm-recommendation:Q10

Status: **stated**; verdict: **verified**. Both date passages match; meeting adoption, joint order date and webpage publication are correctly separated.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2021-11-16 adoption; 2021-12-31 order; 2022-01-04 publication.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Order No. 9, signature and date line (令第9号); cn-algorec — Order No. 9, text.

### L2-127 · cn-algorithm-recommendation:Q11

Status: **stated**; verdict: **verified**. Article 35 fixed commencement matches.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2022-03-01 commencement.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 35 (第三十五条).

### L2-128 · cn-algorithm-recommendation:Q13

Status: **stated**; verdict: **qualified**. Maximum and fallback trigger match Article 31. The words per case do not appear in Article 31 or 33; the note adds an unsupported penalty unit. Preserve listed-breach and other-law qualifications.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Maximum and fallback trigger match Article 31. The words per case do not appear in Article 31 or 33; the note adds an unsupported penalty unit. Preserve listed-breach and other-law qualifications. Overstatement: Delete or source per case; the provision states a range and conditions, not that unit.

Evidence checked: cn-algorec — Article 31 (第三十一条).

### L2-129 · cn-algorithm-recommendation:Q14

Status: **stated**; verdict: **verified**. Both quotations match; national/local coordination, sectoral responsibilities, filing and revocation bodies are correctly distinguished.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 3(1) (第三条第一款); cn-algorec — Article 31 (第三十一条).

### L2-130 · cn-algorithm-recommendation:Q15

Status: **stated**; verdict: **verified**. Exact industry code/standard encouragement; no safe harbour or developer framework mandate inferred.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: cn-algorec — Article 5 (第五条).

### L2-131 · co-sb24-205:Q01

Status: **stated**; verdict: **verified**. Exact developer definition on p 1200. Note clearly chooses developer-only scope and sets deployer duties aside. My Part A answer used both parties; that is a scope difference, not an error in this quotation.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1701 (7), p. 1200.

### L2-132 · co-sb24-205:Q02

Status: **partly**; verdict: **qualified**. Exact high-risk-system definition. Partly is defensible for a broad use-based class rather than a model-scale threshold; my Part A stated applied the literal condition limb more broadly. Natural-language exclusion is subject to the consequential-decision proviso in §1701(9)(b)(II), which should be visible in the note.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Exact high-risk-system definition. Partly is defensible for a broad use-based class rather than a model-scale threshold; my Part A stated applied the literal condition limb more broadly. Natural-language exclusion is subject to the consequential-decision proviso in §1701(9)(b)(II), which should be visible in the note. Overstatement: The listed-technology exclusion is qualified when technology makes or substantially contributes to a consequential decision.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1701 (9)(a), p. 1201.

### L2-133 · co-sb24-205:Q03

Status: **partly**; verdict: **verified**. Exact developer public risk-summary wording. For the stated developer-only scope, partly distinguishes that summary from the deployer policy/program. My Part A stated answer identified the separate deployer duty and is not evidence of a missing developer framework.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (4)(a)(II), p. 1204.

### L2-134 · co-sb24-205:Q04

Status: **stated**; verdict: **verified**. Exact mandatory public-summary language. The date amendment and ninety-day update clock are correct. Q03 must continue to say that this is a developer risk summary, not publication of a full safety framework.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2026-06-30 amended duty date; ninety days after substantial modification for updates.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (4)(a), p. 1204.

### L2-135 · co-sb24-205:Q05

Status: **partly**; verdict: **verified**. Both quotations match. Developer reasonable care and documentation of evaluation do not independently create an express test command; partly is defensible with deployer assessments explicitly set aside.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (1), p. 1203; co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (2)(c)(I), p. 1203.

### L2-136 · co-sb24-205:Q06

Status: **partly**; verdict: **verified**. Exact discretionary AG evaluation of developer documentation, with ninety-day request clock. Partly accurately avoids mandatory external model assessment.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (7), p. 1205.

### L2-137 · co-sb24-205:Q07

Status: **stated**; verdict: **verified**. Both excerpts match. Risks are disclosed following the two statutory discovery/report triggers; ninety days is an outer bound in addition to without unreasonable delay, not permission to wait ninety days.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: amended duty date and trigger-relative reporting deadline correctly identified.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (5), p. 1205; co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (5), p. 1205.

### L2-138 · co-sb24-205:Q08

Status: **stated**; verdict: **qualified**. Exact model-card/data-card example. Mandatory information is not a mandatory model-card format; note correctly gives recipients, supply trigger and protected-information exceptions. Developer/deployer self-supply exception under §1702(3)(b) is worth adding for standalone completeness.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Exact model-card/data-card example. Mandatory information is not a mandatory model-card format; note correctly gives recipients, supply trigger and protected-information exceptions. Developer/deployer self-supply exception under §1702(3)(b) is worth adding for standalone completeness. Overstatement: Qualify each high-risk system with the unaffiliated-deployer/self-supply exception.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (3)(a), p. 1204.

### L2-139 · co-sb24-205:Q10

Status: **stated**; verdict: **verified**. Approval line matches p 1217 and official history; amendment approval also confirmed.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: approval 2024-05-17, amendment approval 2025-08-28.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Chapter 198, end of the act, p. 1217.

### L2-140 · co-sb24-205:Q11

Status: **stated**; verdict: **qualified**. Both quotations match and official bill summary confirms 2024-05-17 effective date. Note candidly says the Act has no explicit effective-date provision and the constitutional mechanism was not retrieved; strict Q11 own-provision criterion is therefore not fully met.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: yes as official-record dates; legal mechanism not independently checked.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 3, Safety clause, p. 1217; co-sb205-page — Bill summary, closing line.

### L2-141 · co-sb24-205:Q12

Status: **stated**; verdict: **verified**. Original and inserted amendment text match the two printed pages. Duty dates and commencement are distinguished, with pre-date supply qualification and later reenactment recorded.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2026-02-01 as enacted, 2026-06-30 as amended, 2027-01-01 general reenactment.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (1), p. 1203 (as enacted); co-sl2025b-3 — Section 1, C.R.S. 6-1-1702 (1) as amended, p. 8.

### L2-142 · co-sb24-205:Q13

Status: **partly**; verdict: **qualified**. Exact unfair-trade-practice referral and no maximum in these Acts. No-private-action statement concerns newly created part-17 causes, not extinction of all existing-law rights (§1706(5)).

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Exact unfair-trade-practice referral and no maximum in these Acts. No-private-action statement concerns newly created part-17 causes, not extinction of all existing-law rights (§1706(5)). Overstatement: Phrase as no private right under part 17; preserve existing-law rights and remedies.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1706 (2), p. 1215.

### L2-143 · co-sb24-205:Q14

Status: **stated**; verdict: **verified**. Exact exclusive AG authority; rulemaking reference correct.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1706 (1), p. 1215.

### L2-144 · co-sb24-205:Q15

Status: **stated**; verdict: **verified**. Exact NIST framework reference. Note preserves cure-plus-framework conjunction, NIST-and-ISO branch, alternatives and separate rebuttable presumption. Does not claim automatic immunity or actual compliance.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2024-198 — Section 1, C.R.S. 6-1-1706 (3)(b)(I), p. 1215.

### L2-145 · co-sb26-189:Q01

Status: **stated**; verdict: **qualified**. Quoted definition matches p 573. The preceding-developer exclusion in §1701(8)(b)(II) requires an unaffiliated modification changing specified uses; it is not triggered by any modification. Note should retain that condition. Component design/marketing language is broader than designed or contracted.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Quoted definition matches p 573. The preceding-developer exclusion in §1701(8)(b)(II) requires an unaffiliated modification changing specified uses; it is not triggered by any modification. Note should retain that condition. Component design/marketing language is broader than designed or contracted. Overstatement: Unqualified exclusion of a preceding developer whose ADMT an unaffiliated person modifies overstates the exclusion.

Evidence checked: co-sl2026-131 — Section 1, C.R.S. 6-1-1701 (8)(a)(I), p. 573.

### L2-146 · co-sb26-189:Q02

Status: **partly**; verdict: **qualified**. Exact covered-ADMT definition. Partly is defensible for a broad use class. Note captures intended-use documentation limitation but should preserve §1702(5) awareness condition and both limbs of material influence (§1701(13)).

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2026-131 — Section 1, C.R.S. 6-1-1701 (5), p. 572.

### L2-147 · co-sb26-189:Q08

Status: **stated**; verdict: **qualified**. Exact obligation and 2027-01-01 trigger. Contents, reasonable-time update and retention description are supported. Retention runs at least three years after record creation, potentially longer under other law, rather than an unqualified three-year cap.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes, with retention clarified: at least three years after creation; longer where another law requires.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2026-131 — Section 1, C.R.S. 6-1-1702 (1), p. 575.

### L2-148 · co-sb26-189:Q10

Status: **stated**; verdict: **verified**. Approval line and Senate repassage history match.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2026-05-14 governor approval; 2026-05-12 repassage.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2026-131 — Chapter 131, end of the act, p. 585.

### L2-149 · co-sb26-189:Q11

Status: **stated**; verdict: **verified**. Exact general commencement and enumerated upon-passage exceptions, including the non-rulemaking joinder subsection. Do not imply every provision awaits January 2027.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: 2027-01-01 general commencement, specified exceptions upon passage.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2026-131 — Section 5 (1), p. 585.

### L2-150 · co-sb26-189:Q13

Status: **partly**; verdict: **qualified**. Exact consumer-protection referral and no stated maximum. Cure provisions and 2030-01-01 repeal are supported; knowing-violation exception requires the AG to find and demonstrate it.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: yes: sixty days after notice receipt; cure subsection repealed 2030-01-01.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2026-131 — Section 1, C.R.S. 6-1-1706 (2)(a), p. 579.

### L2-151 · co-sb26-189:Q14

Status: **stated**; verdict: **verified**. Exact AG enforcement through CCPA and exclusive authority for specified duties, with optional rulemaking correctly described.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: full. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: no. No, provided quoted evidence and scope/conditions in the note travel with the cell; a status word alone is insufficient. Overstatement: No compliance, observed-effect, ranking or characterising overstatement found.

Evidence checked: co-sl2026-131 — Section 1, C.R.S. 6-1-1706 (1)(a), p. 579.

### L2-152 · co-sb26-189:Q15

Status: **stated**; verdict: **qualified**. Insurer deemed-compliance quotation matches. Credit-law notices count only if they also satisfy this section’s notice/disclosure requirements (§1704(6)(a)); FERPA procedures are qualified too. Insurer employment is carved back in §1708(2). These conditions should accompany the shortened note.

Quotation verbatim: yes (typography/spacing normalised; marked omissions checked); locator: yes; support: partial. Dates: No erroneous date or date kind found. Where present, duty/amendment dates were checked against retrieved Acts; no current compliance claim.

Standalone misleading: yes. Insurer deemed-compliance quotation matches. Credit-law notices count only if they also satisfy this section’s notice/disclosure requirements (§1704(6)(a)); FERPA procedures are qualified too. Insurer employment is carved back in §1708(2). These conditions should accompany the shortened note. Overstatement: Existing federal notices are not automatically sufficient merely because they comply with federal law; insurer equivalence is practice-of-insurance specific.

Evidence checked: co-sl2026-131 — Section 1, C.R.S. 6-1-1708 (1)(a), p. 582.

### L2-153 · kr-ai-basic-act:versions

Status: **partly**; verdict: **qualified-version-check**. Act 20676 promulgation 2025-01-21 and 2026-01-22 general commencement confirmed, digital-device exception 2026-01-24. Act 21065 (2025-10-01) changes the statistics authority; Act 21311 promulgated 2026-01-20 with general 2026-01-22 and specified delayed provisions corroborated by the 2026-07-21 header. Decrees 36053 (2026-01-21; effective 2026-01-22), 36506 (2026-07-20; effective 2026-07-21) and 36580 (2026-08-18; effective 2026-08-20) match supplementary provisions. The supplied enacted page incorporates pre-commencement amendments, not a pristine enactment snapshot. Administrative notice searches and No 2026-50 were not independently retrieved.

Numbers: yes for listed Acts/orders/decrees; uninspected instruments excluded. Dates: Listed act/decree numbers and promulgation/commencement kinds verified; delayed 2026-07-21 is marked computed in pack and corroborated by official header.

Completeness: No additional amendment visible in supplied consolidated text. No exhaustive database/administrative-rule search; implementing-instrument completeness and reported preparer searches unverified.

Evidence checked: kr-aibasic — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; kr-aibasic-enacted — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; kr-decree — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason.

### L2-154 · jp-ai-promotion-act:versions

Status: **partly**; verdict: **qualified-version-check**. Act 53 of 2025, promulgation/general commencement 2025-06-04 confirmed. Both revisions have no amending-act ID and are New; staged commencement 2025-09-01 confirmed. Supplementary Art 1 delegates the later date to Cabinet Order. That Order and AI plan/guidelines were not retrieved. The reported API-search failure is the preparer’s experience, not mine.

Numbers: yes for listed Acts/orders/decrees; uninspected instruments excluded. Dates: Yes: promulgation 2025-06-04, immediate/deferred commencement distinct; no Diet-passage date certified.

Completeness: No amending act in retrieved revision list. Cabinet Order, guidelines and Basic Plan not checked for identifiers, dates or completeness.

Evidence checked: jp-ai-act — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; jp-ai-act-revisions — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason.

### L2-155 · cn-deep-synthesis:versions

Status: **partly**; verdict: **qualified-version-check**. Order 12, CAC meeting approval 2022-11-03, joint order/signature 2022-11-25, webpage publication 2022-12-11 and commencement 2023-01-10 confirmed. Providers/technical supporters and Art 19 algorithm-filing referral verified. The named 2025 labelling instrument was not independently retrieved; its cross-reference is not certified.

Numbers: yes for listed Acts/orders/decrees; uninspected instruments excluded. Dates: Yes for listed order; adoption, issue/signature, publication and commencement separate.

Completeness: No amendment notice visible on retrieved order page; no exhaustive amendment/implementing-instrument search. No first-round collection inspected.

Evidence checked: cn-deepsynth — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; cn-algorec — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason.

### L2-156 · cn-algorithm-recommendation:versions

Status: **partly**; verdict: **qualified-version-check**. Order 9, CAC adoption 2021-11-16, joint signature/order 2021-12-31, webpage publication 2022-01-04 and commencement 2022-03-01 confirmed. Art 24 filing and deep-synthesis Art 19 referral verified. Generative-services Interim Measures not retrieved in this task; that referral remains unverified.

Numbers: yes for listed Acts/orders/decrees; uninspected instruments excluded. Dates: Yes for listed order and date kinds.

Completeness: No amendment notice visible on retrieved page; no comprehensive CAC/database search. Not located does not prove absence of amendments.

Evidence checked: cn-algorec — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; cn-deepsynth — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason.

### L2-157 · co-sb24-205:versions

Status: **partly**; verdict: **qualified-version-check**. Chapter 198 approval/effective 2024-05-17 confirmed by approval line and official summary. Chapter 3 approval 2025-08-28, ninety-day-after-adjournment/referendum rule, official effective 2025-11-25 and substitution of duty date 2026-06-30 for 2026-02-01 confirmed. Chapter 131 approved 2026-05-14; generally repeals/reenacts part 17 from 2027-01-01 subject to exceptions. No rules/court inspection or certification of actual enforceability.

Numbers: yes for listed Acts/orders/decrees; uninspected instruments excluded. Dates: Yes for listed bill/chapter identifiers, approvals, commencement and duty dates; 2025-11-25 is official metadata, not my computation.

Completeness: Colorado bill HTML hashes differ; PDF hashes match. No comprehensive rule/amendment/court search; current legal operation outside inspected Acts not certified.

Evidence checked: co-sl2024-198 — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; co-sl2025b-3 — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; co-sl2026-131 — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; co-sb205-page — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; co-sb25b004-page — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason.

### L2-158 · co-sb26-189:versions

Status: **partly**; verdict: **qualified-version-check**. Chapter 131, Senate repassage 2026-05-12, governor approval 2026-05-14, general commencement 2027-01-01 and enumerated upon-passage exceptions match Act/history. Section 5(3) additionally expressly applies the Act to consequential decisions made on/after 2027-01-01: record this application provision separately. No Attorney General rule search performed.

Numbers: yes for listed Acts/orders/decrees; uninspected instruments excluded. Dates: Listed dates correct; add explicit applicability §5(3), distinguish due-by-2027-01-01 rulemaking deadlines.

Completeness: Version summary omits explicit §5(3) applicability. Implementing rules not searched; completeness cannot be certified.

Evidence checked: co-sl2026-131 — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason; co-sb189-page — Official header, supplementary/effective provisions, revision metadata or bill history, as identified in reason.

## Comparison

Opened the withheld verdicts only after commit 50f24dc8. All 90 cells compared, including statuses, passages and notes. The 62 quoted cells reproduce the Part B notes without differences; their 78 quoted passages and one explicit paraphrase were checked. Original blind statuses match the pack in 75 of 90 cells. Final comparison verdicts: **73 agree, 15 partly, 2 disagree**; these are qualified editorial judgments, not a pass rate or admission decision.

Later thoughts are recorded here only. Several original differences are explained by Q04’s explicit not-applicable rule, Colorado developer/deployer scope, and Q12’s requirement for a date different from commencement. No committed Part A/B entry was altered.

### L2-001 · kr-ai-basic-act:Q01

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both excerpts match Articles 2(7)(a) and 32(1). Note correctly includes the utilisation-business kind and extraterritorial scope; this is not a developer-only obligation.

Evidence read: kr-aibasic — Arts 2(7), 32(1) (p. unpaginated official HTML/XML); kr-aibasic — Arts 2(7), 32(1) (p. unpaginated official HTML/XML); kr-aibasic — Article 2(7), opening words and item (a) (제2조제7호 가목); kr-aibasic — Article 32(1), opening words (제32조제1항).

### L2-002 · kr-ai-basic-act:Q02

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both excerpts match. The note preserves all three cumulative decree conditions and separates the high-impact tier; the ministerial compute-calculation notice remains unverified.

Evidence read: kr-decree — Art 24(1)(1)–(3) (p. unpaginated official HTML/XML); kr-decree — Art 24(1)(1)–(3) (p. unpaginated official HTML/XML); kr-aibasic — Article 32(1), opening words (제32조제1항); kr-decree — Enforcement Decree, Article 24(1), opening words and item 1 (시행령 제24조제1항제1호).

### L2-003 · kr-ai-basic-act:Q03

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Risk-management-system wording is exact; partly correctly distinguishes a required system from a written model-risk document. No claim of implementation is made.

Evidence read: kr-aibasic — Art 32(1)(1)–(2) (p. unpaginated official HTML/XML); kr-aibasic — Art 32(1)(1)–(2) (p. unpaginated official HTML/XML); kr-aibasic — Article 32(1), item 2 (제32조제1항제2호).

### L2-004 · kr-ai-basic-act:Q04

**agree**. Blind status: partly; pack: not-applicable; recommended after comparison: not-applicable.

Status: agree; passages: not-applicable; note: agree. The explicit Q04 rule makes this not-applicable when no Q03 written document is found. My blind partly counted implementation-results submission; that belongs in Q08, not framework publication. No original answer is revised.

Evidence read: kr-aibasic — Art 32(2) (p. unpaginated official HTML/XML).

### L2-005 · kr-ai-basic-act:Q05

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact lifecycle risk-identification/evaluation/mitigation duty; note properly leaves method/timing to the unread notice.

Evidence read: kr-aibasic — Art 32(1)(1) (p. unpaginated official HTML/XML); kr-aibasic — Article 32(1), item 1 (제32조제1항제1호).

### L2-006 · kr-ai-basic-act:Q06

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact discretionary investigation power, with triggers and access scope correctly explained. Partly avoids calling this a required model audit.

Evidence read: kr-aibasic — Art 40(1)–(2) (p. unpaginated official HTML/XML); kr-aibasic — Article 40(1), opening words (제40조제1항).

### L2-007 · kr-ai-basic-act:Q07

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. Article 32(1)(2) requires incident monitoring and response; paragraph 2 submits implementation results, not an express incident-triggered report and deadline.

Evidence read: kr-aibasic — Read Act Arts 1–43 and supplementary provisions; decree Arts 1–33 and supplementary provisions; searched 사고, 보고, 신고, 제출, 지체. Set aside Art 32(2) implementation reporting and Art 36 domestic-agent notification because neither states incident reporting to an authority.; kr-decree — Read Act Arts 1–43 and supplementary provisions; decree Arts 1–33 and supplementary provisions; searched 사고, 보고, 신고, 제출, 지체. Set aside Art 32(2) implementation reporting and Art 36 domestic-agent notification because neither states incident reporting to an authority..

### L2-008 · kr-ai-basic-act:Q08

**agree**. Blind status: stated; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Article 32(2) genuinely mandates results submission, which my blind answer labelled stated. The pack’s partly better reflects Q08’s request to quote a trigger: timing/content are deferred to an unread notice. Both readings preserve the same retrieved duty.

Evidence read: kr-aibasic — Art 32(2) (p. unpaginated official HTML/XML); kr-aibasic — Article 32(2) (제32조제2항).

### L2-009 · kr-ai-basic-act:Q09

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. A complaint can trigger investigation under Article 40(1)(2), but this does not establish a protected whistleblower channel or prohibit retaliation.

Evidence read: kr-aibasic — Read Act Arts 1–43, decree Arts 1–33 and supplementary provisions; searched 신고, 불이익, 보복, 제보, 보호. Set aside Art 40(1)(2) complaints (no reporter protection) and Art 16(4) procurement-official liability relief (not reporting). No conclusion about other Korean laws.; kr-decree — Read Act Arts 1–43, decree Arts 1–33 and supplementary provisions; searched 신고, 불이익, 보복, 제보, 보호. Set aside Art 40(1)(2) complaints (no reporter protection) and Art 16(4) procurement-official liability relief (not reporting). No conclusion about other Korean laws..

### L2-010 · kr-ai-basic-act:Q10

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Header identifies Act 20676 and 2025-01-21 enactment/promulgation, not Assembly passage. Later act/decree numbers and dates are visible in retrieved supplementary provisions.

Evidence read: kr-aibasic-enacted — Header; supplementary provisions heading (p. unpaginated official HTML/XML); kr-aibasic-enacted — Version header of the enacted text.

### L2-011 · kr-ai-basic-act:Q11

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both quotations and digital-device exception match. 2026-01-22 is official metadata; delayed 2026-07-21 is marked computed and corroborated by the consolidated header.

Evidence read: kr-aibasic-enacted — Supplementary provisions Art 1 (p. unpaginated official HTML/XML); kr-aibasic-enacted — Supplementary provisions of Act No. 20676, Article 1 (부칙 제1조); kr-aibasic-enacted — Version header of the enacted text.

### L2-012 · kr-ai-basic-act:Q12

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No separate transition/application date for Article 32 duties was found. Commencement is not reclassified as application.

Evidence read: kr-aibasic — Read Act supplementary provisions for Nos 20676, 21065, 21311 and decree supplementary provisions for Nos 36053, 36506, 36580; searched 시행, 적용, 유예, 경과, 기존. Set aside institutional transitional rules and the digital-medical-device definition exception, neither postponing Article 32 duties.; kr-decree — Read Act supplementary provisions for Nos 20676, 21065, 21311 and decree supplementary provisions for Nos 36053, 36506, 36580; searched 시행, 적용, 유예, 경과, 기존. Set aside institutional transitional rules and the digital-medical-device definition exception, neither postponing Article 32 duties..

### L2-013 · kr-ai-basic-act:Q13

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact maximum and corrective-order basis. Correctly does not attach 30 million won directly to every Article 32 breach or turn committee confidentiality into a developer sanction.

Evidence read: kr-aibasic — Art 43(1), item 3 (p. unpaginated official HTML/XML); kr-aibasic — Art 43(1), item 3 (p. unpaginated official HTML/XML); kr-aibasic — Article 43(1), opening words and item 3 (제43조제1항제3호).

### L2-014 · kr-ai-basic-act:Q14

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact correction-order and fine-collection powers; note correctly names the Minister and delegation possibility.

Evidence read: kr-aibasic — Art 40(1), (3) (p. unpaginated official HTML/XML); kr-aibasic — Art 40(1), (3) (p. unpaginated official HTML/XML); kr-aibasic — Article 40(3) (제40조제3항); kr-aibasic — Article 43(2) (제43조제2항).

### L2-015 · kr-ai-basic-act:Q15

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both passages match; recommendation/support are accurately distinguished from a compliance safe harbour and from the separate high-impact regime.

Evidence read: kr-aibasic — Art 14(2) (p. unpaginated official HTML/XML); kr-aibasic — Article 14(2) (제14조제2항); kr-aibasic — Article 29, item 5 (제29조제5호).

### L2-016 · jp-ai-promotion-act:Q01

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Definition and mandatory cooperation language match Article 7. Note distinguishes business effort/cooperation obligations from government measures and Article 6 research institutions.

Evidence read: jp-ai-act — Art 7 (p. unpaginated official HTML/XML); jp-ai-act — Article 7 (第七条); jp-ai-act — Article 7 (第七条).

### L2-017 · jp-ai-promotion-act:Q02

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact activity-based class. Partly correctly signals no model threshold; not evidence that every AI developer has separate safety duties.

Evidence read: jp-ai-act — Art 7 (p. unpaginated official HTML/XML); jp-ai-act — Article 7 (第七条).

### L2-018 · jp-ai-promotion-act:Q03

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. Article 18 is a governmental basic plan, not an operator risk framework; Article 13 directs government to prepare guidelines without requiring operators to adopt a written framework.

Evidence read: jp-ai-act — Read Arts 1–28 and supplementary Arts 1–2; searched 計画, 指針, リスク, 危険, 管理, 文書. Set aside Arts 13 and 18 for the reasons stated.; jp-ai-act-revisions — Read Arts 1–28 and supplementary Arts 1–2; searched 計画, 指針, リスク, 危険, 管理, 文書. Set aside Arts 13 and 18 for the reasons stated..

### L2-019 · jp-ai-promotion-act:Q04

**agree**. Blind status: not-applicable; pack: not-applicable; recommended after comparison: not-applicable.

Status: agree; passages: not-applicable; note: agree. No Q03 operator framework duty was found. Article 18(4) publishes the government basic plan, which is a different document.

Evidence read: jp-ai-act — No Q03 operator framework duty was found. Article 18(4) publishes the government basic plan, which is a different document.; jp-ai-act-revisions — No Q03 operator framework duty was found. Article 18(4) publishes the government basic plan, which is a different document..

### L2-020 · jp-ai-promotion-act:Q05

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No operator model-risk testing duty located. Article 16 directs government research into trends and rights-infringing cases, not operator model testing.

Evidence read: jp-ai-act — Read Arts 1–28 and supplementary Arts 1–2; searched 評価, 試験, 検証, 調査, リスク. Set aside Art 16 case analysis and Art 11 government R&D promotion.; jp-ai-act-revisions — Read Arts 1–28 and supplementary Arts 1–2; searched 評価, 試験, 検証, 調査, リスク. Set aside Art 16 case analysis and Art 11 government R&D promotion..

### L2-021 · jp-ai-promotion-act:Q06

**partly**. Blind status: partly; pack: not-found; recommended after comparison: not-found.

Status: partly; passages: not-applicable; note: partly. Articles 16 and 25 provide governmental case analysis and cooperation requests. My blind partly counts that broader outside scrutiny. The pack’s not-found is defensible for an explicit model/practices assessment power; its categorical no permitting or empowering assessment should remain bounded and flag this borderline. No named-developer requirement appears in Q06.

Evidence read: jp-ai-act — Art 16; Art 25(2) (p. unpaginated official HTML/XML); jp-ai-act — Art 16; Art 25(2) (p. unpaginated official HTML/XML).

### L2-022 · jp-ai-promotion-act:Q07

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No operator incident report to a public authority or incident deadline was located.

Evidence read: jp-ai-act — Read Arts 1–28 and supplementary Arts 1–2; searched 報告, 届出, 事故, 通報, 事案. Set aside Art 16 governmental case analysis and Art 25 cooperation requests, neither an incident-reporting duty.; jp-ai-act-revisions — Read Arts 1–28 and supplementary Arts 1–2; searched 報告, 届出, 事故, 通報, 事案. Set aside Art 16 governmental case analysis and Art 25 cooperation requests, neither an incident-reporting duty..

### L2-023 · jp-ai-promotion-act:Q08

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. General cooperation does not expressly require information about each model or state a model-documentation trigger.

Evidence read: jp-ai-act — Read Arts 1–28 and supplementary Arts 1–2; searched 資料, 情報, 提出, 公表, モデル. Set aside Art 11 government information provision, Art 18 government plan publication and Art 25 general cooperation requests.; jp-ai-act-revisions — Read Arts 1–28 and supplementary Arts 1–2; searched 資料, 情報, 提出, 公表, モデル. Set aside Art 11 government information provision, Art 18 government plan publication and Art 25 general cooperation requests..

### L2-024 · jp-ai-promotion-act:Q09

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No protected disclosure channel, anti-retaliation rule or protection-by-reference located.

Evidence read: jp-ai-act — Read Arts 1–28 and supplementary Arts 1–2; searched 通報, 告発, 不利益, 保護, 相談. General protection of rights in Art 3 is not reporter protection.; jp-ai-act-revisions — Read Arts 1–28 and supplementary Arts 1–2; searched 通報, 告発, 不利益, 保護, 相談. General protection of rights in Art 3 is not reporter protection..

### L2-025 · jp-ai-promotion-act:Q10

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Act number and promulgation field match the official XML/JSON. No Diet-passage date is invented.

Evidence read: jp-ai-act-revisions — law_info.promulgation_date; law_num (p. unpaginated official HTML/XML); jp-ai-act — law_info, law_num and promulgation_date (e-Gov record); jp-ai-act — law_info, promulgation_date (e-Gov record).

### L2-026 · jp-ai-promotion-act:Q11

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Main/proviso excerpts and revision-list paraphrase match. Staged commencement is correctly separated from enactment; Cabinet Order itself remains uninspected.

Evidence read: jp-ai-act — Supplementary Art 1 (p. unpaginated official HTML/XML); jp-ai-act — Supplementary Art 1 (p. unpaginated official HTML/XML); jp-ai-act — Supplementary Provisions, Article 1, main clause (附則第一条); jp-ai-act — Supplementary Provisions, Article 1, proviso (附則第一条ただし書).

### L2-027 · jp-ai-promotion-act:Q12

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No further separate application or legacy-model transition date located beyond the staged commencement in Q11.

Evidence read: jp-ai-act — Read supplementary Arts 1–2 and both official revision records; searched 適用, 経過, 猶予, 施行. Set aside deferred commencement for Chapters III–IV because it is entry into force, not a separate application date.; jp-ai-act-revisions — Read supplementary Arts 1–2 and both official revision records; searched 適用, 経過, 猶予, 施行. Set aside deferred commencement for Chapters III–IV because it is entry into force, not a separate application date..

### L2-028 · jp-ai-promotion-act:Q13

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No penalty or maximum located in the retrieved Act. This finding does not address penalties under other Japanese law.

Evidence read: jp-ai-act — Read Arts 1–28 and supplementary Arts 1–2; searched 罰, 罰金, 過料, 制裁, 命令. Guidance/advice under Art 16 is not a monetary maximum.; jp-ai-act-revisions — Read Arts 1–28 and supplementary Arts 1–2; searched 罰, 罰金, 過料, 制裁, 命令. Guidance/advice under Art 16 is not a monetary maximum..

### L2-029 · jp-ai-promotion-act:Q14

**agree**. Blind status: stated; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. My blind stated answer conflated policy coordination/guidance with enforcement of breaches. Articles 16 and 19–20 do not expressly assign a breach-enforcement or penalty power. Under Q14 as worded, the pack’s bounded not-found is better supported.

Evidence read: jp-ai-act — Arts 16, 19, 20 (p. unpaginated official HTML/XML).

### L2-030 · jp-ai-promotion-act:Q15

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Article 13 wording matches. Note correctly assigns guideline preparation to the state and does not imply an operator framework mandate or named standard.

Evidence read: jp-ai-act — Art 13 (p. unpaginated official HTML/XML); jp-ai-act — Article 13 (第十三条).

### L2-031 · cn-deep-synthesis:Q01

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: partly; note: partly. Quotes match Article 23, but provider and technical-supporter definitions are the second and third definitions, after deep-synthesis technology, not the stated third and fourth. Named article remains usable.

Evidence read: cn-deepsynth — Arts 2, 23 (p. unpaginated official HTML/XML); cn-deepsynth — Article 23, third and fourth definitions (第二十三条).

### L2-032 · cn-deep-synthesis:Q02

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact domestic-service scope. Note preserves added functional assessment and opinion/mobilisation filing conditions; no model-scale threshold is invented.

Evidence read: cn-deepsynth — Art 2; Art 19 (p. unpaginated official HTML/XML); cn-deepsynth — Article 2 (第二条).

### L2-033 · cn-deep-synthesis:Q03

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Marked omission is faithful; Article 7 requires management systems and safeguards, not expressly a written model-risk framework.

Evidence read: cn-deepsynth — Art 7 (p. unpaginated official HTML/XML); cn-deepsynth — Article 7 (第七条).

### L2-034 · cn-deep-synthesis:Q04

**agree**. Blind status: partly; pack: not-applicable; recommended after comparison: not-applicable.

Status: agree; passages: not-applicable; note: agree. Article 8 public management/platform rules are not identified as the Q03 model-risk document. Under Q04’s express not-applicable instruction, the pack is preferable to my blind partly.

Evidence read: cn-deepsynth — Art 8 (p. unpaginated official HTML/XML).

### L2-035 · cn-deep-synthesis:Q05

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Both Article 15 quotations match and support model/tool safety assessment for listed functions. Article 20 says providers developing/launching specified new functions must assess; it does not separately spell out a before-launch deadline. Treat that timing gloss as interpretation.

Evidence read: cn-deepsynth — Art 15(1)–(2) (p. unpaginated official HTML/XML); cn-deepsynth — Art 15(1)–(2) (p. unpaginated official HTML/XML); cn-deepsynth — Article 15(1) (第十五条第一款); cn-deepsynth — Article 15(2), opening words (第十五条第二款).

### L2-036 · cn-deep-synthesis:Q06

**partly**. Blind status: stated; pack: partly; recommended after comparison: stated.

Status: partly; passages: agree; note: partly. Article 21 explicitly assigns public supervisory inspection of services and requires provider/supporter technical/data cooperation. Q06 includes assessment of practices; rejecting stated solely because this is not a model assessment is too narrow. Whether general inspection suffices deserves explicit adjudication; unlike algorithm recommendation Art 28, this provision does not separately name security assessment.

Evidence read: cn-deepsynth — Art 21(1) (p. unpaginated official HTML/XML); cn-deepsynth — Article 21(1) (第二十一条第一款).

### L2-037 · cn-deep-synthesis:Q07

**disagree**. Blind status: stated; pack: partly; recommended after comparison: stated.

Status: disagree; passages: agree; note: disagree. Q07 accepts incidents however the instrument defines them, so content is not a disqualifier. Article 10(3) expressly requires prompt reporting (及时) to named authorities. I read that qualitative timing obligation as stated, analogous to without undue delay; the brief expressly accepts the latter but does not explicitly settle 及时. Retain this deadline-translation dispute for adjudication rather than claiming the text has no timing constraint.

Evidence read: cn-deepsynth — Art 10(3) (p. unpaginated official HTML/XML); cn-deepsynth — Article 10(3) (第十条第三款).

### L2-038 · cn-deep-synthesis:Q08

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact filing-by-reference language; note correctly limits it to algorithm/service information and identifies the filing clocks from the separately retrieved algorithm provisions.

Evidence read: cn-deepsynth — Art 19(1)–(3) (p. unpaginated official HTML/XML); cn-deepsynth — Article 19(1)–(2) (第十九条).

### L2-039 · cn-deep-synthesis:Q09

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. Art 12 supplies user/public complaint and reporting entrances, not whistleblower protection or an employee risk-disclosure channel.

Evidence read: cn-deepsynth — Read Arts 1–25; searched 举报, 申诉, 报复, 不利, 保护, 员工. Set aside Art 12 general complaints and Art 21 supervisory cooperation..

### L2-040 · cn-deep-synthesis:Q10

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Signature date and meeting-adoption wording match. Issue/signature 2022-11-25, CAC adoption 2022-11-03 and webpage publication 2022-12-11 remain separate.

Evidence read: cn-deepsynth — Order No 12 header (p. unpaginated official HTML/XML); cn-deepsynth — Order No 12 header (p. unpaginated official HTML/XML); cn-deepsynth — Order No. 12, signature and date line (令第12号); cn-deepsynth — Order No. 12, text.

### L2-041 · cn-deep-synthesis:Q11

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Article 25 exact fixed commencement date.

Evidence read: cn-deepsynth — Art 25 (p. unpaginated official HTML/XML); cn-deepsynth — Article 25 (第二十五条).

### L2-042 · cn-deep-synthesis:Q12

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No separate application/transition date located.

Evidence read: cn-deepsynth — Read Arts 1–25 and order header; searched 施行, 过渡, 已经, 期限. Set aside Art 25 commencement and filing procedures under Art 19, not a general delayed application date..

### L2-043 · cn-deep-synthesis:Q13

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact penalty referral; no unsupported maximum inferred. Suspension power is kept distinct from a monetary penalty.

Evidence read: cn-deepsynth — Art 22 (p. unpaginated official HTML/XML); cn-deepsynth — Article 22(1) (第二十二条第一款).

### L2-044 · cn-deep-synthesis:Q14

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact national coordinating authority; note correctly distinguishes local and sectoral functions and does not invent a single penalty authority.

Evidence read: cn-deepsynth — Arts 3, 21 (p. unpaginated official HTML/XML); cn-deepsynth — Article 3(1) (第三条第一款).

### L2-045 · cn-deep-synthesis:Q15

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact industry-standard/code reference. The encouragement is correctly not presented as a compliance route.

Evidence read: cn-deepsynth — Art 5 (p. unpaginated official HTML/XML); cn-deepsynth — Article 5 (第五条).

### L2-046 · cn-algorithm-recommendation:Q01

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Quoted Article 2 defines service/technology, not the duty-bearing provider itself. Add the Article 7 duty wording naming 算法推荐服务提供者 to meet Q01’s quotation criterion. Article 23 does establish graded/classified supervision: qualify no tiers as no model-scale tiers.

Evidence read: cn-algorec — Arts 2, 7 (p. unpaginated official HTML/XML); cn-algorec — Article 2(1)–(2) (第二条).

### L2-047 · cn-algorithm-recommendation:Q02

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact narrower filing class. Note correctly says general scope has no model threshold and records Article 23 supervisory factors without invented figures.

Evidence read: cn-algorec — Arts 2, 23–24 (p. unpaginated official HTML/XML); cn-algorec — Article 24(1), opening words (第二十四条第一款).

### L2-048 · cn-algorithm-recommendation:Q03

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact required management-system and technical-measure wording; partly correctly avoids inventing a written model-risk framework.

Evidence read: cn-algorec — Art 7 (p. unpaginated official HTML/XML); cn-algorec — Article 7 (第七条).

### L2-049 · cn-algorithm-recommendation:Q04

**agree**. Blind status: partly; pack: not-applicable; recommended after comparison: not-applicable.

Status: agree; passages: not-applicable; note: agree. Article 7 requires public service rules but does not identify them as the Q03 model-risk framework. Q04’s express rule makes not-applicable preferable to my blind partly.

Evidence read: cn-algorec — Art 7 (p. unpaginated official HTML/XML).

### L2-050 · cn-algorithm-recommendation:Q05

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact Article 8 periodic review/evaluation/verification expressly includes models; narrower Art 27 assessments are correctly separated.

Evidence read: cn-algorec — Art 8 (p. unpaginated official HTML/XML); cn-algorec — Article 8 (第八条).

### L2-051 · cn-algorithm-recommendation:Q06

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact Article 28 assignment of public safety assessments and inspections; stated fits Q06’s public-assessment/practices limb, without asserting every model is audited.

Evidence read: cn-algorec — Art 28(1) (p. unpaginated official HTML/XML); cn-algorec — Article 28(1) (第二十八条第一款).

### L2-052 · cn-algorithm-recommendation:Q07

**partly**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: partly. Marked omission is faithful. Note correctly confines immediately to stopping transmission and gives no report deadline. Content subject matter alone is not a reason for partly under Q07; absence of a report deadline is sufficient.

Evidence read: cn-algorec — Art 9(2) (p. unpaginated official HTML/XML); cn-algorec — Article 9(2) (第九条第二款).

### L2-053 · cn-algorithm-recommendation:Q08

**disagree**. Blind status: partly; pack: stated; recommended after comparison: partly.

Status: disagree; passages: agree; note: partly. Article 24 explicitly requires algorithm/service filings and a self-assessment report within ten working days. It does not identify each model as the filing unit. Keep partly or document why algorithm/service equals each model; the deep-synthesis row incorporates this same filing but is partly. The note’s filing facts and clocks are correct.

Evidence read: cn-algorec — Art 24(1) (p. unpaginated official HTML/XML); cn-algorec — Article 24(1) (第二十四条第一款).

### L2-054 · cn-algorithm-recommendation:Q09

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. General user/public complaint channels do not meet the whistleblower criterion.

Evidence read: cn-algorec — Read Arts 1–35; searched 举报, 投诉, 不利, 报复, 保护, 员工. Set aside Art 22 public/user complaint entrance, Art 30 general right to report to authorities and Art 29 confidentiality of assessment personnel, none protecting risk reporters against retaliation..

### L2-055 · cn-algorithm-recommendation:Q10

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both date passages match; meeting adoption, joint order date and webpage publication are correctly separated.

Evidence read: cn-algorec — Order No 9 header (p. unpaginated official HTML/XML); cn-algorec — Order No 9 header (p. unpaginated official HTML/XML); cn-algorec — Order No. 9, signature and date line (令第9号); cn-algorec — Order No. 9, text.

### L2-056 · cn-algorithm-recommendation:Q11

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Article 35 fixed commencement matches.

Evidence read: cn-algorec — Art 35 (p. unpaginated official HTML/XML); cn-algorec — Article 35 (第三十五条).

### L2-057 · cn-algorithm-recommendation:Q12

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No separate application or legacy-model transition date located.

Evidence read: cn-algorec — Read Arts 1–35 and order header; searched 施行, 过渡, 期限, 已经. Set aside Art 24 ten-working-day filing/change and twenty-working-day cancellation clocks, which are operational triggers rather than commencement/application separation..

### L2-058 · cn-algorithm-recommendation:Q13

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Maximum and fallback trigger match Article 31. The words per case do not appear in Article 31 or 33; the note adds an unsupported penalty unit. Preserve listed-breach and other-law qualifications.

Evidence read: cn-algorec — Arts 31, 33 (p. unpaginated official HTML/XML); cn-algorec — Article 31 (第三十一条).

### L2-059 · cn-algorithm-recommendation:Q14

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both quotations match; national/local coordination, sectoral responsibilities, filing and revocation bodies are correctly distinguished.

Evidence read: cn-algorec — Arts 3, 28 (p. unpaginated official HTML/XML); cn-algorec — Article 3(1) (第三条第一款); cn-algorec — Article 31 (第三十一条).

### L2-060 · cn-algorithm-recommendation:Q15

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact industry code/standard encouragement; no safe harbour or developer framework mandate inferred.

Evidence read: cn-algorec — Art 5 (p. unpaginated official HTML/XML); cn-algorec — Article 5 (第五条).

### L2-061 · co-sb24-205:Q01

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Definition and developer-only scope are supported. My blind answer additionally covered deployers because Part A did not specify Colorado developer-only scope. This is a scope difference; keep deployer duties separate rather than using my broader answer to infer a missing developer duty.

Evidence read: co-sl2024-198 — §6-1-1701(6)–(7) (p. 1200); co-sl2024-198 — Section 1, C.R.S. 6-1-1701 (7), p. 1200.

### L2-062 · co-sb24-205:Q02

**partly**. Blind status: stated; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: partly. My blind stated counted an explicit use condition. For the pack’s broad-class/no-model-scale interpretation, partly is defensible. However, its technology-exclusion note must retain §1701(9)(b)(II)’s proviso when technology makes or substantially contributes to a consequential decision.

Evidence read: co-sl2024-198 — §6-1-1701(9)(a) (p. 1201); co-sl2024-198 — Section 1, C.R.S. 6-1-1701 (9)(a), p. 1201.

### L2-063 · co-sb24-205:Q03

**agree**. Blind status: stated; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. The pack compares developer duties and expressly sets deployers aside. Developer public risk summary under §1702(4) is narrower than the deployer policy/program under §1703(2), which my blind stated answer used. For this developer-only scope, partly is defensible.

Evidence read: co-sl2024-198 — §6-1-1703(2)(a) (p. 1206); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (4)(a)(II), p. 1204.

### L2-064 · co-sb24-205:Q04

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both answers say stated but refer to different parties/documents: my blind answer supplies deployer policy on AG request; pack publishes developer risk summary under §1702(4). The pack passage supports its developer-only row, with Q03’s summary limitation retained.

Evidence read: co-sl2025b-3 — §6-1-1703(9), as amended by §2 (p. 11); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (4)(a), p. 1204.

### L2-065 · co-sb24-205:Q05

**agree**. Blind status: stated; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. My blind stated relied on deployer impact assessment. For the pack’s expressly developer-only scope, reasonable care plus documentation of how evaluation occurred do not alone command model testing. Partly is defensible without silently importing deployer duties.

Evidence read: co-sl2024-198 — §6-1-1703(3)(a)(I) (p. 1207); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (1), p. 1203; co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (2)(c)(I), p. 1203.

### L2-066 · co-sb24-205:Q06

**agree**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. Exact discretionary AG evaluation of developer documentation, with ninety-day request clock. Partly accurately avoids mandatory external model assessment.

Evidence read: co-sl2024-198 — §6-1-1702(7); §6-1-1703(9) (p. 1205, 1211); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (7), p. 1205.

### L2-067 · co-sb24-205:Q07

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Both excerpts match. Risks are disclosed following the two statutory discovery/report triggers; ninety days is an outer bound in addition to without unreasonable delay, not permission to wait ninety days.

Evidence read: co-sl2024-198 — §6-1-1702(5) (p. 1205); co-sl2024-198 — §6-1-1702(5) (p. 1205); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (5), p. 1205; co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (5), p. 1205.

### L2-068 · co-sb24-205:Q08

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Exact model-card/data-card example. Mandatory information is not a mandatory model-card format; note correctly gives recipients, supply trigger and protected-information exceptions. Developer/deployer self-supply exception under §1702(3)(b) is worth adding for standalone completeness.

Evidence read: co-sl2024-198 — §6-1-1702(3)(a) (p. 1204); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (3)(a), p. 1204.

### L2-069 · co-sb24-205:Q09

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No whistleblower protection/channel provision found.

Evidence read: co-sl2024-198 — Read all 19 original pages and four amendment pages; searched whistle, retaliat, report, employee, disclosure, complaint (case/spacing normalised). Set aside §1706(3)(a)(I) encouraged deployer/user feedback (affirmative-defence condition, not protected risk channel) and §1705(1)(c) cooperation with law enforcement (no reporter protection).; co-sl2025b-3 — Read all 19 original pages and four amendment pages; searched whistle, retaliat, report, employee, disclosure, complaint (case/spacing normalised). Set aside §1706(3)(a)(I) encouraged deployer/user feedback (affirmative-defence condition, not protected risk channel) and §1705(1)(c) cooperation with law enforcement (no reporter protection)..

### L2-070 · co-sb24-205:Q10

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Approval line matches p 1217 and official history; amendment approval also confirmed.

Evidence read: co-sl2024-198 — Approval line (p. 1217); co-sl2024-198 — Chapter 198, end of the act, p. 1217.

### L2-071 · co-sb24-205:Q11

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Both quotations match and official bill summary confirms 2024-05-17 effective date. Note candidly says the Act has no explicit effective-date provision and the constitutional mechanism was not retrieved; strict Q11 own-provision criterion is therefore not fully met.

Evidence read: co-sb205-page — Enacted summary (p. unpaginated); co-sl2024-198 — Section 3, Safety clause, p. 1217; co-sb205-page — Bill summary, closing line.

### L2-072 · co-sb24-205:Q12

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Original and inserted amendment text match the two printed pages. Duty dates and commencement are distinguished, with pre-date supply qualification and later reenactment recorded.

Evidence read: co-sl2025b-3 — §§1–3, substituted date in §§6-1-1702–1704 (p. 8–11); co-sl2024-198 — Section 1, C.R.S. 6-1-1702 (1), p. 1203 (as enacted); co-sl2025b-3 — Section 1, C.R.S. 6-1-1702 (1) as amended, p. 8.

### L2-073 · co-sb24-205:Q13

**partly**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: partly. Exact unfair-trade-practice referral and no maximum in these Acts. No-private-action statement concerns newly created part-17 causes, not extinction of all existing-law rights (§1706(5)).

Evidence read: co-sl2024-198 — §6-1-1706(2) (p. 1215); co-sl2024-198 — Section 1, C.R.S. 6-1-1706 (2), p. 1215.

### L2-074 · co-sb24-205:Q14

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact exclusive AG authority; rulemaking reference correct.

Evidence read: co-sl2024-198 — §6-1-1706(1) (p. 1215); co-sl2024-198 — Section 1, C.R.S. 6-1-1706 (1), p. 1215.

### L2-075 · co-sb24-205:Q15

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact NIST framework reference. Note preserves cure-plus-framework conjunction, NIST-and-ISO branch, alternatives and separate rebuttable presumption. Does not claim automatic immunity or actual compliance.

Evidence read: co-sl2024-198 — §6-1-1703(2)(a)(I); §6-1-1706(3) (p. 1206; 1215–1216); co-sl2024-198 — Section 1, C.R.S. 6-1-1706 (3)(b)(I), p. 1215.

### L2-076 · co-sb26-189:Q01

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Quoted definition matches p 573. The preceding-developer exclusion in §1701(8)(b)(II) requires an unaffiliated modification changing specified uses; it is not triggered by any modification. Note should retain that condition. Component design/marketing language is broader than designed or contracted.

Evidence read: co-sl2026-131 — §6-1-1701(7)–(8) (p. 572–573); co-sl2026-131 — Section 1, C.R.S. 6-1-1701 (8)(a)(I), p. 573.

### L2-077 · co-sb26-189:Q02

**agree**. Blind status: stated; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: agree. My blind stated applied the literal use-condition limb. Partly is defensible for the broad activity/use class rather than a model-scale threshold. Retain §1701(13)’s material-influence limbs and §1702(3), (5) intended-use/awareness qualifications; these are scope refinements, not a numerical threshold.

Evidence read: co-sl2026-131 — §6-1-1701(5) (p. 572); co-sl2026-131 — Section 1, C.R.S. 6-1-1701 (5), p. 572.

### L2-078 · co-sb26-189:Q03

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No operator risk-framework or risk-management system mandate located in the replacement Act. Recordkeeping of mitigation changes is not itself such a mandate.

Evidence read: co-sl2026-131 — Read all 17 pages; searched risk, framework, policy, program, management, mitigation. Set aside §1702(1)(c) known-risk documentation, §1702(2) updates and §1703 records because they do not require a risk-management framework/system..

### L2-079 · co-sb26-189:Q04

**agree**. Blind status: not-applicable; pack: not-applicable; recommended after comparison: not-applicable.

Status: agree; passages: not-applicable; note: agree. No Q03 framework duty found. Deployer documentation and public consumer notices are different documents.

Evidence read: co-sl2026-131 — No Q03 framework duty found. Deployer documentation and public consumer notices are different documents..

### L2-080 · co-sb26-189:Q05

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No model/system risk testing or impact-assessment duty located. Human reconsideration addresses a consequential decision, not testing the ADMT.

Evidence read: co-sl2026-131 — Read all 17 pages; searched assess, evaluat, test, audit, risk, review. Set aside §1702 limitations/monitoring instructions, §1705 consumer meaningful human review and §1708 references to sectoral law, which do not impose model testing here..

### L2-081 · co-sb26-189:Q06

**agree**. Blind status: partly; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. My blind partly inferred assessment from general AG enforcement. The new text does not reproduce the express documentation-evaluation power or impose an external assessment. For an express-provision criterion, the pack’s bounded not-found is better supported.

Evidence read: co-sl2026-131 — §6-1-1706(1), (3) (p. 579–580).

### L2-082 · co-sb26-189:Q07

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No developer/deployer incident-reporting duty to a public authority located.

Evidence read: co-sl2026-131 — Read all 17 pages; searched incident, report, notify, notice, attorney general, risk. Set aside §1702(2) material-update notices to deployers (not incident reports to an authority), §1704 adverse-outcome notices to consumers and §1706(3)(e) annual reports by the AG (not covered parties)..

### L2-083 · co-sb26-189:Q08

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Exact obligation and 2027-01-01 trigger. Contents, reasonable-time update and retention description are supported. Retention runs at least three years after record creation, potentially longer under other law, rather than an unqualified three-year cap.

Evidence read: co-sl2026-131 — §6-1-1702(1) (p. 575); co-sl2026-131 — Section 1, C.R.S. 6-1-1702 (1), p. 575.

### L2-084 · co-sb26-189:Q09

**agree**. Blind status: not-found; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. No whistleblower protection/channel or express protection by reference located.

Evidence read: co-sl2026-131 — Read all 17 pages; searched whistle, retaliat, report, complain, employee, protect. Set aside consumer review/correction rights and preservation of existing legal remedies, which do not specify protection of risk reporters..

### L2-085 · co-sb26-189:Q10

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Approval line and Senate repassage history match.

Evidence read: co-sl2026-131 — Approval line (p. 585); co-sl2026-131 — Chapter 131, end of the act, p. 585.

### L2-086 · co-sb26-189:Q11

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact general commencement and enumerated upon-passage exceptions, including the non-rulemaking joinder subsection. Do not imply every provision awaits January 2027.

Evidence read: co-sl2026-131 — §5(1)–(2) (p. 585); co-sl2026-131 — §5(1)–(2) (p. 585); co-sl2026-131 — Section 5 (1), p. 585.

### L2-087 · co-sb26-189:Q12

**agree**. Blind status: stated; pack: not-found; recommended after comparison: not-found.

Status: agree; passages: not-applicable; note: agree. Section 5(3) expressly states applicability, but it is the SAME date as general commencement. Q12 asks for a different date or transition. My blind stated counted the existence of any applicability clause too broadly; the pack’s not-found follows the criterion. Keep §5(3) visible as a set-aside passage.

Evidence read: co-sl2026-131 — §5(3) (p. 585).

### L2-088 · co-sb26-189:Q13

**partly**. Blind status: partly; pack: partly; recommended after comparison: partly.

Status: agree; passages: agree; note: partly. Exact consumer-protection referral and no stated maximum. Cure provisions and 2030-01-01 repeal are supported; knowing-violation exception requires the AG to find and demonstrate it.

Evidence read: co-sl2026-131 — §6-1-1706(2)(a) (p. 579); co-sl2026-131 — Section 1, C.R.S. 6-1-1706 (2)(a), p. 579.

### L2-089 · co-sb26-189:Q14

**agree**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: agree. Exact AG enforcement through CCPA and exclusive authority for specified duties, with optional rulemaking correctly described.

Evidence read: co-sl2026-131 — §6-1-1706(1)(b) (p. 579); co-sl2026-131 — Section 1, C.R.S. 6-1-1706 (1)(a), p. 579.

### L2-090 · co-sb26-189:Q15

**partly**. Blind status: stated; pack: stated; recommended after comparison: stated.

Status: agree; passages: agree; note: partly. Insurer deemed-compliance quotation matches. Credit-law notices count only if they also satisfy this section’s notice/disclosure requirements (§1704(6)(a)); FERPA procedures are qualified too. Insurer employment is carved back in §1708(2). These conditions should accompany the shortened note.

Evidence read: co-sl2026-131 — §6-1-1708(1)(a) (p. 582); co-sl2026-131 — Section 1, C.R.S. 6-1-1708 (1)(a), p. 582.

## Retrieval failures and procedural limits

- https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 — Node fetch failed; sandboxed curl blocked by domain allowlist. Approved direct curl succeeded (HTTP 200); no browser used.

All 13 named source resources ultimately returned HTTP 200. No browser or archive fallback was used. No CAC reset/timeout was encountered. The other preparer failures described in the brief were not reproduced or adopted as checker coverage.

- The first metadata statement claimed at least five seconds between every same-host request. The three Colorado bill pages were fetched sequentially in a batch without an explicit interval gate; request-start timestamps were not captured, so that minimum cannot be certified. This metadata is corrected here; no committed Part A/B answer is revised.
- PDF.js extracted complete page text and page headers. No raster rendering or visual layout inspection was performed. Textual quotation matching normalises whitespace, small-cap extraction and quote glyphs; marked omissions were checked as ordered substrings.
- Version checks verify the listed primary instruments against the supplied official texts/revision metadata. No exhaustive implementing-rule, later-amendment, court-order or current-enforceability search was performed. Preparer search failures are not represented as my own failures.
- No forbidden candidate pack, prior-round report, review content or application data was manually opened during the blind stage. After the blind boundary, the withheld verdicts were read and repository validation was allowed to inspect indexed sources.

## Coverage and source record

Actual coverage: 90/90 Part A cells; 68/68 Part B items (62 quoted cells, 78 quotations, one revision-list paraphrase and six version records); 90/90 comparisons; 13/13 named source resources retrieved. This is exhaustive for the assigned items and supplied resources, bounded for legal/version completeness.

The Korean Act/decree bodies, Japanese Act/revision list and both Chinese orders were read in their original languages. The three Colorado PDFs were extracted in full: printed pages 1199–1217, 8–11 and 569–585. Decree attached tables and forms were not opened. Implementing notices, Japan’s commencement Cabinet Order, Colorado implementing rules and courts remain outside actual inspected coverage.

Ten source hashes match the preparer; all three Colorado bill HTML hashes differ. The PDFs match. A changed HTML hash is not treated as proof of a changed legal proposition. Full hashes follow.

### kr-aibasic

[Official source](https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`
- Preparer SHA-256: `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### kr-decree

[Official source](https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=288781&chrClsCd=010202&urlMode=lsInfoP&efYd=20260820&ancYnChk=0). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `f487438bba9619693c2b9b37bea509fbcc113d7a76327ccf6383bfc0389b4e7e`
- Preparer SHA-256: `f487438bba9619693c2b9b37bea509fbcc113d7a76327ccf6383bfc0389b4e7e`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### kr-aibasic-enacted

[Official source](https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=268543&chrClsCd=010202&urlMode=lsInfoP&efYd=20260122&ancYnChk=0). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `41c1bf5ad7168d7c8c3fe63784f954e733dccbc3a2bd6e31a6833dc18ca36367`
- Preparer SHA-256: `41c1bf5ad7168d7c8c3fe63784f954e733dccbc3a2bd6e31a6833dc18ca36367`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### jp-ai-act

[Official source](https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`
- Preparer SHA-256: `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### jp-ai-act-revisions

[Official source](https://laws.e-gov.go.jp/api/2/law_revisions/507AC0000000053). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `79df2ad7f322debc7880c9c5dbc805ae5a63499007dad13a3895da55700f4953`
- Preparer SHA-256: `79df2ad7f322debc7880c9c5dbc805ae5a63499007dad13a3895da55700f4953`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### cn-deepsynth

[Official source](https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm.). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`
- Preparer SHA-256: `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### cn-algorec

[Official source](https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm.). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`
- Preparer SHA-256: `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`
- Match: yes. Official original-language HTML/XML/JSON; no English translation used as evidence.

### co-sl2024-198

[Official source](https://leg.colorado.gov/laws/session-laws/SB24-205/198/download). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`
- Preparer SHA-256: `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`
- Match: yes. PDF.js text extraction, printed page headers retained; no raster/render review.

### co-sb205-page

[Official source](https://leg.colorado.gov/bills/sb24-205.). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `74e586d45709292d5111999033d0ec5be45578a542a349e298f1e1644d833084`
- Preparer SHA-256: `068c8e641b2acf0b29d5e57134ff1996a818f2c8fb35d569b34b3791677c5a56`
- Match: no. Official original-language HTML/XML/JSON; no English translation used as evidence.

### co-sl2025b-3

[Official source](https://leg.colorado.gov/laws/session-laws/SB25B-004/3/download). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `6f4342c93258b78f67e69e63516489eb6f4b97aa5766ab0235d7fdb1a4138733`
- Preparer SHA-256: `6f4342c93258b78f67e69e63516489eb6f4b97aa5766ab0235d7fdb1a4138733`
- Match: yes. PDF.js text extraction, printed page headers retained; no raster/render review.

### co-sl2026-131

[Official source](https://leg.colorado.gov/laws/session-laws/SB26-189/131/download). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`
- Preparer SHA-256: `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`
- Match: yes. PDF.js text extraction, printed page headers retained; no raster/render review.

### co-sb25b004-page

[Official source](https://leg.colorado.gov/bills/sb25b-004.). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `44c3ce6a6c42800715659dbdc3bdd6949c975ff63dfa0851be97bd055e8d5af3`
- Preparer SHA-256: `564ae338f765bf8cb540d7656428c542f0bdb22d99b5438e2541764551f070f6`
- Match: no. Official original-language HTML/XML/JSON; no English translation used as evidence.

### co-sb189-page

[Official source](https://leg.colorado.gov/bills/sb26-189.). Retrieved 2026-11-19 by direct HTTP, HTTP 200.

- Checker SHA-256: `16efc433f9803c5f0d1094520682e70a566e6192ddd5e3262a4bed7dd7b3c627`
- Preparer SHA-256: `73f2e69e6f54ed2087f377367d5e41f89d75c4842d1a0b623dca26a81fa5624f`
- Match: no. Official original-language HTML/XML/JSON; no English translation used as evidence.

### Commit boundary

- A file 1: 30 answers, `b30e7b45`.
- A file 2: 30 answers, `d49db5b9`.
- A file 3: 30 answers, `348516b9`.
- B: 68 answers, `50f24dc8`.

### Validation and next decisions

The required privacy scan passed after the blind boundary. Two focused editorial test files passed (26 tests), exercising review generation and consistency checks. The first test invocation hit a pnpm sandbox symlink error; the approved retry passed. Task-owned formatting, unique-item coverage and preservation of every committed answer are checked before final handoff. No application data, schema, query or interface changed; no pull request was opened.

Adjudicate the promptness translation in deep-synthesis Q07, external-inspection scope in Q06, algorithm/service versus per-model filing units in Q08, and the recorded note/locator qualifications. Keep inclusion decisions for Japan and the Colorado regimes with the maintainer. This check changes no pack cell and admits nothing.
