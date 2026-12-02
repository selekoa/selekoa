# Blind answers: 06-fsf

Checker: OpenAI GPT-6 (Codex; exact serving build not exposed). Date: 2026-11-27.

Final blind item. The announcement byline, the technical report’s acknowledgements and the personal bibliography are distinct attribution evidence.

## HP-F001

**post**

```json
{
  "url": "https://deepmind.google/blog/introducing-the-frontier-safety-framework/",
  "title": "Introducing the Frontier Safety Framework",
  "date": "2024-05-17",
  "datePassage": "May 17, 2024",
  "byline": [
    "Anca Dragan",
    "Helen King",
    "Allan Dafoe"
  ],
  "bylinePassage": "Anca Dragan, Helen King and Allan Dafoe",
  "locator": "Article heading, date and byline",
  "bodyPassage": "Today, we are introducing our Frontier Safety Framework — a set of protocols for proactively identifying future AI capabilities that could cause severe harm"
}
```

**separateText**

```json
{
  "verdict": true,
  "reason": "The announcement has its own title, date, three-person byline and explanatory prose, and links out to a separately titled seven-page technical framework. Shared subject matter and institutional publication do not make the two texts one document. Preserve a relation between the announcement and the specific framework version."
}
```

**framework**

```json
{
  "url": "https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/introducing-the-frontier-safety-framework/fsf-technical-report.pdf",
  "title": "Frontier Safety Framework",
  "version": "1.0",
  "titlePassage": "Frontier Safety Framework … Version 1.0",
  "locator": "PDF p. 1; all seven pages inspected",
  "conventionalIndividualAuthorByline": false,
  "namedContributorCredits": true,
  "creditSections": [
    {
      "section": "Acknowledgements",
      "locator": "PDF p. 7",
      "kind": "developed by",
      "passage": "The Frontier Safety Framework was developed by Lewis Ho, Rohin Shah, Celine Smith",
      "names": [
        "Lewis Ho",
        "Rohin Shah",
        "Celine Smith",
        "Seb Farquhar",
        "Seb Krier",
        "Dave Orr",
        "Max Poletto",
        "Claudia van der Salm"
      ]
    },
    {
      "section": "Acknowledgements",
      "locator": "PDF p. 7",
      "kind": "under the leadership of",
      "passage": "under the leadership of Allan Dafoe, Helen King, Tom Lue, Nicklas Lundblad, Demis Hassabis, Anca Dragan, and Shane Legg.",
      "names": [
        "Allan Dafoe",
        "Helen King",
        "Tom Lue",
        "Nicklas Lundblad",
        "Demis Hassabis",
        "Anca Dragan",
        "Shane Legg"
      ]
    }
  ],
  "qualification": "No conventional personal author list is printed with the title. The PDF nevertheless explicitly credits individuals for development and leadership, and names additional contributors. Saying it contains no individual credits would be false. Do not automatically convert development, leadership or thanked-contributor credits into identical authorship relations."
}
```

**identifyingSources**

```json
[
  {
    "url": "https://www.allandafoe.com/research",
    "passage": "Dragan, Anca, Helen King, Allan Dafoe. (2024). Frontier Safety Framework v1.0 blog",
    "locator": "Governance of AI, selected work item 6",
    "basis": "Named personal research page explicitly lists the post with the three people, and links it."
  },
  {
    "url": "https://www.allandafoe.com/research",
    "passage": "Google DeepMind. (2024). Frontier Safety Framework technical report.",
    "locator": "Nested item under the blog entry",
    "basis": "The same page separately lists the corporate technical report."
  }
]
```

**note**

```json
"The post’s intended implementation date is a commitment stated in 2024, not evidence of realization. No employment title or present appointment is inferred from the byline or leadership acknowledgement. PDF text extraction damaged some ligatures; the title, credit structure and decisive passages are readable, and no damaged character is used to decide authorship."
```

## Retrieval

See the cumulative per-request register in answers.json. Cached sources were reused without new HTTP requests. Search results were discovery aids only. No bot check or CAPTCHA was passed.
