# Coordinator's targeted rechecks (2026-11-18)

Not a fresh-context audit: one coordinator (Claude) drafted and rechecked. The cross-family check is the independent check.

- **Row counts** of the 18 .docx lists recounted from the XML (`<w:tr>` rows with a filing number): all agree with the text-layer counts.
- **Batch 19 (PDF): corrected.** A first count from the plain text layer gave 795 rows; role cells broken across lines were missed. Recounted from the layout text layer: 842 rows (731 service providers, 111 technical supporters), matching 842 filing numbers and the last row number. Fixed in the generator before merging.
- **Row positions** of all 17 deep-synthesis entries checked against the XML: algorithm, entity and filing number match the row number given.
- **Per-entity row counts** recounted from the XML: identical.
- **Tool defects fixed:** the merge dropped entities referenced only through `attributes.listedEntity`; the check now validates `listedEntity`.
- **Yi agreement:** the admitted paraphrase of the check's reading ("licence period begins after the form is submitted") is corrected: the licence runs from the day the completed form is sent by e-mail, permanently, subject to a two-yearly notice.
