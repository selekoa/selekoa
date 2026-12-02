// `pnpm format:check`: Prettier's `--check .`, spread over a few processes.
//
// One Prettier process takes a minute or more for the repository's files,
// most of it in the large Markdown and JSON files of data/, research/ and
// review/. The folders are shared out by the size of the files Prettier
// checks in them, a large folder by its subfolders; each process is given its
// folders, and one more checks `.` without them. Every process excludes the
// folders given to the others (`!folder/**`), so together they check exactly
// the files of `prettier --check .`, with the same ignore files and
// configuration and the same verdict.
//
// Each process keeps Prettier's own cache by file content
// (`--cache-strategy content`, under node_modules/.cache/prettier/), so a
// file unchanged since a passing check is not formatted again. Prettier drops
// the cache when its version or the options change; delete the folder to
// start afresh. FORMAT_CHECK_PROCESSES sets the number of processes.
import { spawn, execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { createRequire } from 'node:module';
import path from 'node:path';
import { stripVTControlCharacters as plain } from 'node:util';

const require = createRequire(import.meta.url);
const prettierBin = require.resolve('prettier/bin/prettier.cjs');
const prettier = await import('prettier');
const ignorePath = ['.gitignore', '.prettierignore'];

const processes = Math.max(
  1,
  Number(process.env.FORMAT_CHECK_PROCESSES) ||
    Math.min(4, Math.floor(availableParallelism() / 2)),
);

/**
 * Folders by the bytes of the tracked files Prettier checks in them, at every
 * depth ('' is the repository). Untracked files are checked all the same;
 * they only do not count towards a folder's share.
 */
const tracked = execFileSync('git', ['ls-files', '-z'], {
  encoding: 'utf8',
  maxBuffer: 1 << 28,
})
  .split('\0')
  .filter(Boolean);
const weight = new Map([['', 0]]);
const children = new Map();
await Promise.all(
  tracked.map(async (file) => {
    let size;
    try {
      size = statSync(file).size;
    } catch {
      return; // deleted in the working tree
    }
    const info = await prettier.getFileInfo(file, { ignorePath });
    if (info.ignored || !info.inferredParser) return;
    const parts = file.split('/').slice(0, -1);
    weight.set('', weight.get('') + size);
    for (let i = 1; i <= parts.length; i++) {
      const dir = parts.slice(0, i).join('/');
      const parent = parts.slice(0, i - 1).join('/');
      weight.set(dir, (weight.get(dir) ?? 0) + size);
      if (!children.has(parent)) children.set(parent, new Set());
      children.get(parent).add(dir);
    }
  }),
);

// Folders given whole to one process: a folder heavier than a process's
// share is replaced by its subfolders, and what stays directly in it goes
// with `.`.
const share = weight.get('') / processes;
const units = [];
const divide = (dir) => {
  for (const sub of children.get(dir) ?? [])
    if (weight.get(sub) > share && children.has(sub)) divide(sub);
    else units.push(sub);
};
divide('');
units.sort((a, b) => weight.get(b) - weight.get(a));

// Heaviest first, each to the lightest process; process 0 checks `.`.
const groups = Array.from({ length: processes }, () => ({
  weight: 0,
  dirs: [],
}));
groups[0].weight =
  weight.get('') - units.reduce((s, u) => s + weight.get(u), 0);
for (const unit of units) {
  const lightest = groups.reduce((a, b) => (b.weight < a.weight ? b : a));
  lightest.weight += weight.get(unit);
  if (lightest !== groups[0]) lightest.dirs.push(unit);
}
const named = groups.flatMap((g) => g.dirs);
const runs = groups
  .map((g, k) => (k === 0 ? ['.'] : g.dirs))
  .filter((dirs) => dirs.length)
  .map((dirs) => [
    ...dirs,
    ...named.filter((d) => !dirs.includes(d)).map((d) => `!${d}/**`),
  ]);

const run = (patterns, k) =>
  new Promise((resolve) => {
    const child = spawn(
      process.execPath,
      [
        prettierBin,
        '--check',
        '--cache',
        '--cache-strategy',
        'content',
        '--cache-location',
        path.join('node_modules', '.cache', 'prettier', `format-check-${k}`),
        ...process.argv.slice(2),
        ...patterns,
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('close', (code) => resolve({ code: code ?? 2, out }));
  });

const results = await Promise.all(runs.map(run));
// Prettier's own summary, once for all processes, after the files it names.
const summary =
  /^(Checking formatting\.\.\.|All matched files use Prettier code style!|\[warn\] Code style issues .*)$/;
const lines = results
  .flatMap((r) => r.out.split(/\r?\n/))
  .filter((l) => l && !summary.test(plain(l)));
for (const l of lines) console.log(l);
const failed = results.filter((r) => r.code !== 0);
if (failed.length) {
  const count = lines.filter((l) => /^\[warn\] /.test(plain(l))).length;
  if (count)
    console.log(
      `[warn] Code style issues found in ${count} file${count === 1 ? '' : 's'}. Run Prettier with --write to fix.`,
    );
  process.exitCode = Math.max(...failed.map((r) => r.code));
} else console.log('All matched files use Prettier code style!');
