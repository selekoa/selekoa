/**
 * The earliest of a work's recorded dates, as stored. A year-only or
 * month-only date does not establish an earlier version than a more precise
 * date within it (Crossref's "2022" beside arXiv's "2022-03-04"), so the
 * more precise date is taken: the earliest date, then the earliest date
 * within it, and so on.
 */
export function earliestDate(dates: (string | null | undefined)[]) {
  const all = [...new Set(dates.filter((d): d is string => !!d))].sort();
  let date = all[0];
  if (date === undefined) return null;
  for (;;) {
    const finer = all.find((d) => d.startsWith(date + '-'));
    if (!finer) return date;
    date = finer;
  }
}
