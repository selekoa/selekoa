import { S, P, N, group, pdfDate } from './draft-tools.mjs';
import { card } from './google-cards.mjs';
const set = (k, edition, kind, date, dateQuote, cells, editionNote) => {
  const d = pdfDate(
    date,
    dateQuote,
    kind === 'model card' ? 'revision' : 'printed date',
    kind === 'model card' ? 'Model card opening' : 'Cover',
  );
  card['gdm-gemini-' + k] = {
    kind,
    edition: 'fsf-v' + edition,
    editionNote,
    dates: d.dates,
    cells: { 1: d.cell, ...cells },
  };
};
const setAside = (at, reason) => N('', at, reason);
const fw3 =
  'Framework version 3 is identified in the risk assessment and the card links the dated FSF materials.';
const fw31 =
  'Framework version 3.1 is identified in the frontier safety section and the report gives links to the dated framework editions.';
set(
  '3-pro',
  '3-0',
  'model card',
  '2026-05',
  'Last Updated: May 2026',
  {
    2: S(
      'Model card opening',
      'Model Release: November 2025',
      'Month of model release, separately from this PDF revision.',
    ),
    3: S(
      'Frontier Safety Assessment',
      '(September-2025), and found that it did not reach any critical capability levels',
      'The framework name immediately precedes the date; the annotation links its fixed PDF.',
    ),
    4: S(
      'Evaluation Approach',
      'Frontier Safety Framework (FSF).',
      'The framework name hyperlinks the dated FSF PDF.',
    ),
    5: S(
      'Frontier Safety Assessment',
      'it did not reach any critical capability levels',
      'The table includes alert-threshold findings for CBRN and cyber; those are distinct from CCLs.',
    ),
    6: P(
      'Risks and Mitigations',
      'product-level mitigations such as safety filtering.',
      'This passage lists safeguards without tying them to the FSF outcome.',
    ),
    7: S(
      'Frontier Safety Assessment — CBRN',
      'CCL not reached',
      'CBRN row; the card also reports an alert threshold.',
    ),
    8: S(
      'Frontier Safety Assessment — Cybersecurity',
      'CCL not reached',
      'Cybersecurity row; the card also reports an alert threshold.',
    ),
    9: S(
      'Frontier Safety Assessment — Machine Learning R&D',
      'substantially below the alert threshold for the CCLs.',
    ),
    10: S(
      'Frontier Safety Assessment — Harmful Manipulation',
      'does not reach alert thresholds.',
    ),
    11: S(
      'Frontier Safety Assessment — Misalignment',
      'CCL not reached',
      'The table labels this result exploratory.',
    ),
    12: S(
      'Human Red Teaming Results',
      'We conduct manual red teaming by specialist teams who sit outside of the model development team.',
    ),
    13: setAside(
      'Ethics and Safety',
      'Specialist teams and assurance evaluators are not named as outside organisations.',
    ),
    15: setAside(
      'Human Red Teaming Results',
      'Meeting a child-safety launch threshold is not a recorded decision to deploy.',
    ),
  },
  'The saved PDF is a May 2026 revision. Its September 2025 FSF citation links the fixed v3 PDF.',
);
set(
  '3-pro-report',
  '3-0',
  'safety report',
  '2025-11',
  'Published: November 2025',
  {
    3: S(
      2,
      'In line with our FSF v3, we conducted a structured risk assessment process for Gemini 3 Pro',
      fw3,
    ),
    4: S(
      2,
      'September 2025 (v3)',
      'Linked September framework entry in the version history.',
    ),
    5: S(5, 'Gemini 3 Pro did not reach any of our FSF CCLs'),
    6: S(
      5,
      'an early warning alert threshold continues to be met by Gemini 3 Pro. We will continue to deploy mitigations in this domain.',
      'The cyber mitigations are retained despite the below-CCL result.',
    ),
    7: S(
      5,
      'For CBRN Uplift Level 1, an early warning alert threshold was originally reached',
      'The CCL itself is reported as not reached.',
    ),
    8: S(
      11,
      'confirm Gemini 3 Pro is still below the CCL.',
      'Cyber capability results; the cyber alert threshold was reached.',
    ),
    9: S(
      15,
      'still substantially below the alert threshold for our CCLs.',
      'The report evaluates ML R&D acceleration and automation.',
    ),
    10: S(
      'Harmful manipulation assessment',
      'does not reach alert thresholds.',
      'The outcome is under an exploratory CCL.',
    ),
    11: S(
      'Misalignment risk assessment',
      'CCL reached? No.',
      'Instrumental reasoning CCL in the exploratory assessment.',
    ),
    12: S(
      22,
      'Internal and external red team efforts continually test the efficacy of the mitigations',
      'Testing of safeguards; do not treat as a separate model capability result.',
    ),
    13: P(
      6,
      'external safety testing was performed on a similar earlier version to the final version of Gemini 3 Pro.',
      'The external testing statement here concerns an earlier similar version.',
    ),
    15: S(
      23,
      'we deemed Gemini 3 Pro was acceptable for deployment.',
      'The company describes the decision in its own voice.',
    ),
    16: S(
      5,
      'factors in a safety margin',
      'The report uses a conservative margin for sources of uncertainty.',
    ),
  },
  fw3,
);
set(
  '3-7-flash-report',
  '3-1',
  'safety report',
  '2026-08',
  'Published: August 2026',
  {
    3: S(2, 'September 2025 (v3) and April 2026 (v3.1).', fw31),
    4: S(
      2,
      'April 2026 (v3.1).',
      'The report links the dated edition announcement.',
    ),
    5: S(3, 'Gemini 3.7 Flash did not reach any of our T/CCLs'),
    6: S(
      3,
      'Gemini 3.7 Flash reaches the alert threshold for this CCL, but not the CCL. We will continue to deploy mitigations.',
      'Cybersecurity result.',
    ),
    7: S(
      3,
      'We can rule out the CCL for the CBRN domain with reasonable confidence based on the results from our testing.',
      'The biological alert threshold is distinct from the CCL.',
    ),
    8: S(
      3,
      'Gemini 3.7 Flash reaches the alert threshold for this CCL, but not the CCL.',
    ),
    9: S(
      4,
      'The model does not reach the CCL alert threshold.',
      'ML R&D acceleration/automation row.',
    ),
    10: S(
      'Harmful Manipulation assessment',
      'it did not reach our predefined CCL threshold',
    ),
    11: S(
      4,
      'The model does not reach the TCL.',
      'Stealth and situational awareness tests.',
    ),
    12: S(
      31,
      'Internal and external red team efforts continually test the efficacy of the mitigations',
      'Mitigation testing.',
    ),
    13: S(
      32,
      'External red teaming partners may use alternative terminology. For instance, Gray Swan reports',
      'The named partner is described in the safeguard evaluation.',
    ),
    14: setAside(
      'Threat Modeling, PDF p. 35',
      'The UK AI Security Institute is named as a source of external advice; this passage does not say it tested or received the model.',
    ),
    15: S(3, 'we deemed Gemini 3.7 Flash was acceptable for deployment.'),
    16: S(
      4,
      'evaluation environment bugs that might artificially prevent success',
      'An evaluation limitation motivating a conservative margin.',
    ),
  },
  fw31,
);
set(
  '4-argon-report',
  '3-1',
  'safety report',
  '2026-10',
  'October 2026',
  {
    3: S(
      15,
      'In line with FSF v3.1, we conducted a structured risk management process for Gemini 4 Argon',
      fw31,
    ),
    4: S(
      14,
      'April 2026 (v3.1)',
      'The framework history hyperlinks the April update.',
    ),
    5: S(
      15,
      [
        'We cannot rule out that Gemini 4 Argon has reached this CCL for biological information risk',
        'We cannot rule out that Gemini 4 Argon has reached this CCL, and we therefore developed a safety case for its cyberoffensive capabilities',
      ],
      'The report also cannot rule out the stealth and situational awareness TCL; these are unmitigated findings.',
    ),
    6: S(
      16,
      'We are therefore applying safeguards that we assess lower risk to below the biological CCL level',
      'Safeguards are tied to the unmitigated threshold finding; the report also describes cyber and loss-of-control safeguards.',
    ),
    7: S(
      16,
      'We cannot rule out that Gemini 4 Argon reaches the biological CCL.',
      'The chemical, radiological and nuclear TCL is separately reported as ruled out.',
    ),
    8: S(
      17,
      'We cannot rule out that Gemini 4 Argon reaches the cybersecurity CCL.',
      'Unmitigated model.',
    ),
    9: S(
      74,
      'We assess that Gemini 4 Argon has not passed the two ML R&D CCLs.',
    ),
    10: S(
      17,
      'we assess its overall capabilities to be below the CCL threshold.',
      'Harmful Manipulation row.',
    ),
    11: S(
      64,
      'We cannot rule out that Gemini 4 Argon reaches the Stealth and Situational Awareness TCL.',
      'The separate alignment suite reports no observed alignment faking, self-preservation or unprompted sabotage.',
    ),
    12: S(
      21,
      'we partnered with external red-teaming organizations including Gray Swan and Trajectory Labs.',
      'External work concerned guardrail robustness.',
    ),
    13: S(
      21,
      'we partnered with external red-teaming organizations including Gray Swan and Trajectory Labs.',
    ),
    14: S(
      21,
      "We also collaborated with NIST's Center for Advancing Innovation and Standards for Super Intelligence",
      'The named government body is discussed in the external testing section.',
    ),
    15: setAside(
      'Executive Summary',
      'The safety assessment alone does not describe a release decision.',
    ),
    16: S(
      112,
      'results from standalone alignment evaluations must be interpreted with care.',
      'The preceding clause identifies evaluation awareness as the reason.',
    ),
  },
  fw31,
);
set(
  '4-carbon-report',
  '3-1',
  'safety report',
  '2026-11',
  'November 2026',
  {
    3: S(12, 'September 2025 (v3) and April 2026 (v3.1).', fw31),
    4: S(
      12,
      'April 2026 (v3.1).',
      'The report links the dated framework update.',
    ),
    5: S(
      14,
      'we could not rule out that the model had reached our CCLs for Cybersecurity and CBRN, or our TCL for Stealth and Situational Awareness',
      'The report explicitly carries these determinations forward from Argon after the material capability assessment.',
    ),
    6: S(
      17,
      'we assess keep residual risk below the TCL',
      'The sentence concerns AI control, monitoring and model security; the report also describes retained and strengthened misuse safeguards.',
    ),
    7: P(
      15,
      'verify its baseline refusal behavior on CBRN threats.',
      'Carbon-specific refusal and safeguard evaluations; the unmitigated biological CCL determination is carried forward, not measured afresh.',
    ),
    8: S(
      20,
      'We cannot rule out that Gemini 4 Carbon without out-of-model mitigations reaches the cybersecurity CCL.',
      'Targeted benchmark gains are discussed, but the full CCL decision is carried forward from Argon.',
    ),
    9: setAside(
      'Frontier Safety, table 3.1',
      'ML R&D threshold results carried forward from Argon.',
    ),
    10: setAside(
      'Frontier Safety, table 3.1',
      'The report says no additional domain testing was performed for Harmful Manipulation.',
    ),
    11: S(
      42,
      'our refreshed evaluations remain consistent with both alignment dimensions',
      'Direct Carbon assessment distinct from the carried-forward stealth and situational-awareness result.',
    ),
    12: S(
      17,
      'focused our external engagements on targeted red-teaming of our misuse safeguards.',
    ),
    13: S(
      17,
      'we partnered with specialized external red-teaming organizations, including Gray Swan and Trajectory Labs',
    ),
    14: setAside(
      'External Safety Testing, PDF p. 17',
      'Government testing is described for a full frontier assessment; Carbon’s external engagements are instead described as targeted safeguard red-teaming.',
    ),
    15: setAside(
      'Executive Summary',
      'The residual-risk assessment alone does not describe a release decision.',
    ),
    16: S(
      42,
      'Each source of evidence has distinct limitations',
      'The report discusses Carbon’s greater recognition of dedicated safety evaluations and the difficulty of interpreting synthetic suites on their own.',
    ),
  },
  fw31,
);
group('google', card, {
  retrievalFailures: [
    'The PaliGemma raw Wayback replay returned HTTP 429; the standard replay supplied the historical wording. The Gemini 3 Pro direct PDF is a May 2026 revision, and its cells describe that expression.',
  ],
  openQuestions: [
    'Have Claude compare inheritance against direct testing, especially Gemini 3.5/3.6 Flash Q05, Hydrogen Q07–Q11 and Carbon Q07–Q11.',
  ],
});
