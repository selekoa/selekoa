/**
 * The reader text of "Papers the record cites", which only its page, its
 * exports and the release read (shared code reads ./key-papers.ts). Facts
 * about the selection are from the pack report
 * (review/key-papers-pack-2026-10-28.md) and the admission record
 * (review/key-papers-admission-2026-10-31.md).
 */
export const keyPapersText = {
  introduction:
    'Each work is listed on one of two bases, set on 2026-10-28 and stated below. Neither basis is a judgement of importance, influence or quality. Works are listed by the date of their earliest recorded version, never by a count. Each entry gives the work’s recorded versions, its authors as printed, what the work says it contributes in its own words, and its basis.',
  basis1Label: 'Basis 1: cited by at least five dataset documents',
  basis1Note:
    'The count is recomputed from the stored citation records at each release; the works were entered on the count of 2026-10-28. Each citing document is listed under its work, and each citation opens its record.',
  basis2Label: 'Basis 2: a citation index’s count',
  basis2Note:
    'The index’s rank is the work’s place in its results for the query, sorted by citation count. Places held by works on basis 1, or passed over (software descriptions, textbooks, works outside machine learning, surveys of a field and two index anomalies), are not listed here. The count and the rank are the index’s on the retrieval date and are not recomputed.',
  dateNote:
    'A work’s date is that of its earliest recorded version (an arXiv submission, a working paper, a conference or journal version, or a publisher’s date), as stored. Where a year-only or month-only date falls in the same year or month as a more precise one, the more precise date is shown, since the coarser one does not establish an earlier version. A citation to a work does not identify which version the citing author read.',
  dateOrderNote:
    'A work dated only to a year is listed before works of the same year dated to the month or day, and a work dated to a month before those of the same month dated to the day; the dates do not establish that order. Works with no dated version are listed last.',
  contributionNote:
    'What the work says it contributes, quoted from the version each record names. Where the passage includes the work’s own claim to priority or novelty, the claim is the work’s; Selekoa does not assess it.',
  noContribution:
    'No record of what the work says it contributes: for the research pack its text could not be retrieved or had no usable text layer.',
  thoughtNote:
    'Where a propositions collection holds records of the same text, the link opens that collection at a record of the text.',
  creditsLabel: 'Texts in the record that credit this work',
  creditsNote:
    'Each record quotes or paraphrases a dataset text’s own sentence attributing an argument, a term, a finding or an approach to the work, with the kind of attribution. A credit records what the later text says; it does not establish that the work was the source, and a citation alone is not a credit.',
  recordsNote:
    'In Selekoa’s releases this collection’s records are those of the admission of 2026-10-31 that entered these works (IDs beginning “kp-”): the works’ stated contributions, their citations, authorship and credits. The counts and lists on this page also take in the citation and credit records of other admissions that name a listed work.',
  limits: [
    'A basis-1 count is a lower bound and a property of the dataset, not of the work. It counts only documents in Selekoa’s record whose retrieved text cites the work and for which a citation record is stored. On 2026-10-28, 60 of the 567 texts searched could not be read, and texts shared by several records were not counted.',
    'The threshold of five decides what is listed. On 2026-10-28, 54 works were cited by four dataset documents and are not listed; their list is in the research pack. Absence from this page says nothing about a work.',
    'A basis-2 count is one index’s count on one date. Indexes count citations differently and their counts change. It measures citations in that index, not quality or influence.',
    'Authors are listed as printed in the byline of the version read. A printed name is not matched to a person unless an authorship record links them.',
    'A work’s own description of its contribution is the work’s claim. A record says what the text states, not whether it is right or whether its claim to priority holds.',
  ],
};
