# Part B: the pack's passages and version records (direct)

Brief of 2026-11-19; see [00-start.md](00-start.md) for the rules. Open this file only after every Part A answer is committed. 68 items. Check each against its source; then commit and go to the comparison step.

## L2-091 · kr-ai-basic-act:Q01

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q01 Who is covered:** pack status **stated**.

- kr-aibasic, Article 2(7), opening words and item (a) (제2조제7호 가목): ““인공지능사업자”란 인공지능산업과 관련된 사업을 하는 자로서 … 인공지능개발사업자: 인공지능을 개발하여 제공하는 자” (pack's translation: “AI business operator” means a person carrying on business related to the AI industry who is … an AI development business operator: a person who develops and provides AI)
- kr-aibasic, Article 32(1), opening words (제32조제1항): “인공지능사업자는 학습에 사용된 누적 연산량이 대통령령으로 정하는 기준 이상인 인공지능시스템의 안전성을 확보하기 위하여” (pack's translation: An AI business operator shall, to ensure the safety of an AI system whose cumulative compute used for training is at or above the standard set by presidential decree,)

Note: The duties compared fall on the “AI business operator” (인공지능사업자), defined to cover legal persons, organisations, individuals and state bodies in two kinds: AI development business operators (item (a)) and AI use business operators, who provide products or services using AI provided by a developer (item (b)). Article 32 names the operator, not the developer kind alone. Article 4(1) applies the act to acts abroad that affect the domestic market or users; Article 36 requires operators without a domestic address that meet decree thresholds to designate a domestic agent.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-092 · kr-ai-basic-act:Q02

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q02 Threshold:** pack status **stated**.

- kr-aibasic, Article 32(1), opening words (제32조제1항): “학습에 사용된 누적 연산량이 대통령령으로 정하는 기준 이상인 인공지능시스템” (pack's translation: an AI system whose cumulative compute used for training is at or above the standard set by presidential decree)
- kr-decree, Enforcement Decree, Article 24(1), opening words and item 1 (시행령 제24조제1항제1호): “다음 각 호의 기준을 모두 충족하는 인공지능시스템을 말한다. 1. 학습에 사용된 누적 연산량이 10의 26승 부동소수점연산 이상일 것” (pack's translation: means an AI system that meets all of the following criteria: 1. the cumulative compute used for training is 10 to the 26th power floating-point operations or more)

Note: Three conditions, all required (decree Article 24(1)): training compute of 10^26 floating-point operations or more (item 1); built and operated with the most advanced AI technology currently used in AI systems, given the state of the art (item 2); and a risk that may have wide and serious effects on human life, physical safety and fundamental rights (item 3). Items 2 and 3 are paraphrased. How training compute is calculated is left to a ministerial notice (Article 24(2)), not located. Article 33 (identifying “high-impact AI”) is a separate, use-based tier, set aside.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.
- **kr-decree**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 시행령 (Enforcement Decree of the Framework Act), consolidated text in force from 2026-08-20, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=288781&chrClsCd=010202&urlMode=lsInfoP&efYd=20260820&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법시행령). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `f487438bba9619693c2b9b37bea509fbcc113d7a76327ccf6383bfc0389b4e7e`.

## L2-093 · kr-ai-basic-act:Q03

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q03 Safety framework:** pack status **partly**.

- kr-aibasic, Article 32(1), item 2 (제32조제1항제2호): “인공지능 관련 안전사고를 모니터링하고 대응하는 위험관리체계 구축” (pack's translation: building a risk management system that monitors and responds to AI-related safety incidents)

Note: Operators of systems above the threshold must identify, assess and mitigate risks across the AI life cycle (item 1) and build a risk management system (item 2). Neither the act nor the decree requires the system to be set out in a written document; how the duties are implemented is left to a ministerial notice (Article 32(3)), not located. Partly: a risk-management system without a written framework.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-094 · kr-ai-basic-act:Q05

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q05 Risk evaluation:** pack status **stated**.

- kr-aibasic, Article 32(1), item 1 (제32조제1항제1호): “인공지능 수명주기 전반에 걸친 위험의 식별ㆍ평가 및 완화” (pack's translation: identification, assessment and mitigation of risks across the whole AI life cycle)

Note: A duty (“shall implement”, 이행하여야 한다) of operators of AI systems above the threshold, for those systems. The act does not say what the assessment consists of or when it is made; Article 32(3) leaves the method of implementation to a ministerial notice, not located.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-095 · kr-ai-basic-act:Q06

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q06 Outside assessment:** pack status **partly**.

- kr-aibasic, Article 40(1), opening words (제40조제1항): “인공지능사업자에 대하여 관련 자료를 제출하게 하거나, 소속 공무원으로 하여금 필요한 조사를 하게 할 수 있다” (pack's translation: may have an AI business operator submit relevant materials, or have officials under it conduct the necessary investigation)

Note: A power (“may”) of the Minister of Science and ICT, exercisable where a breach of Article 32(1) or (2) (among others) is found or suspected, or reported or complained of (Article 40(1)(1)–(2)); officials may enter offices and examine books, documents and other materials (Article 40(2)). It is an investigation of compliance, not a required assessment of the model. The AI Safety Institute's tasks include support for securing the safety of Article 32 systems (Article 12(2)(6)); that is support, not assessment.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-096 · kr-ai-basic-act:Q08

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q08 Model information:** pack status **partly**.

- kr-aibasic, Article 32(2) (제32조제2항): “인공지능사업자는 제1항 각 호에 따른 사항의 이행 결과를 과학기술정보통신부장관에게 제출하여야 한다.” (pack's translation: An AI business operator shall submit the results of implementing the matters under the items of paragraph 1 to the Minister of Science and ICT.)

Note: A duty to supply the Minister with the results of the risk identification, assessment and mitigation and of the risk management system for each system above the threshold. Partly: neither the act nor the decree states what the submission contains or what triggers it (before deployment, periodically); Article 32(3) leaves both to a ministerial notice, not located. Article 31 requires prior notice to users that a product or service runs on generative or high-impact AI and labelling of generative outputs (output-labelling duties, noted only).

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-097 · kr-ai-basic-act:Q10

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q10 Adopted or signed:** pack status **stated**.

- kr-aibasic-enacted, Version header of the enacted text: “[법률 제20676호, 2025. 1. 21., 제정]” (pack's translation: [Act No. 20676, 21 January 2025, enactment])

Note: Promulgation date (공포일) of the enacting act, as the official database gives it in the version header and in the heading of the act's supplementary provisions. The date of passage by the National Assembly was not read: no National Assembly record was retrieved. Later acts, recorded separately: Act No. 21065 (1 October 2025) and Act No. 21311 (promulgated 20 January 2026); the Enforcement Decree is Presidential Decree No. 36053 (21 January 2026).

Sources:

- **kr-aibasic-enacted**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법, as enacted (법률 제20676호, 2025. 1. 21.), 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=268543&chrClsCd=010202&urlMode=lsInfoP&efYd=20260122&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법/(20676,20250121)). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `41c1bf5ad7168d7c8c3fe63784f954e733dccbc3a2bd6e31a6833dc18ca36367`.

## L2-098 · kr-ai-basic-act:Q11

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q11 In force:** pack status **stated**.

- kr-aibasic-enacted, Supplementary provisions of Act No. 20676, Article 1 (부칙 제1조): “이 법은 공포 후 1년이 경과한 날부터 시행한다.” (pack's translation: This Act enters into force on the day after one year has elapsed from its promulgation.)
- kr-aibasic-enacted, Version header of the enacted text: “[시행 2026. 1. 22.]” (pack's translation: [In force 22 January 2026])

Note: The rule is the act's; the date 22 January 2026 is the official database's application of it (one year from promulgation on 21 January 2025). The digital-medical-device part of Article 2(4)(d) enters into force on 24 January 2026 (same Article 1, proviso). Act No. 21311 enters into force on 22 January 2026, with listed provisions six months after its promulgation (21 July 2026, computed); none of them is a duty compared here.

Sources:

- **kr-aibasic-enacted**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법, as enacted (법률 제20676호, 2025. 1. 21.), 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=268543&chrClsCd=010202&urlMode=lsInfoP&efYd=20260122&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법/(20676,20250121)). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `41c1bf5ad7168d7c8c3fe63784f954e733dccbc3a2bd6e31a6833dc18ca36367`.

## L2-099 · kr-ai-basic-act:Q13

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q13 Penalties:** pack status **stated**.

- kr-aibasic, Article 43(1), opening words and item 3 (제43조제1항제3호): “다음 각 호의 어느 하나에 해당하는 자에게는 3천만원 이하의 과태료를 부과한다. … 제40조제3항에 따른 중지명령이나 시정명령을 이행하지 아니한 자” (pack's translation: An administrative fine of not more than 30 million won is imposed on a person who falls under any of the following items: … a person who fails to comply with an order to stop or correct under Article 40(3))

Note: Breach of Article 32 carries no fine of its own: the Minister may order the breach stopped or corrected (Article 40(3)), and failure to comply with that order carries an administrative fine (과태료) of up to 30 million won (Article 43(1)(3)). The same maximum applies to failure to give prior notice under Article 31(1) and to failure to designate a domestic agent (items 1–2). The schedule of amounts (decree Article 32, attached table 2) was not read. The criminal penalty of Article 42 concerns committee members' confidentiality.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-100 · kr-ai-basic-act:Q14

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q14 Enforcer:** pack status **stated**.

- kr-aibasic, Article 40(3) (제40조제3항): “과학기술정보통신부장관은 제1항 및 제2항에 따른 조사 결과 인공지능사업자가 이 법을 위반한 사실이 있다고 인정되면 인공지능사업자에게 해당 위반행위의 중지나 시정을 위하여 필요한 조치를 명할 수 있다.” (pack's translation: Where, as a result of the investigation under paragraphs 1 and 2, the Minister of Science and ICT finds that an AI business operator has violated this Act, the Minister may order the operator to take the measures necessary to stop or correct the violation.)
- kr-aibasic, Article 43(2) (제43조제2항): “과학기술정보통신부장관이 부과ㆍ징수한다” (pack's translation: are imposed and collected by the Minister of Science and ICT)

Note: The Minister of Science and ICT (과학기술정보통신부장관) investigates (Article 40(1)–(2)), orders a breach stopped or corrected (Article 40(3)) and imposes the administrative fines (Article 43(2)). Article 39(1) allows the Minister to delegate powers by presidential decree.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-101 · kr-ai-basic-act:Q15

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree.

**Q15 Frameworks and codes:** pack status **stated**.

- kr-aibasic, Article 14(2) (제14조제2항): “정부는 제1항제1호에 따라 제정된 표준을 고시하여 관련 사업자에게 그 준수를 권고할 수 있다.” (pack's translation: The Government may publish by notice the standards established under paragraph 1, item 1, and recommend that the businesses concerned comply with them.)
- kr-aibasic, Article 29, item 5 (제29조제5호): “인공지능사업자의 안전성ㆍ신뢰성 관련 자율적인 규약의 제정ㆍ시행 지원” (pack's translation: support for the making and implementation of AI business operators' voluntary codes on safety and trustworthiness)

Note: The act refers to standards, whose observance the Government may recommend (Article 14(2)), and to operators' voluntary codes, which the Government is to support as a policy measure (Article 29(5)). Neither is named as a means of complying with Article 32, and the act does not require or refer to a developer's own safety framework. For the high-impact tier, set aside, measures taken under other laws are deemed compliance with Article 34(1) (Article 34(3); decree attached table 1).

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.

## L2-102 · jp-ai-promotion-act:Q01

Instrument: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), Act No. 53 of 2025 (令和七年法律第五十三号).

**Q01 Who is covered:** pack status **stated**.

- jp-ai-act, Article 7 (第七条): “人工知能関連技術を活用した製品又はサービスの開発又は提供をしようとする者その他の人工知能関連技術を事業活動において活用しようとする者（以下「活用事業者」という。）” (pack's translation: persons who intend to develop or provide products or services using AI-related technology and other persons who intend to use AI-related technology in their business activities (hereinafter “utilising businesses”))
- jp-ai-act, Article 7 (第七条): “第四条の規定に基づき国が実施する施策及び第五条の規定に基づき地方公共団体が実施する施策に協力しなければならない” (pack's translation: shall cooperate with the measures implemented by the state under Article 4 and by local governments under Article 5)

Note: The only duty the act places on businesses falls on “utilising businesses” (活用事業者), a term that covers developers and providers of AI-based products or services and any other business using AI-related technology: they are to endeavour to use AI in their business and must cooperate with state and local measures. Research and development bodies (研究開発機関, Article 6) are to endeavour to cooperate; the other duties of the act fall on the state, local governments and the AI Strategy Headquarters.

Sources:

- **jp-ai-act**: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), 令和七年法律第五十三号, e-Gov 法令検索 API (XML). https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`.

## L2-103 · jp-ai-promotion-act:Q02

Instrument: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), Act No. 53 of 2025 (令和七年法律第五十三号).

**Q02 Threshold:** pack status **partly**.

- jp-ai-act, Article 7 (第七条): “人工知能関連技術を事業活動において活用しようとする者” (pack's translation: persons who intend to use AI-related technology in their business activities)

Note: The class is every business that develops, provides or uses AI-related technology (defined in Article 2); there is no compute, revenue, capability or user-number threshold and no designation by an authority.

Sources:

- **jp-ai-act**: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), 令和七年法律第五十三号, e-Gov 法令検索 API (XML). https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`.

## L2-104 · jp-ai-promotion-act:Q10

Instrument: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), Act No. 53 of 2025 (令和七年法律第五十三号).

**Q10 Adopted or signed:** pack status **stated**.

- jp-ai-act, law_info, law_num and promulgation_date (e-Gov record): “令和七年法律第五十三号” (pack's translation: Act No. 53 of Reiwa 7 (2025))
- jp-ai-act, law_info, promulgation_date (e-Gov record): “2025-06-04” (pack's translation: 4 June 2025 (promulgation date))

Note: Promulgation date (公布日) as the government law database records it; the law element repeats it (PromulgateMonth 06, PromulgateDay 04, Year 07 of Reiwa). The date of passage by the Diet was not read.

Sources:

- **jp-ai-act**: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), 令和七年法律第五十三号, e-Gov 法令検索 API (XML). https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`.

## L2-105 · jp-ai-promotion-act:Q11

Instrument: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), Act No. 53 of 2025 (令和七年法律第五十三号).

**Q11 In force:** pack status **stated**.

- jp-ai-act, Supplementary Provisions, Article 1, main clause (附則第一条): “この法律は、公布の日から施行する。” (pack's translation: This Act enters into force on the day of its promulgation.)
- jp-ai-act, Supplementary Provisions, Article 1, proviso (附則第一条ただし書): “第三章及び第四章並びに附則第三条及び第四条の規定は、公布の日から起算して三月を超えない範囲内において政令で定める日から施行する” (pack's translation: Chapters 3 and 4 and Supplementary Provisions Articles 3 and 4 enter into force on the day set by Cabinet Order within a period not exceeding three months from the day of promulgation)
- jp-ai-act-revisions, Revision list, revision 507AC0000000053_20250901_000000000000000: paraphrase: The database lists a version enforced from 2025-06-04 and the current version enforced from 2025-09-01, both promulgated 2025-06-04.

Note: In force on promulgation, 4 June 2025, including Article 7; Chapters 3 and 4 (AI Basic Plan, AI Strategy Headquarters) from 1 September 2025 according to the e-Gov revision record. The Cabinet Order setting that date was not located.

Sources:

- **jp-ai-act**: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), 令和七年法律第五十三号, e-Gov 法令検索 API (XML). https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`.
- **jp-ai-act-revisions**: e-Gov 法令検索 API: revision list of 令和七年法律第五十三号. https://laws.e-gov.go.jp/api/2/law_revisions/507AC0000000053 (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `79df2ad7f322debc7880c9c5dbc805ae5a63499007dad13a3895da55700f4953`.

## L2-106 · jp-ai-promotion-act:Q15

Instrument: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), Act No. 53 of 2025 (令和七年法律第五十三号).

**Q15 Frameworks and codes:** pack status **stated**.

- jp-ai-act, Article 13 (第十三条): “国は、人工知能関連技術の研究開発及び活用の適正な実施を図るため、国際的な規範の趣旨に即した指針の整備その他の必要な施策を講ずるものとする。” (pack's translation: The state shall, to ensure that research, development and use of AI-related technology are carried out appropriately, prepare guidelines in line with the purpose of international norms and take other necessary measures.)

Note: Refers to guidelines (指針) that the state is to prepare in line with international norms; the act does not say what they contain or what their effect is for businesses, beyond the general duty to cooperate with state measures (Article 7). It does not require or refer to a developer's own safety framework, and names no standard.

Sources:

- **jp-ai-act**: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), 令和七年法律第五十三号, e-Gov 法令検索 API (XML). https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`.

## L2-107 · cn-deep-synthesis:Q01

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q01 Who is covered:** pack status **stated**.

- cn-deepsynth, Article 23, third and fourth definitions (第二十三条): “深度合成服务提供者，是指提供深度合成服务的组织、个人。 深度合成服务技术支持者，是指为深度合成服务提供技术支持的组织、个人。” (pack's translation: Deep-synthesis service providers are organisations and individuals that provide deep-synthesis services. Deep-synthesis service technical supporters are organisations and individuals that provide technical support for deep-synthesis services.)

Note: Two defined parties: providers bear most duties; technical supporters share the duties of Articles 14–15, 19(2) and 21 (training data, algorithm review, security assessment of models and templates with listed functions, filing by reference, cooperation with inspection). Neither term names model developers. Users (使用者) are also defined.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-108 · cn-deep-synthesis:Q02

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q02 Threshold:** pack status **partly**.

- cn-deepsynth, Article 2 (第二条): “在中华人民共和国境内应用深度合成技术提供互联网信息服务” (pack's translation: using deep-synthesis technology to provide internet information services within the People's Republic of China)

Note: Coverage turns on providing internet information services with deep-synthesis technology (generative and synthetic algorithms such as deep learning, defined in Article 23 with six kinds of technology); there is no compute, revenue, capability or user-number threshold. Two duties have narrower conditions: security assessment of models and templates that generate or edit biometric information or objects and scenes touching national security and public interests (Article 15(2)), and filing for services “with public-opinion attributes or social mobilisation capacity” (Article 19).

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-109 · cn-deep-synthesis:Q03

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q03 Safety framework:** pack status **partly**.

- cn-deepsynth, Article 7 (第七条): “算法机制机理审核、科技伦理审查 … 应急处置等管理制度” (pack's translation: management systems for review of algorithmic mechanisms, science and technology ethics review … emergency response and the like)

Note: Providers must establish management systems (管理制度) for information security, including algorithm review, ethics review and emergency response, and have technical safeguards. The Provisions do not require a written document on the risks of models. Partly: management systems and measures, without a written framework.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-110 · cn-deep-synthesis:Q05

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q05 Risk evaluation:** pack status **stated**.

- cn-deepsynth, Article 15(1) (第十五条第一款): “定期审核、评估、验证生成合成类算法机制机理” (pack's translation: regularly review, assess and verify the mechanisms of generative and synthetic algorithms)
- cn-deepsynth, Article 15(2), opening words (第十五条第二款): “提供具有以下功能的模型、模板等工具的，应当依法自行或者委托专业机构开展安全评估” (pack's translation: where they provide models, templates and other tools with the following functions, shall carry out a security assessment themselves or entrust a professional institution to do so, according to law)

Note: Both duties fall on providers and technical supporters. The periodic review of algorithmic mechanisms applies to all; the security assessment applies to models and templates that generate or edit biometric information such as faces and voices, or non-biometric objects and scenes that may concern national security, the national image, national interests or the public interest (Article 15(2)(1)–(2)). The Provisions do not say what the assessment covers. Article 20 adds a security assessment, under relevant state provisions, before new products, applications or functions with public-opinion attributes or social mobilisation capacity are launched.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-111 · cn-deep-synthesis:Q06

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q06 Outside assessment:** pack status **partly**.

- cn-deepsynth, Article 21(1) (第二十一条第一款): “依据职责对深度合成服务开展监督检查” (pack's translation: carry out supervision and inspection of deep-synthesis services according to their duties)

Note: Authorities inspect the service, and providers and technical supporters must cooperate and give technical and data support (Article 21(1)); where they find a relatively large information-security risk, authorities may require services to be suspended (Article 21(2)). This is an inspection of the service, not a required assessment of the model. Article 15(2) allows the security assessment to be entrusted to a professional institution; the choice is the provider's.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-112 · cn-deep-synthesis:Q07

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q07 Incident reporting:** pack status **partly**.

- cn-deepsynth, Article 10(3) (第十条第三款): “及时向网信部门和有关主管部门报告” (pack's translation: report promptly to the cyberspace departments and the competent departments)

Note: A duty of providers to report discoveries of illegal and harmful information, and (Article 11) of false information, to the cyberspace departments and other competent departments. Partly: the reports concern content, not incidents involving the model, and “promptly” (及时) is not a stated deadline in the sense of rule 3, which covers “without undue delay”; the first round read the same word in the Interim Measures as stating no deadline.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-113 · cn-deep-synthesis:Q08

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q08 Model information:** pack status **partly**.

- cn-deepsynth, Article 19(1)–(2) (第十九条): “应当按照《互联网信息服务算法推荐管理规定》履行备案和变更、注销备案手续” (pack's translation: shall complete filing, change and cancellation procedures under the Provisions on the Administration of Algorithmic Recommendation of Internet Information Services)

Note: Applies to providers with public-opinion attributes or social mobilisation capacity (Article 19(1)); technical supporters file with reference to the same rule (Article 19(2), paraphrased). Filing with the authority runs under the Algorithmic Recommendation Provisions (Article 24 there: name, form of service, field, algorithm type, algorithm self-assessment report and content for publication, within ten working days of providing the service); these Provisions do not set out the content themselves. Partly: information about the algorithm and service by reference, not documentation of each model. Filed parties must display their filing number (Article 19(3)). Articles 16–17 require labels on generated or edited content (output-labelling duties, noted only).

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-114 · cn-deep-synthesis:Q10

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q10 Adopted or signed:** pack status **stated**.

- cn-deepsynth, Order No. 12, signature and date line (令第12号): “2022年11月25日” (pack's translation: 25 November 2022)
- cn-deepsynth, Order No. 12, text: “已经2022年11月3日国家互联网信息办公室2022年第21次室务会议审议通过” (pack's translation: was deliberated and adopted at the 21st office meeting of 2022 of the Cyberspace Administration of China on 3 November 2022)

Note: Adoption by the CAC's office meeting on 3 November 2022; the order, signed by the three heads of department, is dated 25 November 2022. The CAC page is dated 11 December 2022 (publication, not issue).

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-115 · cn-deep-synthesis:Q11

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q11 In force:** pack status **stated**.

- cn-deepsynth, Article 25 (第二十五条): “本规定自2023年1月10日起施行。” (pack's translation: These Provisions take effect on 10 January 2023.)

Note: A fixed date; the order repeats it.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-116 · cn-deep-synthesis:Q13

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q13 Penalties:** pack status **partly**.

- cn-deepsynth, Article 22(1) (第二十二条第一款): “依照有关法律、行政法规的规定处罚” (pack's translation: are penalised under the relevant laws and administrative regulations)

Note: Penalties by reference to other laws and administrative regulations; the Provisions state no maximum of their own. Article 22(2) refers to public-security administrative penalties and criminal liability. Article 21(2) allows authorities to require suspension of services where a relatively large information-security risk is found (a measure, not a penalty).

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-117 · cn-deep-synthesis:Q14

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q14 Enforcer:** pack status **stated**.

- cn-deepsynth, Article 3(1) (第三条第一款): “国家网信部门负责统筹协调全国深度合成服务的治理和相关监督管理工作” (pack's translation: The national cyberspace department coordinates the governance and related supervision and administration of deep-synthesis services nationwide)

Note: The national cyberspace department (国家网信部门) coordinates; the telecommunications and public security departments supervise within their duties; local departments do the same in their regions (Article 3(2)). Inspection and suspension measures (Article 21) and penalties under other laws (Article 22) are exercised “according to duties” without naming one body for penalties.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-118 · cn-deep-synthesis:Q15

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022.

**Q15 Frameworks and codes:** pack status **stated**.

- cn-deepsynth, Article 5 (第五条): “建立健全行业标准、行业准则和自律管理制度” (pack's translation: establish and improve industry standards, industry codes and self-regulatory management systems)

Note: The Provisions encourage industry standards and codes (行业准则) and say industry organisations are to urge providers and technical supporters to draw up business norms; neither is named as a means of compliance. No developer framework is required or referred to. Article 24 refers to the rules of the press and publication, culture and tourism, and radio and television departments for certain services (set aside: other rules, not codes).

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-119 · cn-algorithm-recommendation:Q01

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q01 Who is covered:** pack status **stated**.

- cn-algorec, Article 2(1)–(2) (第二条): “应用算法推荐技术提供互联网信息服务（以下简称算法推荐服务） … 利用生成合成类、个性化推送类、排序精选类、检索过滤类、调度决策类等算法技术向用户提供信息” (pack's translation: using algorithmic recommendation technology to provide internet information services (algorithmic recommendation services) … providing information to users with generative and synthetic, personalised push, ranking and selection, search and filtering, scheduling and decision-making and other algorithmic technologies)

Note: The duties fall on 算法推荐服务提供者 (providers of algorithmic recommendation services), a term the Provisions use without a separate definition. Generative and synthetic algorithms are among the technologies named. There are no tiers; Articles 24 and 27 add duties for providers with public-opinion attributes or social mobilisation capacity.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-120 · cn-algorithm-recommendation:Q02

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q02 Threshold:** pack status **partly**.

- cn-algorec, Article 24(1), opening words (第二十四条第一款): “具有舆论属性或者社会动员能力的算法推荐服务提供者” (pack's translation: providers of algorithmic recommendation services with public-opinion attributes or social mobilisation capacity)

Note: The general duties apply to every provider in scope (Article 2), without a threshold. Filing (Article 24) and security assessment (Article 27) apply to providers with public-opinion attributes or social mobilisation capacity, a condition the Provisions do not define. Article 23 provides for graded management by public-opinion attributes, content, user scale, data importance and degree of intervention, without figures. No model-level threshold.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-121 · cn-algorithm-recommendation:Q03

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q03 Safety framework:** pack status **partly**.

- cn-algorec, Article 7 (第七条): “安全评估监测、安全事件应急处置等管理制度和技术措施” (pack's translation: management systems and technical measures for security assessment and monitoring, emergency response to security incidents and the like)

Note: Providers must establish management systems and technical measures, including security assessment and monitoring and emergency response to security incidents, and staff them in proportion to the service. No written document on the risks of models is required. Partly: management systems and measures, without a written framework.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-122 · cn-algorithm-recommendation:Q05

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q05 Risk evaluation:** pack status **stated**.

- cn-algorec, Article 8 (第八条): “算法推荐服务提供者应当定期审核、评估、验证算法机制机理、模型、数据和应用结果等” (pack's translation: Providers of algorithmic recommendation services shall regularly review, assess and verify algorithmic mechanisms, models, data, application results and the like)

Note: A duty of every provider in scope, naming models. The Provisions do not say what the assessment covers, beyond barring algorithm models that induce addiction or excessive consumption or otherwise breach law or ethics. Article 27 adds a security assessment under relevant state provisions for providers with public-opinion attributes or social mobilisation capacity.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-123 · cn-algorithm-recommendation:Q06

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q06 Outside assessment:** pack status **stated**.

- cn-algorec, Article 28(1) (第二十八条第一款): “对算法推荐服务依法开展安全评估和监督检查工作” (pack's translation: carry out security assessment and supervision and inspection of algorithmic recommendation services according to law)

Note: Security assessment by public authorities, stated as their task (“carry out … according to law”), of the service, which includes its algorithms; providers must keep network logs and cooperate, with technical and data support (Article 28(2)). The text does not say when or how often the assessment is made. Bodies and staff taking part are bound to confidentiality (Article 29). Borderline between stated and partly; see the open questions.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-124 · cn-algorithm-recommendation:Q07

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q07 Incident reporting:** pack status **partly**.

- cn-algorec, Article 9(2) (第九条第二款): “发现违法信息的，应当立即停止传输 … 并向网信部门和有关部门报告” (pack's translation: where illegal information is discovered, [providers] shall immediately stop its transmission … and report to the cyberspace departments and relevant departments)

Note: A duty to report discoveries of illegal information to the cyberspace departments and others. Partly: the report concerns content, not incidents involving the model or algorithm, and no deadline is stated for the report (“immediately”, 立即, qualifies stopping transmission). Article 7 requires emergency-response systems for security incidents without a reporting duty.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-125 · cn-algorithm-recommendation:Q08

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q08 Model information:** pack status **stated**.

- cn-algorec, Article 24(1) (第二十四条第一款): “应当在提供服务之日起十个工作日内 … 算法类型、算法自评估报告 … 履行备案手续” (pack's translation: shall, within ten working days from the day the service is provided, … [enter the] algorithm type, algorithm self-assessment report … and complete the filing procedure)

Note: Applies to providers with public-opinion attributes or social mobilisation capacity; the filing is of the algorithm and service, and includes an algorithm self-assessment report. Trigger: within ten working days of providing the service; changes within ten working days; cancellation within twenty (Article 24(2)–(3)). Authorities file and publish within thirty working days (Article 25). Article 16 requires every provider to inform users of the service and publish its basic principles, purposes and main operating mechanisms (noted).

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-126 · cn-algorithm-recommendation:Q10

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q10 Adopted or signed:** pack status **stated**.

- cn-algorec, Order No. 9, signature and date line (令第9号): “2021年12月31日” (pack's translation: 31 December 2021)
- cn-algorec, Order No. 9, text: “已经2021年11月16日国家互联网信息办公室2021年第20次室务会议审议通过” (pack's translation: was deliberated and adopted at the 20th office meeting of 2021 of the Cyberspace Administration of China on 16 November 2021)

Note: Adoption by the CAC's office meeting on 16 November 2021, with the agreement of MIIT, the Ministry of Public Security and SAMR; the order, signed by the four heads of department, is dated 31 December 2021. The CAC page is dated 4 January 2022 (publication).

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-127 · cn-algorithm-recommendation:Q11

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q11 In force:** pack status **stated**.

- cn-algorec, Article 35 (第三十五条): “本规定自2022年3月1日起施行。” (pack's translation: These Provisions take effect on 1 March 2022.)

Note: A fixed date; the order repeats it.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-128 · cn-algorithm-recommendation:Q13

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q13 Penalties:** pack status **stated**.

- cn-algorec, Article 31 (第三十一条): “拒不改正或者情节严重的，责令暂停信息更新，并处一万元以上十万元以下罚款” (pack's translation: where the provider refuses to correct or the circumstances are serious, it is ordered to suspend information updates and fined not less than 10,000 yuan and not more than 100,000 yuan)

Note: For breaches of the listed articles (7, 8, 9(1), 10, 14, 16, 17, 22, 24, 26), penalties under other laws and administrative regulations apply where they provide for them; where they do not, a warning, a notice of criticism and an order to correct within a time limit, then, on refusal or in serious cases, suspension of information updates and a fine of up to 100,000 yuan per case. Breaches of other articles (Article 32) are handled under other laws, regulations and rules. Article 33 sets the same fine for obtaining filing by deception.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-129 · cn-algorithm-recommendation:Q14

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q14 Enforcer:** pack status **stated**.

- cn-algorec, Article 3(1) (第三条第一款): “国家网信部门负责统筹协调全国算法推荐服务治理和相关监督管理工作。” (pack's translation: The national cyberspace department coordinates the governance and related supervision and administration of algorithmic recommendation services nationwide.)
- cn-algorec, Article 31 (第三十一条): “由网信部门和电信、公安、市场监管等有关部门依据职责给予警告” (pack's translation: the cyberspace departments and the telecommunications, public security, market regulation and other relevant departments, according to their duties, give a warning)

Note: The national cyberspace department coordinates; the telecommunications, public security, market regulation and other departments of the State Council supervise within their duties (Article 3(1)), and local departments in their regions (Article 3(2)). The national and provincial cyberspace departments handle filing and its revocation (Articles 25 and 33).

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-130 · cn-algorithm-recommendation:Q15

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021.

**Q15 Frameworks and codes:** pack status **stated**.

- cn-algorec, Article 5 (第五条): “建立健全行业标准、行业准则和自律管理制度” (pack's translation: establish and improve industry standards, industry codes and self-regulatory management systems)

Note: The Provisions encourage industry standards and codes and say industry organisations are to urge providers to draw up service norms; neither is named as a means of compliance. No developer framework is required or referred to.

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-131 · co-sb24-205:Q01

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q01 Who is covered:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1701 (7), p. 1200: “"DEVELOPER" MEANS A PERSON DOING BUSINESS IN THIS STATE THAT DEVELOPS OR INTENTIONALLY AND SUBSTANTIALLY MODIFIES AN ARTIFICIAL INTELLIGENCE SYSTEM.”

Note: The developer duties compared here (6-1-1702) fall on a “developer of a high-risk artificial intelligence system”. Deployers (6-1-1701 (6)) bear the separate duties of 6-1-1703, set aside. Section 6-1-1704 adds a disclosure duty for any deployer or other developer of an AI system intended to interact with consumers.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-132 · co-sb24-205:Q02

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q02 Threshold:** pack status **partly**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1701 (9)(a), p. 1201: “"HIGH-RISK ARTIFICIAL INTELLIGENCE SYSTEM" MEANS ANY ARTIFICIAL INTELLIGENCE SYSTEM THAT, WHEN DEPLOYED, MAKES, OR IS A SUBSTANTIAL FACTOR IN MAKING, A CONSEQUENTIAL DECISION.”

Note: The class is set by use in a consequential decision (education, employment, financial or lending services, essential government services, health care, housing, insurance or legal services; 6-1-1701 (3)), with listed exclusions (6-1-1701 (9)(b)), including natural-language technology that informs, refers or answers questions under an accepted use policy prohibiting discriminatory or harmful content. There is no compute, revenue, capability or user threshold for developers. (A small-deployer exemption in 6-1-1703 (6) concerns deployers.)

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-133 · co-sb24-205:Q03

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q03 Safety framework:** pack status **partly**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (4)(a)(II), p. 1204: “HOW THE DEVELOPER MANAGES KNOWN OR REASONABLY FORESEEABLE RISKS OF ALGORITHMIC DISCRIMINATION”

Note: Developers must publish a statement summarizing how they manage known or reasonably foreseeable risks of algorithmic discrimination from the types of high-risk systems they make available. Partly: a summary statement on one kind of risk, not a framework, policy or protocol on the risks of their models. The act requires a “risk management policy and program” only of deployers (6-1-1703 (2)), set aside.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-134 · co-sb24-205:Q04

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q04 Framework published:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (4)(a), p. 1204: “A DEVELOPER SHALL MAKE AVAILABLE, IN A MANNER THAT IS CLEAR AND READILY AVAILABLE ON THE DEVELOPER'S WEBSITE OR IN A PUBLIC USE CASE INVENTORY, A STATEMENT SUMMARIZING”

Note: The Q03 statement is published on the developer's website or in a public use case inventory and updated as needed and within ninety days after an intentional and substantial modification (6-1-1702 (4)(b)). From 30 June 2026 as amended by SB 25B-004 (1 February 2026 as enacted). The Attorney General may also require the deployer documentation of 6-1-1702 (2) (6-1-1702 (7); see Q06).

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-135 · co-sb24-205:Q05

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q05 Risk evaluation:** pack status **partly**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (1), p. 1203: “SHALL USE REASONABLE CARE TO PROTECT CONSUMERS FROM ANY KNOWN OR REASONABLY FORESEEABLE RISKS OF ALGORITHMIC DISCRIMINATION”
- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (2)(c)(I), p. 1203: “HOW THE HIGH-RISK ARTIFICIAL INTELLIGENCE SYSTEM WAS EVALUATED FOR PERFORMANCE AND MITIGATION OF ALGORITHMIC DISCRIMINATION”

Note: Developers owe reasonable care against risks of algorithmic discrimination and must document for deployers how the system was evaluated before it was made available. Partly: the act states a duty of care and a duty to describe an evaluation, not a stated duty to evaluate or test; 6-1-1702 (5)(a) refers to the developer's “ongoing testing and analysis” without requiring it. Deployers' impact assessments (6-1-1703 (3)) are set aside.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-136 · co-sb24-205:Q06

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q06 Outside assessment:** pack status **partly**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (7), p. 1205: “THE ATTORNEY GENERAL MAY EVALUATE SUCH STATEMENT OR DOCUMENTATION TO ENSURE COMPLIANCE WITH THIS PART 17”

Note: A power: the Attorney General may require a developer to disclose its statement or documentation within ninety days of a request and may evaluate it. An assessment of documents, not of the model. No assessment by an independent party is required of developers.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-137 · co-sb24-205:Q07

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q07 Incident reporting:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (5), p. 1205: “SHALL DISCLOSE TO THE ATTORNEY GENERAL, IN A FORM AND MANNER PRESCRIBED BY THE ATTORNEY GENERAL, AND TO ALL KNOWN DEPLOYERS OR OTHER DEVELOPERS”
- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (5), p. 1205: “WITHOUT UNREASONABLE DELAY BUT NO LATER THAN NINETY DAYS AFTER”

Note: The event is defined by the act: the developer discovers through its ongoing testing and analysis that a deployed system has caused, or is reasonably likely to have caused, algorithmic discrimination, or receives a credible report of it from a deployer (6-1-1702 (5)(a)–(b)); the developer then discloses the known or reasonably foreseeable risks of algorithmic discrimination. Deadline: without unreasonable delay, no later than ninety days. From 30 June 2026 as amended (1 February 2026 as enacted).

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-138 · co-sb24-205:Q08

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q08 Model information:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (3)(a), p. 1204: “THE DOCUMENTATION AND INFORMATION, THROUGH ARTIFACTS SUCH AS MODEL CARDS, DATASET CARDS, OR OTHER IMPACT ASSESSMENTS, NECESSARY FOR A DEPLOYER”

Note: Developers must make available to deployers and other developers a general statement and documentation on each high-risk system: training data summaries, limitations, purpose, evaluation, data governance, intended outputs, mitigation and use (6-1-1702 (2)), and, to the extent feasible, the documentation needed for impact assessments, when they make a system available on or after the start date (6-1-1702 (3)(a): 30 June 2026 as amended). The documentation goes to deployers, not to an authority, unless the Attorney General requires it (6-1-1702 (7)). Trade secrets are excepted (6-1-1702 (6)). Section 6-1-1704 requires disclosure to consumers that they are interacting with an AI system (noted only).

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-139 · co-sb24-205:Q10

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q10 Adopted or signed:** pack status **stated**.

- co-sl2024-198, Chapter 198, end of the act, p. 1217: “Approved: May 17, 2024”

Note: Approval by the Governor, as printed in the session laws; the bill history gives 05/17/2024, “Governor Signed”. The amending act SB 25B-004 was approved on 28 August 2025 (its session law); its row of versions records it.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-140 · co-sb24-205:Q11

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q11 In force:** pack status **stated**.

- co-sl2024-198, Section 3, Safety clause, p. 1217: “this act is necessary for the immediate preservation of the public peace, health, or safety”
- co-sb205-page, Bill summary, closing line: “APPROVED by Governor May 17, 2024 EFFECTIVE May 17, 2024”

Note: The act has no effective-date section; it carries a safety clause, and the Legislative Council staff summary on the bill page records it as effective on approval, 17 May 2024. That an act with a safety clause takes effect on approval comes from article V, section 1 (3) of the Colorado constitution, not from the act; the constitution was not retrieved. SB 25B-004 takes effect after the ninety-day referendum period (its Section 4; 25 November 2025 according to its bill summary).

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.
- **co-sb205-page**: Colorado General Assembly bill page, SB24-205. https://leg.colorado.gov/bills/sb24-205. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `068c8e641b2acf0b29d5e57134ff1996a818f2c8fb35d569b34b3791677c5a56`.

## L2-141 · co-sb24-205:Q12

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q12 Duties apply from:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1702 (1), p. 1203 (as enacted): “ON AND AFTER FEBRUARY 1, 2026, A DEVELOPER OF A HIGH-RISK ARTIFICIAL INTELLIGENCE SYSTEM SHALL USE REASONABLE CARE”
- co-sl2025b-3, Section 1, C.R.S. 6-1-1702 (1) as amended, p. 8: “JUNE 30, 2026, a developer of a high-risk artificial intelligence system shall use reasonable care”

Note: The developer duties apply from a date set in each subsection, separate from the act's effect on approval: 1 February 2026 as enacted, replaced by 30 June 2026 by SB 25B-004 in 6-1-1702 (1), (2), (3)(a), (4)(a), (5) and (7) (and in 6-1-1703 and 6-1-1704). Systems made available before the date: the documentation duty of 6-1-1702 (3)(a) attaches to systems made available on or after it. SB 26-189 repeals and re-enacts the part from 1 January 2027; the pack does not state which duties applied between 30 June 2026 and that date beyond the acts' own provisions.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.
- **co-sl2025b-3**: Session Laws of Colorado 2025, First Extraordinary Session, Chapter 3 (SB 25B-004, Increase Transparency for Algorithmic Systems), pp. 8–11. https://leg.colorado.gov/laws/session-laws/SB25B-004/3/download (public page: https://leg.colorado.gov/bills/sb25b-004). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `6f4342c93258b78f67e69e63516489eb6f4b97aa5766ab0235d7fdb1a4138733`.

## L2-142 · co-sb24-205:Q13

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q13 Penalties:** pack status **partly**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1706 (2), p. 1215: “A VIOLATION OF THE REQUIREMENTS ESTABLISHED IN THIS PART 17 CONSTITUTES AN UNFAIR TRADE PRACTICE PURSUANT TO SECTION 6-1-105 (1)(hhhh).”

Note: Penalties by reference to the Colorado Consumer Protection Act; the act states no maximum of its own. The civil penalty provisions of that act (6-1-112, C.R.S.) were not retrieved. There is no private right of action (6-1-1706 (6)).

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-143 · co-sb24-205:Q14

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q14 Enforcer:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1706 (1), p. 1215: “THE ATTORNEY GENERAL HAS EXCLUSIVE AUTHORITY TO ENFORCE THIS PART 17.”

Note: The Attorney General enforces, notwithstanding 6-1-103, and may adopt rules (6-1-1707).

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-144 · co-sb24-205:Q15

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session).

**Q15 Frameworks and codes:** pack status **stated**.

- co-sl2024-198, Section 1, C.R.S. 6-1-1706 (3)(b)(I), p. 1215: “THE LATEST VERSION OF THE "ARTIFICIAL INTELLIGENCE RISK MANAGEMENT FRAMEWORK" PUBLISHED BY THE NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY”

Note: Relation: an affirmative defence. In an Attorney General action it is a defence that the developer, deployer or other person discovers and cures a violation through feedback, adversarial testing or red teaming, or internal review, and is otherwise in compliance with the NIST AI Risk Management Framework and ISO/IEC 42001, another recognised framework at least as demanding, or a framework the Attorney General designates (6-1-1706 (3)). Separately, a developer that complies with 6-1-1702 and any rules is presumed to have used reasonable care (rebuttable presumption, 6-1-1702 (1)). The act does not require a developer's own safety framework.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.

## L2-145 · co-sb26-189:Q01

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q01 Who is covered:** pack status **stated**.

- co-sl2026-131, Section 1, C.R.S. 6-1-1701 (8)(a)(I), p. 573: “"DEVELOPER" MEANS A PERSON DOING BUSINESS IN COLORADO THAT: (I) DEVELOPS, OFFERS, SELLS, LEASES, LICENSES, OR OTHERWISE MAKES COMMERCIALLY AVAILABLE A COVERED ADMT”

Note: Also developers of a component designed or contracted for use in a covered ADMT, and persons who intentionally and substantially modify an ADMT so that it becomes covered (6-1-1701 (8)(a)(II)–(III)); excluded are developers for research or internal use only, a preceding developer whose ADMT an unaffiliated person modifies, and a component developer without actual knowledge of its integration (6-1-1701 (8)(b)). Deployers' duties (6-1-1703 to 6-1-1705) are set aside.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-146 · co-sb26-189:Q02

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q02 Threshold:** pack status **partly**.

- co-sl2026-131, Section 1, C.R.S. 6-1-1701 (5), p. 572: “"COVERED ADMT" MEANS AUTOMATED DECISION-MAKING TECHNOLOGY THAT IS USED TO MATERIALLY INFLUENCE A CONSEQUENTIAL DECISION.”

Note: The class is set by use in consequential decisions in covered domains (education, employment, residential real estate, financial or lending services, insurance, health care, essential government services and public benefits; 6-1-1701 (6)). Excluded from ADMT are listed technologies and tools, and natural-language technology not intended for consequential decisions and subject to an acceptable use policy prohibiting such use (6-1-1701 (2)(b)). The documentation duty applies only where the ADMT was marketed, configured, contracted, sold or licensed for that use (6-1-1702 (3)). No compute, revenue, capability or user threshold.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-147 · co-sb26-189:Q08

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q08 Model information:** pack status **stated**.

- co-sl2026-131, Section 1, C.R.S. 6-1-1702 (1), p. 575: “ON AND AFTER JANUARY 1, 2027, A DEVELOPER SHALL MAKE AVAILABLE TO EACH DEPLOYER OF A COVERED ADMT DEVELOPED BY THE DEVELOPER”

Note: Contents (6-1-1702 (1)(a)–(e)): intended and known harmful or inappropriate uses, categories of training data to the extent known, known limitations including known risks, instructions for use, monitoring and meaningful human review, and information the deployer needs to meet 6-1-1704; notices of material updates within a reasonable time (6-1-1702 (2)); records kept for three years (6-1-1702 (4)). To deployers, not an authority; trade secrets are protected.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-148 · co-sb26-189:Q10

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q10 Adopted or signed:** pack status **stated**.

- co-sl2026-131, Chapter 131, end of the act, p. 585: “Approved: May 14, 2026”

Note: Approval by the Governor, as printed in the session laws; the bill history gives 05/14/2026, “Governor Signed”, and the Senate's repassage on 12 May 2026.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-149 · co-sb26-189:Q11

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q11 In force:** pack status **stated**.

- co-sl2026-131, Section 5 (1), p. 585: “Except as otherwise provided in subsection (2) of this section, this act takes effect January 1, 2027.”

Note: Section 5 (2): the Attorney General rule-making provisions (6-1-1704 (4), 6-1-1705 (3)), 6-1-1706 (6), the insurance commissioner's rule power, the appropriation, Section 5 and the safety clause take effect on passage.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-150 · co-sb26-189:Q13

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q13 Penalties:** pack status **partly**.

- co-sl2026-131, Section 1, C.R.S. 6-1-1706 (2)(a), p. 579: “A VIOLATION OF THIS PART 17 IS A DECEPTIVE TRADE PRACTICE AND IS SUBJECT TO THE PROVISIONS OF THE "COLORADO CONSUMER PROTECTION ACT"”

Note: Penalties by reference to the Colorado Consumer Protection Act; the act states no maximum of its own. Before an action, the Attorney General issues a notice of violation where a cure is possible, and may sue if the violation is not cured within sixty days; no cure period for knowing or repeated violations (6-1-1706 (3), repealed 1 January 2030). No new private right of action (6-1-1709 (1)).

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-151 · co-sb26-189:Q14

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q14 Enforcer:** pack status **stated**.

- co-sl2026-131, Section 1, C.R.S. 6-1-1706 (1)(a), p. 579: “THE ATTORNEY GENERAL SHALL ENFORCE THIS PART 17 THROUGH THE "COLORADO CONSUMER PROTECTION ACT"”

Note: Violations of the disclosure requirements and consumer rights in 6-1-1702 to 6-1-1705 are enforceable exclusively by the Attorney General (6-1-1706 (1)(b)), who may adopt rules (6-1-1706 (5)).

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-152 · co-sb26-189:Q15

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17.

**Q15 Frameworks and codes:** pack status **stated**.

- co-sl2026-131, Section 1, C.R.S. 6-1-1708 (1)(a), p. 582: “SUBJECT TO THE REQUIREMENTS OF SECTION 10-3-1104.9 ARE IN COMPLIANCE WITH THIS PART 17 IN THE PRACTICE OF INSURANCE”

Note: Relation: deemed compliance with another regime, for insurers and affiliated entities subject to the insurance statute's rules on algorithms and predictive models (deployers). Notices under federal credit law (6-1-1704 (6)) and FERPA processes (6-1-1704 (9), 6-1-1705 (2)) also satisfy the act's notice duties. No developer framework, code of practice or standard is named; SB 24-205's references to the NIST AI Risk Management Framework and ISO/IEC 42001 do not reappear.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.

## L2-153 · versions of kr-ai-basic-act

Instrument: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), Act No. 20676, read with its Enforcement Decree. Standing as the pack records it: binding; in force. An act of the National Assembly. Its duties fall on “AI business operators” (인공지능사업자), which include those who develop and provide AI. It meets the first round's inclusion rule through Article 32, which places safety duties on operators of AI systems above a training-compute threshold that the Enforcement Decree sets at 10^26 floating-point operations, with two further conditions. The cells compare that tier; the “high-impact AI” tier (Articles 33–35), defined by field of use, is set aside by name.

- Act No. 20676 (법률 제20676호), promulgated 21 January 2025 (제정); in force one year after promulgation, 22 January 2026 as the official database gives it; the digital-medical-device part of Article 2(4)(d) from 24 January 2026 (supplementary provisions, Article 1).
- Act No. 21065 (법률 제21065호), 1 October 2025, the Government Organization Act: its supplementary provisions, Article 7, item 96, replace the Commissioner of Statistics (통계청장) with the Commissioner of the National Data Office (국가데이터처장) in Article 38(1). No other change to this act.
- Act No. 21311 (법률 제21311호), promulgated 20 January 2026 (일부개정): in force 22 January 2026; Article 3(5), Article 6(2)(7)–(8), Article 16(3)–(5) in part, Articles 17-2, 18 and 22-3 and the second sentence of Article 35(1) from six months after promulgation (computed: the day after six months from 20 January 2026 have elapsed, 21 July 2026; the database's version header gives 2026. 7. 21.). Articles 31–34, 36, 40 and 43 carry no amendment mark.
- Enforcement Decree, Presidential Decree No. 36053 (대통령령 제36053호), 21 January 2026, in force 22 January 2026; amended by Presidential Decree No. 36506 (20 July 2026, in force 21 July 2026) and No. 36580 (18 August 2026, in force 20 August 2026; a consequential amendment to Article 2(2)(b) by the Enforcement Decree of the National Research and Development Innovation Act).
- Administrative rules (고시) of the Minister of Science and ICT: the act requires a notice on how Article 32's duties are implemented and results submitted (Article 32(3)), and the decree a notice on how training compute is calculated (Article 24(2)). Neither was located in a title search of law.go.kr's current administrative rules on 2026-11-19 (terms 인공지능, 고영향; 28 and 0 results; in-app browser, the search page returning an empty shell to direct HTTP). The one Ministry notice found under the act, 인공지능제품ㆍ서비스 확인 절차 운영에 관한 고시 (No. 2026-50, 21 July 2026), was not read.
- An English translation of Act No. 21311 is published by the Korea Legislation Research Institute (elaw.klri.re.kr). It is context only and was not used.

Sources:

- **kr-aibasic**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (Framework Act on the Development of Artificial Intelligence and the Establishment of a Foundation for Trust), consolidated text in force from 2026-07-21, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=282791&chrClsCd=010202&urlMode=lsInfoP&efYd=20260721&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `66b83cabe8623e142ea568a15ea86e1724ee9c7bfbeca38880185ef93a77ee67`.
- **kr-aibasic-enacted**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법, as enacted (법률 제20676호, 2025. 1. 21.), 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=268543&chrClsCd=010202&urlMode=lsInfoP&efYd=20260122&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법/(20676,20250121)). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `41c1bf5ad7168d7c8c3fe63784f954e733dccbc3a2bd6e31a6833dc18ca36367`.
- **kr-decree**: 인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 시행령 (Enforcement Decree of the Framework Act), consolidated text in force from 2026-08-20, 국가법령정보센터. https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=288781&chrClsCd=010202&urlMode=lsInfoP&efYd=20260820&ancYnChk=0 (public page: https://www.law.go.kr/법령/인공지능발전과신뢰기반조성등에관한기본법시행령). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `f487438bba9619693c2b9b37bea509fbcc113d7a76327ccf6383bfc0389b4e7e`.

## L2-154 · versions of jp-ai-promotion-act

Instrument: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), Act No. 53 of 2025 (令和七年法律第五十三号). Standing as the pack records it: binding; in force. An act of the Diet. Its provisions are mainly duties of the state (国), local governments and the AI Strategy Headquarters; businesses that develop, provide or use AI-related technology (活用事業者) must cooperate with state and local measures (Article 7), and research and development bodies are to endeavour to do so (Article 6). It sets no model-level threshold and places no safety, reporting or disclosure duty on developers; whether it meets the first round's inclusion rule is a decision for the maintainer.

- Act No. 53 of 2025, promulgated 4 June 2025 (e-Gov law_info); in force on promulgation, except Chapters 3 and 4 (AI Basic Plan, AI Strategy Headquarters) and Supplementary Provisions Articles 3 and 4, from a date set by Cabinet Order within three months of promulgation (Supplementary Provisions, Article 1). The e-Gov revision list gives that second enforcement date as 1 September 2025.
- The Cabinet Order fixing 1 September 2025 was not located: the e-Gov keyword search API returned an error (code 500001) on 2026-11-19. The date rests on the e-Gov revision record.
- No amending act is recorded in the e-Gov database as of 2026-11-19.
- The act provides for an AI Basic Plan adopted by Cabinet decision (Article 18) and for guidelines in line with international norms (Article 13). Neither is an act, and neither was read for this pack.
- The date of passage by the Diet was not read: no Diet record was retrieved.

Sources:

- **jp-ai-act**: 人工知能関連技術の研究開発及び活用の推進に関する法律 (Act on the Promotion of Research, Development and Utilisation of Artificial Intelligence-Related Technologies), 令和七年法律第五十三号, e-Gov 法令検索 API (XML). https://laws.e-gov.go.jp/api/2/law_data/507AC0000000053?response_format=xml&law_full_text_format=xml (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `c429649ec8e4271a3466334e3371012b3180a2a8f284ef731b39da7a98d13760`.
- **jp-ai-act-revisions**: e-Gov 法令検索 API: revision list of 令和七年法律第五十三号. https://laws.e-gov.go.jp/api/2/law_revisions/507AC0000000053 (public page: https://laws.e-gov.go.jp/law/507AC0000000053). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `79df2ad7f322debc7880c9c5dbc805ae5a63499007dad13a3895da55700f4953`.

## L2-155 · versions of cn-deep-synthesis

Instrument: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), 2022. Standing as the pack records it: binding; addressed to service providers and technical supporters. A departmental rule issued by Order No. 12 of the Cyberspace Administration of China, the Ministry of Industry and Information Technology and the Ministry of Public Security. Its duties fall on providers of deep-synthesis services (深度合成服务提供者) and, for some duties, technical supporters (深度合成服务技术支持者), defined by function, not by model scale. As with the first round's Chinese rows (decision 8a), it is recorded as addressed to service providers, not restated as duties of model developers. The algorithm filing lists of the China IV collection are filings under its Article 19; they are not compared here.

- Order No. 12: adopted at the CAC's 21st office meeting of 2022 on 3 November 2022, with the agreement of MIIT and the Ministry of Public Security; signed 25 November 2022; in force 10 January 2023 (order text and Article 25).
- No amending order was located (search limited to the CAC page itself).
- The Measures for Labelling AI-Generated Synthetic Content (2025), a first-round row, refer to these Provisions for the scope of explicit labelling.

Sources:

- **cn-deepsynth**: 互联网信息服务深度合成管理规定 (Provisions on the Administration of Deep Synthesis of Internet Information Services), Order No. 12 (令第12号), cac.gov.cn. https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `92e2f7b5478f9b32247276c456df0adaafa149f8f9dd8bbc6068f89e9952c0e0`.

## L2-156 · versions of cn-algorithm-recommendation

Instrument: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), 2021. Standing as the pack records it: binding; addressed to service providers. A departmental rule issued by Order No. 9 of the Cyberspace Administration of China, the Ministry of Industry and Information Technology, the Ministry of Public Security and the State Administration for Market Regulation. Its duties fall on providers of algorithmic recommendation services (算法推荐服务提供者); “applying algorithmic recommendation technology” includes generative and synthetic algorithms (Article 2(2)). Recorded as addressed to service providers (decision 8a). The Interim Measures for generative AI services and the Deep Synthesis Provisions route algorithm filing through its Article 24.

- Order No. 9: adopted at the CAC's 20th office meeting of 2021 on 16 November 2021, with the agreement of MIIT, the Ministry of Public Security and SAMR; signed 31 December 2021; in force 1 March 2022 (order text and Article 35).
- No amending order was located (search limited to the CAC page itself).

Sources:

- **cn-algorec**: 互联网信息服务算法推荐管理规定 (Provisions on the Administration of Algorithmic Recommendation of Internet Information Services), Order No. 9 (令第9号), cac.gov.cn. https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `89aa514b53377b1cda3742f74addddbbc9f44bb2927c9eaf65793f55ce19eda9`.

## L2-157 · versions of co-sb24-205

Instrument: Colorado SB 24-205, Consumer Protections for Artificial Intelligence (Chapter 198, Session Laws 2024), as amended by SB 25B-004 (Chapter 3, 2025 First Extraordinary Session). Standing as the pack records it: binding; enacted; its part 17 is repealed and re-enacted by SB 26-189 from 1 January 2027. An act of the General Assembly adding part 17 to article 1 of title 6, C.R.S. Its duties fall on developers and deployers of “high-risk artificial intelligence systems”, defined by use in consequential decisions (education, employment, lending, essential government services, health care, housing, insurance, legal services); it has no model-level threshold and does not address frontier or general-purpose models as such. Whether it meets the first round's inclusion rule is a decision for the maintainer. The cells compare the developer duties; deployer duties are set aside by name.

- SB 24-205: approved 17 May 2024 (session law); it carries a safety clause; the Legislative Council summary gives it as effective 17 May 2024. Duties from 1 February 2026 as enacted.
- SB 25B-004 (2025 First Extraordinary Session, Chapter 3): approved 28 August 2025; takes effect the day after the ninety-day period following adjournment, subject to referendum (Section 4); the bill summary gives 25 November 2025. It replaces 1 February 2026 with 30 June 2026 in sections 6-1-1702, 6-1-1703 and 6-1-1704.
- SB 26-189 (Chapter 131, Session Laws 2026): approved 14 May 2026; repeals and re-enacts part 17 with amendments, in force 1 January 2027 except listed provisions on passage; compared as its own row.
- Rules of the Attorney General under section 6-1-1707 were not searched.
- Court proceedings concerning the act were not searched. The pack records the acts' own provisions and does not state which text applies on a given date beyond them.

Sources:

- **co-sl2024-198**: Session Laws of Colorado 2024, Chapter 198 (SB 24-205, Consumer Protections for Artificial Intelligence), pp. 1199–1217. https://leg.colorado.gov/laws/session-laws/SB24-205/198/download (public page: https://leg.colorado.gov/bills/sb24-205). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `2814096f203618c2f7e9aaff9e121af67df8efcd6edfa56c5cba22835c074138`.
- **co-sl2025b-3**: Session Laws of Colorado 2025, First Extraordinary Session, Chapter 3 (SB 25B-004, Increase Transparency for Algorithmic Systems), pp. 8–11. https://leg.colorado.gov/laws/session-laws/SB25B-004/3/download (public page: https://leg.colorado.gov/bills/sb25b-004). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `6f4342c93258b78f67e69e63516489eb6f4b97aa5766ab0235d7fdb1a4138733`.
- **co-sb205-page**: Colorado General Assembly bill page, SB24-205. https://leg.colorado.gov/bills/sb24-205. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `068c8e641b2acf0b29d5e57134ff1996a818f2c8fb35d569b34b3791677c5a56`.
- **co-sb25b004-page**: Colorado General Assembly bill page, SB25B-004. https://leg.colorado.gov/bills/sb25b-004. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `564ae338f765bf8cb540d7656428c542f0bdb22d99b5438e2541764551f070f6`.

## L2-158 · versions of co-sb26-189

Instrument: Colorado SB 26-189, Automated Decision-Making Technology in Consequential Decisions (Chapter 131, Session Laws 2026), repealing and re-enacting part 17. Standing as the pack records it: binding; enacted; in force 1 January 2027 (listed provisions on passage). An act of the General Assembly that repeals and re-enacts, with amendments, part 17 of article 1 of title 6, C.R.S. (the part added by SB 24-205). Its duties fall on developers and deployers of “covered ADMT”, automated decision-making technology used to materially influence a consequential decision; it has no model-level threshold and does not address frontier or general-purpose models as such. Whether it meets the first round's inclusion rule is a decision for the maintainer. The cells compare the developer duties; deployer duties are set aside by name.

- SB 26-189: Senate concurred in House amendments and repassed 12 May 2026 (bill history); approved 14 May 2026 (session law); in force 1 January 2027 except sections 6-1-1704 (4), 6-1-1705 (3) and 6-1-1706 (6), section 10-3-1104.9 (3)(e) and sections 4–6 of the act, which take effect on passage (Section 5).
- Rules of the Attorney General due on or before 1 January 2027 (sections 6-1-1704 (4)(b) and 6-1-1705 (3)) were not searched.

Sources:

- **co-sl2026-131**: Session Laws of Colorado 2026, Chapter 131 (SB 26-189, Automated Decision-Making Technology), pp. 569–585. https://leg.colorado.gov/laws/session-laws/SB26-189/131/download (public page: https://leg.colorado.gov/bills/sb26-189). Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `cba54050dcbe4b4da65868b218ff1bdb264d08e5856e6919b6713562a730a973`.
- **co-sb189-page**: Colorado General Assembly bill page, SB26-189. https://leg.colorado.gov/bills/sb26-189. Preparer's first retrieval 2026-11-19, HTTP 200, SHA-256 `73f2e69e6f54ed2087f377367d5e41f89d75c4842d1a0b623dca26a81fa5624f`.
