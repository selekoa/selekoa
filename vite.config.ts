import { defineConfig } from 'vitest/config';
import { availableParallelism } from 'node:os';
import react from '@vitejs/plugin-react';
import { releaseDownloads } from './scripts/release-zip.ts';
import {
  aboutFactsModule,
  hubSummaryModule,
  landingSummaryModule,
  recordListsModule,
  siteFactsModule,
} from './scripts/landing-summary.ts';
import { searchIndexModule } from './scripts/search-index.ts';
import { siteModule } from './scripts/site-config.ts';
import { comparisonCsvModule } from './scripts/comparison-csv.ts';
import { wholeDataset } from './scripts/check-tiers.ts';

export default defineConfig(({ isSsrBuild }) => ({
  // Pages have real paths (/person/<id>), so assets load from the site root.
  base: '/',
  plugins: [
    react(),
    releaseDownloads(),
    landingSummaryModule(),
    hubSummaryModule(),
    siteFactsModule(),
    aboutFactsModule(),
    recordListsModule(),
    searchIndexModule(),
    siteModule(),
    comparisonCsvModule(),
  ],
  // The page renderer (src/prerender/render.tsx) is built as one bundle with
  // every dependency inside and no Node-only import, as a worker would need.
  ssr: { noExternal: true, target: 'webworker' },
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
  build: {
    // The page renderer is one file. In the browser the records are
    // modules of their own (the relation core, the content, the search index
    // and the slices; docs/data-loading-design-c.md), so a code change does
    // not invalidate a cached copy of the data, nor a data change the code.
    rolldownOptions: {
      output: isSsrBuild ? { codeSplitting: false } : {},
    },
    copyPublicDir: !isSsrBuild,
    manifest: !isSsrBuild,
    // The records' content module grows with the corpus and loads only when
    // a page needs the whole records. Code chunks stay far below this limit.
    chunkSizeWarningLimit: 8192,
    // The build prints warnings only (`--logLevel warn` in package.json) and
    // skips the gzip column: the per-file list ran to about 600 lines and
    // 60 KB, and Cloudflare Pages twice stopped with "an internal error"
    // right after it on 2026-11-25. The budgets (scripts/bundle-budget.ts)
    // still report the sizes that matter.
    reportCompressedSize: false,
  },
  test: {
    // Several suites load and validate the whole dataset, and some render
    // packs through Prettier. With one worker per core they time out on a
    // loaded machine (five-second default). Half the processors, at most
    // four, and a generous timeout keep the default run dependable: on eight
    // processors four workers took the run from about 520 s to 375 s, and
    // six were no faster (docs/faster-checks-2026-11.md). The slowest tests
    // without a limit of their own then took about 30 s, so the default
    // limit is 120 s. Override with --maxWorkers.
    maxWorkers: Math.max(
      1,
      Math.min(4, Math.floor(availableParallelism() / 2)),
    ),
    testTimeout: 120_000,
    hookTimeout: 120_000,
    // Two projects, run together in one pool. "whole-dataset" holds the six
    // files that compare a projection with the whole dataset (pages, in
    // three parts; search index; search page) or rebuild every release: about
    // four fifths of the run's work, and the only files that have timed out under
    // load. Their own name in the report tells a timeout under load from a
    // regression; `pnpm check:changed` reruns such a timeout alone
    // (docs/development.md, Checks by tier).
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts'],
          exclude: [...wholeDataset],
        },
      },
      {
        extends: true,
        test: { name: 'whole-dataset', include: [...wholeDataset] },
      },
    ],
  },
}));
