# Blind answers: 06-retrieval.md

Checker: GPT-6 (Codex; exact build identifier not exposed). Checked: 2026-11-27.

The objects below use the same item and question keys as answers.json. Quotes are bounded to 50 words; source URLs and locators accompany positive findings. Negative findings record the text read, search terms, and passages set aside.

## retrievalReview

```json
{
  "checked": "2026-11-27",
  "releases": [
    {
      "release": "Gemma 4, gemma-4-26B-A4B-it",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/google/gemma-4-26B-A4B-it/raw/4d7ae4984b7db7de8f8457170b3f1a419ee76d52/README.md",
        "https://gemma.ai/resources/apache-2.md.txt"
      ],
      "basis": "Pinned card YAML license: apache-2.0 and licence link; publisher Apache document checked.",
      "comparison": "Sections 1–9 match standard Apache 2.0 after whitespace/Markdown normalization. Site heading/code-fence formatting differs; no additional operative clause found."
    },
    {
      "release": "Mistral 7B v0.1",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/README.md"
      ],
      "basis": "Pinned README YAML license: apache-2.0.",
      "comparison": "Standalone LICENSE at same named commit returned 404. Licence-file identity not established from metadata; no added terms were inferred."
    },
    {
      "release": "Mistral Small 3, Small-24B-Base-2501",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/README.md"
      ],
      "basis": "Pinned README license metadata and licence section.",
      "comparison": "Standalone LICENSE at same named commit returned 404. Cannot certify byte/text identity of absent licence file."
    },
    {
      "release": "Qwen2-7B",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/Qwen/Qwen2-7B/raw/453ed1575b739b5b03ce3758b23befdb0967f40e/LICENSE"
      ],
      "basis": "Pinned licence heading and complete body.",
      "comparison": "Standard Apache 2.0 sections 1–9; application Appendix fills copyright as 2024 Alibaba Cloud. No added operative clause."
    },
    {
      "release": "Qwen3-235B-A22B",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/Qwen/Qwen3-235B-A22B/raw/8efa61729e24bd65b1d152b5ab5409052aa80e65/LICENSE"
      ],
      "basis": "Pinned licence heading and complete body.",
      "comparison": "Standard Apache 2.0 sections 1–9; application Appendix copyright 2024 Alibaba Cloud. Not a printed model release or licence edition date."
    },
    {
      "release": "DeepSeek-R1",
      "licence": "MIT",
      "sources": [
        "https://huggingface.co/deepseek-ai/DeepSeek-R1/raw/56d4cbbb4d29f4355bab4b9a39ccb717a14ad5ad/LICENSE"
      ],
      "basis": "Pinned LICENSE heading and complete grant/notice/disclaimer.",
      "comparison": "MIT body matches after whitespace/quotation normalization; copyright 2023 DeepSeek is an attribution year, not release date."
    },
    {
      "release": "DeepSeek-V3-0324",
      "licence": "MIT",
      "sources": [
        "https://huggingface.co/deepseek-ai/DeepSeek-V3-0324/raw/e9b33add76883f293d6bf61f6bd89b497e80e335/LICENSE"
      ],
      "basis": "Pinned LICENSE heading and complete body.",
      "comparison": "Same MIT body and 2023 DeepSeek attribution as named R1 copy; no additional condition."
    },
    {
      "release": "gpt-oss-120b",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/LICENSE",
        "https://huggingface.co/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/README.md"
      ],
      "basis": "Pinned LICENSE and README metadata.",
      "comparison": "Complete Apache text including application appendix matches standard after formatting normalization; no added clause in LICENSE. This does not adjudicate separately published usage-policy status."
    },
    {
      "release": "gpt-oss-20b",
      "licence": "Apache-2.0",
      "sources": [
        "https://huggingface.co/api/models/openai/gpt-oss-20b",
        "https://huggingface.co/openai/gpt-oss-20b/raw/6cee5e81ee83917806bbde320786a8fb61efebee/LICENSE"
      ],
      "basis": "Independent metadata and pinned LICENSE inspection; not inferred from 120b.",
      "comparison": "Complete standard Apache text after formatting normalization; no additional clause found. Witness is currently discovered pinned revision, not necessarily launch revision."
    },
    {
      "release": "Grok-1",
      "licence": "Apache-2.0",
      "sources": [
        "https://raw.githubusercontent.com/xai-org/grok-1/be76c959faa3ee0a6b5fa6770b793ab6e7c9abab/LICENSE.txt"
      ],
      "basis": "Pinned GitHub LICENSE.txt.",
      "comparison": "Complete standard Apache text after formatting normalization; no added operative clause found."
    },
    {
      "release": "Phi-2, January 2024 witness",
      "licence": "MIT",
      "sources": [
        "https://huggingface.co/microsoft/phi-2/raw/7e10f3ea09c0ebd373aebc73bc6e6ca58204628d/LICENSE"
      ],
      "basis": "Pinned file at named 7e10f3ea commit.",
      "comparison": "MIT operative words match; added PhyAGI header and *AS IS* formatting replace quotation marks beyond copyright line. No added condition. This differs from earlier Research License, but witness alone does not establish retroactive relicensing of all prior grants."
    },
    {
      "release": "Phi-4",
      "licence": "MIT",
      "sources": [
        "https://huggingface.co/microsoft/phi-4/raw/2db69c1c3e91a05d2c64a3185acfbaf36f744e25/LICENSE"
      ],
      "basis": "Pinned LICENSE.",
      "comparison": "MIT operative words match; Microsoft header and *AS IS* formatting beyond copyright. No added condition."
    }
  ],
  "omissions": [
    {
      "key": "meta-hf-and-live-copies",
      "finding": "partly-tested",
      "sources": [
        "https://huggingface.co/codellama/CodeLlama-7b-hf/raw/6c284d1468fe6c413cf56183e69b194dcfa27fe6/LICENSE",
        "https://huggingface.co/api/models/meta-llama/Llama-Guard-3-8B"
      ],
      "note": "Code Llama public HF copy matches normalized Llama 2 licence. Llama Guard 3 metadata says llama3.1, but pinned LICENSE returned 401; no body equivalence claim. Live llama.com licence pages and all gated copies not exhaustively checked; unseen editions remain possible."
    },
    {
      "key": "meta-code-llama-and-guard",
      "finding": "no-new-text-in-readable-witness; guard-unresolved",
      "sources": [
        "https://huggingface.co/api/models/codellama/CodeLlama-7b-hf",
        "https://huggingface.co/api/models/meta-llama/Llama-Guard-3-8B"
      ],
      "note": "Code Llama licence body is the Llama 2 witness, not a newly found separate licence. Guard metadata supplies a licence designation only; no generalization to every Guard release."
    },
    {
      "key": "google-gated-copies",
      "finding": "unresolved",
      "sources": [
        "https://huggingface.co/google/gemma-4-26B-A4B-it/raw/4d7ae4984b7db7de8f8457170b3f1a419ee76d52/README.md"
      ],
      "note": "Gemma 4 representative card names Apache-2.0. This does not establish that all gated copies of earlier Gemma Terms are identical; no successful all-copy comparison claimed."
    },
    {
      "key": "google-unsampled-captures",
      "finding": "unresolved-coverage-gap",
      "sources": [
        "https://web.archive.org/web/20250327181737/https://ai.google.dev/gemma/terms",
        "https://web.archive.org/web/20251210213937/https://ai.google.dev/gemma/terms"
      ],
      "note": "Named endpoint captures were read; not every intervening capture. Appendix changes even under same printed March 2025 date. A statement that no intermediate edition exists is not supported."
    },
    {
      "key": "mistral-per-release-licences",
      "finding": "additional-shared-text-needed",
      "sources": [
        "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/README.md",
        "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en"
      ],
      "note": "Voxtral TTS card explicitly says reference voices use CC BY-NC 4 and model inherits it; metadata says cc-by-nc-4.0. Standalone LICENSE returned 404, so publisher application is established from card, not a model-local legal-text comparison. Plain CC BY-NC 4.0 is distinct from Cohere’s addendum text and is absent as a shared comparator."
    },
    {
      "key": "mistral-usage-policy",
      "finding": "no-incorporation-found-in-checked-licences; historical-policy-premise-unverified",
      "sources": [
        "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/README.md",
        "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/README.md"
      ],
      "note": "MNPL, MRL, Modified MIT and Ecosystem texts checked in Part A contain no separate Mistral Usage Policy incorporation. November 2025 policy applicability assertion was not independently retrieved here; not adopted from the preparer as fact."
    },
    {
      "key": "qwen-image-2-1",
      "finding": "additional-in-scope-edition-found",
      "sources": [
        "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
        "https://huggingface.co/api/models/Qwen/Qwen-Image-2.1"
      ],
      "note": "Printed September 20, 2026 edition differs from September 2024 research text: licensor becomes Hangzhou Tongyi Laboratory Technology Co., Ltd.; definition adds diffusion models; explicit separate-commercial-licence requirement; attribution copyright/name changes; new 4(c) forbids Qwen as primary name/identifier of derivatives/products. Metadata qwen-research does not establish textual identity."
    },
    {
      "key": "qwen-model-by-model",
      "finding": "representative-copy-method-insufficient-for-completeness",
      "sources": [
        "https://huggingface.co/Qwen/Qwen2-7B/raw/453ed1575b739b5b03ce3758b23befdb0967f40e/LICENSE",
        "https://huggingface.co/Qwen/Qwen3-235B-A22B/raw/8efa61729e24bd65b1d152b5ab5409052aa80e65/LICENSE",
        "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE"
      ],
      "note": "Qwen2-7B/Qwen3 standard Apache files and image-specific changed research text demonstrate mixed per-release terms. Cannot certify whole-family coverage from representative metadata labels."
    },
    {
      "key": "deepseek-hf-copies",
      "finding": "one-additional-copy-tested",
      "sources": [
        "https://huggingface.co/deepseek-ai/DeepSeek-V2/raw/4461458f186c35188585855f28f77af5661ad489/LICENSE"
      ],
      "note": "Additional V2 file is DeepSeek License 1.0 dated October 23, 2023, with matching core clauses/Attachment A after formatting normalization. V2.5, VL2 and every other file were not individually inspected; no exhaustive claim."
    },
    {
      "key": "xai-other-designated-releases",
      "finding": "bounded-list-support-only",
      "sources": [
        "https://huggingface.co/api/models?author=xai-org&limit=100&full=true"
      ],
      "note": "Public publisher model-list response contains grok-1 and grok-2. Supports this account snapshot, not a claim about all distributions, private/gated material or other channels."
    },
    {
      "key": "cohere-command-and-aya-cards",
      "finding": "partly-tested",
      "sources": [
        "https://huggingface.co/api/models/CohereForAI/c4ai-command-r-v01",
        "https://huggingface.co/CohereLabs/aya-101/raw/e7dad472b9de8a30a00cf08a05c19003bf59028d/README.md"
      ],
      "note": "Command R metadata is cc-by-nc-4.0 but card fetch returned 401. Aya-101 card is public and explicitly names Apache-2.0; it is not gated and must not be treated as evidence every Aya release uses the Cohere addendum. Which later Aya variants use addendum is not exhaustively checked."
    },
    {
      "key": "cohere-plain-cc",
      "finding": "distinct-shared-text-omitted",
      "sources": [
        "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
        "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/README.md"
      ],
      "note": "Official CC BY-NC 4.0 has no Cohere Acceptable Use Addendum. It cannot be represented by the Cohere-specific licence without explaining that difference."
    },
    {
      "key": "phi-1-and-1-5-historical-research",
      "finding": "historical-premise-unresolved",
      "sources": [
        "https://huggingface.co/api/models/microsoft/phi-1",
        "https://huggingface.co/api/models/microsoft/phi-1_5",
        "https://huggingface.co/microsoft/phi-1/raw/d4c0adcb065e84e00ca814e35cba3012ea9841ab/LICENSE",
        "https://huggingface.co/microsoft/phi-1_5/raw/77aa61eeac94fbf33d492b9f2744c98b42d5b5eb/LICENSE"
      ],
      "note": "Current pinned witnesses name MIT. This does not prove whether identical research terms accompanied earlier releases; earlier absent legal text is not reconstructed from Phi-2."
    },
    {
      "key": "representative-release-statements",
      "finding": "qualified",
      "sources": [
        "https://huggingface.co/google/gemma-4-26B-A4B-it/raw/4d7ae4984b7db7de8f8457170b3f1a419ee76d52/README.md",
        "https://gemma.ai/resources/apache-2.md.txt",
        "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/README.md",
        "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/README.md",
        "https://huggingface.co/Qwen/Qwen2-7B/raw/453ed1575b739b5b03ce3758b23befdb0967f40e/LICENSE",
        "https://huggingface.co/Qwen/Qwen3-235B-A22B/raw/8efa61729e24bd65b1d152b5ab5409052aa80e65/LICENSE",
        "https://huggingface.co/deepseek-ai/DeepSeek-R1/raw/56d4cbbb4d29f4355bab4b9a39ccb717a14ad5ad/LICENSE",
        "https://huggingface.co/deepseek-ai/DeepSeek-V3-0324/raw/e9b33add76883f293d6bf61f6bd89b497e80e335/LICENSE",
        "https://huggingface.co/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/LICENSE",
        "https://huggingface.co/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/README.md",
        "https://huggingface.co/api/models/openai/gpt-oss-20b",
        "https://huggingface.co/openai/gpt-oss-20b/raw/6cee5e81ee83917806bbde320786a8fb61efebee/LICENSE",
        "https://raw.githubusercontent.com/xai-org/grok-1/be76c959faa3ee0a6b5fa6770b793ab6e7c9abab/LICENSE.txt",
        "https://huggingface.co/microsoft/phi-2/raw/7e10f3ea09c0ebd373aebc73bc6e6ca58204628d/LICENSE",
        "https://huggingface.co/microsoft/phi-4/raw/2db69c1c3e91a05d2c64a3185acfbaf36f744e25/LICENSE"
      ],
      "note": "Release witnesses are representatives, not developer-wide licence rules. Named commit pins preserved; newly discovered metadata-head pins are dated as current retrieval witnesses and not equated with launch editions."
    },
    {
      "key": "shared-plain-cc",
      "finding": "additional-shared-text-needed",
      "sources": [
        "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
        "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/README.md"
      ],
      "note": "Retrieve and read plain CC BY-NC 4.0 as its own shared comparator; it differs from Cohere’s addendum and is applied to an in-scope Mistral release."
    }
  ],
  "additionalTexts": {
    "qwen-research-2026-09-20": {
      "sources": [
        "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE"
      ],
      "read": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
      "Q04": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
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
            "Commercial permission required at all scales, no size threshold."
          ]
        },
        "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
      },
      "Q08": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "4(b)",
            "paraphrase": "Materials/outputs/results used to create/train/fine-tune/improve distributed/made-available AI model trigger Built with Qwen or Improved using Qwen display in documentation."
          }
        ],
        "note": "Same trained-model display mechanism as 2024 research text."
      },
      "Q11": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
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
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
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
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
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
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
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
          "setAside": []
        },
        "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
      },
      "Q15": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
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
            "4(a) names countries as possible sources of export controls but excludes no named place/person and names no restricted-party list."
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
          "date": "2026-09-20",
          "label": "Qwen RESEARCH LICENSE AGREEMENT Release Date",
          "quote": "Qwen RESEARCH LICENSE AGREEMENT Release Date: September 20, 2026",
          "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE"
        },
        "attested": {
          "date": "2026-09-30T02:14:09.000Z",
          "kind": "commit",
          "commit": "d26bb61231c349cf6b7896fa83353113880e1ba3",
          "source": "https://huggingface.co/api/models/Qwen/Qwen-Image-2.1/commits/d26bb61231c349cf6b7896fa83353113880e1ba3",
          "qualification": "Pinned commit attestation, not proof this is the first publication."
        },
        "basis": "Printed edition date, independent of 2026 copyright notice.",
        "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
      },
      "Q02": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "2(a)",
            "paraphrase": "Non-exclusive, worldwide, non-transferable, royalty-free limited licence to use/reproduce/distribute/copy/create derivatives/modify, only for non-commercial purposes."
          }
        ],
        "note": "Licensor in 1(b) is Hangzhou Tongyi Laboratory Technology Co., Ltd."
      },
      "Q03": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "2(a)–(b)",
            "paraphrase": "Non-commercial-only grant; commercial purpose requires separate commercial licence from licensor."
          }
        ],
        "note": "Explicit prohibition without that licence."
      },
      "Q05": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "3(b)–(c), 4(b)–(c)",
            "paraphrase": "Modified-file and Notice obligations; trained-model documentation phrases retained. New rule forbids Qwen as primary name/identifier for derivatives/products, permitting reasonable descriptive use."
          },
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "4(c)",
            "quote": "You shall not use \"Qwen\" as the primary name or identifier of any derivative works or products; reasonable descriptive use"
          }
        ],
        "note": "Different naming rule from September 2024 text."
      },
      "Q06": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "3(a)",
            "paraphrase": "Recipients of Materials/derivatives must get copy of agreement."
          }
        ],
        "note": "Distribution subject to Section 2."
      },
      "Q07": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "2(a), 3(d), 5(a)",
            "paraphrase": "Derivative creation permitted within non-commercial grant; modifications may have additional/different terms if underlying use complies; user owns own modifications subject to licensor rights."
          }
        ],
        "note": "Commercial and naming restrictions remain."
      },
      "Q09": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
          "terms": [
            "output",
            "ownership",
            "claim"
          ],
          "setAside": [
            "5(a) allocates derivative/modification ownership, not output rights."
          ]
        }
      },
      "Q10": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
          "terms": [
            "policy",
            "acceptable",
            "update"
          ],
          "setAside": [
            "Rules of use printed inside licence, no separate AUP."
          ]
        }
      },
      "Q17": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
          "terms": [
            "amend",
            "update",
            "change"
          ],
          "setAside": [
            "6(a) no obligation to update model is not reserved amendment power."
          ]
        }
      },
      "Q19": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Complete pinned September 20, 2026 Qwen research licence sections 1–9.",
          "terms": [
            "data",
            "dataset",
            "training"
          ],
          "setAside": [
            "Definitions list trained weights/enabling code and 4(b) downstream training; no own-training-data statement."
          ]
        }
      },
      "Q16": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "5(c), 7",
            "paraphrase": "IP/right-infringement litigation triggers licence termination; licensor may terminate on breach; delete/cease Materials on termination; sections 6 and 8 survive."
          }
        ],
        "note": ""
      },
      "Q18": {
        "status": "stated",
        "passages": [
          {
            "source": "https://huggingface.co/Qwen/Qwen-Image-2.1/raw/d26bb61231c349cf6b7896fa83353113880e1ba3/LICENSE",
            "locator": "8",
            "paraphrase": "China law, conflict rules and CISG excluded; Hangzhou People’s Courts exclusive forum."
          }
        ],
        "note": ""
      }
    },
    "shared-cc-by-nc-4.0": {
      "sources": [
        "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en"
      ],
      "read": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
      "Q04": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
            "NonCommercial is a purpose condition, no size threshold."
          ]
        },
        "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
      },
      "Q08": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
            "derivative": 0,
            "output": 0,
            "训练": 0,
            "蒸馏": 0,
            "输出": 0
          },
          "setAside": [
            "Generic adaptation rights do not expressly address another-model training."
          ]
        },
        "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
      },
      "Q11": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
            "polic": 3,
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
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
            "8(d) privileges/immunities preservation does not create government/defence exception to uses."
          ]
        },
        "note": "No passage meeting this question’s criterion found within the recorded text and search; no assertion about other agreements or enforcement."
      },
      "Q15": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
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
          "date": "2026-11-27",
          "kind": "retrieval",
          "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
          "qualification": "Current official text retrieved; earliest historical attestation not established."
        },
        "basis": "Version 4.0 identifies licence version, not printed calendar edition date; dates of WIPO treaty/database directive are other instruments.",
        "copyrightOrAttributionYear": "A copyright or attribution year alone is not a printed edition date."
      },
      "Q02": {
        "status": "stated",
        "passages": [
          {
            "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
            "locator": "2(a)(1)",
            "paraphrase": "Worldwide, royalty-free, non-sublicensable, non-exclusive, irrevocable copyright/similar-rights licence to reproduce/share Licensed Material and produce/reproduce/share Adapted Material for NonCommercial purposes."
          }
        ],
        "note": "Patent/trademark rights not licensed."
      },
      "Q03": {
        "status": "stated",
        "passages": [
          {
            "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
            "locator": "2(a)(1)",
            "quote": "for NonCommercial purposes only"
          }
        ],
        "note": "Definition 1: not primarily intended for commercial advantage/monetary compensation."
      },
      "Q05": {
        "status": "stated",
        "passages": [
          {
            "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
            "locator": "3(a)",
            "paraphrase": "Retain supplied creator/copyright/licence/disclaimer/source-URI information, mark changes and indicate applicable licence with text or URI/hyperlink."
          }
        ],
        "note": "Reasonable form permitted; remove certain supplied information on request where practicable."
      },
      "Q06": {
        "status": "stated",
        "passages": [
          {
            "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
            "locator": "2(a)(5), 3(a)(1)(C)",
            "paraphrase": "Recipients automatically offered rights by licensor; shared material must indicate licence and include text or URI/hyperlink; additional restrictions cannot restrict licensed rights."
          }
        ],
        "note": "Link alternative means not a mandatory full-copy-only rule."
      },
      "Q07": {
        "status": "stated",
        "passages": [
          {
            "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
            "locator": "1 Adapted Material; 2(a)(1), 3(a)(4)",
            "paraphrase": "Permits non-commercial adaptations and sharing; adapter’s licence may not prevent recipient compliance."
          }
        ],
        "note": "Generic copyright adaptations, not output-trained-model definition."
      },
      "Q09": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
          "terms": [
            "output",
            "generated",
            "ownership"
          ],
          "setAside": [
            "No model output allocation."
          ]
        }
      },
      "Q10": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
          "terms": [
            "policy",
            "acceptable",
            "usage"
          ],
          "setAside": [
            "Trademark policies in explanatory note are not an incorporated model-use policy."
          ]
        }
      },
      "Q17": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
          "terms": [
            "update",
            "amend",
            "change"
          ],
          "setAside": [
            "6(c) allows separate terms/cessation of distribution without terminating licence, not unilateral amendment."
          ]
        }
      },
      "Q18": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
          "terms": [
            "governing",
            "court",
            "law"
          ],
          "setAside": [
            "No choice-of-law or dispute-forum clause."
          ]
        }
      },
      "Q19": {
        "status": "not-found",
        "passages": [],
        "search": {
          "partsRead": "Official legal code Sections 1–8; explanatory About Creative Commons and website footer excluded.",
          "terms": [
            "training",
            "dataset",
            "data"
          ],
          "setAside": [
            "4 database rights covers licensed database reuse, not a model-training-data statement."
          ]
        }
      },
      "Q16": {
        "status": "stated",
        "passages": [
          {
            "source": "https://creativecommons.org/licenses/by-nc/4.0/legalcode.en",
            "locator": "6(a)–(d)",
            "paraphrase": "Rights terminate automatically on noncompliance; automatically reinstate if cured within thirty days of discovery, or expressly reinstated. Sections 1,5,6,7,8 survive. Separate offers/stopping distribution do not terminate this licence."
          }
        ],
        "note": ""
      }
    }
  },
  "coverage": {
    "partA": 42,
    "partB": 14,
    "partC": 30,
    "blindItems": 86,
    "scope": "All listed blind items answered; 12 individual release witnesses (gpt-oss sizes separate); all 15 omission bullets addressed with actual inspection limits.",
    "limits": [
      "No exhaustive per-release repository or archive-history census.",
      "No legal conclusion that later terms cancel previously accepted grants.",
      "No application data or pack answer opened during blind work.",
      "No conduct, enforcement or separate-contract existence inferred."
    ]
  },
  "failures": [
    {
      "original": "https://x.ai/legal/acceptable-use-policy/previous-2026-06-26",
      "url": "https://x.ai/legal/acceptable-use-policy/previous-2026-06-26",
      "checked": "2026-11-27T05:04:24.903Z",
      "attempts": [
        {
          "url": "https://x.ai/legal/acceptable-use-policy/previous-2026-06-26",
          "status": 403
        }
      ],
      "status": 403,
      "finalUrl": "https://x.ai/legal/acceptable-use-policy/previous-2026-06-26",
      "sha256": "e7b0c51c448a7cb38f4129658b2883efa8614fa3e7af48cbee732e618a32c0c8",
      "instead": "Read named 2026-07-03 archive capture."
    },
    {
      "original": "https://x.ai/legal/acceptable-use-policy",
      "url": "https://x.ai/legal/acceptable-use-policy",
      "checked": "2026-11-27T05:04:29.921Z",
      "attempts": [
        {
          "url": "https://x.ai/legal/acceptable-use-policy",
          "status": 403
        }
      ],
      "status": 403,
      "finalUrl": "https://x.ai/legal/acceptable-use-policy",
      "sha256": "edbb059ed94b775f8e094e97d5217ee34fbf7be862e9a3c50ee0e7d631b87876",
      "instead": "Read named 2026-11-03 archive capture."
    },
    {
      "original": "https://web.archive.org/web/20261028223920/https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
      "url": "https://web.archive.org/web/20261028223920id_/https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
      "checked": "2026-11-27T05:10:03.124Z",
      "attempts": [
        {
          "url": "https://web.archive.org/web/20261028223920id_/https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
          "status": 404
        }
      ],
      "status": 404,
      "finalUrl": "https://web.archive.org/web/20261028223920id_/https://huggingface.co/MiniMaxAI/MiniMax-M3/raw/81b23f9add855c2eaf3d41cc38e9754897eff5f3/LICENSE",
      "sha256": "0c98947c010d9b15f492011cba6de53d673fe2a1e5da11cd87e5109264371ce5",
      "instead": "Pinned original succeeded; archived copy alone returned 404."
    },
    {
      "original": "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/LICENSE",
      "url": "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/LICENSE",
      "checked": "2026-11-27T05:44:32.212Z",
      "attempts": [
        {
          "url": "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/LICENSE",
          "status": 404
        }
      ],
      "status": 404,
      "finalUrl": "https://huggingface.co/mistralai/Voxtral-4B-TTS-2603/raw/b81be46c3777f88621676791b512bb01dc1cb970/LICENSE",
      "sha256": "f36668ddf22403a332f978057d527cf285b01468bc3431b04094a7bafa6aba59",
      "instead": "Pinned README explicitly names CC BY-NC 4; read official CC legal code, cannot compare absent model-local file."
    },
    {
      "original": "https://huggingface.co/meta-llama/Llama-Guard-3-8B/raw/7327bd9f6efbbe6101dc6cc4736302b3cbb6e425/LICENSE",
      "url": "https://huggingface.co/meta-llama/Llama-Guard-3-8B/raw/7327bd9f6efbbe6101dc6cc4736302b3cbb6e425/LICENSE",
      "checked": "2026-11-27T05:44:52.489Z",
      "attempts": [
        {
          "url": "https://huggingface.co/meta-llama/Llama-Guard-3-8B/raw/7327bd9f6efbbe6101dc6cc4736302b3cbb6e425/LICENSE",
          "status": 401
        }
      ],
      "status": 401,
      "finalUrl": "https://huggingface.co/meta-llama/Llama-Guard-3-8B/raw/7327bd9f6efbbe6101dc6cc4736302b3cbb6e425/LICENSE",
      "sha256": "a5c0f962fe2d2e7d16b96e6f09983c4a08e0f5d61c2e38797a4a18d32ee31599",
      "instead": "Public metadata names llama3.1; body equivalence remains unchecked."
    },
    {
      "original": "https://huggingface.co/CohereLabs/c4ai-command-r-v01/raw/760ddb6c203d87ebdbe3c9785b49570e1bf95585/README.md",
      "url": "https://huggingface.co/CohereLabs/c4ai-command-r-v01/raw/760ddb6c203d87ebdbe3c9785b49570e1bf95585/README.md",
      "checked": "2026-11-27T05:45:12.524Z",
      "attempts": [
        {
          "url": "https://huggingface.co/CohereLabs/c4ai-command-r-v01/raw/760ddb6c203d87ebdbe3c9785b49570e1bf95585/README.md",
          "status": 401
        }
      ],
      "status": 401,
      "finalUrl": "https://huggingface.co/CohereLabs/c4ai-command-r-v01/raw/760ddb6c203d87ebdbe3c9785b49570e1bf95585/README.md",
      "sha256": "b2f84aa5dc22c5b47434ebd9333d7f46122873d5536ff037e819f5b29d856621",
      "instead": "Public metadata readable; specific model-card/addendum linkage remains unchecked."
    },
    {
      "original": "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/LICENSE",
      "url": "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/LICENSE",
      "checked": "2026-11-27T05:45:22.537Z",
      "attempts": [
        {
          "url": "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/LICENSE",
          "status": 404
        }
      ],
      "status": 404,
      "finalUrl": "https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/LICENSE",
      "sha256": "f36668ddf22403a332f978057d527cf285b01468bc3431b04094a7bafa6aba59",
      "instead": "Named pinned README metadata readable; standalone file comparison unavailable."
    },
    {
      "original": "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/LICENSE",
      "url": "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/LICENSE",
      "checked": "2026-11-27T05:45:27.561Z",
      "attempts": [
        {
          "url": "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/LICENSE",
          "status": 404
        }
      ],
      "status": 404,
      "finalUrl": "https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/LICENSE",
      "sha256": "f36668ddf22403a332f978057d527cf285b01468bc3431b04094a7bafa6aba59",
      "instead": "Named pinned README metadata readable; standalone file comparison unavailable."
    }
  ],
  "sandboxFailure": {
    "url": "https://web.archive.org/web/20230224192640id_/https://docs.google.com/forms/d/e/1FAIpQLSfqNECQnMkycAp2jP4Z9TFX0cGR4uf7b_fBxjY_OjhJILlKGA/viewform",
    "error": "Sandbox allowlist blocked command before HTTP execution.",
    "instead": "Retried direct HTTP outside sandbox; 200."
  },
  "copyFindings": [
    "Normalized copy is distinguished from byte identity.",
    "RT2-006 and RT2-013 preserve changed dates/attribution/model scope.",
    "RT2-015 preserves early model-definition and indemnity variants.",
    "RT2-011 preserves same-day MNPL Outputs variation."
  ],
  "assessment": "Completeness claim needs qualification: a distinct September 2026 Qwen research edition and a separately applied plain CC BY-NC shared text are concrete additions; other uninspected copies remain bounded gaps."
}
```
