# Blind answers: 02-texts-qwen-deepseek-xai-cohere-phi-shared.md

Checker: GPT-6 (Codex; exact build identifier not exposed). Checked: 2026-11-27.

The objects below use the same item and question keys as answers.json. Quotes are bounded to 50 words; source URLs and locators accompany positive findings. Negative findings record the text read, search terms, and passages set aside.

## RT2-015

```json
{
  "sources": [
    "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
    "https://raw.githubusercontent.com/QwenLM/Qwen/ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c/LICENSE",
    "https://raw.githubusercontent.com/QwenLM/Qwen/9c6bd5cad7d4d5a0106d32742fe99632a02c7960/LICENSE",
    "https://raw.githubusercontent.com/QwenLM/Qwen/fc57dea277a5c5410d070a4beee8d3952dbe0f06/LICENSE",
    "https://raw.githubusercontent.com/QwenLM/Qwen/e8e15962d897714944773cca57fa2e460a3655e8/Tongyi%20Qianwen%20LICENSE%20AGREEMENT",
    "https://huggingface.co/Qwen/Qwen1.5-72B/raw/abd290a6bbbaba521b6054bc50f43b3208741efc/LICENSE",
    "https://huggingface.co/Qwen/Qwen2-72B/raw/f7f622835d21c535b34b16bc96fbb4a6921728e6/LICENSE"
  ],
  "read": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
        "locator": "4. Restrictions",
        "quote": "more than 100 million monthly active users"
      }
    ],
    "note": "Commercial use, product/service user count; must request licence and cannot exercise rights without express authorization. No named measurement month or historical snapshot is printed."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
        "locator": "5(b)",
        "quote": "You can not use the Materials or any output therefrom to improve any other large language model (excluding Tongyi Qianwen or derivative works thereof)."
      }
    ],
    "note": "Express prohibition with same-family/derivative exception."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 6,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 6,
        "national security": 0,
        "contract": 7,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Commercial authorization is general and not a government-user exception."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 7,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Rules of use (a) names China and the United States as possible sources of export controls, then requires applicable-law compliance. It does not exclude those places or name a sanctions/restricted-party list. China/Hangzhou governing law/forum is not an exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2023-08-03",
      "label": "Tongyi Qianwen Release Date",
      "quote": "Tongyi Qianwen Release Date: August 3, 2023",
      "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE"
    },
    "attested": {
      "date": "2023-08-03T04:57:53Z",
      "kind": "commit",
      "commit": "ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c",
      "source": "https://api.github.com/repos/QwenLM/Qwen/commits/ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c",
      "authorDate": "2023-08-03T04:57:53Z",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "The labelled release date identifies this text’s edition; immediate effectiveness upon acceptance is a different user-specific event. Earliest checked named-copy attestation is listed separately below.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "namedAttestations": [
      {
        "date": "2023-08-03T04:57:53Z",
        "kind": "commit",
        "commit": "ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c",
        "source": "https://api.github.com/repos/QwenLM/Qwen/commits/ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c",
        "authorDate": "2023-08-03T04:57:53Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2023-08-03T13:04:29Z",
        "kind": "commit",
        "commit": "9c6bd5cad7d4d5a0106d32742fe99632a02c7960",
        "source": "https://api.github.com/repos/QwenLM/Qwen/commits/9c6bd5cad7d4d5a0106d32742fe99632a02c7960",
        "authorDate": "2023-08-03T13:04:29Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2023-09-24T10:15:41.000Z",
        "kind": "commit",
        "commit": "cf1a074dd89dd5f7382fb1f6335acb4515c14fb2",
        "source": "https://huggingface.co/api/models/Qwen/Qwen-7B/commits/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2023-09-25T02:41:59Z",
        "kind": "commit",
        "commit": "fc57dea277a5c5410d070a4beee8d3952dbe0f06",
        "source": "https://api.github.com/repos/QwenLM/Qwen/commits/fc57dea277a5c5410d070a4beee8d3952dbe0f06",
        "authorDate": "2023-09-25T02:41:59Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2023-11-30T07:29:13Z",
        "kind": "commit",
        "commit": "e8e15962d897714944773cca57fa2e460a3655e8",
        "source": "https://api.github.com/repos/QwenLM/Qwen/commits/e8e15962d897714944773cca57fa2e460a3655e8",
        "authorDate": "2023-11-30T07:29:13Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2024-01-31T09:11:58.000Z",
        "kind": "commit",
        "commit": "abd290a6bbbaba521b6054bc50f43b3208741efc",
        "source": "https://huggingface.co/api/models/Qwen/Qwen1.5-72B/commits/abd290a6bbbaba521b6054bc50f43b3208741efc",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2024-05-31T02:23:10.000Z",
        "kind": "commit",
        "commit": "f7f622835d21c535b34b16bc96fbb4a6921728e6",
        "source": "https://huggingface.co/api/models/Qwen/Qwen2-72B/commits/f7f622835d21c535b34b16bc96fbb4a6921728e6",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      }
    ]
  },
  "copies": {
    "status": "partly",
    "sources": [
      "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
      "https://raw.githubusercontent.com/QwenLM/Qwen/ba2d85a13b28ed1ee0dde2d6c3e4d5a55dc5964c/LICENSE",
      "https://raw.githubusercontent.com/QwenLM/Qwen/9c6bd5cad7d4d5a0106d32742fe99632a02c7960/LICENSE",
      "https://raw.githubusercontent.com/QwenLM/Qwen/fc57dea277a5c5410d070a4beee8d3952dbe0f06/LICENSE",
      "https://raw.githubusercontent.com/QwenLM/Qwen/e8e15962d897714944773cca57fa2e460a3655e8/Tongyi%20Qianwen%20LICENSE%20AGREEMENT",
      "https://huggingface.co/Qwen/Qwen1.5-72B/raw/abd290a6bbbaba521b6054bc50f43b3208741efc/LICENSE",
      "https://huggingface.co/Qwen/Qwen2-72B/raw/f7f622835d21c535b34b16bc96fbb4a6921728e6/LICENSE"
    ],
    "reason": "q1-hf, qgh-fc57dea2, qgh-tq, q3-hf and q4-hf have the same normalized lines. Earlier GitHub copies differ: model scope in definition 1(e), Model/Materials in 7(a), and the indemnity wording (including an early armless typo and later defend obligation). Grouping is supportable for the tested threshold/training clauses, not as literal identity of all words or model scope."
  }
}
```

## RT2-016

```json
{
  "sources": [
    "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
    "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/347606f5a6be8834d71d1321440b180e14fb19b0/LICENSE"
  ],
  "read": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
        "locator": "4. Restrictions",
        "quote": "more than 100 million monthly active users"
      }
    ],
    "note": "Commercial use, product/service user count; must request licence and cannot exercise rights without express authorization. No named measurement month or historical snapshot is printed."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
        "locator": "5(b)",
        "paraphrase": "If Materials, outputs or results are used to create, train, fine-tune or improve an AI model distributed or made available, related product documentation must prominently display Built with Qwen or Improved using Qwen."
      }
    ],
    "note": "A training-related condition; the 2023 prohibition is not reproduced."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 2,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 2,
        "national security": 0,
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Commercial authorization is general and not a government-user exception."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 2,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Rules of use (a) names China and the United States as possible sources of export controls, then requires applicable-law compliance. It does not exclude those places or name a sanctions/restricted-party list. China/Hangzhou governing law/forum is not an exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2024-09-19",
      "label": "Qwen LICENSE AGREEMENT Release Date",
      "quote": "Qwen LICENSE AGREEMENT Release Date: September 19, 2024",
      "source": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE"
    },
    "attested": {
      "date": "2024-09-18T08:07:27.000Z",
      "kind": "commit",
      "commit": "347606f5a6be8834d71d1321440b180e14fb19b0",
      "source": "https://huggingface.co/api/models/Qwen/Qwen2.5-72B-Instruct/commits/347606f5a6be8834d71d1321440b180e14fb19b0",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "The labelled release date identifies this text’s edition; immediate effectiveness upon acceptance is a different user-specific event. Earliest checked named-copy attestation is listed separately below.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "namedAttestations": [
      {
        "date": "2024-09-18T08:07:27.000Z",
        "kind": "commit",
        "commit": "347606f5a6be8834d71d1321440b180e14fb19b0",
        "source": "https://huggingface.co/api/models/Qwen/Qwen2.5-72B-Instruct/commits/347606f5a6be8834d71d1321440b180e14fb19b0",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2024-09-18T09:03:27.000Z",
        "kind": "commit",
        "commit": "0df185c2cf66ca6fd745a154e25b8e15975358dd",
        "source": "https://huggingface.co/api/models/Qwen/Qwen2.5-72B-Instruct/commits/0df185c2cf66ca6fd745a154e25b8e15975358dd",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      }
    ]
  },
  "variants": {
    "sources": [
      "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
      "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/347606f5a6be8834d71d1321440b180e14fb19b0/LICENSE"
    ],
    "reason": "Pinned revisions share the printed September 19, 2024 date; commit dates remain separate attestations, including any commit that predates that printed date."
  }
}
```

## RT2-017

```json
{
  "sources": [
    "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
    "https://raw.githubusercontent.com/QwenLM/Qwen/e8e15962d897714944773cca57fa2e460a3655e8/Tongyi%20Qianwen%20RESEARCH%20LICENSE%20AGREEMENT"
  ],
  "read": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Section 2(b) requires a licence for commercial use at any scale; there is no size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
        "locator": "4(b)",
        "quote": "You can not use the Materials or any output therefrom to improve any other large language model (excluding Tongyi Qianwen or derivative works thereof)."
      }
    ],
    "note": "Express prohibition with same-family/derivative exception."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 2,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 2,
        "national security": 0,
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Section 9 contemplates separate licences generally, not a named government/defence user class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 2,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Rules of use (a) names China and the United States as possible sources of export controls, then requires applicable-law compliance. It does not exclude those places or name a sanctions/restricted-party list. China/Hangzhou governing law/forum is not an exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2023-11-30",
      "label": "Tongyi Qianwen Release Date",
      "quote": "Tongyi Qianwen Release Date: November 30, 2023",
      "source": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE"
    },
    "attested": {
      "date": "2023-11-30T07:00:26.000Z",
      "kind": "commit",
      "commit": "82c8589f34c8de7007e9fb502391dee168522492",
      "source": "https://huggingface.co/api/models/Qwen/Qwen-1_8B/commits/82c8589f34c8de7007e9fb502391dee168522492",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "The labelled release date identifies this text’s edition; immediate effectiveness upon acceptance is a different user-specific event. Earliest checked named-copy attestation is listed separately below.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "namedAttestations": [
      {
        "date": "2023-11-30T07:00:26.000Z",
        "kind": "commit",
        "commit": "82c8589f34c8de7007e9fb502391dee168522492",
        "source": "https://huggingface.co/api/models/Qwen/Qwen-1_8B/commits/82c8589f34c8de7007e9fb502391dee168522492",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2023-11-30T07:29:13Z",
        "kind": "commit",
        "commit": "e8e15962d897714944773cca57fa2e460a3655e8",
        "source": "https://api.github.com/repos/QwenLM/Qwen/commits/e8e15962d897714944773cca57fa2e460a3655e8",
        "authorDate": "2023-11-30T07:29:13Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      }
    ]
  }
}
```

## RT2-018

```json
{
  "sources": [
    "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE"
  ],
  "read": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Section 2(b) requires a licence for commercial use at any scale; there is no size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE",
        "locator": "4(b)",
        "paraphrase": "If Materials, outputs or results are used to create, train, fine-tune or improve an AI model distributed or made available, related product documentation must prominently display Built with Qwen or Improved using Qwen."
      }
    ],
    "note": "A training-related condition; the 2023 prohibition is not reproduced."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 1,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 1,
        "national security": 0,
        "contract": 1,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Section 9 contemplates separate licences generally, not a named government/defence user class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete pinned licence, all numbered sections including definitions, Rules of use and governing law; all named copies compared.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 1,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Rules of use (a) names China and the United States as possible sources of export controls, then requires applicable-law compliance. It does not exclude those places or name a sanctions/restricted-party list. China/Hangzhou governing law/forum is not an exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2024-09-19",
      "label": "Qwen RESEARCH LICENSE AGREEMENT Release Date",
      "quote": "Qwen RESEARCH LICENSE AGREEMENT Release Date: September 19, 2024",
      "source": "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE"
    },
    "attested": {
      "date": "2024-09-18T08:19:12.000Z",
      "kind": "commit",
      "commit": "45780f2787e9d59650ea83d99e1bc7f04a23a70f",
      "source": "https://huggingface.co/api/models/Qwen/Qwen2.5-3B-Instruct/commits/45780f2787e9d59650ea83d99e1bc7f04a23a70f",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "The labelled release date identifies this text’s edition; immediate effectiveness upon acceptance is a different user-specific event. Earliest checked named-copy attestation is listed separately below.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "namedAttestations": [
      {
        "date": "2024-09-18T08:19:12.000Z",
        "kind": "commit",
        "commit": "45780f2787e9d59650ea83d99e1bc7f04a23a70f",
        "source": "https://huggingface.co/api/models/Qwen/Qwen2.5-3B-Instruct/commits/45780f2787e9d59650ea83d99e1bc7f04a23a70f",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      }
    ]
  }
}
```

## RT2-019

```json
{
  "sources": [
    "https://huggingface.co/Qwen/Qwen3.8-Flash-Next/raw/34567a4712bc9766c4449e2e98e4468bfa24d915/LICENSE"
  ],
  "read": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 1,
        "monthly": 2,
        "active users": 1,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Condition 1: more than 100,000,000 monthly active users or US$20,000,000 monthly revenue triggers prominent model-name display, not further permission. Condition 2 requires a licence for specified business categories regardless of size, with internal-use exception."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "train",
        "improve",
        "develop",
        "distill",
        "derivative",
        "output",
        "训练",
        "蒸馏",
        "输出"
      ],
      "matches": {
        "train": 1,
        "improve": 0,
        "develop": 0,
        "distill": 0,
        "derivative": 3,
        "output": 2,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "The grant permits fine-tuning and derivatives of the Software; Model as a Service definition mentions inference/fine-tuning control. Neither expressly addresses using the model or outputs to train another model."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 1,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Business-category and internal-use exceptions are not government/defence exceptions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 0,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "General applicable-law compliance in disclaimer names no excluded place or sanctions list."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2026-08-26T08:17:26.000Z",
      "kind": "commit",
      "commit": "34567a4712bc9766c4449e2e98e4468bfa24d915",
      "source": "https://huggingface.co/api/models/Qwen/Qwen3.8-Flash-Next/commits/34567a4712bc9766c4449e2e98e4468bfa24d915",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright (c) 2026 Qwen is a copyright year, not an edition date. The version number 1.0 is not a calendar date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-020

```json
{
  "sources": [
    "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/207bd685a7e3696cfaff12ded7c6a7ea0f88c996/LICENSE",
    "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/1f1e3183c519099f24a29b1e90f6d04d887b3a67/LICENSE"
  ],
  "read": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen3.8-2.4T-A95B/raw/207bd685a7e3696cfaff12ded7c6a7ea0f88c996/LICENSE",
        "locator": "Condition 2",
        "paraphrase": "A licensee or affiliate conducting Model as a Service or AI Work Assistant business must obtain a separate licence before commercial use when aggregate licensee-and-affiliate revenue exceeds US$50,000,000 (or equivalent) during any consecutive twelve months."
      }
    ],
    "note": "Internal use is excepted if model, outputs and capabilities are not made available to third parties. Condition 1’s 100-million-user/US$20-million-monthly-revenue test instead concerns name display."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "train",
        "improve",
        "develop",
        "distill",
        "derivative",
        "output",
        "训练",
        "蒸馏",
        "输出"
      ],
      "matches": {
        "train": 2,
        "improve": 0,
        "develop": 0,
        "distill": 0,
        "derivative": 6,
        "output": 4,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "The grant permits fine-tuning and derivatives of the Software; Model as a Service definition mentions inference/fine-tuning control. Neither expressly addresses using the model or outputs to train another model."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Business-category and internal-use exceptions are not government/defence exceptions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete heading, copyright, grant, conditions 1–2, business definitions and disclaimer.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 0,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "General applicable-law compliance in disclaimer names no excluded place or sanctions list."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2026-08-12T10:24:04.000Z",
      "kind": "commit",
      "commit": "207bd685a7e3696cfaff12ded7c6a7ea0f88c996",
      "source": "https://huggingface.co/api/models/Qwen/Qwen3.8-2.4T-A95B/commits/207bd685a7e3696cfaff12ded7c6a7ea0f88c996",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright (c) 2026 Qwen is a copyright year, not an edition date. The version number 1.0 is not a calendar date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-021

```json
{
  "sources": [
    "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
    "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/4c2fdb8f55e049553b9f4f1a3241f86d739c8cf8/LICENSE-MODEL"
  ],
  "read": "Complete DeepSeek License: preamble, Sections I–IV (clauses 1–14), and Attachment A in full.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete DeepSeek License: preamble, Sections I–IV (clauses 1–14), and Attachment A in full.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Distribution clauses, optional paid warranty and patent grant include no user/revenue threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
        "locator": "1, Derivatives of the Model; 4(a), 5",
        "paraphrase": "The definition expressly covers another model created/initialized by transfer of weights, parameters, activations or outputs, including distillation and synthetic-data training. Such derivatives must retain enforceable use restrictions under clauses 4–5."
      }
    ],
    "note": "Training another model can bring it within the definition, rather than imposing a categorical ban."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete DeepSeek License: preamble, Sections I–IV (clauses 1–14), and Attachment A in full.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": [
        "Attachment A forbids military use but names no weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
        "locator": "Attachment A, second bullet",
        "quote": "For military use in any way;"
      }
    ],
    "note": "Prohibited for Model and Derivatives."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete DeepSeek License: preamble, Sections I–IV (clauses 1–14), and Attachment A in full.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": [
        "Attachment A addresses personal identifiable information, discrimination and fully automated legal-rights decisions generally, without naming surveillance, tracking, biometric identification, policing or criminal justice."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete DeepSeek License: preamble, Sections I–IV (clauses 1–14), and Attachment A in full.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 6,
        "defen": 2,
        "national security": 0,
        "contract": 4,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Clauses 10–12 contemplate written arrangements/warranties, without a named government/defence class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete DeepSeek License: preamble, Sections I–IV (clauses 1–14), and Attachment A in full.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 0,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 2,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "National/international law compliance and PRC governing law/domicile forum are not jurisdiction exclusions or named sanctions-list conditions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": "Attachment A (same licence)",
    "incorporated": false,
    "basis": "Clause 5 makes the licence’s own Attachment A binding; this is not incorporation of a separate web policy."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2023-10-23",
      "label": "Version 1.0",
      "quote": "Version 1.0, 23 October 2023",
      "source": "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL"
    },
    "attested": {
      "date": "2023-11-29T12:46:39Z",
      "kind": "commit",
      "commit": "f8b3d77beb4449d77932eccc6abe08826ad3c608",
      "source": "https://api.github.com/repos/deepseek-ai/DeepSeek-LLM/commits/f8b3d77beb4449d77932eccc6abe08826ad3c608",
      "authorDate": "2023-11-29T11:06:47Z",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Version/date header identifies the edition. Copyright (c) 2023 separately is not the edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  },
  "copies": {
    "status": "agree",
    "sources": [
      "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
      "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/4c2fdb8f55e049553b9f4f1a3241f86d739c8cf8/LICENSE-MODEL"
    ],
    "reason": "All normalized nonblank lines match, including dated header, definition and Attachment A; separate file attestations preserved.",
    "attestations": [
      {
        "date": "2023-11-29T12:46:39Z",
        "kind": "commit",
        "commit": "f8b3d77beb4449d77932eccc6abe08826ad3c608",
        "source": "https://api.github.com/repos/deepseek-ai/DeepSeek-LLM/commits/f8b3d77beb4449d77932eccc6abe08826ad3c608",
        "authorDate": "2023-11-29T11:06:47Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2024-12-26T11:01:57Z",
        "kind": "commit",
        "commit": "4c2fdb8f55e049553b9f4f1a3241f86d739c8cf8",
        "source": "https://api.github.com/repos/deepseek-ai/DeepSeek-V3/commits/4c2fdb8f55e049553b9f4f1a3241f86d739c8cf8",
        "authorDate": "2024-12-26T11:01:57Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      }
    ]
  }
}
```

## RT2-022

```json
{
  "sources": [
    "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE",
    "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy"
  ],
  "read": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE",
        "locator": "2(a), Permitted Uses; 7",
        "paraphrase": "Commercial use is licensed only if licensee and affiliates generate less than US$1,000,000 annual revenue. Commercial use above that threshold requires a separate licence; Section 7 terminates for exceeding the permitted commercial threshold."
      }
    ],
    "note": "The text says less than and above, leaving the exact equality boundary unresolved; no fiscal/calendar year is specified."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE",
        "locator": "2(b), first bullet; 4, Ownership & Outputs",
        "paraphrase": "Section 2(b) forbids Materials, derivatives or outputs/generated data being used to train, create or improve foundational, large language or general-purpose AI models, except permitted modification/fine-tuning of Grok 2."
      }
    ],
    "note": "Stated but internally qualified: Section 4 says the Agreement imposes no restrictions/obligations concerning use, modification or sharing of outputs. Both passages must be retained; no legal resolution of their tension is inferred."
  },
  "Q11": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
        "locator": "Do not harm people or property",
        "quote": "Develop bioweapons, chemical weapons, or weapons of mass destruction"
      }
    ],
    "note": "Incorporated January 2025 AUP; this prohibition is distinct from its general harm rule."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": [
        "AUP lists espionage/spying among illegal activities but does not expressly name military, warfare, defence or national-security use."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "partly",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
        "locator": "Comply with the law, illegal-activity examples",
        "quote": "Espionage, spying, stalking, hacking, doxing, or phishing"
      }
    ],
    "note": "Spying/stalking are forms of watching/tracking, but the passage does not expressly name surveillance, biometric identification or policing decisions. Recorded as partly under the criterion’s narrower named-use formulation."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 1,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Official Red Team/official blessing exception concerns circumventing safeguards, not a named government, defence, intelligence or national-security class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 1,
        "sanction": 1,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Licence 9 requires export-control/trade/sanctions-law compliance generally; names no excluded place or restricted-party list. Texas law/forum is not exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": "xai-aup-2025-01",
    "incorporated": true,
    "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
    "basis": "Section 5 requires compliance with named xAI AUP (sections 2(a) in later texts link it too). Read as incorporation through a mandatory compliance condition even without the phrase incorporated by reference. Historical policy prints Effective: January 2, 2025; named 2026-04 capture supplies a later attestation, not a new edition date."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2025-08-23",
      "label": "Last Updated",
      "quote": "Last Updated:  August 23, 2025",
      "source": "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE"
    },
    "attested": {
      "date": "2025-08-23T18:08:15.000Z",
      "kind": "commit",
      "commit": "15248a41a1d989c8b43ff6fddef6c2abcef261e7",
      "source": "https://huggingface.co/api/models/xai-org/grok-2/commits/15248a41a1d989c8b43ff6fddef6c2abcef261e7",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Last Updated is an edition date; notice copyright year is separate.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-023

```json
{
  "sources": [
    "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
    "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy"
  ],
  "read": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 1,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Section 2(a) replaces revenue condition with AUP compliance. Section 7 still says commercial threshold but supplies no measure or number."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
        "locator": "2(b), first bullet; 4, Ownership & Outputs",
        "paraphrase": "Section 2(b) forbids Materials, derivatives or outputs/generated data being used to train, create or improve foundational, large language or general-purpose AI models, except permitted modification/fine-tuning of Grok 2."
      }
    ],
    "note": "Stated but internally qualified: Section 4 says the Agreement imposes no restrictions/obligations concerning use, modification or sharing of outputs. Both passages must be retained; no legal resolution of their tension is inferred."
  },
  "Q11": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
        "locator": "Do not harm people or property",
        "quote": "Develop bioweapons, chemical weapons, or weapons of mass destruction"
      }
    ],
    "note": "Incorporated January 2025 AUP; this prohibition is distinct from its general harm rule."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": [
        "AUP lists espionage/spying among illegal activities but does not expressly name military, warfare, defence or national-security use."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "partly",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
        "locator": "Comply with the law, illegal-activity examples",
        "quote": "Espionage, spying, stalking, hacking, doxing, or phishing"
      }
    ],
    "note": "Spying/stalking are forms of watching/tracking, but the passage does not expressly name surveillance, biometric identification or policing decisions. Recorded as partly under the criterion’s narrower named-use formulation."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 1,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Official Red Team/official blessing exception concerns circumventing safeguards, not a named government, defence, intelligence or national-security class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 1,
        "sanction": 1,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Licence 9 requires export-control/trade/sanctions-law compliance generally; names no excluded place or restricted-party list. Texas law/forum is not exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": "xai-aup-2025-01",
    "incorporated": true,
    "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
    "basis": "Section 5 requires compliance with named xAI AUP (sections 2(a) in later texts link it too). Read as incorporation through a mandatory compliance condition even without the phrase incorporated by reference. Historical policy prints Effective: January 2, 2025; named 2026-04 capture supplies a later attestation, not a new edition date."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2025-08-23",
      "label": "Last Updated",
      "quote": "Last Updated:  August 23, 2025",
      "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE"
    },
    "attested": {
      "date": "2025-08-24T00:59:56.000Z",
      "kind": "commit",
      "commit": "d60cbe267db8bb43be676bc80e200c64268ea8ec",
      "source": "https://huggingface.co/api/models/xai-org/grok-2/commits/d60cbe267db8bb43be676bc80e200c64268ea8ec",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "This revision still prints August 23, 2025 despite a later commit/wording change. Do not convert the commit date into a printed edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-024

```json
{
  "sources": [
    "https://huggingface.co/xai-org/grok-2/raw/daf4395a80ad177386cfe39641b64fc12b1d70ed/LICENSE",
    "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy"
  ],
  "read": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Section 2(a) requires AUP compliance; Section 7 now refers to permitted uses. No numerical size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/xai-org/grok-2/raw/daf4395a80ad177386cfe39641b64fc12b1d70ed/LICENSE",
        "locator": "2(b), first bullet; 4, Ownership & Outputs",
        "paraphrase": "Section 2(b) forbids Materials, derivatives or outputs/generated data being used to train, create or improve foundational, large language or general-purpose AI models, except permitted modification/fine-tuning of xAI Materials."
      }
    ],
    "note": "Stated but internally qualified: Section 4 says the Agreement imposes no restrictions/obligations concerning use, modification or sharing of outputs. Both passages must be retained; no legal resolution of their tension is inferred."
  },
  "Q11": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
        "locator": "Do not harm people or property",
        "quote": "Develop bioweapons, chemical weapons, or weapons of mass destruction"
      }
    ],
    "note": "Incorporated January 2025 AUP; this prohibition is distinct from its general harm rule."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": [
        "AUP lists espionage/spying among illegal activities but does not expressly name military, warfare, defence or national-security use."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "partly",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
        "locator": "Comply with the law, illegal-activity examples",
        "quote": "Espionage, spying, stalking, hacking, doxing, or phishing"
      }
    ],
    "note": "Spying/stalking are forms of watching/tracking, but the passage does not expressly name surveillance, biometric identification or policing decisions. Recorded as partly under the criterion’s narrower named-use formulation."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 1,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Official Red Team/official blessing exception concerns circumventing safeguards, not a named government, defence, intelligence or national-security class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9; complete January 2, 2025 AUP from Effective through closing reporting paragraph.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 1,
        "sanction": 1,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Licence 9 requires export-control/trade/sanctions-law compliance generally; names no excluded place or restricted-party list. Texas law/forum is not exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": "xai-aup-2025-01",
    "incorporated": true,
    "source": "https://web.archive.org/web/20250124093424/https://x.ai/legal/acceptable-use-policy",
    "basis": "Section 5 requires compliance with named xAI AUP (sections 2(a) in later texts link it too). Read as incorporation through a mandatory compliance condition even without the phrase incorporated by reference. Historical policy prints Effective: January 2, 2025; named 2026-04 capture supplies a later attestation, not a new edition date."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2025-11-04",
      "label": "Last Updated",
      "quote": "Last Updated:  November 4, 2025",
      "source": "https://huggingface.co/xai-org/grok-2/raw/daf4395a80ad177386cfe39641b64fc12b1d70ed/LICENSE"
    },
    "attested": {
      "date": "2025-11-05T00:36:25.000Z",
      "kind": "commit",
      "commit": "daf4395a80ad177386cfe39641b64fc12b1d70ed",
      "source": "https://huggingface.co/api/models/xai-org/grok-2/commits/daf4395a80ad177386cfe39641b64fc12b1d70ed",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Last Updated is an edition date; notice copyright year is separate.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-025

```json
{
  "sources": [
    "https://web.archive.org/web/20240324053322/https://cohere.com/c4ai-cc-by-nc-license",
    "https://web.archive.org/web/20240324062346/https://docs.cohere.com/docs/c4ai-acceptable-use-policy"
  ],
  "read": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "NonCommercial definition and Section 2 grant limit purpose, not business size or user count."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "train",
        "improve",
        "develop",
        "distill",
        "derivative",
        "output",
        "训练",
        "蒸馏",
        "输出"
      ],
      "matches": {
        "train": 0,
        "improve": 0,
        "develop": 2,
        "distill": 0,
        "derivative": 2,
        "output": 3,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "Adapted Material and database-rights provisions are generic; March AUP has no synthetic-data/other-model training clause. Named April AUP adds a commercial synthetic-data clause, which belongs to that later policy reading, not this March witness."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": [
        "March AUP violence/harm clause names no weapon class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": [
        "March AUP violence/harm clause names no military/warfare/defence use."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 1,
        "polic": 7,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": [
        "March AUP Sensitive information limits personal-information handling without lawful authority/consents, without naming surveillance, tracking, biometric identification or law-enforcement decisions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 1,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Section 6(c) allows separate terms generally; Section 8(d) preserves privileges/immunities. Neither identifies an exception or contract route for named government/defence users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "CC-BY-NC text from By exercising the Licensed Rights through Sections 1–8 and end of Acceptable Use Addendum; incorporated March C4AI AUP in full. Website navigation/footer excluded.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 0,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "March AUP general local/international law compliance names no excluded jurisdiction or sanctions list."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": "cohere-c4ai-aup-2024-03",
    "incorporated": true,
    "source": "https://web.archive.org/web/20240324062346/https://docs.cohere.com/docs/c4ai-acceptable-use-policy",
    "basis": "Acceptable Use Addendum expressly incorporates C4AI AUP. March capture chosen for March licence witness. April AUP adds commercial synthetic-data restriction; it must not be silently backdated into March. General Cohere Usage Guidelines are a different policy."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2024-03-24",
      "kind": "capture",
      "timestamp": "20240324053322",
      "source": "https://web.archive.org/web/20240324053322/https://cohere.com/c4ai-cc-by-nc-license",
      "qualification": "Earliest successfully read named capture for this wording; not a claim about all possible earlier captures."
    },
    "basis": "No edition date printed in bounded licence. December 20, 1996 and March 11, 1996 date cited instruments, not this edition. Website copyright and relative Updated counts are not edition dates.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-026

```json
{
  "sources": [
    "https://huggingface.co/microsoft/phi-2/raw/b800bab52164b4bc153f686a4b674e041e617a9b/LICENSE"
  ],
  "read": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 1,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Non-commercial/non-revenue research purpose limits are not size thresholds. US$5 damages cap is a liability limit, not a licence threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "train",
        "improve",
        "develop",
        "distill",
        "derivative",
        "output",
        "训练",
        "蒸馏",
        "输出"
      ],
      "matches": {
        "train": 0,
        "improve": 0,
        "develop": 0,
        "distill": 0,
        "derivative": 1,
        "output": 0,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "Section 1 covers use of models, source/object code and data; section 4 grants Microsoft rights in returned modifications. Neither expressly addresses training another model."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 0,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": [
        "Section 3 defines Personal Data as data enabling identification and limits it to authorized/consented purposes. It does not name an identification/surveillance system or policing use. General data handling is not enough for the criterion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 3,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Section 12 regional consumer-law variations do not identify government/defence users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Microsoft Research License Terms, sections 1–14 including all regional variations.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 4,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "Section 7 names export laws and restrictions on destinations/end users/end use generally, with an explanatory link; names no specific excluded destination or sanctions list in this text. United States/Canada/Australia/Germany/Austria references select dispute or consumer rules, not excluded eligibility."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2023-12-13T21:27:37.000Z",
      "kind": "commit",
      "commit": "b800bab52164b4bc153f686a4b674e041e617a9b",
      "source": "https://huggingface.co/api/models/microsoft/phi-2/commits/b800bab52164b4bc153f686a4b674e041e617a9b",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "No labelled edition/release/effective date in the licence.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-027

```json
{
  "sources": [
    "https://www.apache.org/licenses/LICENSE-2.0.txt",
    "https://web.archive.org/web/20260101050120/https://www.apache.org/licenses/LICENSE-2.0.txt"
  ],
  "read": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 0,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Section 1 control definition includes 50% ownership; this defines Legal Entity, not a further-licence threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "train",
        "improve",
        "develop",
        "distill",
        "derivative",
        "output",
        "训练",
        "蒸馏",
        "输出"
      ],
      "matches": {
        "train": 0,
        "improve": 0,
        "develop": 0,
        "distill": 0,
        "derivative": 36,
        "output": 0,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "General modification/derivative-work rights do not expressly address training another model or define output-trained models as derivatives."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 2,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 2,
        "monitor": 0,
        "biometric": 0,
        "identification": 2,
        "polic": 0,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 0,
        "intelligence": 0,
        "defen": 2,
        "national security": 0,
        "contract": 4,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "Section 5 preserves separate Contribution agreements and Section 9 additional liability generally, without a named government/defence class."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache License heading through sections 1–9, before END OF TERMS AND CONDITIONS; application appendix excluded.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 0,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2004-01",
      "label": "Version 2.0",
      "quote": "Version 2.0, January 2004",
      "source": "https://www.apache.org/licenses/LICENSE-2.0.txt"
    },
    "attested": {
      "date": "2026-01-01",
      "kind": "capture",
      "timestamp": "20260101050120",
      "source": "https://web.archive.org/web/20260101050120/https://www.apache.org/licenses/LICENSE-2.0.txt",
      "qualification": "Earliest successfully read named capture for this wording; not a claim about all possible earlier captures."
    },
    "basis": "Printed month precision retained; named 2026 capture is an attestation, not the edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-028

```json
{
  "sources": [
    "https://opensource.org/license/mit",
    "https://web.archive.org/web/20260101044841/https://opensource.org/license/mit"
  ],
  "read": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "threshold",
        "million",
        "revenue",
        "monthly",
        "active users",
        "规模",
        "收入",
        "用户"
      ],
      "matches": {
        "threshold": 0,
        "million": 0,
        "revenue": 0,
        "monthly": 2,
        "active users": 0,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Notice condition imposes no business-size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "train",
        "improve",
        "develop",
        "distill",
        "derivative",
        "output",
        "训练",
        "蒸馏",
        "输出"
      ],
      "matches": {
        "train": 0,
        "improve": 0,
        "develop": 2,
        "distill": 0,
        "derivative": 0,
        "output": 0,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "General modification/derivative-work rights do not expressly address training another model or define output-trained models as derivatives."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "weapon",
        "gun",
        "arms",
        "nuclear",
        "chemical",
        "biological",
        "武器",
        "核",
        "生物",
        "化学"
      ],
      "matches": {
        "weapon": 0,
        "gun": 0,
        "arms": 0,
        "nuclear": 0,
        "chemical": 0,
        "biological": 0,
        "武器": 0,
        "核": 0,
        "生物": 0,
        "化学": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "military",
        "warfare",
        "defen",
        "national security",
        "armed conflict",
        "军事",
        "战争",
        "国防",
        "国家安全"
      ],
      "matches": {
        "military": 0,
        "warfare": 0,
        "defen": 0,
        "national security": 0,
        "armed conflict": 0,
        "军事": 0,
        "战争": 0,
        "国防": 0,
        "国家安全": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "surveil",
        "track",
        "monitor",
        "biometric",
        "identification",
        "polic",
        "criminal justice",
        "监控",
        "监视",
        "生物识别",
        "执法"
      ],
      "matches": {
        "surveil": 0,
        "track": 2,
        "monitor": 0,
        "biometric": 0,
        "identification": 0,
        "polic": 22,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "government",
        "intelligence",
        "defen",
        "national security",
        "contract",
        "政府",
        "情报",
        "国防",
        "合同"
      ],
      "matches": {
        "government": 2,
        "intelligence": 0,
        "defen": 0,
        "national security": 0,
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template from Copyright <YEAR> through OTHER DEALINGS IN THE SOFTWARE.; website metadata/footer excluded.",
      "terms": [
        "export",
        "sanction",
        "embargo",
        "European Union",
        "domicil",
        "restricted parties",
        "出口",
        "制裁",
        "欧盟"
      ],
      "matches": {
        "export": 0,
        "sanction": 0,
        "embargo": 0,
        "European Union": 0,
        "domicil": 0,
        "restricted parties": 0,
        "出口": 0,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "No separate usage policy incorporated in the text read."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2026-01-01",
      "kind": "capture",
      "timestamp": "20260101044841",
      "source": "https://web.archive.org/web/20260101044841/https://opensource.org/license/mit",
      "qualification": "Earliest successfully read named capture for this wording; not a claim about all possible earlier captures."
    },
    "basis": "Template has <YEAR> placeholder, not an actual edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```
