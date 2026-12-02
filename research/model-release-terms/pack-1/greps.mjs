// Prints, for each source key, whether each pattern occurs in its slice: node greps.mjs "<startRe>" "<endRe>" key1,key2 pat1 pat2 ...
process.argv.splice(2, 0, 'none');
const T = await import('./tools.mjs');
process.argv.splice(2, 1);
const [start, end, keys, ...pats] = process.argv.slice(2);
for (const k of keys.split(',')) {
  let t = T.cachedText(k) ?? '';
  const a = start ? t.search(new RegExp(start, 'i')) : 0;
  if (a >= 0) t = t.slice(a);
  const b = end ? t.search(new RegExp(end, 'i')) : -1;
  if (b >= 0) t = t.slice(0, b);
  const flat = t.replace(/\s+/g, ' ');
  console.log(
    `${k} (${T.words(flat)} w): ` +
      pats
        .map((p) => {
          const m = flat.match(new RegExp(p, 'i'));
          return `[${p}] ${m ? '…' + flat.slice(Math.max(0, m.index - 60), m.index + 90) + '…' : '-'}`;
        })
        .join('\n   '),
  );
}
