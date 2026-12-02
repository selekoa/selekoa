// `pnpm check:changed`: the checks a branch needs, chosen from what it
// changes (docs/development.md, Checks by tier). It prints the tier and why,
// runs the tier's steps in order, stops at the first failure and ends with
// each step's time. `pnpm check` stays the full run.
//
//   pnpm check:changed               against the merge base with origin/main
//   pnpm check:changed --base <ref>  against another base
//   pnpm check:changed --full        a release candidate: everything
//   pnpm check:changed --dry-run     print the tier and steps only
//   pnpm check:changed --no-browser  stop before the browser suite
//
// Uncommitted and untracked files count as changes.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  addedRelease,
  chain,
  onlyNewHead,
  plan,
  wholeDataset,
  type Change,
  type Status,
} from './check-tiers.ts';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const baseArg = args.indexOf('--base');
const known = new Set(['--full', '--dry-run', '--no-browser', '--base']);
for (const [i, a] of args.entries())
  if (!known.has(a) && args[i - 1] !== '--base') {
    console.error(`Unknown option ${a}. See the header of ${import.meta.url}.`);
    process.exit(2);
  }

const git = (...gitArgs: string[]) =>
  execFileSync('git', gitArgs, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  }).trim();

const base =
  baseArg >= 0 ? args[baseArg + 1] : git('merge-base', 'HEAD', 'origin/main');
const changes: Change[] = [
  ...git('diff', '--name-status', '--no-renames', base)
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [status, file] = line.split('\t');
      return { status: status[0] as Status, path: file };
    }),
  ...git('ls-files', '--others', '--exclude-standard')
    .split('\n')
    .filter(Boolean)
    .map((file) => ({ status: 'A' as const, path: file })),
].map((change) =>
  change.path === chain
    ? {
        ...change,
        newHeadOnly: onlyNewHead(git('diff', '-U0', base, '--', chain)),
      }
    : change,
);

const chosen = plan(changes, flag('--full'));
const existing = changes
  .filter((c) => c.status !== 'D' && existsSync(c.path))
  .map((c) => c.path);

const newReleases = [
  ...new Set(changes.map(addedRelease).filter((v): v is string => !!v)),
];
// The unit run's JSON report, read to tell a timeout from a failure.
const reportDir = 'node_modules/.cache/check-changed';
const report = `${reportDir}/vitest.json`;

type Step = {
  name: string;
  command: string[];
  env?: Record<string, string>;
  /** Vitest: rerun whole-dataset files that only timed out, alone. */
  unit?: boolean;
};
const pnpm = (...rest: string[]) => ['pnpm', ...rest];
const steps: Step[] = [];

if (chosen.tier === 'docs') {
  if (existing.length)
    steps.push({
      name: 'Prettier on the changed files',
      command: pnpm(
        'exec',
        'prettier',
        '--check',
        '--ignore-unknown',
        ...existing,
      ),
    });
  const lintable = existing.filter((f) => /\.(m?js|ts|tsx)$/.test(f));
  if (lintable.length)
    steps.push({
      name: 'ESLint on the changed scripts',
      command: pnpm('exec', 'eslint', '--max-warnings', '0', ...lintable),
    });
  // The editorial tests reproduce stored packs and packets byte for byte, so
  // a hand edit to one fails here; add every test that names a changed file.
  const tests = new Set(['src/editorial', 'src/research']);
  const testFiles = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory()
        ? testFiles(path.join(dir, e.name))
        : e.name.endsWith('.test.ts')
          ? [path.join(dir, e.name).replaceAll('\\', '/')]
          : [],
    );
  const names = changes.map((c) => path.posix.basename(c.path));
  for (const file of testFiles('src')) {
    const text = readFileSync(file, 'utf8');
    if (names.some((n) => text.includes(n))) tests.add(file);
  }
  steps.push({
    name: 'Editorial tests and tests naming a changed file',
    command: pnpm('exec', 'vitest', 'run', ...tests),
  });
  steps.push({
    name: 'Coverage block',
    command: pnpm('-s', 'docs:coverage', '--check'),
  });
} else {
  steps.push({ name: 'Prettier', command: pnpm('-s', 'format:check') });
  steps.push({ name: 'ESLint', command: pnpm('-s', 'lint') });
  steps.push({ name: 'Types', command: pnpm('-s', 'typecheck') });
  steps.push({
    name: chosen.releaseReplay
      ? 'Unit tests, every release rebuilt'
      : 'Unit tests, latest and new releases rebuilt',
    command: pnpm(
      'exec',
      'vitest',
      'run',
      '--reporter=default',
      '--reporter=json',
      `--outputFile.json=${report}`,
    ),
    env: chosen.releaseReplay
      ? {}
      : {
          SELEKOA_HISTORY: 'skip',
          SELEKOA_NEW_RELEASES: newReleases.join(','),
        },
    unit: true,
  });
  steps.push({
    name: 'Build with budgets (starts with validate:data)',
    command: pnpm('-s', 'build'),
  });
}
steps.push({
  name: 'Privacy (staged files)',
  command: pnpm('-s', 'check:privacy'),
});
if (chosen.tier !== 'docs' && !flag('--no-browser'))
  steps.push({
    name: 'Browser suite (preview of this build)',
    command: pnpm('-s', 'test:browser'),
  });

console.log(`check:changed against ${base.slice(0, 10)}`);
for (const reason of chosen.reasons) console.log(`  ${reason}`);
console.log(`${changes.length} changed paths; steps:`);
for (const step of steps)
  console.log(
    `  - ${step.name}: ${step.command.join(' ')}${
      step.env && Object.keys(step.env).length
        ? ' (' +
          Object.entries(step.env)
            .map(([k, v]) => `${k}=${v}`)
            .join(' ') +
          ')'
        : ''
    }`,
  );
if (flag('--dry-run')) process.exit(0);
mkdirSync(reportDir, { recursive: true });

/**
 * The whole-dataset files of the last unit run, when every failed test in it
 * timed out and every one is in such a file; otherwise null.
 */
function timeoutsOnly(): string[] | null {
  if (!existsSync(report)) return null;
  type Result = {
    name: string;
    status: string;
    message?: string;
    assertionResults: { status: string; failureMessages?: string[] }[];
  };
  const { testResults } = JSON.parse(readFileSync(report, 'utf8')) as {
    testResults: Result[];
  };
  const files = new Set<string>();
  for (const file of testResults) {
    if (file.status === 'passed') continue;
    const relative = path
      .relative(process.cwd(), file.name)
      .replaceAll('\\', '/');
    const failed = file.assertionResults.filter((a) => a.status === 'failed');
    const timeouts = failed.every((a) =>
      (a.failureMessages ?? []).every((m) =>
        /^Error: (Test|Hook) timed out in \d+ms/.test(m),
      ),
    );
    if (!wholeDataset.includes(relative) || !failed.length || !timeouts)
      return null;
    files.add(relative);
  }
  return files.size ? [...files] : null;
}

/**
 * Runs a command through the shell (pnpm is a .cmd file on Windows), as one
 * string with each argument quoted, so nothing is concatenated unescaped.
 */
function run(command: string[], env?: Record<string, string>) {
  const quote = (a: string) =>
    /^[\w./:=,@+-]+$/.test(a) ? a : `"${a.replaceAll('"', '\\"')}"`;
  return spawnSync(command.map(quote).join(' '), {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, ...env },
  });
}

/** The test limit of a rerun after a timeout under load. */
const rerunLimit = 1_800_000;

const times: [string, number, string][] = [];
let failed = false;
for (const step of steps) {
  console.log(`\n▶ ${step.name}`);
  const start = performance.now();
  const result = run(step.command, step.env);
  let seconds = (performance.now() - start) / 1000;
  let ok = result.status === 0;
  let verdict = ok ? 'passed' : 'FAILED';
  if (!ok && step.unit) {
    const timedOut = timeoutsOnly();
    if (timedOut) {
      // Under load a whole-dataset file can exceed its limit. Rerun on its
      // own, one file at a time and with a limit of 30 minutes, it gives
      // the verdict a session would otherwise get by rerunning it by hand:
      // the same assertions, only a longer wait. Any other failure stands.
      console.log(
        `\nOnly timeouts, all in whole-dataset files: rerunning ${timedOut.join(', ')} alone, one at a time, with a ${rerunLimit / 60_000}-minute limit.`,
      );
      const again = run(
        pnpm(
          'exec',
          'vitest',
          'run',
          '--maxWorkers=1',
          `--testTimeout=${rerunLimit}`,
          ...timedOut,
        ),
        { ...step.env, SELEKOA_WHOLE_DATASET_TIMEOUT: String(rerunLimit) },
      );
      seconds = (performance.now() - start) / 1000;
      ok = again.status === 0;
      verdict = ok ? 'passed after a timeout under load' : 'FAILED';
    }
  }
  times.push([step.name, seconds, verdict]);
  if (!ok) {
    failed = true;
    break;
  }
}
console.log(`\ncheck:changed, ${chosen.tier} tier:`);
for (const [name, seconds, verdict] of times)
  console.log(`  ${seconds.toFixed(0).padStart(5)} s  ${name}: ${verdict}`);
const total = times.reduce((sum, [, s]) => sum + s, 0);
console.log(`  ${total.toFixed(0).padStart(5)} s  total`);
if (failed) process.exit(1);
