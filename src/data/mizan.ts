export const mizanRepoUrl = 'https://github.com/elhussienysabry/Mizan';
export const mizanDocsUrl = `${mizanRepoUrl}/blob/main/docs/DOCUMENTATION_INDEX.md`;
export const mizanReadmeUrl = `${mizanRepoUrl}/blob/main/README.md`;
export const mizanDemoGuideUrl = `${mizanRepoUrl}/blob/main/docs/demo/README.md`;
export const mizanDemoCommit = '71563cd';

export const mizanVideo = {
  src: '/projects/mizan/mizan-demo.mp4',
  poster: '/projects/mizan/demo-poster.webp',
  title: 'MIZAN product walkthrough — Northstar Commerce synthetic week',
  durationLabel: '60 seconds',
} as const;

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
    source: 'Order management',
    title: 'Orders',
    body: 'Commercial order records: expected EGP value, status, and order timestamps.',
  },
  {
    id: 'payments',
    number: '02',
    source: 'Payment gateway',
    title: 'Payments',
    body: 'Capture events stay distinct from attempts and refunds. Matching currently evaluates captured payments.',
  },
  {
    id: 'settlements',
    number: '03',
    source: 'Settlement reports',
    title: 'Gateway settlements',
    body: 'A batch and its payment-linked capture lines, with gross, fees, and net payout kept as recorded.',
  },
  {
    id: 'bank',
    number: '04',
    source: 'Bank statement',
    title: 'Bank transactions',
    body: 'Credits are ingested and canonicalized. Matching settlements to bank transactions is still deferred.',
  },
];

export interface MizanBoundary {
  id: string;
  code: string;
  pair: string;
  question: string;
  status: 'implemented' | 'deferred';
}

export const mizanBoundaries: MizanBoundary[] = [
  {
    id: 'orders-payments',
    code: 'Boundary 01 · implemented',
    pair: 'Orders ↔ Payments',
    question:
      'Does a confirmed order share an exact merchant-order reference with a captured payment, and do the EGP amounts match at 0.00 tolerance?',
    status: 'implemented',
  },
  {
    id: 'payments-settlements',
    code: 'Boundary 02 · implemented',
    pair: 'Payments ↔ Gateway settlements',
    question:
      'Does a captured payment appear as a settlement line with the same gateway reference and exact amount?',
    status: 'implemented',
  },
  {
    id: 'settlements-bank',
    code: 'Boundary 03 · deferred',
    pair: 'Gateway settlements ↔ Bank transactions',
    question:
      'Bank credits are stored for lineage. The engine refuses this boundary instead of inventing a match.',
    status: 'deferred',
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
    body: 'One eligible counterpart shares the approved exact key, the currency is EGP, and the decimal amounts match at the approved 0.00 tolerance.',
    guardrail: 'Evidence must support the link.',
  },
  {
    tone: 'ambiguous',
    code: 'Disposition 02',
    title: 'Ambiguous Candidate',
    body: 'More than one exact-key counterpart remains. The engine keeps the full candidate set and never ranks or selects one.',
    guardrail: 'The candidate set stays visible.',
  },
  {
    tone: 'unmatched',
    code: 'Disposition 03',
    title: 'Unmatched / Exception',
    body: 'No supported counterpart is confirmed. Typical reasons are a missing exact-key counterpart or an amount outside the 0.00 EGP tolerance.',
    guardrail: 'Unmatched is not proof of loss.',
  },
];

export const mizanCapabilities = [
  'Read-only CSV ingestion with source preservation, validation, and technical conditions',
  'Canonicalization of orders, payment events, settlement batches, settlement lines, and bank transactions',
  'Matching runs for Orders → Payments and Payments → Gateway Settlements',
  'Evidence packets that cite source files, rows, comparison units, and the matching run',
  'Financial discrepancy analysis after finalization, kept separate from technical conditions',
  'Exception creation and inspection from a stored financial condition',
  'Run comparison for identical snapshots, with limitations left visible',
  'Operator CLI, local Application API, and local Web UI over PostgreSQL',
];

export const mizanLimitations = [
  'Gateway Settlements → Bank Transactions matching is deferred.',
  'Authentication and authorization are not implemented. The API is local-only.',
  'Exception assignment, review notes, and closure are not implemented.',
  'Interrupted runs are inspected, not automatically retried or resumed.',
  'Creating an ingestion or matching run is not idempotent.',
  'There is no dashboard aggregate endpoint for financial amount totals.',
  'This is a local developer tool, not a production deployment.',
];

export const mizanChallenges = [
  {
    title: 'Decimal precision',
    body: 'Amounts are stored and compared as exact decimal text. The approved tolerance is 0.00 EGP. A 400.00 order against a 350.00 capture is unmatched, not “close enough”.',
  },
  {
    title: 'Data lineage',
    body: 'Each engine outcome can be opened as an evidence packet that cites the source file, row, canonical record, comparison unit, and run.',
  },
  {
    title: 'Partial processing',
    body: 'An invalid amount is quarantined before canonicalization. A payment with an unavailable merchant-order reference stays undetermined, so the run finalizes as partially completed.',
  },
  {
    title: 'Deterministic matching',
    body: 'Eligible units are evaluated from declared exact keys. The engine does not score, rank, or pick among ambiguous candidates.',
  },
  {
    title: 'Eligibility versus disposition',
    body: 'Eligibility decides whether a unit may be evaluated. Disposition is the matching verdict. A cancelled order is ineligible. An undetermined payment has no disposition.',
  },
  {
    title: 'PostgreSQL persistence',
    body: 'Runs, units, outcomes, packets, and financial conditions are stored transactionally. Re-executing a persisted matching run is refused rather than silently rewritten.',
  },
  {
    title: 'Application architecture',
    body: 'The system is a modular monolith: interfaces call application use cases, domain rules stay pure, and infrastructure implements the ports.',
  },
  {
    title: 'Reliability limits',
    body: 'Open runs remain visible. Persistence failures roll back. Automatic recovery, audit-write policy, RTO, and RPO are still owner decisions.',
  },
];

export const mizanStack = [
  'Python 3.11+',
  'PostgreSQL',
  'Polars',
  'FastAPI',
  'Typer',
  'SQLAlchemy 2.x',
  'Psycopg 3',
  'Alembic',
  'Pytest',
  'Hypothesis',
  'React',
  'TypeScript',
  'Docker',
];

export const mizanShots = [
  {
    src: '/projects/mizan/01-overview.webp',
    alt: 'MIZAN Web UI overview showing API health, open-run counts, and stored exception totals',
    caption: 'Overview reads live API status. Open runs stay visible until they reach a terminal state.',
  },
  {
    src: '/projects/mizan/02-ingestion.webp',
    alt: 'MIZAN ingestion screen for the northstar-demo-week snapshot',
    caption: 'Ingestion lists configured local directories. The current API does not accept file uploads.',
  },
  {
    src: '/projects/mizan/03-results.webp',
    alt: 'MIZAN results summary with 10 engine-evaluated outcomes and 6 confirmed matches',
    caption: 'Results separate eligibility, engine-evaluated outcomes, and confirmed-match counts.',
  },
  {
    src: '/projects/mizan/05-evidence-packet.webp',
    alt: 'Evidence packet for the 400.00 versus 350.00 EGP amount mismatch',
    caption: 'The amount-mismatch packet cites the source rows and records a contradictory marker.',
  },
  {
    src: '/projects/mizan/04-financial-conditions.webp',
    alt: 'Financial discrepancy conditions recorded after matching-run finalization',
    caption: 'Financial analysis runs after finalization and does not rewrite matching dispositions.',
  },
  {
    src: '/projects/mizan/07-comparison.webp',
    alt: 'Run comparison showing Identical Condition and remaining limitations',
    caption: 'A second run on the same snapshot compares as identical, with Q-2 still pending.',
  },
];

export const mizanSourceLinks = [
  { label: 'Repository', href: mizanRepoUrl },
  { label: 'README', href: mizanReadmeUrl },
  { label: 'Matching engine', href: `${mizanRepoUrl}/blob/main/src/mizan/domain/matching/engine.py` },
  { label: 'Application API', href: `${mizanRepoUrl}/blob/main/src/mizan/interfaces/api/app.py` },
  { label: 'Operator CLI', href: `${mizanRepoUrl}/blob/main/src/mizan/interfaces/cli/main.py` },
  { label: 'Web UI', href: `${mizanRepoUrl}/tree/main/frontend` },
  { label: 'Demo guide', href: mizanDemoGuideUrl },
  { label: 'Demo dataset', href: `${mizanRepoUrl}/tree/main/data/demo/input/northstar-week` },
];
