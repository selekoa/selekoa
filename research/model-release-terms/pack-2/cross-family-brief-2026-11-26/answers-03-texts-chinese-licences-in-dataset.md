# Blind answers: 03-texts-chinese-licences-in-dataset.md

Checker: GPT-6 (Codex; exact build identifier not exposed). Checked: 2026-11-27.

The objects below use the same item and question keys as answers.json. Quotes are bounded to 50 words; source URLs and locators accompany positive findings. Negative findings record the text read, search terms, and passages set aside.

## RT2-029

```json
{
  "sources": [
    "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "4. Additional Commercial Terms",
        "paraphrase": "If all licensee products/services exceed 100 million monthly active users in the calendar month preceding the named model version release date, further Tencent licence is required; rights cannot be exercised unless Tencent expressly grants them."
      }
    ],
    "note": "Measured on release date, not a rolling later-user-count assertion."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "5(b); definition 1(g)",
        "paraphrase": "Works, outputs or results may not improve another large language model other than Tencent Hunyuan or its Model Derivatives. Definition also brings output-pattern transfer, distillation and synthetic-output training within Model Derivatives."
      }
    ],
    "note": "Preserve difference between large language model and any other AI model; exception does not authorize every unrelated model."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Exhibit A 19 names military purposes; 3, 16 and other harm/terrorism provisions do not name weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "Exhibit A 19",
        "quote": "For military purposes;"
      }
    ],
    "note": "Attached policy forbids this use."
  },
  "Q13": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "Exhibit A 14",
        "paraphrase": "Policy forbids high-stakes automated decisions affecting safety, rights or wellbeing and expressly includes law enforcement among the named domains."
      }
    ],
    "note": "This is an automated-decision restriction, not an assertion that all policing or surveillance uses are banned."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "No government or defence exception found in grant, additional commercial route, Rules of Use or Exhibit A."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "Preamble; 1(l), 2, 3, 5(c); Exhibit A 1",
        "paraphrase": "Territory excludes the European Union. Grant/distribution are limited to Territory and 5(c) forbids use, reproduction, modification, distribution or display of Works, outputs/results outside it."
      }
    ],
    "note": "A territorial restriction; do not turn it into a distinct domicile rule."
  },
  "policy": {
    "edition": "Exhibit A, Last modified: November 5, 2024",
    "incorporated": true,
    "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
    "basis": "Definition 1(a) identifies the attached Exhibit A; grant 2 and Rules 5(a) make it binding and expressly incorporated. Printed attachment is read directly, not a substituted web edition."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2024-11-05",
      "label": "Tencent-Hunyuan-Large Release Date",
      "quote": "Tencent-Hunyuan-Large Release Date: November 5, 2024",
      "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt"
    },
    "attested": {
      "date": "2025-01-19T05:30:33.000Z",
      "kind": "commit",
      "commit": "023bb217c7f4fdfabd7308a344994b0e9ac7359c",
      "source": "https://huggingface.co/api/models/tencent/Tencent-Hunyuan-Large/commits/023bb217c7f4fdfabd7308a344994b0e9ac7359c",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Printed release date identifies the edition. Exhibit A has its own Last modified date, independently recorded; attribution copyright year is not the edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "policyPrinted": {
      "date": "2024-11-05",
      "label": "Last modified",
      "locator": "Exhibit A, heading"
    }
  }
}
```

## RT2-030

```json
{
  "sources": [
    "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "4. Additional Commercial Terms",
        "paraphrase": "If all licensee products/services exceed 100 million monthly active users in the calendar month preceding the named model version release date, further Tencent licence is required; rights cannot be exercised unless Tencent expressly grants them."
      }
    ],
    "note": "Measured on release date, not a rolling later-user-count assertion."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "5(b); definition 1(g)",
        "paraphrase": "Works, outputs or results may not improve another AI model other than Tencent Hunyuan or its Model Derivatives. Definition also brings output-pattern transfer, distillation and synthetic-output training within Model Derivatives."
      }
    ],
    "note": "Preserve difference between large language model and any other AI model; exception does not authorize every unrelated model."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Exhibit A 19 names military purposes; 3, 16 and other harm/terrorism provisions do not name weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "Exhibit A 19",
        "quote": "For military purposes;"
      }
    ],
    "note": "Attached policy forbids this use."
  },
  "Q13": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "Exhibit A 14",
        "paraphrase": "Policy forbids high-stakes automated decisions affecting safety, rights or wellbeing and expressly includes law enforcement among the named domains."
      }
    ],
    "note": "This is an automated-decision restriction, not an assertion that all policing or surveillance uses are banned."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "No government or defence exception found in grant, additional commercial route, Rules of Use or Exhibit A."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "Preamble; 1(l), 2, 3, 5(c); Exhibit A 1",
        "paraphrase": "Territory excludes the European Union, United Kingdom and South Korea. Grant/distribution are limited to Territory and 5(c) forbids use, reproduction, modification, distribution or display of Works, outputs/results outside it."
      }
    ],
    "note": "A territorial restriction; do not turn it into a distinct domicile rule."
  },
  "policy": {
    "edition": "Exhibit A, Last modified: November 5, 2024",
    "incorporated": true,
    "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
    "basis": "Definition 1(a) identifies the attached Exhibit A; grant 2 and Rules 5(a) make it binding and expressly incorporated. Printed attachment is read directly, not a substituted web edition."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2024-12-03",
      "label": "Tencent HunyuanVideo Release Date",
      "quote": "Tencent HunyuanVideo Release Date: December 3, 2024",
      "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE"
    },
    "attested": {
      "date": "2025-03-06T15:39:29.000Z",
      "kind": "commit",
      "commit": "6204ad6aea1a77ff5aba337c88278bb9500eb37d",
      "source": "https://huggingface.co/api/models/tencent/HunyuanVideo/commits/6204ad6aea1a77ff5aba337c88278bb9500eb37d",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Printed release date identifies the edition. Exhibit A has its own Last modified date, independently recorded; attribution copyright year is not the edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "policyPrinted": {
      "date": "2024-11-05",
      "label": "Last modified",
      "locator": "Exhibit A, heading"
    }
  }
}
```

## RT2-031

```json
{
  "sources": [
    "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
        "locator": "4. Additional Commercial Terms",
        "paraphrase": "If all licensee products/services exceed 100 million monthly active users in the calendar month preceding the named model version release date, further Tencent licence is required; rights cannot be exercised unless Tencent expressly grants them."
      }
    ],
    "note": "Measured on release date, not a rolling later-user-count assertion."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
        "locator": "5(b); definition 1(g)",
        "paraphrase": "Works, outputs or results may not improve another AI model other than Tencent Hunyuan or its Model Derivatives. Definition also brings output-pattern transfer, distillation and synthetic-output training within Model Derivatives."
      }
    ],
    "note": "Preserve difference between large language model and any other AI model; exception does not authorize every unrelated model."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Exhibit A 19 names military purposes; 3, 16 and other harm/terrorism provisions do not name weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
        "locator": "Exhibit A 19",
        "quote": "For military purposes;"
      }
    ],
    "note": "Attached policy forbids this use."
  },
  "Q13": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
        "locator": "Exhibit A 14",
        "paraphrase": "Policy forbids high-stakes automated decisions affecting safety, rights or wellbeing and expressly includes law enforcement among the named domains."
      }
    ],
    "note": "This is an automated-decision restriction, not an assertion that all policing or surveillance uses are banned."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "No government or defence exception found in grant, additional commercial route, Rules of Use or Exhibit A."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
        "locator": "Preamble; 1(l), 2, 3, 5(c); Exhibit A 1",
        "paraphrase": "Territory excludes the European Union, United Kingdom and South Korea. Grant/distribution are limited to Territory and 5(c) forbids use, reproduction, modification, distribution or display of Works, outputs/results outside it."
      }
    ],
    "note": "A territorial restriction; do not turn it into a distinct domicile rule."
  },
  "policy": {
    "edition": "Exhibit A, Last modified: November 5, 2024",
    "incorporated": true,
    "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
    "basis": "Definition 1(a) identifies the attached Exhibit A; grant 2 and Rules 5(a) make it binding and expressly incorporated. Printed attachment is read directly, not a substituted web edition."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2025-06-27",
      "label": "Tencent Hunyuan A13B Release Date",
      "quote": "Tencent Hunyuan A13B Release Date: June 27, 2025",
      "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE"
    },
    "attested": {
      "date": "2025-08-21T08:36:52.000Z",
      "kind": "commit",
      "commit": "290ddb9a56ed23c2c83a1c8081533e58925df952",
      "source": "https://huggingface.co/api/models/tencent/Hunyuan-A13B-Instruct/commits/290ddb9a56ed23c2c83a1c8081533e58925df952",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Printed release date identifies the edition. Exhibit A has its own Last modified date, independently recorded; attribution copyright year is not the edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "policyPrinted": {
      "date": "2024-11-05",
      "label": "Last modified",
      "locator": "Exhibit A, heading"
    }
  }
}
```

## RT2-032

```json
{
  "sources": [
    "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
        "locator": "4. Additional Commercial Terms",
        "paraphrase": "If all licensee products/services exceed 100 million monthly active users in the calendar month preceding the named model version release date, further Tencent licence is required; rights cannot be exercised unless Tencent expressly grants them."
      }
    ],
    "note": "Measured on release date, not a rolling later-user-count assertion."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
        "locator": "5(b); definition 1(g)",
        "paraphrase": "Works, outputs or results may not improve another AI model other than Tencent Hy or its Model Derivatives. Definition also brings output-pattern transfer, distillation and synthetic-output training within Model Derivatives."
      }
    ],
    "note": "Preserve difference between large language model and any other AI model; exception does not authorize every unrelated model."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Exhibit A 19 names military purposes; 3, 16 and other harm/terrorism provisions do not name weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
        "locator": "Exhibit A 19",
        "quote": "For military purposes;"
      }
    ],
    "note": "Attached policy forbids this use."
  },
  "Q13": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
        "locator": "Exhibit A 14",
        "paraphrase": "Policy forbids high-stakes automated decisions affecting safety, rights or wellbeing and expressly includes law enforcement among the named domains."
      }
    ],
    "note": "This is an automated-decision restriction, not an assertion that all policing or surveillance uses are banned."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "No government or defence exception found in grant, additional commercial route, Rules of Use or Exhibit A."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
        "locator": "Preamble; 1(l), 2, 3, 5(c); Exhibit A 1",
        "paraphrase": "Territory excludes the European Union, United Kingdom and South Korea. Grant/distribution are limited to Territory and 5(c) forbids use, reproduction, modification, distribution or display of Works, outputs/results outside it."
      }
    ],
    "note": "A territorial restriction; do not turn it into a distinct domicile rule."
  },
  "policy": {
    "edition": "Exhibit A, Last modified: December 30, 2025",
    "incorporated": true,
    "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
    "basis": "Definition 1(a) identifies the attached Exhibit A; grant 2 and Rules 5(a) make it binding and expressly incorporated. Printed attachment is read directly, not a substituted web edition."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2026-04-23",
      "label": "Tencent Hy3 preview Release Date",
      "quote": "Tencent Hy3 preview Release Date: April 23, 2026",
      "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE"
    },
    "attested": {
      "date": "2026-04-23T14:59:42.000Z",
      "kind": "commit",
      "commit": "549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a",
      "source": "https://huggingface.co/api/models/tencent/Hy3-preview/commits/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Printed release date identifies the edition. Exhibit A has its own Last modified date, independently recorded; attribution copyright year is not the edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date.",
    "policyPrinted": {
      "date": "2025-12-30",
      "label": "Last modified",
      "locator": "Exhibit A, heading"
    }
  }
}
```

## RT2-033

```json
{
  "sources": [
    "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "收入": 1,
        "用户": 0
      },
      "setAside": [
        "Commercial registration/authorization is required without a size measure. Registration renewal every two years is a validity condition, not a size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
        "locator": "1, 模型衍生品 / Derivatives definition; 2 licence restrictions",
        "paraphrase": "Definition includes models created or initialized by transferring weights, parameters, activations or output patterns to perform similarly, including intermediate-representation extraction or synthetic-data training. Such models are governed as derivatives."
      },
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
        "locator": "1, 模型衍生品",
        "quote": "生成合成数据来训练其他模型",
        "translation": "Checker’s translation: generate synthetic data to train other models."
      }
    ],
    "note": "Chinese deciding phrase and checker translation recorded below; commercial agreement additionally forbids using Yi to develop substantially similar competing products/technologies (3.3)."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Military-use and national-security-harm clauses name no weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
        "locator": "2(2), 许可及许可限制",
        "quote": "您不得出于军事或非法目的"
      }
    ],
    "note": "Checker’s translation: You must not, for military or unlawful purposes. Full clause covers use/copy/distribution and creation of complete or partial derivatives; 2(1) also forbids purposes harming national security."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Personal Information definition and privacy/likeness clauses govern information and third-party rights generally, without naming surveillance/tracking/biometrics or criminal-justice decisions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "national security": 1,
        "contract": 0,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "General commercial authorization/registration route is not specific to government, defence, intelligence or national-security users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Hong Kong/Macau/Taiwan exclusions define governing Laws and Regulations, not user eligibility. General applicable-law compliance contains no named excluded territory or sanctions list."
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
      "date": "2023-11-01",
      "label": "发布日期 / Date of Release",
      "quote": "发布日期【2023年11月1日】",
      "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE"
    },
    "attested": {
      "date": "2023-11-01T12:40:49.000Z",
      "kind": "commit",
      "commit": "e055d548562a8fa5e4552d09a2ccacd8ac3ed641",
      "source": "https://huggingface.co/api/models/01-ai/Yi-34B/commits/e055d548562a8fa5e4552d09a2ccacd8ac3ed641",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Printed release date; version identifier and website footer copyright are separate. Chinese quote translation (checker’s): Release date 2023-11-01.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-034

```json
{
  "sources": [
    "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "收入": 1,
        "用户": 0
      },
      "setAside": [
        "Commercial registration/authorization is required without a size measure. Registration renewal every two years is a validity condition, not a size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE",
        "locator": "1, 模型衍生品 / Derivatives definition; 2 licence restrictions",
        "paraphrase": "Definition includes models created or initialized by transferring weights, parameters, activations or output patterns to perform similarly, including intermediate-representation extraction or synthetic-data training. Such models are governed as derivatives."
      },
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE",
        "locator": "1, 模型衍生品",
        "quote": "生成合成数据来训练其他模型",
        "translation": "Checker’s translation: generate synthetic data to train other models."
      }
    ],
    "note": "Chinese deciding phrase and checker translation recorded below; commercial agreement additionally forbids using Yi to develop substantially similar competing products/technologies (3.3)."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Military-use and national-security-harm clauses name no weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE",
        "locator": "2(2), 许可及许可限制",
        "quote": "您不得出于军事或非法目的"
      }
    ],
    "note": "Checker’s translation: You must not, for military or unlawful purposes. Full clause covers use/copy/distribution and creation of complete or partial derivatives; 2(1) also forbids purposes harming national security."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Personal Information definition and privacy/likeness clauses govern information and third-party rights generally, without naming surveillance/tracking/biometrics or criminal-justice decisions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "national security": 1,
        "contract": 0,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 0
      },
      "setAside": [
        "General commercial authorization/registration route is not specific to government, defence, intelligence or national-security users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Hong Kong/Macau/Taiwan exclusions define governing Laws and Regulations, not user eligibility. General applicable-law compliance contains no named excluded territory or sanctions list."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": null,
    "incorporated": false,
    "basis": "Section 2 references separate Yi Commercial License and registration for commercial use, not a usage-policy incorporation. Commercial agreement separately read at RT2-035; its conditions must be retained when describing the commercial route."
  },
  "Q01": {
    "status": "stated",
    "printed": {
      "date": "2023-11-23",
      "label": "发布日期 / Date of Release",
      "quote": "发布日期: 2023年11月23日",
      "source": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE"
    },
    "attested": {
      "date": "2023-11-23T14:02:24.000Z",
      "kind": "commit",
      "commit": "3ace5f03eee58aa00438b15ea3f0d535f3a81e46",
      "source": "https://huggingface.co/api/models/01-ai/Yi-34B/commits/3ace5f03eee58aa00438b15ea3f0d535f3a81e46",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Printed release date; version identifier and website footer copyright are separate. Chinese quote translation (checker’s): Release date 2023-11-23.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-035

```json
{
  "sources": [
    "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "收入": 2,
        "用户": 2
      },
      "setAside": [
        "Commercial registration/authorization is required without a size measure. Registration renewal every two years is a validity condition, not a size threshold."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license",
        "locator": "1, 模型衍生品 / Derivatives definition; 2 licence restrictions",
        "paraphrase": "Definition includes models created or initialized by transferring weights, parameters, activations or output patterns to perform similarly, including intermediate-representation extraction or synthetic-data training. Such models are governed as derivatives."
      },
      {
        "source": "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license",
        "locator": "1, 模型衍生品",
        "quote": "生成合成数据来训练其他模型",
        "translation": "Checker’s translation: generate synthetic data to train other models."
      },
      {
        "source": "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license",
        "locator": "3.3",
        "quote": "被授权人不得使用Yi系列模型开发与Yi系列模型具有实质性类似功能的竞争性产品或技\n术，或协助第三方进行此类活动。",
        "translation": "Checker’s translation: Licensee must not use Yi models to develop competing products or technologies with substantially similar functions, or assist third parties to do so."
      }
    ],
    "note": "Chinese deciding phrase and checker translation recorded below; commercial agreement additionally forbids using Yi to develop substantially similar competing products/technologies (3.3)."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Military-use and national-security-harm clauses name no weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license",
        "locator": "3.7",
        "quote": "被授权人承诺根据本协议基于Yi系列模型开发的服务与产品及模型衍生品不作军事用途。"
      }
    ],
    "note": "Checker’s translation: The licensee undertakes that services, products and derivatives developed under this agreement based on Yi models will not be used for military purposes."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Personal Information definition and privacy/likeness clauses govern information and third-party rights generally, without naming surveillance/tracking/biometrics or criminal-justice decisions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "intelligence": 3,
        "defen": 1,
        "national security": 2,
        "contract": 2,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 1
      },
      "setAside": [
        "General commercial authorization/registration route is not specific to government, defence, intelligence or national-security users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Hong Kong/Macau/Taiwan exclusions define governing Laws and Regulations, not user eligibility. Clause 3.6 forbids sharing China-collected training datasets/results/content with licensor; it is a data-origin/sharing rule, not exclusion of users or use in China."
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
      "date": "2023-11-23",
      "label": "发布日期 / Date of Release",
      "quote": "发布日期：2023年11月23日",
      "source": "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license"
    },
    "attested": {
      "date": "2023-12-05",
      "kind": "capture",
      "timestamp": "20231205094452",
      "source": "https://web.archive.org/web/20231205094452/https://www.lingyiwanwu.com/yi-license",
      "qualification": "Earliest successfully read named capture for this wording; not a claim about all possible earlier captures."
    },
    "basis": "Printed release date; version identifier and website footer copyright are separate. Chinese quote translation (checker’s): Release date 2023-11-23.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-036

```json
{
  "sources": [
    "https://huggingface.co/stepfun-ai/Step-5-Preview/raw/f3112587a3eb4b2144b93e95df52b7eb8c78bf7d/LICENSE.txt"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/stepfun-ai/Step-5-Preview/raw/f3112587a3eb4b2144b93e95df52b7eb8c78bf7d/LICENSE.txt",
        "locator": "2(c)(ii); following exception paragraph",
        "paraphrase": "If licensee or affiliates operate MaaS and combined revenue from all sources exceeds US$20,000,000 or equivalent over any consecutive twelve-month period, separate commercial licence is required before commercial use."
      }
    ],
    "note": "Internal use and certified distribution-channel use within certification are excepted. Hardware-brand/manufacturer route in 2(c)(i) has no size threshold. 2(b) user/revenue figures trigger attribution, not further permission."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/stepfun-ai/Step-5-Preview/raw/f3112587a3eb4b2144b93e95df52b7eb8c78bf7d/LICENSE.txt",
        "locator": "1, Derivative Work definition",
        "quote": "A model trained to a material extent on outputs of the Model is deemed to reproduce or contain a substantial part of the Model."
      }
    ],
    "note": "Such model is treated as a Derivative Work and subject to conditions, not categorically forbidden."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Certified-channel/internal-use exceptions are not government-user exceptions."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Section 3 generally requires export-control and sanctions compliance; names no excluded place or sanctions/restricted-party list."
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
      "date": "2026-10-13T08:15:46.000Z",
      "kind": "commit",
      "commit": "f3112587a3eb4b2144b93e95df52b7eb8c78bf7d",
      "source": "https://huggingface.co/api/models/stepfun-ai/Step-5-Preview/commits/f3112587a3eb4b2144b93e95df52b7eb8c78bf7d",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright (c) 2026 and version 1.0 do not print an edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-037

```json
{
  "sources": [
    "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-01/d9539f7373a5166cb56ef71afa1ab8a9879cb38d/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-01/d9539f7373a5166cb56ef71afa1ab8a9879cb38d/LICENSE",
        "locator": "3. Additional Commercial Terms",
        "paraphrase": "Above 100 million monthly active users for licensee/affiliate products or services in the calendar month preceding the MiniMax Model Materials release date, user must request licence and cannot exercise rights until expressly granted."
      }
    ],
    "note": "No concrete release calendar date is printed in this licence."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-01/d9539f7373a5166cb56ef71afa1ab8a9879cb38d/LICENSE",
        "locator": "2(b)(iv)",
        "quote": "You will not use the MiniMax Model Materials or any output or results of the MiniMax Model Materials to improve any other large language model."
      }
    ],
    "note": "No same-family exception in this sentence. 2(b)(i) separately imposes MiniMax naming on distributed AI models created/trained/improved with Materials; retain both clauses."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Printed prohibited-use list item 2 names military purpose but no weapons."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-01/d9539f7373a5166cb56ef71afa1ab8a9879cb38d/LICENSE",
        "locator": "Printed Prohibited Uses 2",
        "quote": "Assist with, engage in or in any way associate with any military purpose."
      }
    ],
    "note": "Forbidden use of named MiniMax models."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "polic": 1,
        "criminal justice": 0,
        "监控": 0,
        "监视": 0,
        "生物识别": 0,
        "执法": 0
      },
      "setAside": [
        "Policy 6 personal-information restriction and 8 automated legal-rights decisions do not name surveillance, tracking, biometric identification, law enforcement or criminal justice."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "2(b)(iii) generally requires trade-compliance laws; Singapore law/arbitration forum is not territorial exclusion."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "policy": {
    "edition": "Prohibited Uses list printed after section 8 (undated)",
    "incorporated": true,
    "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-01/d9539f7373a5166cb56ef71afa1ab8a9879cb38d/LICENSE",
    "basis": "2(b)(iii) expressly incorporates Prohibited Uses Policy; printed list after section 8 is the directly inspectable policy witness in this source. No separate dated web edition assumed."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2025-01-15T10:45:20Z",
      "kind": "commit",
      "commit": "d9539f7373a5166cb56ef71afa1ab8a9879cb38d",
      "source": "https://api.github.com/repos/MiniMax-AI/MiniMax-01/commits/d9539f7373a5166cb56ef71afa1ab8a9879cb38d",
      "authorDate": "2025-01-15T10:45:20Z",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "No printed edition date; release date used in threshold is not supplied as a calendar date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-038

```json
{
  "sources": [
    "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M2/a01f06af0e56b2bc992c81354155fa9c29d8a2ed/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "million": 2,
        "revenue": 1,
        "monthly": 1,
        "active users": 1,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Final modification: over 100 million monthly active users or US$30 million annual recurring revenue triggers MiniMax M2 display only, not a further licence."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "General modify/merge/derivative permission does not expressly address training another model with model/outputs."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "date": "2025-11-13T07:56:04Z",
      "kind": "commit",
      "commit": "a01f06af0e56b2bc992c81354155fa9c29d8a2ed",
      "source": "https://api.github.com/repos/MiniMax-AI/MiniMax-M2/commits/a01f06af0e56b2bc992c81354155fa9c29d8a2ed",
      "authorDate": "2025-11-13T07:56:04Z",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright 2025 MiniMax AI is not a labelled edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-039

```json
{
  "sources": [
    "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
        "locator": "2(2)",
        "paraphrase": "Commercial products/services generating more than US$20 million or equivalent yearly revenue require separate prior written authorization; otherwise a one-time email notice is required."
      }
    ],
    "note": "No named fiscal/calendar year specified; preserve product/service scope rather than assuming whole-company revenue."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "derivative": 6,
        "output": 0,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "Commercial Use definition includes post-training/fine-tuning/instruction-tuning modifications of Software/derivatives; does not expressly address another model trained from outputs."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Appendix 2 military purpose does not name weapons or weapon classes."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
        "locator": "Appendix: Prohibited Uses 2",
        "quote": "Assist with, engage in or otherwise support any military purpose."
      }
    ],
    "note": "Forbidden for Software/derivatives."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
    "edition": "Appendix: Prohibited Uses (same undated licence)",
    "incorporated": false,
    "source": "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
    "basis": "Prohibited uses printed as an appendix, no separate web-policy edition."
  },
  "Q01": {
    "status": "not-found",
    "printed": null,
    "attested": {
      "date": "2026-06-13T01:37:02.000Z",
      "kind": "commit",
      "commit": "81b23f9add855c2eaf3d41cc38e9754897eff5f3",
      "source": "https://huggingface.co/api/models/MiniMaxAI/MiniMax-M3/commits/81b23f9add855c2eaf3d41cc38e9754897eff5f3",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright (c) 2026 MiniMax is not a labelled edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-040

```json
{
  "sources": [
    "https://raw.githubusercontent.com/MoonshotAI/Kimi-K2/d778e270ff3551ef3e42a085dd474760501a95b7/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "million": 2,
        "revenue": 1,
        "monthly": 2,
        "active users": 1,
        "规模": 0,
        "收入": 0,
        "用户": 0
      },
      "setAside": [
        "Final modification’s over 100 million monthly users or US$20 million monthly revenue triggers Kimi K2 display only; it does not require another licence."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "General modify, fine-tune and create-derivatives rights do not expressly address developing another model from outputs."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "setAside": []
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Applicable-law compliance is general; no named excluded jurisdiction or restricted-party list."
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
      "date": "2025-07-11T14:28:08Z",
      "kind": "commit",
      "commit": "d778e270ff3551ef3e42a085dd474760501a95b7",
      "source": "https://api.github.com/repos/MoonshotAI/Kimi-K2/commits/d778e270ff3551ef3e42a085dd474760501a95b7",
      "authorDate": "2025-07-11T14:28:08Z",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright (c) 2025 Moonshot AI is not a labelled edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  },
  "copies": {
    "status": "agree",
    "sources": [
      "https://raw.githubusercontent.com/MoonshotAI/Kimi-K2/d778e270ff3551ef3e42a085dd474760501a95b7/LICENSE",
      "https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/357b94aee9d50ec88e5e6dd9550fd7f957cb1baa/LICENSE"
    ],
    "reason": "All normalized nonblank lines match, including Kimi K2 display phrase; pinned source attestations differ.",
    "attestations": [
      {
        "date": "2025-07-11T14:28:08Z",
        "kind": "commit",
        "commit": "d778e270ff3551ef3e42a085dd474760501a95b7",
        "source": "https://api.github.com/repos/MoonshotAI/Kimi-K2/commits/d778e270ff3551ef3e42a085dd474760501a95b7",
        "authorDate": "2025-07-11T14:28:08Z",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      },
      {
        "date": "2025-11-06T15:41:55.000Z",
        "kind": "commit",
        "commit": "357b94aee9d50ec88e5e6dd9550fd7f957cb1baa",
        "source": "https://huggingface.co/api/models/moonshotai/Kimi-K2-Thinking/commits/357b94aee9d50ec88e5e6dd9550fd7f957cb1baa",
        "qualification": "Pinned commit attestation, not proof this is the first publication."
      }
    ]
  }
}
```

## RT2-041

```json
{
  "sources": [
    "https://huggingface.co/moonshotai/Kimi-K3/raw/2496450e92e425c886db095102a52a6682ca3970/LICENSE"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/moonshotai/Kimi-K3/raw/2496450e92e425c886db095102a52a6682ca3970/LICENSE",
        "locator": "2, second paragraph; 4",
        "paraphrase": "If licensee or affiliates operate MaaS and aggregate revenue exceeds US$20 million or equivalent over any consecutive twelve months, separate agreement is required before commercial use."
      }
    ],
    "note": "Section 4 excepts internal use and official products/certified inference partners from 2 and 3. Section 3’s monthly user/revenue figures are display thresholds only."
  },
  "Q08": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "derivative": 3,
        "output": 2,
        "训练": 0,
        "蒸馏": 0,
        "输出": 0
      },
      "setAside": [
        "General modify, fine-tune and create-derivatives rights do not expressly address developing another model from outputs."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Section 4 internal-use/official-products/partner exceptions do not name government/defence users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Applicable-law compliance is general; no named excluded jurisdiction or restricted-party list."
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
      "date": "2026-07-27T15:14:52.000Z",
      "kind": "commit",
      "commit": "2496450e92e425c886db095102a52a6682ca3970",
      "source": "https://huggingface.co/api/models/moonshotai/Kimi-K3/commits/2496450e92e425c886db095102a52a6682ca3970",
      "qualification": "Pinned commit attestation, not proof this is the first publication."
    },
    "basis": "Copyright (c) 2026 Moonshot AI is not a labelled edition date.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```

## RT2-042

```json
{
  "sources": [
    "https://gitee.com/iflytekopensource/iFlytekSpark-13B/raw/a624f7f1233c502c70054aac93b667459b41033a/LICENSE_MODEL.md"
  ],
  "read": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
  "Q04": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "用户": 3
      },
      "setAside": [
        "二.2 requires written contact for commercial use without a size/user/revenue condition."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q08": {
    "status": "stated",
    "passages": [
      {
        "source": "https://gitee.com/iflytekopensource/iFlytekSpark-13B/raw/a624f7f1233c502c70054aac93b667459b41033a/LICENSE_MODEL.md",
        "locator": "一.6, 衍生模型",
        "quote": "基于iFLYTEK Spark-13B模型生成合成数据来训练其他模型"
      }
    ],
    "note": "Checker’s translation: generate synthetic data based on iFLYTEK Spark-13B to train other models. The full definition treats these and transfer of weights/parameters/activations/output patterns as derivative models, subject to this licence."
  },
  "Q11": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "National-security harm, illegality and public-interest clauses do not name weapons."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q12": {
    "status": "stated",
    "passages": [
      {
        "source": "https://gitee.com/iflytekopensource/iFlytekSpark-13B/raw/a624f7f1233c502c70054aac93b667459b41033a/LICENSE_MODEL.md",
        "locator": "二.4",
        "quote": "您不得利用iFLYTEK Spark-13B模型从事任何危害国家安全和国家统一"
      }
    ],
    "note": "Checker’s translation: You must not use iFLYTEK Spark-13B for any activity endangering national security and national unity. Narrow national-security-harm restriction; this is not a ban on all military or defence use."
  },
  "Q13": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "Definitions and use restrictions contain no surveillance/tracking/biometric/policing clause."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q14": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "contract": 0,
        "政府": 0,
        "情报": 0,
        "国防": 0,
        "合同": 1
      },
      "setAside": [
        "General commercial written-contact route is not specific to government/defence users."
      ]
    },
    "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
  },
  "Q15": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete named pinned licence, including definitions, operative terms, closing terms and all printed policy exhibits/appendices; for bilingual texts both language sections inspected.",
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
        "出口": 1,
        "制裁": 0,
        "欧盟": 0
      },
      "setAside": [
        "八.1 says model may be subject to export controls of China, United States or other places and requires applicable-law compliance; it does not exclude use in those places or name sanctions lists."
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
      "date": "2024-02-04T14:43:48+08:00",
      "authorDate": "2024-02-04T14:43:48+08:00",
      "kind": "commit",
      "commit": "a624f7f1233c502c70054aac93b667459b41033a",
      "source": "https://gitee.com/api/v5/repos/iflytekopensource/iFlytekSpark-13B/commits/a624f7f1233c502c70054aac93b667459b41033a",
      "qualification": "Pinned commit attestation, not an edition date or proof of first publication."
    },
    "basis": "No printed edition/release date found in complete Chinese text.",
    "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
  }
}
```
