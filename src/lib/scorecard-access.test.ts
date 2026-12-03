import { test } from 'node:test';
import assert from 'node:assert/strict';

// Integration check: run against the project's database with public credentials.
// No privileged credentials are used and no visitor records are read.
test('public scorecard access rejects incorrect scores and keeps records private', async () => {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  assert.ok(url && key, 'Database test connection is required');
  const headers = { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' };
  const row = {
    name: 'Security Verification', email: 'security-verification@example.org',
    organization: 'Security Verification Organization', answers: Array<number>(12).fill(2), score: 100,
  };
  const rejected = await fetch(`${url}/rest/v1/scorecard_submissions`, {
    method: 'POST', headers, body: JSON.stringify(row),
  });
  assert.equal(rejected.status, 401);
  const body = await rejected.json() as { code?: string };
  assert.equal(body.code, '42501');
  const deniedRead = await fetch(`${url}/rest/v1/scorecard_submissions?select=id&limit=1`, { headers });
  assert.equal(deniedRead.status, 200);
  assert.deepEqual(await deniedRead.json(), []);
});