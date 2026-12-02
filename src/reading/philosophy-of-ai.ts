import type { PropositionsCollection } from '../domain/propositions';
import { philosophyOfAiFrame as frame } from './proposition-frames';
import { describeGroups } from './describe-groups';

/** Admitted on 2026-11-17 from the research pack of the same day (research/philosophy-of-ai), and extended on 2026-11-18 with Q13–Q15 (research/philosophy-of-ai-extension). */
const admitted = '2026-11-17';
const pack = 'the research pack of 2026-11-17';

export const philosophyOfAi: PropositionsCollection = {
  id: frame.id,
  version: frame.version,
  title: frame.title,
  question: frame.question,
  editorialStatus: frame.editorialStatus,
  introduction:
    'Each proposition is recorded with one criterion. It is phrased generically and attributed to no one. A text that meets the criterion articulates the proposition, whether or not its author endorses it: a paper may state a proposition as a working hypothesis or an assumption, and the record says so. A text that disputes it contests it, and the record says whether the passage gives a reason or states the contrary only. A text that comes close bears on it, and its record names what is missing. A record says what one text states on its date. It does not place its author in a school, tradition or camp, and the group names describe subjects, not movements. Where a text describes itself or its tradition, those words are quoted and attributed. Texts are listed in date order; the order records no influence between them. Where a later text names an earlier one, that naming is recorded on its own, and it is not agreement. The general question whether a machine could think stays with the collection of antecedent texts (U02). This collection records narrower propositions, and the links under each proposition lead to the related ones. The page records what texts say. It does not assess whether any proposition is right.',
  groups: describeGroups(frame.groups, {
    QA: 'Propositions that carrying out a program is not by itself enough for understanding, that Gödel’s incompleteness theorems show the mind is not a machine, and that thought of the human kind depends on a body and a world that a rule-following computer lacks.',
    QB: 'Propositions that consciousness depends on a system’s organisation rather than its material, that an AI system existing at the text’s date is or may be conscious, that AI systems could have moral status, that machines that could suffer should not be built, and that a machine could be a moral agent.',
    QC: 'Propositions that humanity’s role is to bring machine intelligence into being, that machine intelligence removes a ground on which humans have understood themselves as distinct, that it changes what philosophy is or does, and that AI systems should be built and treated as tools, not as persons.',
    QD: 'Propositions that relying on AI diminishes people’s own ability to find, form and assess beliefs and judgements, that machine intelligence threatens democratic self-government or the legitimacy of public decisions, and that machines able to do what people do threaten the meaning of human lives.',
  }),
  searchNote: {
    scope:
      'The collection records texts dated from 1950 to October 2026 on fifteen propositions of its own. Q13–Q15 and further texts on Q06, Q08 and Q11 were added on 2026-11-18. “Earliest located” means the earliest text found by the searches below that meets the criterion, judged by the date from which its quoted wording is attested. It is not a claim that no earlier text exists. A text read in its publisher’s or journal’s text, or in a facsimile of the printing, is dated by its publication. A text read only in a later copy also gives the date of the earliest dated copy, and that date decides the order.',
    venues: [
      {
        period: 'Thinking and understanding',
        items: [
          'Searle’s “Minds, brains, and programs” (Behavioral and Brain Sciences, 1980), read in the publisher’s abstract page and in a capture of 2000 of the journal’s preprint archive; his second Reith Lecture (BBC Radio 4, 14 November 1984), read in the BBC transcript; and texts that answer the Chinese room by name: Harnad (1990), McCarthy’s undated web page (captured 2001) and Hui (2023).',
          'The Gödelian argument: Lucas’s “Minds, Machines and Gödel” (1961), read in the author’s page as captured in 1997; Turing’s “Computing Machinery and Intelligence” (1950), which the dataset already held, on its section on the mathematical objection; and the PSYCHE symposium of 1995–1996 on Penrose’s Shadows of the Mind (Chalmers, Feferman and Penrose’s reply).',
          'Embodiment and background: Dreyfus’s RAND paper “Alchemy and Artificial Intelligence” (December 1965) and Papert’s reply, MIT AI Memo 154 (January 1968), both read on page images; and the note Antiqua et nova of the Dicastery for the Doctrine of the Faith and the Dicastery for Culture and Education (28 January 2025).',
        ],
      },
      {
        period: 'Consciousness, moral status and moral agency',
        items: [
          'Texts on what consciousness depends on: Chalmers’s “Absent Qualia, Fading Qualia, Dancing Qualia” (1995), Bostrom’s simulation argument (2003), Tononi and Koch on integrated information (2015), the report by Butlin, Long and others (2023) and Seth’s “Conscious artificial intelligence and biological naturalism” (2025, read in the author’s accepted manuscript).',
          'Texts of 2022–2025 on whether existing systems are conscious: Sutskever’s post of 9 February 2022 and Lemoine’s posts of June 2022, read in the platform’s embed record and in archive captures; Chalmers (2023); Butlin and others (2023); Suleyman (2025).',
          'Moral status and the creation of possible sufferers: Sloman’s The Computer Revolution in Philosophy (1978, read in the author’s online edition as captured in 2001), Freitas (1985), Bostrom and Yudkowsky (draft of 2011), Schwitzgebel and Garza (2015), Long, Sebo and others (2024), Anthropic’s statement on model welfare (2025), Bryson’s texts of 2000 and 2010, and Metzinger’s “Artificial Suffering” (2021).',
          'Moral agency: Allen, Varner and Zinser (2000), read in the first author’s page as captured in 2001; Floridi and Sanders (2004), read in a version captured in 2003; and Antiqua et nova (2025).',
        ],
      },
      {
        period: 'What powerful machine intelligence means',
        items: [
          'Elon Musk’s posts using “biological boot loader” or “bootloader” (3 August 2014, 2 April 2025 and 5 October 2026), read in the platform’s embed records and, for 2014, an archive capture. Press reports were used only to find them. Ginevra Davis’s essay “The Silicon Man” (2026), and the section “The Interim Meaning of Life” of Staring into the Singularity, which the dataset already held.',
          'Texts on human distinctiveness and on philosophy: Floridi (2008), Hui (2023), Zhao Tingyang (2024, read in Chinese in a reprint of 27 September 2024), Sloman’s “Interactions between Philosophy and Artificial Intelligence” (1971), read in the author’s archive copy of the printed pages, McCarthy and Hayes (1969) and Sloman (1978).',
          'Texts on AI as a tool rather than a person: Shneiderman’s part of his debate with Maes (interactions, November–December 1997), Bryson and Kime (1998, read in a capture of 1999), Bryson (2010), Hui (2023), Antiqua et nova (2025), Suleyman (2025), and the texts that dispute the view (Schwitzgebel and Garza 2015, Davis 2026).',
        ],
      },
      {
        period: 'Knowledge, democracy and meaning (added 2026-11-18)',
        items: [
          'Texts on what relying on AI does to people’s own knowledge and judgement: Harari’s “Why Technology Favors Tyranny” (The Atlantic, read in a capture of 30 August 2018), Danaher’s “Toward an Ethics of AI Assistants” (2018, read in the publisher’s abstract), Coeckelbergh’s “Democracy, epistemic agency, and AI” (2022, read in full in the open-access article), the German Ethics Council’s opinion Mensch und Maschine (20 March 2023, quoted in German) and Clark’s “Extending Minds with Generative AI” (2025).',
          'Texts on democratic self-government: Danaher’s “The Threat of Algocracy” (2016, read in the publisher’s abstract), Harari (2018), Coeckelbergh (2022), the Ethics Council’s opinion (2023), Landemore’s “Fostering More Inclusive Democracy with AI” (December 2023, read in the opening paragraphs that her institute reproduces) and the section on democracy of Amodei’s “Machines of Loving Grace” (2024).',
          'Texts on meaning and purpose: Danaher’s “Will Life be Worth Living in a World Without Work?” (2016, read in the publisher’s abstract), Harari’s “The meaning of life in a world without work” (The Guardian, 8 May 2017, read in a capture of the next day), Amodei (2024), Altman’s “The Gentle Singularity” (2025) and Davis’s “The Silicon Man” (2026).',
          'Weizenbaum’s “Alptraum Computer” (DIE ZEIT, 21 January 1972), read in German in the Weizenbaum-Institut’s abridged reprint, and McCarthy’s review “An Unreasonable Book” (1976), read in his typeset copy. A cross-family machine check located both; they concern computers in general, not machine intelligence, and are recorded as bearing on Q13–Q15.',
          'Further texts on earlier propositions: Metzinger’s “Artificial Suffering” (2021) on Q06; Metzger’s blog post of 29 November 2014, which asks whether humanity remains an end in itself, and O’Connell’s column in The Irish Times (26 April 2025), Q08’s earliest located contesting text; and Licklider’s “Man-Computer Symbiosis” (1960), read in an authorised reprint of 1990, on Q11. Papert’s memo of 1968 is recorded as naming Dreyfus’s paper of December 1965, from the abstract on MIT’s repository record.',
        ],
      },
      {
        period: 'Searched and not included',
        items: [
          'Brooks, “Intelligence without representation” (1991): read; it argues for building intelligence through situated interaction, but does not address whether a rule-following computer can have intelligence of the human kind.',
          'Shulman and Bostrom, “Sharing the World with Digital Minds” (draft of 2020): read as contesting Q07 by the research pack; a cross-family machine check found that it asks for planning for such minds and disputes no prohibition, so it is not recorded.',
          'Nick Land’s posts of 2013–2017 read in archive captures. “Machine Lock” (2014) concerns the techno-economic process as machine evolution; since 2026-11-18 it is recorded as bearing on W06 in the collection on machine succession. “Meltdown” treats humans as a drag, not as having a role or purpose, and does not meet Q08. The others state no proposition of this collection.',
          'Lemoine’s other posts of June 2022, cited in his record.',
          'Not met in the extension of 2026-11-18: Heidegger’s interview with Der Spiegel (given 1966, published 1976), Putnam (1964), Mazlish (1967), Samuel (1960), Weizenbaum’s Computer Power and Human Reason (1976) and Dreyfus’s What Computers Can’t Do (1972), none of which could be read in an authorised copy; and Kuipers (1976), which could not be identified. A capture of 2000 of the journal’s preprint archive of Searle’s article of 1980 uses “Chinese room”, but that wording is attested only from 2000, so the name’s earliest located use stays with the lecture of 1984.',
          'Names the texts give that have no record of their own, and are not recorded as links: Daniel Dennett (named by Bryson in 2010) and Weizenbaum’s Computer Power and Human Reason (named by Sloman in 1978).',
        ],
      },
      {
        period: 'Two cross-family checks, 2026-11-17',
        items: [
          'A model of another family answered the earliest-located questions with its own searches, classified 45 passages blind, and re-read 8 records and all the namings directly. It agreed with 40 of the 45 blind classifications. It located four earlier texts (Searle 1980, Bryson 2000, Sloman 1971, Allen, Varner and Zinser 2000), which the maintainer adopted on 2026-11-17. Its first read exposed part of the brief before its own searches were written, and the check says so.',
          'A second check of the same day read the texts added afterwards (Seth 2025, Metzinger 2021, Bryson and Kime 1998, McCarthy and Hayes 1969) blind and directly, agreed with all six classifications, and located Shneiderman’s part of the debate with Maes (1997), which the maintainer made Q11’s earliest located text.',
        ],
      },
      {
        period: 'A cross-family check, 2026-11-18',
        items: [
          'A model of another family searched for the earliest texts on Q13–Q15 and a contesting text on Q08, classified 21 passages of the extension blind, and re-read its four namings. It agreed with 19 of the 21 classifications. The maintainer adopted its reading of Amodei’s essay as articulating Q14 on 2026-11-18, and kept the Ethics Council’s opinion as bearing on Q14, as the check’s own comparison recommended.',
          'Its own search proposed Weizenbaum’s article of 1972 as the earliest text on Q13 and Q14 and McCarthy’s review of 1976 as contesting Q15. They are recorded as bearing on those propositions, and the earliest located texts did not change. It found no other text contesting Q08.',
        ],
      },
    ],
    methods: [
      'Sources were retrieved directly by script, one request at a time, on 2026-11-17 and, for the extension, on 2026-11-18. Each retrieved text is identified by its SHA-256 hash in the source record.',
      'Every quotation was compared with the retrieved text of its own source. Turing’s paper of 1950, Dreyfus’s paper of 1965 and Papert’s memo of 1968 have no text layer; their records are paraphrases read on page images. Zhao Tingyang’s article is quoted in Chinese, with Selekoa’s translation in the evidence note. The German Ethics Council’s opinion and Weizenbaum’s article of 1972 are quoted in German, with Selekoa’s translations in the evidence notes.',
      'Posts on X are quoted from the platform’s own embed records, with an archive capture for 2014. A post of one sentence is quoted whole.',
      'Each record gives the date its text is dated by. Where the quoted wording is known only from a later copy, the record also gives the date from which the wording is attested, and that date decides which text is earliest located. Lucas’s paper of 1961 is attested from 1997, so Penrose’s reply of 1996 is earliest located on Q02. Searle’s lecture is dated by its broadcast; the BBC transcript is undated.',
      'A religious or magisterial text is recorded as what it states, attributed to the body that issued it. A paper by several authors records what the paper states; its authors are not each recorded as holding it. A company’s statement about its own research is evidence of what the company says, not of what its systems are.',
      'Web search was used to find texts, and encyclopaedias, including the Stanford Encyclopedia of Philosophy, only as discovery aids. Every record rests on the retrieved primary text.',
    ],
    gaps: [
      'No contesting text was located for Q06, Q07 or Q10. On Q01 no contesting text is named earliest located, because the earliest one read, McCarthy’s web page, is undated and known only from a capture of 2001. These gaps are a result of the search, not a finding.',
      'Not read, because no copy could be read lawfully: Penrose’s books of 1989 and 1994, Gödel’s Gibbs lecture (1951), Putnam’s “Robots: Machines or Artificially Created Life?” (1964), Mazlish’s “The Fourth Discontinuity” (1967), Dreyfus’s What Computers Can’t Do (1972), Weizenbaum’s Computer Power and Human Reason (1976) and Winograd and Flores (1986). Searle’s article of 1980 is read in its abstract only.',
      'Heidegger’s interview with Der Spiegel (given 1966, published 1976), which bears on what philosophy becomes, could not be read in an authorised copy. It is a lead.',
      'Texts in languages other than English are few: one Chinese article, two German texts, and Antiqua et nova read in English. Japanese, French and Russian texts were not searched in depth.',
      'AI testimony as a source of knowledge was not added as a proposition: no pair of texts stating and contesting it could be read in authorised copies. Q14 sits beside R09 and R12 of the collection on catastrophic risk; a text recorded there is not recorded again here unless a passage states Q14.',
      'Several records on Q13–Q15 rest on publishers’ abstracts only (Danaher’s three articles) or on an institute’s reproduction of an article’s opening (Landemore 2023), and two of them are earliest located (Q14, Q15). Danaher’s blog posts give the same abstracts before the journals’ dates, but their earliest captures come later, so the journals’ dates stand.',
      'Q15 has no most developed text: the full article that might hold the role (Danaher, 2016) could not be read in an authorised copy.',
      'Shneiderman’s text concerns the design of user interfaces and software agents, and its record is scoped to that. Floridi and Sanders’s wording is read in a version of 2003, before the printing of 2004; the record is dated by the printing.',
    ],
    corrections:
      'A text found later that is earlier than an earliest located text becomes the new earliest located text, and the earlier headline stays on record as a correction.',
  },
  corrections: [
    {
      propositionId: 'program-not-sufficient-for-understanding',
      replaced: `Searle’s second Reith Lecture (14 November 1984), headlined as earliest located by ${pack}.`,
      reason:
        'Earlier text found: Searle’s “Minds, brains, and programs” (Behavioral and Brain Sciences, 1980), whose abstract states the proposition. A cross-family machine check located it, and the maintainer adopted it on 2026-11-17. The lecture keeps the earliest located use of the name “Chinese room”.',
      claimIds: [
        'pa-q01-searle-1984-reith-lecture-2',
        'pa-q01-searle-1980-minds-brains-and-programs',
      ],
      recordedAt: admitted,
    },
    {
      propositionId: 'do-not-create-possible-sufferers',
      replaced: `Bryson’s “Robots Should Be Slaves” (2010), headlined as earliest located by ${pack}.`,
      reason:
        'Earlier text found: Bryson’s proposal for a Humanoid Agent-builders League (AISB 2000), read in a capture of the extended abstract of 20 November 2000. A cross-family machine check located it, and the maintainer adopted it on 2026-11-17.',
      claimIds: [
        'pa-q07-bryson-2010-robots-should-be-slaves',
        'pa-q07-bryson-2000-humanoid-agent-builders-league',
      ],
      recordedAt: admitted,
    },
    {
      propositionId: 'ai-changes-philosophy',
      replaced: `Sloman’s The Computer Revolution in Philosophy (1978, wording attested 2001), headlined as earliest located by ${pack}.`,
      reason:
        'Earlier text found: Sloman’s “Interactions between Philosophy and Artificial Intelligence” (Artificial Intelligence, 1971), read in the author’s copy of the printed pages. A cross-family machine check located it, and the maintainer adopted it on 2026-11-17. The book of 1978 is named most developed.',
      claimIds: [
        'pa-q10-sloman-1978-computer-revolution-in-philosophy',
        'pa-q10-sloman-1971-interactions-philosophy-ai',
      ],
      recordedAt: admitted,
    },
    {
      propositionId: 'ai-changes-philosophy',
      replaced: `Searle’s second Reith Lecture (1984), headlined as the earliest located text that contests the proposition by ${pack}.`,
      reason:
        'A cross-family machine check read the passage as bearing on the proposition: the lecture answers one question a priori and does not deny that AI changes philosophy’s methods. The maintainer agreed on 2026-11-17, and no located text contests the proposition.',
      claimIds: ['pa-q10-searle-1984-reith-lecture-2'],
      recordedAt: admitted,
    },
    {
      propositionId: 'machine-moral-agency',
      replaced: `Floridi and Sanders’s “On the morality of artificial agents” (2004), headlined as earliest located by ${pack}.`,
      reason:
        'Earlier text found: Allen, Varner and Zinser’s “Prolegomena to any future artificial moral agent” (2000), read in a capture of the first author’s page of 4 March 2001. A cross-family machine check located it, and the maintainer adopted it on 2026-11-17. Floridi and Sanders’s paper is named most developed.',
      claimIds: [
        'pa-q12-floridi-sanders-2004-morality-of-artificial-agents',
        'pa-q12-allen-varner-zinser-2000-prolegomena',
      ],
      recordedAt: admitted,
    },
    {
      propositionId: 'ai-should-remain-a-tool',
      replaced: `Bryson’s “Robots Should Be Slaves” (2010), headlined as earliest located by ${pack}; a second pass of the same day proposed Bryson and Kime’s paper of 1998.`,
      reason:
        'Earlier text found: Shneiderman’s part of his debate with Maes (interactions, November–December 1997), located by a second cross-family machine check and adopted by the maintainer on 2026-11-17. The record is scoped to interface and software-agent design and attributed to Shneiderman alone.',
      claimIds: [
        'pa-q11-bryson-2010-robots-should-be-slaves',
        'pa-q11-bryson-kime-1998-just-another-artifact',
        'pa-q11-shneiderman-1997-direct-manipulation-vs-interface-agents',
      ],
      recordedAt: admitted,
    },
  ],
  limits: [
    '“Earliest located” means the earliest text found by the searches described under “How we searched”. It is not a claim of first use or first statement, and the order of texts records no influence.',
    'A record documents what one text says on its date. It is not evidence that the proposition is true, and it does not say what the author holds at another date.',
    'No author is placed in a school, tradition or camp. A proposition is phrased generically and attributed to no one, and texts grouped under one proposition disagree about much else.',
    'A naming of an earlier text is recorded as a citation. It is not agreement and not evidence of influence.',
    'A machine selected and classified these records, and machine checks from two model families re-examined them.',
  ],
  axis: frame.axis,
  landing: frame.landing,
  landingAction: frame.landingAction,
  mostDevelopedEmpty: frame.mostDevelopedEmpty,
  earliestEmpty: frame.earliestEmpty,
  related: {
    'program-not-sufficient-for-understanding': [
      {
        propositionId: 'machines-could-think',
        relation:
          'The general claim, in the collection of antecedent texts: that a machine could think. This proposition denies one route to it, running a program.',
      },
      {
        propositionId: 'behavioural-tests-as-evidence',
        relation:
          'A different claim in the superintelligence collection: whether behaviour in a test is good evidence of what a system is. This proposition concerns computation, not testing.',
      },
      {
        propositionId: 'llms-lack-agency',
        relation:
          'A narrower claim in the collection on catastrophic risk: that large language models lack goals, agency or understanding. Texts on language models are recorded there.',
      },
    ],
    'goedel-sets-minds-apart': [
      {
        propositionId: 'machines-could-think',
        relation:
          'The general claim, in the collection of antecedent texts. A text that uses Gödel’s theorems against machine thought also disputes it.',
      },
    ],
    'thought-needs-body-and-world': [
      {
        propositionId: 'machines-could-think',
        relation:
          'The general claim, in the collection of antecedent texts. This proposition names one ground, body and world, on which a rule-following computer would lack thought.',
      },
    ],
    'consciousness-from-organisation': [
      {
        propositionId: 'machines-could-think',
        relation:
          'The general claim, in the collection of antecedent texts, which includes machine consciousness stated generally. This proposition concerns what consciousness depends on.',
      },
    ],
    'humanity-brings-forth-machine-intelligence': [
      {
        propositionId: 'machine-succession',
        relation:
          'A different claim in the collection on machine succession: that machines succeed humans as the leading intelligence. This proposition concerns what humanity’s existence is for.',
      },
      {
        propositionId: 'cosmic-process',
        relation:
          'A different claim in the collection on machine succession: that machine intelligence is part of a physical or cosmic process.',
      },
      {
        propositionId: 'build-superintelligence-fast',
        relation:
          'Recorded in Eliezer Yudkowsky’s texts only: the call to build superintelligence as fast as possible.',
      },
    ],
    'ai-reliance-diminishes-epistemic-agency': [
      {
        propositionId: 'present-harms-priority',
        relation:
          'A different claim in the collection on catastrophic risk: whether present harms such as misinformation deserve priority over catastrophic risks. This proposition concerns what relying on AI does to the people who rely on it.',
      },
    ],
    'ai-threatens-democratic-self-government': [
      {
        propositionId: 'misuse-route',
        relation:
          'A different claim in the collection on catastrophic risk: deliberate misuse, including seizing or entrenching power, at the scale of catastrophe. This proposition concerns democratic self-government and the legitimacy of public decisions.',
      },
      {
        propositionId: 'present-harms-priority',
        relation:
          'A different claim in the collection on catastrophic risk, which names concentration of power among present harms and asks about priority.',
      },
    ],
    'ai-should-remain-a-tool': [
      {
        propositionId: 'succession-acceptable',
        relation:
          'A different claim in the collection on machine succession: that succession by machines would be acceptable or desirable. This proposition concerns the status of AI systems, not succession.',
      },
    ],
  },
};
