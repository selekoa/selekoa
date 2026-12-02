# Part D: retrieval, releases and omissions

Brief of 2026-11-26. Report what you find; do not answer the questions for texts outside Part A unless you retrieve one that the pack does not list.

## Releases under shared licences

For each release, say which licence its own files or metadata name, and whether the licence file differs from the standard text beyond the copyright line.

- Google: Gemma 4 (2026), for example google/gemma-4-26B-A4B-it. Sources: https://huggingface.co/google/gemma-4-26B-A4B-it/raw/4d7ae4984b7db7de8f8457170b3f1a419ee76d52/README.md ; https://gemma.ai/resources/apache-2.md.txt
- Mistral AI: Mistral 7B (mistralai/Mistral-7B-v0.1, first commit 2023-09-20). Sources: https://huggingface.co/mistralai/Mistral-7B-v0.1/raw/27d67f1b5f57dc0953326b2601d68371d40ea8da/README.md
- Mistral AI: Mistral Small 3 (mistralai/Mistral-Small-24B-Base-2501, first commit 2025-01-23). Sources: https://huggingface.co/mistralai/Mistral-Small-24B-Base-2501/raw/b0a2e4ed093c26997495ae625528f81ea04b749f/README.md
- Alibaba (Qwen): Qwen2-7B (2024-06), one of the Qwen2 sizes outside the Tongyi Qianwen licence. Sources: https://huggingface.co/Qwen/Qwen2-7B/raw/453ed1575b739b5b03ce3758b23befdb0967f40e/LICENSE
- Alibaba (Qwen): Qwen3 (Qwen/Qwen3-235B-A22B, first commit 2025-04-27). Sources: https://huggingface.co/Qwen/Qwen3-235B-A22B/raw/8efa61729e24bd65b1d152b5ab5409052aa80e65/LICENSE
- DeepSeek: DeepSeek-R1 (2025-01-20). Sources: https://huggingface.co/deepseek-ai/DeepSeek-R1/raw/56d4cbbb4d29f4355bab4b9a39ccb717a14ad5ad/LICENSE
- DeepSeek: DeepSeek-V3-0324 (2025-03-24). Sources: https://huggingface.co/deepseek-ai/DeepSeek-V3-0324/raw/e9b33add76883f293d6bf61f6bd89b497e80e335/LICENSE
- OpenAI: gpt-oss-120b and gpt-oss-20b (2025-08). Sources: https://huggingface.co/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/LICENSE ; https://huggingface.co/openai/gpt-oss-120b/raw/b5c939de8f754692c1647ca79fbf85e8c1e70f8a/README.md
- xAI: Grok-1 (2024-03-17). Sources: https://raw.githubusercontent.com/xai-org/grok-1/be76c959faa3ee0a6b5fa6770b793ab6e7c9abab/LICENSE.txt
- Microsoft: Phi-2, relicensed (commit 7e10f3ea, 2024-01-05). Sources: https://huggingface.co/microsoft/phi-2/raw/7e10f3ea09c0ebd373aebc73bc6e6ca58204628d/LICENSE
- Microsoft: Phi-4 (microsoft/phi-4, first commit 2024-12-11). Sources: https://huggingface.co/microsoft/phi-4/raw/2db69c1c3e91a05d2c64a3185acfbaf36f744e25/LICENSE

## Not retrieved by the preparer

- None recorded.

## Omissions to test

Say whether any of these hides a licence text or edition in scope (a licence of Meta, Google, Mistral, Alibaba, DeepSeek, OpenAI, xAI, Cohere or Microsoft from February 2023, or a Chinese developer’s licence already in the dataset) that the pack should have read.

- (meta) Hugging Face copies of the Llama licences (gated) were not read; the GitHub files are the copies of record. Live licence pages at llama.com were not compared; the files are pinned.
- (meta) Code Llama and Llama Guard releases use their generation’s licence; no separate text was looked for.
- (google) Kaggle and Hugging Face copies of the Gemma terms (gated) were not read; Google’s own pages and captures are the copies of record.
- (google) Captures between 2024-05-10 and 2025-03-03, and between 2025-03-27 and 2026-04-02, were sampled (first, middle, last), not read one by one.
- (mistral) Other Mistral releases under per-release licence files (for example Voxtral TTS, whose metadata gives cc-by-nc-4.0) were not compared beyond the three listed in the inventory.
- (mistral) Mistral’s Usage Policy is not read with any open-weight licence: from its November 2025 edition it says it does not apply to Mistral’s open models (Pack 1).
- (alibaba) The Qwen-Image-2.1 licence file (2026), which the inventory says carries the research licence’s metadata name, was not compared.
- (alibaba) Qwen releases under the licences were not listed model by model; the texts are read from one representative repository each (and, for the 2023 agreement, two more copies).
- (deepseek) Hugging Face copies of the licence (DeepSeek-V2, V2.5, VL2 and others) were not compared one by one; the two GitHub copies, eleven months apart, are identical.
- (xai) Whether other xAI releases are designated under the xAI Community License was not looked for; only xai-org/grok-1 and xai-org/grok-2 are on Hugging Face.
- (cohere) Model cards of the Command R and Aya releases that name this licence were not read; the Hugging Face repositories are gated.
- (cohere) The plain Creative Commons Attribution-NonCommercial 4.0 licence, without Cohere’s addendum (used for some other releases, for example by Mistral’s Voxtral TTS metadata), is not a text of this pack.
- (microsoft) Whether the same Microsoft Research License text accompanied Phi-1 and Phi-1.5 before their MIT files of January 2024 was not established; their repositories hold no earlier licence file.
- (shared) Release statements are representative, not exhaustive: one or two releases per developer, read at the repository head unless a commit is named.
- (shared) The Creative Commons Attribution-NonCommercial 4.0 licence without Cohere’s addendum is not answered as a shared text.
