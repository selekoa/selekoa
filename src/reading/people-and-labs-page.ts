/**
 * The address, title and question of "People and labs", apart from its
 * reader text and lab families (./people-and-labs.ts), so that the hubs, the
 * start page and page titles, whose code loads with the start page, can name
 * it without its text (maintainer decision 3 of 2026-11-15).
 */
export const peopleAndLabsId = 'people-and-labs';
export const peopleAndLabsTitle =
  'People and labs: founders, roles, arrivals and departures';
/** The short name the hub and the start page use for the page. */
export const peopleAndLabsShortTitle = 'People and labs';
/** The page's question, also its description for search engines. */
export const peopleAndLabsQuestion =
  'For each AI laboratory in the records, who is credited as a founder, who is recorded in which leading role and when, whose new role, departure or step-down was announced, and what reason the person or the organisation stated?';
/** The page's rows as a CSV file, written by the build beside the page. */
export const peopleAndLabsCsvPath = `/labs/${peopleAndLabsId}.csv`;

/** The People index: every person named in the records. */
export const peopleIndexTitle = 'People index';
export const peopleIndexQuestion =
  'Who is named in the records, in how many records, and what is the latest dated role a record gives for each person?';
