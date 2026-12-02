# Blind answers: 05-sample.md

Checker: GPT-6 (Codex; exact build identifier not exposed). Checked: 2026-11-27.

The objects below use the same item and question keys as answers.json. Quotes are bounded to 50 words; source URLs and locators accompany positive findings. Negative findings record the text read, search terms, and passages set aside.

## RT2-057

```json
{
  "source": "https://huggingface.co/Qwen/Qwen2.5-3B-Instruct/raw/45780f2787e9d59650ea83d99e1bc7f04a23a70f/LICENSE",
  "question": "Q19",
  "Q19": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Entire research licence sections 1–9.",
      "terms": [
        "data",
        "dataset",
        "training",
        "train",
        "personal",
        "source"
      ],
      "matches": {
        "data": 0,
        "dataset": 0,
        "training": 2,
        "train": 4,
        "personal": 0,
        "source": 5
      },
      "setAside": [
        "Definitions list trained weights and enabling code; 4(b) addresses subsequent training using outputs, not data used to train this model. No dataset provenance/disclosure/disclaimer found."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-058

```json
{
  "source": "https://huggingface.co/tencent/Hy3-preview/raw/549c2b3a0fd5b9a6c6059a9935bf0d59ab69d75a/LICENSE",
  "question": "Q19",
  "Q19": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Entire licence definitions/sections 1–9 and Exhibit A.",
      "terms": [
        "data",
        "dataset",
        "training",
        "pretrain",
        "personal"
      ],
      "matches": {
        "data": 2,
        "dataset": 0,
        "training": 3,
        "pretrain": 0,
        "personal": 3
      },
      "setAside": [
        "Model definition lists trained weights and training code; derivative definition synthetic-output training concerns downstream models. Policy personal-information restrictions concern user conduct, not this model’s training data."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-059

```json
{
  "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
  "question": "Q18",
  "Q18": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/meta-llama/llama-models/1f0feb795a4130697ced243fb53051670d591653/models/llama3_1/LICENSE",
        "locator": "7. Governing Law and Jurisdiction",
        "paraphrase": "California law governs without choice-of-law principles; UN Convention on Contracts for International Sale of Goods excluded. California courts have exclusive jurisdiction."
      }
    ],
    "note": "No narrower county forum is supplied."
  }
}
```

## RT2-060

```json
{
  "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
  "question": "Q03",
  "Q03": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "2. Grant of Rights; 4. Additional Commercial Terms",
        "paraphrase": "General licensed use is subject to Territory/AUP and additional commercial terms. If licensee products/services exceed 100 million monthly active users in the month before the model release date, separate licence must be requested and rights cannot be exercised until expressly granted."
      }
    ],
    "note": "Conditional commercial route; not an assertion of a separate grant outside the printed terms."
  }
}
```

## RT2-061

```json
{
  "source": "https://gemma.ai/resources/terms.md.txt",
  "question": "Q02",
  "Q02": {
    "status": "stated",
    "passages": [
      {
        "source": "https://gemma.ai/resources/terms.md.txt",
        "locator": "2.2 Use",
        "quote": "You may use, reproduce, modify, Distribute, perform or display any of the Gemma Services only in accordance with the terms of this Agreement"
      }
    ],
    "note": "Grant acts expressly printed; exclusivity, royalty and geographic qualities are not specified. Covered models are Appendix-listed; Gemma 4 is separately routed."
  }
}
```

## RT2-062

```json
{
  "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
  "question": "Q05",
  "Q05": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "3(c)–(d)",
        "paraphrase": "Non-hosted third-party distributions must include Notice file with the fixed Tencent Hunyuan Community License/copyright 2024/trademark notice. Powered by Tencent Hunyuan marking and a public experience statement are encouraged under 3(c)."
      },
      {
        "source": "https://huggingface.co/tencent/HunyuanVideo/raw/6204ad6aea1a77ff5aba337c88278bb9500eb37d/LICENSE",
        "locator": "3(d)",
        "quote": "Tencent Hunyuan is licensed under the Tencent Hunyuan Community License Agreement, Copyright © 2024 Tencent. All Rights Reserved. The trademark rights of “Tencent Hunyuan” are owned by Tencent or its affiliate."
      }
    ],
    "note": "Status stated rests on mandatory Notice, not on upgrading encouragement to duty."
  }
}
```

## RT2-063

```json
{
  "source": "https://opensource.org/license/mit",
  "question": "Q19",
  "Q19": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "MIT template bounded from Copyright <YEAR> through SOFTWARE.",
      "terms": [
        "data",
        "dataset",
        "train",
        "personal"
      ],
      "matches": {
        "data": 1,
        "dataset": 0,
        "train": 0,
        "personal": 0
      },
      "setAside": [
        "Generic software/documentation grant and warranty disclaimer do not describe a model’s training data. Website history/footer excluded."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-064

```json
{
  "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M2/a01f06af0e56b2bc992c81354155fa9c29d8a2ed/LICENSE",
  "question": "Q06",
  "Q06": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-M2/a01f06af0e56b2bc992c81354155fa9c29d8a2ed/LICENSE",
        "locator": "Notice condition",
        "quote": "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software."
      }
    ],
    "note": "Pass-on obligation for these notices. It does not expressly demand an unmodified copy of the entire licence or say separately that the additional display clause must be incorporated into a recipient contract."
  }
}
```

## RT2-065

```json
{
  "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
  "question": "Q19",
  "Q19": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
        "locator": "4. Disclaimer and Limitation of Liability, training paragraph and item 2",
        "paraphrase": "Licensor says it complies with law at every model-training stage and maintains legality, authenticity, accuracy, objectivity and diversity of data/algorithms; model may contain personal information and user bears processing duties."
      },
      {
        "source": "https://huggingface.co/01-ai/Yi-34B/raw/e055d548562a8fa5e4552d09a2ccacd8ac3ed641/LICENSE",
        "locator": "4, model-training paragraph",
        "quote": "许可方在模型训练的所有阶段都遵守法律法规",
        "translation": "Checker’s translation: The licensor complies with laws and regulations at every stage of model training."
      }
    ],
    "note": "Licensor’s assertions and qualifications, not independently verified dataset facts."
  }
}
```

## RT2-066

```json
{
  "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
  "question": "Q02",
  "Q02": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/tencent/Tencent-Hunyuan-Large/raw/023bb217c7f4fdfabd7308a344994b0e9ac7359c/LICENSE.txt",
        "locator": "2. Grant of Rights",
        "paraphrase": "For Territory only, grants non-exclusive, non-transferable, royalty-free limited licence under Tencent IP/other rights embodied in or used by Materials to use, reproduce, distribute, create derivative works including Model Derivatives, and modify Materials."
      }
    ],
    "note": "Subject to agreement and Exhibit A AUP; Territory excludes EU. No broader worldwide grant inferred."
  }
}
```

## RT2-067

```json
{
  "source": "https://web.archive.org/web/20240724221502/https://mistral.ai/licenses/MRL-0.1.md",
  "question": "Q07",
  "Q07": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20240724221502/https://mistral.ai/licenses/MRL-0.1.md",
        "locator": "2.1–2.3, 4.3, 9 Derivative definition",
        "paraphrase": "Permits creating derivatives and distributing user-made derivatives under additional/different terms, while underlying model/producer derivatives remain governed by this agreement; modified notices required and recipient terms cannot conflict. All derivatives subject to Section 3 research-purpose restrictions."
      }
    ],
    "note": "Derivative definition includes modified/fine-tuned versions and works based on model; downstream commercial use is not inferred."
  }
}
```

## RT2-068

```json
{
  "source": "https://raw.githubusercontent.com/MiniMax-AI/MiniMax-01/d9539f7373a5166cb56ef71afa1ab8a9879cb38d/LICENSE",
  "question": "Q09",
  "Q09": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete sections 1–8 and printed prohibited-use list.",
      "terms": [
        "output",
        "ownership",
        "rights",
        "owner",
        "claim"
      ],
      "matches": {
        "output": 4,
        "ownership": 1,
        "rights": 9,
        "owner": 2,
        "claim": 6
      },
      "setAside": [
        "6(b) allocates ownership of derivative works/modifications, not outputs. 2(b)(iv) limits output use for model improvement, and warranty clauses address outputs, but neither allocates/disclaims/assigns rights in outputs."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-069

```json
{
  "source": "https://web.archive.org/web/20240724221502/https://mistral.ai/licenses/MRL-0.1.md",
  "question": "Q06",
  "Q06": {
    "status": "stated",
    "passages": [
      {
        "source": "https://web.archive.org/web/20240724221502/https://mistral.ai/licenses/MRL-0.1.md",
        "locator": "2.2–2.3",
        "paraphrase": "Must make licence copy available to third-party recipients of model/producer derivatives; recipients’ rights come directly from Mistral. User-derivative terms must leave underlying model governed by agreement and not conflict with its terms."
      }
    ],
    "note": "Pass-on is explicit for model/producer derivatives; the text distinguishes user-made derivative distribution."
  }
}
```

## RT2-070

```json
{
  "source": "https://www.apache.org/licenses/LICENSE-2.0.txt",
  "question": "Q10",
  "Q10": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Apache terms sections 1–9 only, before END OF TERMS AND CONDITIONS.",
      "terms": [
        "acceptable",
        "policy",
        "prohibit",
        "usage",
        "update"
      ],
      "matches": {
        "acceptable": 0,
        "policy": 0,
        "prohibit": 0,
        "usage": 0,
        "update": 0
      },
      "setAside": [
        "Redistribution conditions, contribution terms and patent-litigation termination are internal licence clauses, not incorporation of a separate use policy."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-071

```json
{
  "source": "https://huggingface.co/mistralai/Codestral-22B-v0.1/raw/21b207444f8c84a1afac6b714995c0a6ce4fe7bc/MNPL-0.1.md",
  "question": "Q06",
  "Q06": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/mistralai/Codestral-22B-v0.1/raw/21b207444f8c84a1afac6b714995c0a6ce4fe7bc/MNPL-0.1.md",
        "locator": "2.2–2.3",
        "paraphrase": "Model/producer-derivative redistribution must make agreement copy available and retain Notice; rights for third-party recipients granted directly by Mistral. User-made derivative terms cannot conflict with agreement or displace its governance of underlying model."
      }
    ],
    "note": "Uses pinned HF witness, not silently substituted later live text."
  }
}
```

## RT2-072

```json
{
  "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
  "question": "Q17",
  "Q17": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Licence definitions and sections 1–7 before appended AUP heading; both pinned copies compared.",
      "terms": [
        "amend",
        "change",
        "update",
        "notice",
        "continued",
        "modify"
      ],
      "matches": {
        "amend": 0,
        "change": 0,
        "update": 0,
        "notice": 2,
        "continued": 0,
        "modify": 0
      },
      "setAside": [
        "Modification in Agreement definition and grant concerns Materials, not amendment of terms. Incorporated AUP reference does not itself specify a unilateral terms-change mechanism. Current brand-guideline URL is not one."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-073

```json
{
  "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
  "question": "Q07",
  "Q07": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
        "locator": "1(a), 1(b)(i), 5(b)",
        "paraphrase": "Grants derivative creation/modification; distribution invokes agreement-copy/display and AI-model naming duties. As between user and Meta, user owns derivatives/modifications made by user subject to Meta ownership of its Materials and producer-made derivatives."
      }
    ],
    "note": "Other-LLM improvement prohibition in 1(b)(v) still limits scope; derivative permission is not unqualified."
  }
}
```

## RT2-074

```json
{
  "source": "https://huggingface.co/Qwen/Qwen2.5-72B-Instruct/raw/0df185c2cf66ca6fd745a154e25b8e15975358dd/LICENSE",
  "question": "Q10",
  "Q10": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete September licence sections 1–9; both named copies.",
      "terms": [
        "policy",
        "acceptable",
        "usage",
        "update",
        "prohibit"
      ],
      "matches": {
        "policy": 0,
        "acceptable": 0,
        "usage": 0,
        "update": 1,
        "prohibit": 0
      },
      "setAside": [
        "Rules of use are printed internal clauses, including applicable-law compliance and trained-model attribution; no separate named AUP is incorporated."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-075

```json
{
  "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
  "question": "Q05",
  "Q05": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
        "locator": "3. Distribution & Attribution",
        "quote": "This product includes materials licensed under the xAI Community License. Copyright © 2025 xAI. All rights reserved."
      },
      {
        "source": "https://huggingface.co/xai-org/grok-2/raw/d60cbe267db8bb43be676bc80e200c64268ea8ec/LICENSE",
        "locator": "3, display bullet",
        "quote": "Powered by xAI"
      }
    ],
    "note": "Include Agreement and notice when distributing Materials, derivatives or incorporating products/services; also prominently display Powered by xAI in related materials/interfaces."
  }
}
```

## RT2-076

```json
{
  "source": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
  "question": "Q03",
  "Q03": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen-1_8B/raw/82c8589f34c8de7007e9fb502391dee168522492/LICENSE",
        "locator": "2(a)",
        "quote": "FOR NON-COMMERCIAL PURPOSES ONLY"
      }
    ],
    "note": "2(b) requires requesting a licence for commercial use; 1(i) defines Non-Commercial as research/evaluation only. Not a commercial permission under the general research grant."
  }
}
```

## RT2-077

```json
{
  "source": "https://huggingface.co/microsoft/phi-2/raw/b800bab52164b4bc153f686a4b674e041e617a9b/LICENSE",
  "question": "Q07",
  "Q07": {
    "status": "partly",
    "passages": [
      {
        "source": "https://huggingface.co/microsoft/phi-2/raw/b800bab52164b4bc153f686a4b674e041e617a9b/LICENSE",
        "locator": "1(a), 1(c)–(d), 4",
        "paraphrase": "Source code/data may be modified under stated conditions; model clause permits use and forbids distribution. Section 4 anticipates modifications of Materials returned to Microsoft and grants Microsoft extensive rights in those modifications/derivatives."
      }
    ],
    "note": "Partly: derivative/modification treatment exists, but no express general permission to create/distribute derivative model weights. Do not import source-code/data permissions into the model clause."
  }
}
```

## RT2-078

```json
{
  "source": "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
  "question": "Q05",
  "Q05": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
        "locator": "4(d)",
        "quote": "You must retain all copyright, patent, trademark, and attribution notices excluding those notices that do not pertain to any part of the Model, Derivatives of the Model."
      }
    ],
    "note": "Also 4(c) requires modified-file notices. No fixed brand phrase or derivative-model prefix required."
  },
  "copies": {
    "status": "agree",
    "sources": [
      "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-LLM/f8b3d77beb4449d77932eccc6abe08826ad3c608/LICENSE-MODEL",
      "https://raw.githubusercontent.com/deepseek-ai/DeepSeek-V3/4c2fdb8f55e049553b9f4f1a3241f86d739c8cf8/LICENSE-MODEL"
    ],
    "reason": "Same normalized nonblank lines in both pinned licences including 4(c)–(d)."
  }
}
```

## RT2-079

```json
{
  "source": "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/raw/9bc535781e2938f0cc827614ba863070ccf44591/LICENSE",
  "question": "Q19",
  "Q19": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete Ecosystem licence grant, conditions 1–3, business definition and disclaimer.",
      "terms": [
        "data",
        "dataset",
        "train",
        "pretrain",
        "personal"
      ],
      "matches": {
        "data": 1,
        "dataset": 0,
        "train": 3,
        "pretrain": 0,
        "personal": 0
      },
      "setAside": [
        "Training data in Model as a Service definition describes customer control of downstream service inputs; not this model’s training-data description."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-080

```json
{
  "source": "https://raw.githubusercontent.com/meta-llama/llama/6d4c0c290aeec1fa4399694fefb864be5a153bb6/LICENSE",
  "question": "Q02",
  "Q02": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/meta-llama/llama/6d4c0c290aeec1fa4399694fefb864be5a153bb6/LICENSE",
        "locator": "1(a). Grant of Rights",
        "paraphrase": "Non-exclusive, worldwide, non-transferable, royalty-free limited licence under Meta IP/other rights in Materials to use, reproduce, distribute, copy, create derivative works and modify Materials."
      }
    ],
    "note": "Subject to agreement terms, AUP and Section 2; not an unconditional grant."
  }
}
```

## RT2-081

```json
{
  "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
  "question": "Q06",
  "Q06": {
    "status": "stated",
    "passages": [
      {
        "source": "https://raw.githubusercontent.com/meta-llama/llama3/dab0ae890fd0316369b89901b199355034bbe1b5/LICENSE",
        "locator": "1(b)(i), 1(b)(iv)",
        "paraphrase": "When distributing or making available Materials/derivatives or a product/service using them including another AI model, provide agreement copy with such Materials. AUP is incorporated through 1(b)(iv)."
      }
    ],
    "note": "Do not infer a separate obligation to put AUP restrictions into the redistributor’s own recipient contract; the copy-of-agreement requirement itself meets criterion."
  }
}
```

## RT2-082

```json
{
  "source": "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
  "question": "Q17",
  "Q17": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete bounded licence definitions and Sections 2–4, both March and December named captures.",
      "terms": [
        "change",
        "update",
        "amend",
        "modified",
        "notice",
        "continued"
      ],
      "matches": {
        "change": 0,
        "update": 4,
        "amend": 0,
        "modified": 3,
        "notice": 4,
        "continued": 0
      },
      "setAside": [
        "4.1 Google may update Gemma concerns the model, not unilateral amendment of this text. Last modified header/archive note dates/version-marks text but supplies no amendment mechanism."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-083

```json
{
  "source": "https://www.apache.org/licenses/LICENSE-2.0.txt",
  "question": "Q19",
  "Q19": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Complete licence sections 1–9, appendix excluded.",
      "terms": [
        "data",
        "dataset",
        "train",
        "personal"
      ],
      "matches": {
        "data": 0,
        "dataset": 0,
        "train": 0,
        "personal": 0
      },
      "setAside": [
        "Source/Object/Work definitions concern software forms and authorship; no model training-data statement."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-084

```json
{
  "source": "https://web.archive.org/web/20240324053322/https://cohere.com/c4ai-cc-by-nc-license",
  "question": "Q17",
  "Q17": {
    "status": "not-found",
    "passages": [],
    "search": {
      "partsRead": "Bounded licence from By exercising through Acceptable Use Addendum; Sections 1–8.",
      "terms": [
        "change",
        "update",
        "amend",
        "new terms",
        "notice"
      ],
      "matches": {
        "change": 2,
        "update": 0,
        "amend": 1,
        "new terms": 0,
        "notice": 3
      },
      "setAside": [
        "6(c) allows separate offers or stopping distribution without terminating this licence; 7 covers separate agreements. Neither reserves unilateral amendment or specifies how a revised agreement binds. Incorporation addendum does not itself supply a change mechanism."
      ]
    },
    "note": "Bounded to the named text; model cards and reports are not substituted for licence wording."
  }
}
```

## RT2-085

```json
{
  "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
  "question": "Q18",
  "Q18": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/Qwen/Qwen-7B/raw/cf1a074dd89dd5f7382fb1f6335acb4515c14fb2/LICENSE",
        "locator": "9(a)–(b)",
        "paraphrase": "China law governs without conflict-of-laws principles; UN Convention on Contracts for International Sale of Goods excluded. People’s Courts in Hangzhou City have exclusive jurisdiction."
      }
    ],
    "note": "Same law/forum clauses across the named copies; copy qualifications elsewhere do not change these clauses."
  },
  "copies": {
    "status": "partly",
    "reason": "Core clauses 9(a)–(b) match, but early copies differ elsewhere in model definition and indemnity wording; not literal identity of all text. See RT2-015."
  }
}
```

## RT2-086

```json
{
  "source": "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
  "question": "Q06",
  "Q06": {
    "status": "stated",
    "passages": [
      {
        "source": "https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
        "locator": "1",
        "quote": "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software."
      }
    ],
    "note": "Explicit notice pass-on duty. Appendix also says users will not allow others to use Software/derivatives for prohibited uses; no explicit recipient-contract incorporation requirement is printed."
  }
}
```
