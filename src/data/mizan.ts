export const mizanRepoUrl = 'https://github.com/elhussienysabry/Mizan';
export const mizanDocsUrl = `${mizanRepoUrl}/blob/main/docs/DOCUMENTATION_INDEX.md`;
export const mizanReadmeUrl = `${mizanRepoUrl}/blob/main/README.md`;

export interface MizanStage {
  id: string;
  number: string;
  source: string;
  title: string;
  body: string;
}

export const mizanStages: MizanStage[] = [
  {
    id: 'orders',
    number: '01',
    source: 'Order Management System',
    title: 'Orders',
    body: 'Commercial order records: what was bought, the expected EGP value, status, and order timestamps.',
  },
  {
    id: 'payments',
    number: '02',
    source: 'Payment gateway',
    title: 'Payments',
    body: 'Attempts, authorizations, captures, refunds, and gateway references — kept distinct instead of flattened into one paid flag.',
  },
  {
    id: 'settlements',
    number: '03',
    source: 'Settlement reports',
    title: 'Gateway Settlements',
    body: 'Batches that aggregate captures and refunds into a gross amount, documented deductions, and a net payout.',
  },
  {
    id: 'bank',
    number: '04',
    source: 'Corporate bank statement',
    title: 'Bank Transactions',
    body: 'Credits posted to the EGP account, with bank posting dates and whatever references the export actually provides.',
  },
];

export interface MizanBoundary {
  id: string;
  code: string;
  pair: string;
  question: string;
}

export const mizanBoundaries: MizanBoundary[] = [
  {
    id: 'orders-payments',
    code: 'Boundary 01',
    pair: 'Orders ↔ Payments',
    question:
      'Does an eligible order correspond to valid captured payment evidence — and how do attempts, captures, and refunds compose?',
  },
  {
    id: 'payments-settlements',
    code: 'Boundary 02',
    pair: 'Payments ↔ Gateway Settlements',
    question:
      'Do captures and refunds appear in a settlement batch, and do documented components explain the gross-to-net difference?',
  },
  {
    id: 'settlements-bank',
    code: 'Boundary 03',
    pair: 'Gateway Settlements ↔ Bank Transactions',
    question:
      'Do finalized payouts reach the bank as expected — one-to-one, split across credits, or grouped into one credit?',
  },
];

export interface MizanDisposition {
  tone: 'confirmed' | 'ambiguous' | 'unmatched';
  code: string;
  title: string;
  body: string;
  guardrail: string;
}

export const mizanDispositions: MizanDisposition[] = [
  {
    tone: 'confirmed',
    code: 'Disposition 01',
    title: 'Confirmed Match',
    body: 'Available evidence establishes the relationship under declared, versioned rules. Equal amounts or nearby dates alone are not enough.',
    guardrail: 'Evidence must support the link.',
  },
  {
    tone: 'ambiguous',
    code: 'Disposition 02',
    title: 'Ambiguous Candidate',
    body: 'More than one plausible counterpart remains. MIZAN preserves the full candidate set and never converts ambiguity into a confirmed match.',
    guardrail: 'The candidate set stays visible.',
  },
  {
    tone: 'unmatched',
    code: 'Disposition 03',
    title: 'Unmatched / Exception',
    body: 'No supported counterpart is confirmed. The unit is surfaced for human review — not labelled as loss, fraud, error, or root cause.',
    guardrail: 'Unmatched is not proof of loss.',
  },
];

export interface MizanPrinciple {
  number: string;
  title: string;
  body: string;
}

export const mizanPrinciples: MizanPrinciple[] = [
  {
    number: '01',
    title: 'Evidence before confirmation',
    body: 'Conservative Matching treats an unsupported confirmation as a safety failure, not a shortcut to a cleaner-looking report.',
  },
  {
    number: '02',
    title: 'Sources stay read-only',
    body: 'No source mutation, refund, journal entry, or financial adjustment. MIZAN reads financial evidence; it never acts on money.',
  },
  {
    number: '03',
    title: 'Uncertainty stays visible',
    body: 'Missing fields, ambiguous candidates, and unexplained residuals are recorded as such instead of being filled in or hidden.',
  },
  {
    number: '04',
    title: 'Traceability by construction',
    body: 'Every outcome points to source records, comparison units, evidence packets, the input snapshot, the run, and the rule version.',
  },
  {
    number: '05',
    title: 'Two kinds of exceptions',
    body: 'Technical validation and processing conditions follow a separate path from financial discrepancies, with separate owners and outputs.',
  },
  {
    number: '06',
    title: 'Repeatable, controlled runs',
    body: 'A run binds to one immutable input snapshot and rule version. Reprocessing creates a new run and shows what was added, dropped, changed, or regrouped.',
  },
  {
    number: '07',
    title: 'People keep the judgement',
    body: 'Closure, root cause, and business decisions stay with people. Approval and escalation authorities remain open rather than invented.',
  },
];

export const mizanMetrics = [
  { value: '59', label: 'Markdown documents', detail: '55 in ten folders + 4 root docs' },
  { value: '10', label: 'Documentation folders', detail: 'All approved at folder level' },
  { value: '14', label: 'Technical designs', detail: 'Database to run comparison' },
  { value: '49', label: 'Verification cases', detail: 'Plus failure & property suites' },
];

export const mizanDocumented = [
  '59 Markdown documents across ten folders — business, domain, product, architecture, data architecture, technical design, reliability and security, testing, decisions, and delivery.',
  '25 files record Approved metadata, 11 Draft, and 23 Draft / Pending Review; folder-level approval and file-level metadata are reported separately, with conflicts preserved.',
  'Registers define 17 business problems, 23 business requirements, 70 product requirements, 39 provisional MVP capabilities, and 49 verification cases.',
  '10 ADRs: ADR-001 to ADR-005 are recorded project decisions; ADR-006 to ADR-010 remain Proposed.',
  'All 27 Open Questions remain open rather than being silently answered during design.',
];

export const mizanBuilt = [
  'Layered Python package skeleton under src/mizan/ — domain, application, infrastructure, interfaces, and shared modules.',
  'Initial database foundation: PostgreSQL via Docker Compose, SQLAlchemy 2.x, Psycopg 3, and an Alembic baseline migration.',
  'Only the Alembic version table exists — no MIZAN business table, reconciliation engine, matching rules, API endpoint, CLI command, synthetic dataset, or executed test evidence yet.',
  'The repository README and design documents are explicit: implementation start is not authorized.',
];

export const mizanGates = [
  { code: 'Gate 1', title: 'Implementation entry', note: 'Project Owner start authorization not recorded' },
  { code: 'Gate 2', title: 'Processing runtime', note: 'ADR-007 · Python + Polars still Proposed' },
  { code: 'Gate 3', title: 'Persistence technology', note: 'ADR-006 · PostgreSQL still Proposed' },
  { code: 'Gate 4', title: 'Matching policy', note: 'OQ-004 · rules, tolerances, ambiguity criteria open' },
  { code: 'Gate 7', title: 'Interaction model', note: 'OQ-006 · user-facing surface not decided' },
];

export const mizanStack = [
  'Python 3.11+',
  'PostgreSQL',
  'Polars',
  'FastAPI',
  'Typer',
  'Pytest',
  'Hypothesis',
  'Docker',
];

export const mizanDocs = [
  {
    number: '01',
    folder: '01-business',
    count: '8 docs',
    body: 'Northstar Commerce scenario, 17 business problems, 23 business requirements, goals, KPIs, and open-question registers.',
  },
  {
    number: '02',
    folder: '02-domain',
    count: '4 docs',
    body: 'Canonical reconciliation model, Conservative Matching semantics, glossary, and discrepancy/exception taxonomy.',
  },
  {
    number: '03',
    folder: '03-product',
    count: '4 docs',
    body: 'Product vision, 39 MVP capabilities, product requirements, and personas and journeys.',
  },
  {
    number: '04',
    folder: '04-architecture',
    count: '5 docs',
    body: 'Modular monolith, 16 logical components, data flow and boundaries, and 10 Architecture Decision Records.',
  },
  {
    number: '05',
    folder: '05-data-architecture',
    count: '5 docs',
    body: 'Source preservation, canonical data model, ingestion model, persistence responsibilities, lineage and provenance.',
  },
  {
    number: '06',
    folder: '06-technical-design',
    count: '14 docs',
    body: 'Physical database, contracts, ingestion, matching engine, execution, exceptions, API/CLI, run comparison, and testing strategy.',
  },
  {
    number: '07',
    folder: '07-reliability-security',
    count: '3 docs',
    body: 'Reliability and recovery, audit and operational traceability, and security boundaries for a local tool.',
  },
  {
    number: '08',
    folder: '08-testing',
    count: '5 docs',
    body: '49 verification cases, failure-scenario suite, property-based testing design, benchmark design, and reserved evidence location.',
  },
  {
    number: '09',
    folder: '09-decisions',
    count: '4 docs',
    body: 'Architecture review, requirements traceability review, risk assessment, and ADR approval records.',
  },
  {
    number: '10',
    folder: '10-delivery',
    count: '3 docs',
    body: 'Implementation readiness assessment, delivery roadmap and gates, and the project handover reference.',
  },
];
