import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Run against the index before committing. Extra private identifiers can be supplied
// only for the current process through SELEKOA_PRIVATE_TERMS (pipe-separated).
const gitOptions = [
  '-c',
  `safe.directory=${process.cwd().replaceAll('\\', '/')}`,
];
// One `ls-files --stage` lists each indexed path with its blob, and one
// `cat-file --batch` returns every blob, instead of one Git process per file.
const entries = execFileSync('git', [...gitOptions, 'ls-files', '-s', '-z'], {
  encoding: 'utf8',
  maxBuffer: 256 * 1024 * 1024,
})
  .split('\0')
  .filter(Boolean)
  .map((line) => {
    const tab = line.indexOf('\t');
    return {
      blob: line.slice(0, tab).split(' ')[1],
      file: line.slice(tab + 1),
    };
  });
// A path and blob that passed this exact scanner, with the same private terms
// and published contact, pass again; they are skipped unless
// SELEKOA_PRIVACY_FULL=1. The cache lives in Git's own directory, untracked.
let publishedContact;
try {
  publishedContact = JSON.parse(
    readFileSync('site.config.json', 'utf8'),
  ).contact;
} catch {
  // No site configuration here (for example in the scanner's own test).
}
const cacheKey = createHash('sha256')
  .update(readFileSync(fileURLToPath(import.meta.url)))
  .update('\0' + (process.env.SELEKOA_PRIVATE_TERMS ?? ''))
  .update('\0' + (publishedContact ?? ''))
  .digest('hex')
  .slice(0, 16);
const gitDir = execFileSync(
  'git',
  [...gitOptions, 'rev-parse', '--git-common-dir'],
  { encoding: 'utf8' },
).trim();
const cachePath = join(gitDir, `selekoa-privacy-pass-${cacheKey}.txt`);
const useCache = process.env.SELEKOA_PRIVACY_FULL !== '1';
const passedBefore = new Set();
if (useCache && existsSync(cachePath))
  for (const line of readFileSync(cachePath, 'utf8').split('\n'))
    if (line) passedBefore.add(line);
const cacheLine = (e) => `${e.blob}\t${e.file}`;
const toScan = entries.filter((e) => !passedBefore.has(cacheLine(e)));
const files = toScan.map((e) => e.file);
// A scan with nothing cached (a fresh clone, or SELEKOA_PRIVACY_FULL=1) reads
// every blob, more than 2 GB, which is over Node's buffer limit. The blobs are
// read in parts of at most `partBytes`, by the sizes `--batch-check` gives,
// and each part is scanned before the next is read.
const partBytes = 256 * 1024 * 1024;
const blobInput = (list) => list.map((e) => e.blob).join('\n') + '\n';
const sizes = toScan.length
  ? execFileSync('git', [...gitOptions, 'cat-file', '--batch-check'], {
      input: blobInput(toScan),
      encoding: 'utf8',
      maxBuffer: 256 * 1024 * 1024,
    })
      .trim()
      .split('\n')
      .map((line) => {
        const header = line.split(' ');
        if (header[1] === 'missing')
          throw new Error(`Missing blob ${header[0]}`);
        return Number(header[2]);
      })
  : [];
function* contents() {
  for (let start = 0; start < toScan.length;) {
    let end = start + 1;
    for (let bytes = sizes[start]; end < toScan.length; end++) {
      bytes += sizes[end];
      if (bytes > partBytes) break;
    }
    const batch = execFileSync('git', [...gitOptions, 'cat-file', '--batch'], {
      input: blobInput(toScan.slice(start, end)),
      maxBuffer: 2 * 1024 * 1024 * 1024,
    });
    for (let pos = 0, n = start; n < end; n++) {
      const headerEnd = batch.indexOf(0x0a, pos);
      const header = batch.toString('utf8', pos, headerEnd).split(' ');
      if (header[1] === 'missing') throw new Error(`Missing blob ${header[0]}`);
      const size = Number(header[2]);
      yield batch.toString('utf8', headerEnd + 1, headerEnd + 1 + size);
      pos = headerEnd + 1 + size + 1;
    }
    start = end;
  }
}
const patterns = [
  /[A-Z]:[\\/]+(Users|Documents and Settings)[\\/]+[^\s"<>]+/i,
  // Absolute Unix home paths start at a text boundary, unlike a public URL's
  // interior /news/home/... segment. Retain quoted and Markdown-link paths.
  /(?:^|[\s"'`(=]|file:\/\/)\/(Users|home)\/[^/\s]+\//,
  /(?:gh[pousr]_[a-zA-Z0-9]{20,}|github_pat_[a-zA-Z0-9_]{20,}|sk-proj-[a-zA-Z0-9_-]{20,})/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  // AWS access key IDs, and signed storage addresses that carry one.
  /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b|[?&]X-Amz-(?:Credential|Signature)=/,
];
const privateTerms = (process.env.SELEKOA_PRIVATE_TERMS ?? '')
  .split('|')
  .filter(Boolean);
// Addresses inside a dependency's own copyright line, reproduced in
// THIRD-PARTY-NOTICES.md because the licence requires the notice.
const thirdPartyAddresses = ['d@domenic.me'];
// Same addresses as /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, but the
// search starts at each "@" instead of trying a local part at every character,
// which took most of the scan's time on large JSON files.
const localChar = /[a-zA-Z0-9._%+-]/;
const domainPart = /[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/y;
function findEmails(text) {
  const found = [];
  let end = 0;
  for (let at = text.indexOf('@'); at !== -1; at = text.indexOf('@', at + 1)) {
    let start = at;
    while (start > end && localChar.test(text[start - 1])) start--;
    if (start === at) continue;
    domainPart.lastIndex = at + 1;
    const domain = domainPart.exec(text);
    if (!domain) continue;
    found.push(text.slice(start, at + 1 + domain[0].length));
    end = at + 1 + domain[0].length;
    at = end - 1;
  }
  return found;
}
let failures = 0;
const passedNow = [];
let i = -1;
for (const blob of contents()) {
  const file = files[++i];
  const content = file + '\n' + blob;
  const emails = findEmails(content);
  if (
    patterns.some((p) => p.test(content)) ||
    privateTerms.some((t) =>
      content.toLocaleLowerCase().includes(t.toLocaleLowerCase()),
    ) ||
    // The no-reply commit address and the project's provisional role address.
    emails.some(
      (e) =>
        !/^267712019\+futurelightcone@users\.noreply\.github\.com$/.test(e) &&
        e !== 'maintainer@selekoa.org' &&
        e !== publishedContact &&
        // example.org is reserved for documentation and test fixtures.
        !e.endsWith('@example.org') &&
        !thirdPartyAddresses.includes(e),
    )
  ) {
    console.error(`Privacy review required: ${file}`);
    failures++;
  } else passedNow.push(cacheLine(toScan[i]));
}
if (!entries.length)
  throw new Error('No indexed files; stage intended content before scanning.');
if (useCache) {
  // Keep only entries still in the index, so the cache does not grow forever.
  const keep = entries
    .map(cacheLine)
    .filter((l) => passedBefore.has(l))
    .concat(passedNow);
  try {
    writeFileSync(cachePath, keep.join('\n') + '\n');
  } catch {
    // A read-only Git directory only loses the speed-up.
  }
}
if (failures) process.exitCode = 1;
else
  console.log(
    `Privacy scan passed for ${entries.length} indexed files (${files.length} scanned, ${entries.length - files.length} unchanged since a passing scan). Review diffs as well; this is not a proof of anonymity.`,
  );
