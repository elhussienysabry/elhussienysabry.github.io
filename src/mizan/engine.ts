/**
 * Deterministic in-browser model of the implemented MIZAN matching rules.
 * This is a teaching simulation of northstar-week, not a production backend.
 */

import { sourceRecords, type SourceRecord } from './dataset';

export type StageId =
  | 'source'
  | 'ingestion'
  | 'canonicalization'
  | 'matching-run'
  | 'comparison-units'
  | 'matching-engine'
  | 'finalization'
  | 'evidence'
  | 'financial'
  | 'results';

export type StageStatus = 'pending' | 'running' | 'completed' | 'failed' | 'partial' | 'blocked';

export type Eligibility = 'eligible' | 'ineligible' | 'undetermined';
export type Disposition = 'confirmed' | 'ambiguous' | 'unmatched';
export type BoundaryId = 'orders_to_payments' | 'payments_to_settlements';

export interface CanonicalRecord {
  id: string;
  sourceId: string;
  type: string;
  reference: string;
  amountText: string;
  key: string | null;
  file: string;
  row: number;
}

export interface ComparisonUnit {
  id: string;
  boundary: BoundaryId;
  composition: '1:1' | '1:N' | 'one-sided';
  eligibility: Eligibility;
  eligibilityBasis: string;
  members: { id: string; label: string; side: 'left' | 'right'; amountText: string }[];
  key: string | null;
}

export interface EngineOutcome {
  unitId: string;
  boundary: BoundaryId;
  disposition: Disposition;
  reason: string;
  amountCheck: string;
  evidence: string[];
}

export interface FinancialCondition {
  category: string;
  detail: string;
}

export interface SimulationResult {
  ingestion: {
    valid: number;
    invalid: number;
    quarantined: SourceRecord[];
    preserved: number;
  };
  canonical: CanonicalRecord[];
  canonicalFailed: number;
  units: ComparisonUnit[];
  outcomes: EngineOutcome[];
  confirmed: number;
  evidencePackets: number;
  financial: FinancialCondition[];
  runStatus: 'PARTIALLY_COMPLETED';
  bankMatching: 'deferred';
}

export const pipelineStages: {
  id: StageId;
  name: string;
  purpose: string;
  input: string;
  output: string;
  detail: string;
}[] = [
  {
    id: 'source',
    name: 'Source data',
    purpose: 'Read-only CSV exports from four independent systems.',
    input: 'orders, payments, settlement batch, settlement lines, bank credit',
    output: 'Unchanged source files bound to one snapshot',
    detail: 'Northstar Commerce synthetic week. Amounts stay as exact decimal text.',
  },
  {
    id: 'ingestion',
    name: 'Ingestion',
    purpose: 'Preserve every source row and validate it without editing the file.',
    input: 'Five CSV files in northstar-week',
    output: '18 valid records, 1 invalid amount, 1 technical condition',
    detail: 'The invalid order amount 12O.50 is quarantined. Source files stay read-only.',
  },
  {
    id: 'canonicalization',
    name: 'Canonicalization',
    purpose: 'Map valid rows into typed canonical records.',
    input: 'Eligible ingested records',
    output: '18 canonical records, 0 transformation failures',
    detail: 'The invalid order never becomes a canonical record.',
  },
  {
    id: 'matching-run',
    name: 'Matching run',
    purpose: 'Bind one snapshot, one rule version, and the declared boundaries.',
    input: 'Canonical records + rule northstar-demo-v1',
    output: 'An open matching run for two implemented boundaries',
    detail: 'Gateway Settlements ↔ Bank Transactions stays deferred and is not evaluated.',
  },
  {
    id: 'comparison-units',
    name: 'Comparison units',
    purpose: 'Group records by declared exact keys before any disposition.',
    input: 'Canonical orders, captures, and settlement lines',
    output: '12 comparison units',
    detail: 'A unit can be 1:1, 1:N, or one-sided. Eligibility is decided here.',
  },
  {
    id: 'matching-engine',
    name: 'Matching engine',
    purpose: 'Evaluate eligible units with exact keys and exact EGP amounts.',
    input: 'Eligible comparison units',
    output: '10 engine-evaluated outcomes: 6 confirmed, 1 ambiguous, 3 unmatched',
    detail: 'No ranking, scoring, or fuzzy matching. Ambiguity is preserved as a set.',
  },
  {
    id: 'finalization',
    name: 'Run finalization',
    purpose: 'Close the run only after outcomes and evidence exist.',
    input: 'Persisted units, outcomes, and packets',
    output: 'PARTIALLY_COMPLETED because one unit remains undetermined',
    detail: 'The unavailable merchant-order payment keeps the run limited, not failed.',
  },
  {
    id: 'evidence',
    name: 'Evidence',
    purpose: 'Attach each engine outcome to source rows, units, and the run.',
    input: 'Engine-evaluated outcomes',
    output: '10 evidence packets',
    detail: 'The 50.00 EGP mismatch cites orders.csv row 5 and payments.csv row 5.',
  },
  {
    id: 'financial',
    name: 'Financial analysis',
    purpose: 'Record observable amount, missing-counterpart, and ambiguity conditions.',
    input: 'Finalized engine outcomes',
    output: '4 financial conditions',
    detail: 'Analysis never rewrites a matching disposition and never posts an adjustment.',
  },
  {
    id: 'results',
    name: 'Results',
    purpose: 'Present inspectable outcomes for Finance Operations.',
    input: 'Stored run, packets, and conditions',
    output: 'Confirmed matches, unresolved ambiguity, unmatched exceptions',
    detail: 'Unmatched is not proof of loss. Bank matching remains outside this run.',
  },
];

const AMOUNT_RE = /^\d+\.\d{2}$/;

export function parseAmountPiastres(text: string): number | null {
  if (!AMOUNT_RE.test(text)) return null;
  const [whole, frac] = text.split('.');
  return Number(whole) * 100 + Number(frac);
}

export function formatPiastres(value: number): string {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(value);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`;
}

function merchantKey(record: SourceRecord): string | null {
  if (record.kind === 'order') return record.reference;
  if (record.kind === 'payment') {
    const match = record.extra?.match(/merchant (.+)$/);
    const key = match?.[1] ?? '';
    if (!key || key === '[UNAVAILABLE]') return null;
    return key;
  }
  return record.reference;
}

export function evaluateNorthstarWeek(): SimulationResult {
  const quarantined = sourceRecords.filter((record) => parseAmountPiastres(record.amountText) === null);
  const valid = sourceRecords.filter((record) => parseAmountPiastres(record.amountText) !== null);

  const canonical: CanonicalRecord[] = valid.map((record) => ({
    id: `can-${record.id}`,
    sourceId: record.id,
    type:
      record.kind === 'order'
        ? 'CanonicalOrder'
        : record.kind === 'payment'
          ? 'CanonicalPaymentEvent'
          : record.kind === 'settlement_batch'
            ? 'CanonicalSettlementBatch'
            : record.kind === 'settlement_line'
              ? 'CanonicalSettlementLine'
              : 'CanonicalBankTransaction',
    reference: record.reference,
    amountText: record.amountText,
    key: merchantKey(record),
    file: record.file,
    row: record.row,
  }));

  const orders = canonical.filter((record) => record.type === 'CanonicalOrder');
  const payments = canonical.filter((record) => record.type === 'CanonicalPaymentEvent');
  const lines = canonical.filter((record) => record.type === 'CanonicalSettlementLine');

  const units: ComparisonUnit[] = [];
  const outcomes: EngineOutcome[] = [];

  const orderByKey = new Map<string, CanonicalRecord[]>();
  for (const order of orders) {
    const source = sourceRecords.find((record) => record.id === order.sourceId)!;
    if (source.status === 'cancelled') {
      units.push({
        id: `otp-${order.reference}`,
        boundary: 'orders_to_payments',
        composition: 'one-sided',
        eligibility: 'ineligible',
        eligibilityBasis: 'order_status_cancelled',
        members: [{ id: order.id, label: order.reference, side: 'left', amountText: order.amountText }],
        key: order.key,
      });
      continue;
    }
    const key = order.key!;
    orderByKey.set(key, [...(orderByKey.get(key) ?? []), order]);
  }

  const paymentsByMerchant = new Map<string, CanonicalRecord[]>();
  for (const payment of payments) {
    if (!payment.key) {
      units.push({
        id: `otp-${payment.reference}`,
        boundary: 'orders_to_payments',
        composition: 'one-sided',
        eligibility: 'undetermined',
        eligibilityBasis: 'missing_merchant_order_reference',
        members: [
          { id: payment.id, label: payment.reference, side: 'right', amountText: payment.amountText },
        ],
        key: null,
      });
      continue;
    }
    paymentsByMerchant.set(payment.key, [...(paymentsByMerchant.get(payment.key) ?? []), payment]);
  }

  const otpKeys = [...new Set([...orderByKey.keys(), ...paymentsByMerchant.keys()])].sort();
  for (const key of otpKeys) {
    const left = orderByKey.get(key) ?? [];
    const right = paymentsByMerchant.get(key) ?? [];
    if (left.length === 1 && right.length === 1) {
      const order = left[0];
      const payment = right[0];
      const unit: ComparisonUnit = {
        id: `otp-${key}`,
        boundary: 'orders_to_payments',
        composition: '1:1',
        eligibility: 'eligible',
        eligibilityBasis: 'exact_key_present',
        members: [
          { id: order.id, label: order.reference, side: 'left', amountText: order.amountText },
          { id: payment.id, label: payment.reference, side: 'right', amountText: payment.amountText },
        ],
        key,
      };
      units.push(unit);
      const leftAmt = parseAmountPiastres(order.amountText)!;
      const rightAmt = parseAmountPiastres(payment.amountText)!;
      if (leftAmt === rightAmt) {
        outcomes.push({
          unitId: unit.id,
          boundary: unit.boundary,
          disposition: 'confirmed',
          reason: 'exact_key_and_amount_confirmed',
          amountCheck: `${order.amountText} = ${payment.amountText} EGP at 0.00 tolerance`,
          evidence: [
            `${order.file} row ${order.row} · ${order.reference} · ${order.amountText} EGP`,
            `${payment.file} row ${payment.row} · ${payment.reference} · ${payment.amountText} EGP`,
          ],
        });
      } else {
        outcomes.push({
          unitId: unit.id,
          boundary: unit.boundary,
          disposition: 'unmatched',
          reason: 'amount_outside_tolerance',
          amountCheck: `${order.amountText} ≠ ${payment.amountText} EGP; difference ${formatPiastres(Math.abs(leftAmt - rightAmt))} EGP`,
          evidence: [
            `${order.file} row ${order.row} · ${order.reference} · ${order.amountText} EGP`,
            `${payment.file} row ${payment.row} · ${payment.reference} · ${payment.amountText} EGP`,
            'contradictory: exact decimal amount comparison failed at the approved 0.00 EGP tolerance',
          ],
        });
      }
      continue;
    }

    if (left.length === 1 && right.length > 1) {
      const order = left[0];
      const unit: ComparisonUnit = {
        id: `otp-${key}`,
        boundary: 'orders_to_payments',
        composition: '1:N',
        eligibility: 'eligible',
        eligibilityBasis: 'exact_key_present',
        members: [
          { id: order.id, label: order.reference, side: 'left', amountText: order.amountText },
          ...right.map((payment) => ({
            id: payment.id,
            label: payment.reference,
            side: 'right' as const,
            amountText: payment.amountText,
          })),
        ],
        key,
      };
      units.push(unit);
      outcomes.push({
        unitId: unit.id,
        boundary: unit.boundary,
        disposition: 'ambiguous',
        reason: 'multiple_exact_key_candidates',
        amountCheck: 'Amount equality is not used to pick a winner when more than one exact-key candidate remains.',
        evidence: [
          `${order.file} row ${order.row} · ${order.reference}`,
          ...right.map((payment) => `${payment.file} row ${payment.row} · ${payment.reference}`),
          'unresolved: multiple exact-key candidates; no candidate was selected',
        ],
      });
      continue;
    }

    for (const order of left) {
      const unit: ComparisonUnit = {
        id: `otp-${order.reference}`,
        boundary: 'orders_to_payments',
        composition: 'one-sided',
        eligibility: 'eligible',
        eligibilityBasis: 'exact_key_present_no_counterpart',
        members: [{ id: order.id, label: order.reference, side: 'left', amountText: order.amountText }],
        key,
      };
      units.push(unit);
      outcomes.push({
        unitId: unit.id,
        boundary: unit.boundary,
        disposition: 'unmatched',
        reason: 'no_exact_key_counterpart',
        amountCheck: 'No captured payment shares this merchant-order reference.',
        evidence: [`${order.file} row ${order.row} · ${order.reference} · ${order.amountText} EGP`],
      });
    }
  }

  const paymentsByGateway = new Map(payments.map((payment) => [payment.reference, payment]));
  const linesByGateway = new Map<string, CanonicalRecord[]>();
  for (const line of lines) {
    linesByGateway.set(line.reference, [...(linesByGateway.get(line.reference) ?? []), line]);
  }
  const ptsKeys = [...new Set([...paymentsByGateway.keys(), ...linesByGateway.keys()])].sort();
  for (const key of ptsKeys) {
    const payment = paymentsByGateway.get(key);
    const matchedLines = linesByGateway.get(key) ?? [];
    if (payment && matchedLines.length === 1) {
      const line = matchedLines[0];
      const unit: ComparisonUnit = {
        id: `pts-${key}`,
        boundary: 'payments_to_settlements',
        composition: '1:1',
        eligibility: 'eligible',
        eligibilityBasis: 'exact_key_present',
        members: [
          { id: payment.id, label: payment.reference, side: 'left', amountText: payment.amountText },
          { id: line.id, label: line.reference, side: 'right', amountText: line.amountText },
        ],
        key,
      };
      units.push(unit);
      const same = parseAmountPiastres(payment.amountText) === parseAmountPiastres(line.amountText);
      outcomes.push({
        unitId: unit.id,
        boundary: unit.boundary,
        disposition: same ? 'confirmed' : 'unmatched',
        reason: same ? 'exact_key_and_amount_confirmed' : 'amount_outside_tolerance',
        amountCheck: same
          ? `${payment.amountText} = ${line.amountText} EGP at 0.00 tolerance`
          : `${payment.amountText} ≠ ${line.amountText} EGP`,
        evidence: [
          `${payment.file} row ${payment.row} · ${payment.reference} · ${payment.amountText} EGP`,
          `${line.file} row ${line.row} · ${line.reference} · ${line.amountText} EGP`,
        ],
      });
      continue;
    }
    for (const line of matchedLines) {
      const unit: ComparisonUnit = {
        id: `pts-${line.reference}`,
        boundary: 'payments_to_settlements',
        composition: 'one-sided',
        eligibility: 'eligible',
        eligibilityBasis: 'exact_key_present_no_counterpart',
        members: [{ id: line.id, label: line.reference, side: 'right', amountText: line.amountText }],
        key,
      };
      units.push(unit);
      outcomes.push({
        unitId: unit.id,
        boundary: unit.boundary,
        disposition: 'unmatched',
        reason: 'no_exact_key_counterpart',
        amountCheck: 'No captured payment shares this gateway reference.',
        evidence: [`${line.file} row ${line.row} · ${line.reference} · ${line.amountText} EGP`],
      });
    }
  }

  const financial: FinancialCondition[] = [
    {
      category: 'Amount difference observed',
      detail: 'NS-REF-1004 · order 400.00 EGP, payment 350.00 EGP, difference 50.00 EGP',
    },
    {
      category: 'Ambiguous relationship unresolved',
      detail: 'NS-REF-1003 · two 300.00 EGP captures remain a candidate set; no amount comparison is forced',
    },
    {
      category: 'Missing counterpart observed',
      detail: 'NS-REF-1002 · present amount 200.00 EGP; counterpart amount unavailable',
    },
    {
      category: 'Missing counterpart observed',
      detail: 'GW-EXTRA · present settlement line 80.00 EGP; counterpart amount unavailable',
    },
  ];

  return {
    ingestion: {
      valid: valid.length,
      invalid: quarantined.length,
      quarantined,
      preserved: sourceRecords.length,
    },
    canonical,
    canonicalFailed: 0,
    units,
    outcomes,
    confirmed: outcomes.filter((outcome) => outcome.disposition === 'confirmed').length,
    evidencePackets: outcomes.length,
    financial,
    runStatus: 'PARTIALLY_COMPLETED',
    bankMatching: 'deferred',
  };
}

export const simulation = evaluateNorthstarWeek();

export function stageStatusAt(stage: StageId, completedThrough: number): StageStatus {
  const index = pipelineStages.findIndex((item) => item.id === stage);
  if (index < 0) return 'pending';
  if (index > completedThrough) return 'pending';
  if (index === completedThrough) return 'running';
  if (stage === 'ingestion') return 'partial';
  if (stage === 'finalization' || stage === 'results') return 'partial';
  if (stage === 'matching-run') return 'completed';
  return 'completed';
}
