import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const dir = mkdtempSync(join(tmpdir(), 'mizan-engine-'));
const outfile = join(dir, 'engine.mjs');

try {
  await build({
    entryPoints: ['src/mizan/engine.ts'],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { evaluateNorthstarWeek, parseAmountPiastres, simulation } = await import(
    pathToFileURL(outfile).href
  );

  assert.equal(parseAmountPiastres('12O.50'), null);
  assert.equal(parseAmountPiastres('400.00'), 40000);

  const result = evaluateNorthstarWeek();
  assert.equal(result.ingestion.preserved, 19);
  assert.equal(result.ingestion.valid, 18);
  assert.equal(result.ingestion.invalid, 1);
  assert.equal(result.canonical.length, 18);
  assert.equal(result.units.length, 12);
  assert.equal(result.outcomes.length, 10);
  assert.equal(result.confirmed, 6);
  assert.equal(result.evidencePackets, 10);
  assert.equal(result.financial.length, 4);
  assert.equal(result.runStatus, 'PARTIALLY_COMPLETED');
  assert.equal(result.bankMatching, 'deferred');

  const dispositions = Object.fromEntries(
    ['confirmed', 'ambiguous', 'unmatched'].map((tone) => [
      tone,
      result.outcomes.filter((outcome) => outcome.disposition === tone).length,
    ]),
  );
  assert.deepEqual(dispositions, { confirmed: 6, ambiguous: 1, unmatched: 3 });

  const mismatch = result.outcomes.find((outcome) => outcome.reason === 'amount_outside_tolerance');
  assert.ok(mismatch);
  assert.match(mismatch.amountCheck, /50\.00/);

  assert.equal(simulation.confirmed, result.confirmed);
  console.log('MIZAN simulation engine checks passed.');
} finally {
  rmSync(dir, { recursive: true, force: true });
}
