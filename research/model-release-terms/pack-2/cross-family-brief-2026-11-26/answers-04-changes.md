# Blind answers: 04-changes.md

Checker: GPT-6 (Codex; exact build identifier not exposed). Checked: 2026-11-27.

The objects below use the same item and question keys as answers.json. Quotes are bounded to 50 words; source URLs and locators accompany positive findings. Negative findings record the text read, search terms, and passages set aside.

## RT2-043

```json
{
  "earlier": "https://web.archive.org/web/20230224192640/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
  "later": "https://web.archive.org/web/20230313144345/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
  "questions": [
    "Q11",
    "Q15"
  ],
  "differences": {
    "Q11": {
      "earlier": {
        "status": "not-found",
        "passages": [
          {
            "source": "https://web.archive.org/web/20230224192640/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
            "locator": "Restrictions 2(a)(ii)",
            "paraphrase": "Military purposes and nuclear technology forbidden; no weapon class named."
          }
        ],
        "note": "Nuclear technology is not itself nuclear weapons."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20230313144345/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
            "locator": "Restrictions 2(e)(2)(c)",
            "quote": "including nuclear, chemical or biological weapons, or missile technology applications"
          }
        ],
        "note": "Added export-purpose restriction."
      }
    },
    "Q15": {
      "earlier": {
        "status": "not-found",
        "passages": [
          {
            "source": "https://web.archive.org/web/20230224192640/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
            "locator": "Restrictions 2(a)(vi)",
            "paraphrase": "Embargoed-country access example within law-compliance requirement."
          }
        ],
        "note": "No named territory/list."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20230313144345/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
            "locator": "Restrictions 2(e)",
            "paraphrase": "Adds export/transfer to prohibited recipients, U.S./non-U.S. restricted-party lists, sanctioned-jurisdiction use/download restrictions and prohibition of hiding location by IP proxying."
          }
        ],
        "note": "The embargoed-country example in 2(a)(vi) is removed as the separate export clause is added."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "unresolved",
    "note": "Same request form and Software Products framing; changed wording bracketed by named captures, not an express declaration about the survival of licences previously accepted. Last earlier named witness is 2023-03-05 and first later named witness 2023-03-13; exact change date not established."
  }
}
```

## RT2-044

```json
{
  "earlier": "https://raw.githubusercontent.com/meta-llama/llama/6d4c0c290aeec1fa4399694fefb864be5a153bb6/LICENSE",
  "later": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
  "questions": [
    "Q05",
    "Q06",
    "Q08"
  ],
  "differences": {
    "Q05": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama/6d4c0c290aeec1fa4399694fefb864be5a153bb6/LICENSE",
            "locator": "1(b)(iii)",
            "quote": "Llama 2 is licensed under the LLAMA 2 Community License, Copyright (c) Meta Platforms, Inc. All Rights Reserved."
          }
        ],
        "note": "Notice file requirement."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
            "locator": "1(b)(i), 1(b)(iii)",
            "paraphrase": "Adds prominent Built with Meta Llama 3 display on related website/interface/blog/about/documentation, and Llama 3 prefix for distributed AI models created/trained/fine-tuned/improved using Materials; model-specific Notice file retained."
          }
        ],
        "note": "Additional naming/display duties, not just renamed notice."
      }
    },
    "Q06": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama/6d4c0c290aeec1fa4399694fefb864be5a153bb6/LICENSE",
            "locator": "1(b)(i)",
            "paraphrase": "Copy of agreement required when Materials/derivatives distributed or made available to third party."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
            "locator": "1(b)(i)",
            "paraphrase": "Provision covers Materials/derivatives or products/services using them, including another AI model, with licence copy accompanying Materials and display requirement."
          }
        ],
        "note": "Both retain incorporation of AUP in 1(b)(iv)."
      }
    },
    "Q08": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama/6d4c0c290aeec1fa4399694fefb864be5a153bb6/LICENSE",
            "locator": "1(b)(v)",
            "paraphrase": "Cannot improve another LLM using Materials or outputs/results, except Llama 2/derivatives."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
            "locator": "1(b)(v), 1(b)(i)",
            "paraphrase": "Same prohibition adapted to Meta Llama 3/derivatives, alongside new model-name condition."
          }
        ],
        "note": "Naming condition does not remove prohibition."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-scope",
    "note": "Definitions designate Llama 2 versus Meta Llama 3 materials. Separate model licences; no checked passage states retroactive replacement of the Llama 2 grant."
  }
}
```

## RT2-045

```json
{
  "earlier": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
  "later": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
  "questions": [
    "Q05",
    "Q06",
    "Q08"
  ],
  "differences": {
    "Q05": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
            "locator": "1(b)(i)",
            "paraphrase": "Built with Meta Llama 3 display and Llama 3 model-name prefix."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
            "locator": "1(b)(i)",
            "paraphrase": "Built with Llama display and Llama prefix; naming also reaches output/results-based AI training."
          }
        ],
        "note": "Version-specific notice text changes in 1(b)(iii)."
      }
    },
    "Q06": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
            "locator": "1(b)(i)",
            "paraphrase": "Products/services that use Materials or derivatives, including another AI model, trigger obligations."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
            "locator": "1(b)(i)",
            "paraphrase": "Products/services including another AI model that contain Materials/derivatives trigger obligations. Licence-copy/display duties remain."
          }
        ],
        "note": "The use versus contain distinction is preserved."
      }
    },
    "Q08": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
            "locator": "1(b)(v)",
            "paraphrase": "Prohibition on improving other LLMs using Materials/outputs/results with same-model exception."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
            "locator": "1(b)(i); complete 1(b)",
            "paraphrase": "Former 1(b)(v) prohibition absent; model-name condition expressly covers Materials or outputs/results used to create/train/fine-tune/improve an AI model that is distributed/made available."
          }
        ],
        "note": "A textual deletion plus retained/new naming condition; not evidence of subsequent user conduct."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-scope",
    "note": "Definitions distinguish Meta Llama 3 from Llama 3.1. No express retroactive relicensing of earlier model identified."
  }
}
```

## RT2-046

```json
{
  "earlier": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
  "later": "https://raw.githubusercontent.com/meta-llama/llama-models/8d29d93fa5700a60532e0061a02ffa89d0acd3fc/models/llama3_2/LICENSE",
  "questions": [
    "Q11",
    "Q15"
  ],
  "differences": {
    "Q11": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/USE_POLICY.md",
            "locator": "Prohibited Uses 2, weapons bullet",
            "quote": "Guns and illegal weapons (including weapon development)"
          }
        ],
        "note": "Read through licence 1(b)(iv)."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/8d29d93fa5700a60532e0061a02ffa89d0acd3fc/models/llama3_2/USE_POLICY.md",
            "locator": "Prohibited Uses 2, first and second bullets",
            "paraphrase": "Retains guns/illegal weapons and adds activities subject to U.S. Biological Weapons Anti-Terrorism Act of 1989 or Chemical Weapons Convention Implementation Act of 1997 to military/ITAR bullet."
          }
        ],
        "note": "Changed wording is in incorporated policy, not the licence body."
      }
    },
    "Q15": {
      "earlier": {
        "status": "not-found",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/USE_POLICY.md",
            "locator": "Complete policy",
            "paraphrase": "No EU multimodal domicile exclusion in pinned 3.1 policy."
          }
        ],
        "note": "Trade-law compliance in licence alone does not satisfy Q15."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://raw.githubusercontent.com/meta-llama/llama-models/8d29d93fa5700a60532e0061a02ffa89d0acd3fc/models/llama3_2/USE_POLICY.md",
            "locator": "Final substantive paragraph",
            "paraphrase": "Multimodal-model Section 1(a) rights withheld from EU-domiciled individuals and companies with principal place of business in EU; end users of incorporating products/services excepted."
          }
        ],
        "note": "3.3 and 4 pinned policies carry corresponding model-specific clause; do not imply that their licence bodies alone print it."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-scope",
    "note": "3.1, 3.2, 3.3 and 4 designate different materials, version dates and model-specific AUP addresses; no express cancellation of previous model licences found."
  }
}
```

## RT2-047

```json
{
  "earlier": "https://gemma.ai/resources/terms-archive/terms_02_21_24.md.txt",
  "later": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
  "questions": [
    "Q01",
    "Q17",
    "scope"
  ],
  "differences": {
    "Q01": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://gemma.ai/resources/terms-archive/terms_02_21_24.md.txt",
            "locator": "Header",
            "quote": "Last modified: February 21, 2024"
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
            "locator": "Header",
            "quote": "Last modified: April 1, 2024"
          }
        ],
        "note": ""
      }
    },
    "scope": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://gemma.ai/resources/terms-archive/terms_02_21_24.md.txt",
            "locator": "4.1 Updates",
            "quote": "Google may update Gemma from time to time, and you must make reasonable efforts to use the latest version of Gemma."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
            "locator": "4.1 Updates",
            "quote": "Google may update Gemma from time to time."
          }
        ],
        "note": "Reasonable-efforts obligation omitted."
      }
    },
    "Q17": {
      "status": "not-found",
      "note": "Section 4.1 concerns updates to the model, not a reserved power to change the agreement. The changed model-update obligation should not be turned into a Q17 terms-amendment clause."
    }
  },
  "publisherStatement": {
    "status": "partly",
    "passages": [
      {
        "source": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
        "locator": "Closing archive note",
        "quote": "Previous versions of these Terms are"
      }
    ],
    "note": "Publisher labels older terms as previous/archived, but this note does not explain the deletion in 4.1."
  },
  "replacement": {
    "status": "successive-terms-at-same-address",
    "note": "Same Gemma scope/address, later Last modified header and previous-versions archive. Supports documentary succession; does not establish cancellation of every earlier accepted grant."
  }
}
```

## RT2-048

```json
{
  "earlier": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
  "later": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
  "questions": [
    "Q01",
    "scope"
  ],
  "differences": {
    "Q01": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
            "locator": "Header",
            "quote": "Last modified: April 1, 2024"
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
            "locator": "Header",
            "quote": "Last modified: March 24, 2025"
          }
        ],
        "note": ""
      }
    },
    "scope": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://gemma.ai/resources/terms-archive/terms_04_01_24.md.txt",
            "locator": "1.1(c)",
            "paraphrase": "Gemma models identified at ai.google.dev/gemma."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
            "locator": "1.1(c), Appendix",
            "paraphrase": "Gemma models identified in the Appendix; enumerated models include Gemma 1/1.1/2/3 and named related models."
          }
        ],
        "note": "Appendix grows between March and December named captures under same printed date; that is not silently a new edition date."
      }
    }
  },
  "publisherStatement": {
    "status": "partly",
    "passages": [
      {
        "source": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
        "locator": "After Appendix",
        "quote": "Previous versions of these Terms are archived here"
      }
    ],
    "note": "Archives earlier versions, without explaining each scope change."
  },
  "replacement": {
    "status": "successive-terms-at-same-address",
    "note": "Documentary succession for listed Gemma models; source does not establish retroactive termination of earlier rights."
  }
}
```

## RT2-049

```json
{
  "earlier": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
  "later": "https://web.archive.org/web/20260402164009/https://ai.google.dev/gemma/terms",
  "questions": [
    "Q01",
    "scope"
  ],
  "differences": {
    "Q01": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
            "locator": "Header",
            "quote": "Last modified: March 24, 2025"
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20260402164009/https://ai.google.dev/gemma/terms",
            "locator": "Header",
            "quote": "Last modified: April 1, 2026"
          }
        ],
        "note": ""
      }
    },
    "scope": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
            "locator": "1.1(c), Appendix",
            "paraphrase": "Appendix identifies covered models; no Gemma 4 carve-out in this March capture."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://web.archive.org/web/20260402164009/https://ai.google.dev/gemma/terms",
            "locator": "Introductory scope statement",
            "quote": "The terms below apply to Gemma models listed in the Appendix at bottom of this page. For Gemma 4 terms, see the Gemma 4 license ."
          }
        ],
        "note": "Explicit separate route for Gemma 4; Appendix also lists additional models."
      }
    }
  },
  "publisherStatement": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20260402164009/https://ai.google.dev/gemma/terms",
        "locator": "Introductory scope statement",
        "quote": "The terms below apply to Gemma models listed in the Appendix at bottom of this page. For Gemma 4 terms, see the Gemma 4 license ."
      }
    ],
    "note": "Publisher explicitly distinguishes Gemma 4 terms. Archive note separately marks previous versions. This states model scope, not why each clause changed."
  },
  "replacement": {
    "status": "mixed-scope",
    "note": "Later dated terms for Appendix-listed models coexist with a separately linked Gemma 4 licence. Do not assert these terms govern Gemma 4 or that every older grant is terminated."
  }
}
```

## RT2-050

```json
{
  "earlier": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
  "later": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
  "questions": [
    "Q05",
    "Q08"
  ],
  "differences": {
    "Q05": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
            "locator": "3(c)",
            "paraphrase": "Tongyi Qianwen licence-specific attribution notice in Notice text file."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
            "locator": "3(c); 5(b)",
            "paraphrase": "Qwen licence-specific Notice wording and requirement to prominently display Built with Qwen or Improved using Qwen in product documentation when a model trained/improved with Materials or outputs is distributed/made available."
          }
        ],
        "note": "Fixed phrases added; general trademark rule remains."
      }
    },
    "Q08": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
            "locator": "5(b)",
            "paraphrase": "Materials/outputs cannot improve another LLM excluding Tongyi Qianwen/derivatives."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
            "locator": "5(b)",
            "paraphrase": "Prohibition replaced by product-documentation display condition for create/train/fine-tune/improve of distributed/made-available AI models using Materials/outputs/results."
          }
        ],
        "note": "Research-purpose grant remains in research pair; this does not itself authorize commercial use there."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-release-witnesses",
    "note": "Named pinned licences accompany different model releases (old versus 2.5). No checked passage states retroactive cancellation or automatic relicensing of prior downloads."
  }
}
```

## RT2-051

```json
{
  "earlier": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
  "later": "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE",
  "questions": [
    "Q05",
    "Q08"
  ],
  "differences": {
    "Q05": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
            "locator": "3(c)",
            "paraphrase": "Tongyi Qianwen licence-specific attribution notice in Notice text file."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE",
            "locator": "3(c); 4(b)",
            "paraphrase": "Qwen licence-specific Notice wording and requirement to prominently display Built with Qwen or Improved using Qwen in product documentation when a model trained/improved with Materials or outputs is distributed/made available."
          }
        ],
        "note": "Fixed phrases added; general trademark rule remains."
      }
    },
    "Q08": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
            "locator": "4(b)",
            "paraphrase": "Materials/outputs cannot improve another LLM excluding Tongyi Qianwen/derivatives."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE",
            "locator": "4(b)",
            "paraphrase": "Prohibition replaced by product-documentation display condition for create/train/fine-tune/improve of distributed/made-available AI models using Materials/outputs/results."
          }
        ],
        "note": "Research-purpose grant remains in research pair; this does not itself authorize commercial use there."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-release-witnesses",
    "note": "Named pinned licences accompany different model releases (old versus 2.5). No checked passage states retroactive cancellation or automatic relicensing of prior downloads."
  }
}
```

## RT2-052

```json
{
  "earlier": "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE",
  "later": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
  "questions": [
    "Q03",
    "Q04"
  ],
  "differences": {
    "Q03": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE",
            "locator": "2(a)",
            "paraphrase": "Commercial use only for licensee/affiliates generating less than US$1 million annual revenue; above threshold separate licence."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
            "locator": "2(a)",
            "paraphrase": "Commercial use requires abiding by all AUP guardrails; revenue figure deleted from grant."
          }
        ],
        "note": "Printed Last Updated still August 23, 2025; commit date witnesses changed wording on August 24."
      }
    },
    "Q04": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/xai-org/grok-2/raw/15248a41a1d989c8b43ff6fddef6c2abcef261e7/LICENSE",
            "locator": "2(a)",
            "paraphrase": "Commercial use only for licensee/affiliates generating less than US$1 million annual revenue; above threshold separate licence."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "not-found",
        "passages": [
          {
            "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
            "locator": "2(a), 7",
            "paraphrase": "No quantified commercial threshold in grant; Section 7 still refers to exceeding permitted commercial threshold."
          }
        ],
        "note": "Orphan reference should be disclosed, not supplied with an inferred retained amount."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "same-model-file-successor",
    "note": "Successive pinned revisions of the same Grok 2 LICENSE path; changed grant is documented. No express statement decides whether earlier accepted licences remain effective."
  }
}
```

## RT2-053

```json
{
  "earlier": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
  "later": "https://huggingface.co/xai-org/grok-2/raw/daf4395a80ad177386cfe39641b64fc12b1d70ed/LICENSE",
  "questions": [
    "Q16"
  ],
  "differences": {
    "Q16": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
            "locator": "7",
            "paraphrase": "Termination on breach or exceeding permitted commercial threshold; IP-litigation trigger is patent allegation."
          }
        ],
        "note": "Responsive-lawsuit exception and deletion obligations stated."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/xai-org/grok-2/raw/daf4395a80ad177386cfe39641b64fc12b1d70ed/LICENSE",
            "locator": "7",
            "paraphrase": "Termination on breach or at any point exceeding permitted uses; litigation trigger extends from patent to patent, copyright or any intellectual property."
          }
        ],
        "note": "Responsive-lawsuit exception remains; cease use/delete Materials and derivatives remains."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "same-path-successor-with-broader-designation",
    "note": "Later heading is xAI Community License and definition covers designated Materials including Grok 2; same file path revised. No explicit cancellation statement for prior grants."
  }
}
```

## RT2-054

```json
{
  "earlier": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
  "later": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
  "questions": [
    "Q08",
    "Q15"
  ],
  "differences": {
    "Q08": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
            "locator": "5(b)",
            "paraphrase": "Cannot use Works/Output/results to improve any other large language model except Hunyuan/Model Derivatives."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
            "locator": "5(b)",
            "paraphrase": "Other AI model replaces other large language model; same-family/derivative exception retained."
          }
        ],
        "note": "Broader named model category."
      }
    },
    "Q15": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
            "locator": "1(l), 5(c)",
            "paraphrase": "Territory excludes European Union; use and output handling outside Territory unauthorized."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
            "locator": "1(l), 5(c)",
            "paraphrase": "Territory excludes European Union, United Kingdom and South Korea; same territorial mechanism."
          }
        ],
        "note": "Two named territories added."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-scope",
    "note": "Large and Video release dates/definitions differ. Both licence witnesses designate their own model materials; no express retroactive replacement found."
  }
}
```

## RT2-055

```json
{
  "earlier": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
  "later": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
  "questions": [
    "Q05"
  ],
  "differences": {
    "Q05": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/tencent/Hunyuan-A13B-Instruct/raw/290ddb9a56ed23c2c83a1c8081533e58925df952/LICENSE",
            "locator": "3(c), 3(d)",
            "paraphrase": "Encouraged Powered by Tencent Hunyuan marking; required Notice file with 2025 attribution."
          }
        ],
        "note": ""
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
            "locator": "3(c)–(e)",
            "paraphrase": "Encouraged Powered by Tencent Hy marking and 2026 Notice; new 3(e) requires full legal name/entity of actual provider and conspicuous statement Tencent is not affiliated, associated, sponsoring or endorsing the service/product/functionality."
          }
        ],
        "note": "Names/notice update plus mandatory provider/non-endorsement disclosure. Integrated end user recipient Section 3 exception remains."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "different-model-scope",
    "note": "A13B versus Hy3 preview definitions and release dates; no express cancellation of earlier model licence identified."
  }
}
```

## RT2-056

```json
{
  "earlier": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
  "later": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE",
  "questions": [
    "Q03"
  ],
  "differences": {
    "Q03": {
      "earlier": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
            "locator": "2, grant",
            "quote": "您仅可出于非商业用途使用Yi系列模型"
          }
        ],
        "note": "Checker’s translation: You may use Yi models only for non-commercial purposes. Commercial use requires prior contact/registration and written authorization under closing Section 2 paragraph."
      },
      "later": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE",
            "locator": "2, grant and closing commercial-use paragraph",
            "paraphrase": "Non-commercial-only sentence removed from grant; commercial route directs user to Commercial License registration form and completed submission to obtain commercial licence, subject to restrictions of both texts."
          },
          {
            "source": "https://huggingface.co/01-ai/Yi-34B/raw/3ace5f03eee58aa00438b15ea3f0d535f3a81e46/LICENSE",
            "locator": "2, commercial-use paragraph",
            "quote": "完成登记即可获得商用",
            "translation": "Checker’s translation: complete registration to obtain commercial [licence]; sentence continues on the next printed line."
          }
        ],
        "note": "Chinese phrase and checker translation below; not an unconditional commercial grant."
      }
    }
  },
  "publisherStatement": {
    "status": "not-found",
    "search": {
      "partsRead": "Both named licence texts, headers, closing provisions, archive notes where present; pinned commit titles/messages where available.",
      "terms": [
        "change",
        "updated",
        "previous",
        "replace",
        "supersede",
        "supersession",
        "relicense",
        "transition"
      ],
      "setAside": [
        "A release/last-updated header dates a text but does not itself explain a particular change; generic Update LICENSE commit titles likewise are not change explanations."
      ]
    },
    "note": "No explanatory publisher change statement found in the checked sources. This is bounded to these sources, not an assertion that no announcement exists."
  },
  "replacement": {
    "status": "same-model-file-successor",
    "note": "Both pinned files apply to Yi-34B/series, with version 1.0 versus 2.1 and changed commercial route. Version succession is documented, but no explicit prior-grant cancellation statement found."
  }
}
```
