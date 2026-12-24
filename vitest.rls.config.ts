import { defineConfig } from 'vitest/config';

/**
 * Row-Level Security matrix suite (Spec 002, SC-004 evidence).
 *
 * Kept in a SEPARATE config from vitest.config.ts because these tests need a
 * live Supabase instance and credentials, whereas the unit suite is pure and
 * offline. Mixing them would make `npm test` fail on any machine without a
 * database — including CI jobs that only validate content.
 *
 * Run with:  npm run test:rls
 * Requires:  DOCUSAURUS_SUPABASE_URL, DOCUSAURUS_SUPABASE_ANON_KEY,
 *            SUPABASE_SERVICE_ROLE_KEY  (see .env.example)
 *
 * These tests assert NEGATIVE cases — that policies REFUSE access. A suite that
 * only proves happy paths cannot detect an over-permissive policy, which is the
 * principal risk this feature carries (answer keys leaking to unverified
 * teachers). Treat a missing negative test as a failing gate.
 */
export default defineConfig({
  test: {
    include: ['tests/rls/**/*.test.mjs'],
    exclude: ['tests/e2e/**', 'tests/unit/**', 'node_modules/**'],
    // Loads .env.local and REFUSES to run unconfigured. Before this, a local
    // `npm run test:rls` with no credentials skipped every file and exited 0 -
    // a suite of negative assertions reporting success while asserting nothing.
    // See tests/rls/_setup.mjs.
    setupFiles: ['./tests/rls/_setup.mjs'],
    // Sweeps leaked @example.test fixtures before and after the suite, since
    // a test that dies before its afterAll strands its users
    // (tests/test-account-sweep.mjs).
    globalSetup: ['./tests/rls/_global-sweep.mjs'],
    // Policy failures surface as network/DB round-trips; the default 5s is tight
    // when the suite runs against a hosted project rather than a local stack.
    // 90 s, not 30 (2026-12-24): the database shares a 2-CPU host with the crew. When its disk is
    // busy a healthy test takes 25 s, and one stalled past 30 s in three PRs that day. A slow answer
    // is not a policy failure; every assertion is unchanged.
    testTimeout: 90_000,
    hookTimeout: 90_000,
    // Fixture users are shared state — parallel files would race on seeding.
    fileParallelism: false,
  },
});
