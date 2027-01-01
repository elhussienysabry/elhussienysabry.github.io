export interface ArchitectureNode {
  id: string;
  name: string;
  layer: string;
  responsibility: string;
  inputs: string;
  outputs: string;
  dependencies: string;
  implementation: string;
  technologies: string[];
  href?: string;
}

export const architectureNodes: ArchitectureNode[] = [
  {
    id: 'web-ui',
    name: 'Web UI',
    layer: 'Local operator surface',
    responsibility:
      'Lets Finance Operations inspect stored runs, evidence, exceptions, analytics, and comparison results.',
    inputs: 'Application API reads and operator selections by name, date, and status',
    outputs: 'Rendered run summaries, evidence packets, and investigation views',
    dependencies: 'Talks only to the local Application API. It never opens PostgreSQL.',
    implementation:
      'React, TypeScript, and Vite under frontend/. Authentication is not implemented. File upload is not implemented.',
    technologies: ['React', 'TypeScript', 'Vite'],
    href: 'https://github.com/elhussienysabry/Mizan/tree/main/frontend',
  },
  {
    id: 'cli',
    name: 'Operator CLI',
    layer: 'interfaces',
    responsibility: 'Runs the same application use cases from a local terminal.',
    inputs: 'Operator commands, directories, and stored run identities',
    outputs: 'Human-readable workflow results and demo setup/run/reset',
    dependencies: 'Calls application use cases. Contains no matching policy of its own.',
    implementation: 'Typer commands under src/mizan/interfaces/cli, including mizan demo.',
    technologies: ['Python', 'Typer'],
    href: 'https://github.com/elhussienysabry/Mizan/blob/main/src/mizan/interfaces/cli/main.py',
  },
  {
    id: 'api',
    name: 'Application API',
    layer: 'interfaces',
    responsibility: 'Exposes existing use cases over a local HTTP adapter.',
    inputs: 'Loopback HTTP requests from the Web UI or local tools',
    outputs: 'JSON reads and writes for ingestion, matching, evidence, finance, and health',
    dependencies: 'Application layer and configured ingestion root. No authentication.',
    implementation:
      'FastAPI app bound to 127.0.0.1:8000 by default. Not a public service. OQ-006 remains unresolved.',
    technologies: ['Python', 'FastAPI'],
    href: 'https://github.com/elhussienysabry/Mizan/blob/main/src/mizan/interfaces/api/app.py',
  },
  {
    id: 'application',
    name: 'Application',
    layer: 'application',
    responsibility: 'Coordinates use cases, commands, queries, and ports.',
    inputs: 'Interface requests and stored run context',
    outputs: 'Use-case results ready for persistence or presentation',
    dependencies: 'Domain rules and infrastructure ports. Must not depend on FastAPI, Typer, PostgreSQL, or Polars.',
    implementation:
      'Use cases cover ingestion, canonicalization, matching execution and finalization, evidence queries, discrepancy analysis, exceptions, run comparison, and operational status.',
    technologies: ['Python'],
    href: 'https://github.com/elhussienysabry/Mizan/tree/main/src/mizan/application',
  },
  {
    id: 'domain',
    name: 'Domain',
    layer: 'domain',
    responsibility: 'Holds pure reconciliation rules, contracts, and analysis.',
    inputs: 'Canonical facts and an immutable matching rule set',
    outputs: 'Comparison units, dispositions, evidence structures, and discrepancy conditions',
    dependencies: 'None of the delivery or persistence technologies.',
    implementation:
      'Matching uses exact keys and exact decimal amounts. Ambiguous candidates are preserved. Bank matching raises as deferred.',
    technologies: ['Python', 'Decimal'],
    href: 'https://github.com/elhussienysabry/Mizan/tree/main/src/mizan/domain',
  },
  {
    id: 'persistence',
    name: 'Persistence adapters',
    layer: 'infrastructure',
    responsibility: 'Implements application ports for storage, ingestion, and processing.',
    inputs: 'Use-case writes and canonical reads',
    outputs: 'Durable snapshots, runs, outcomes, packets, and conditions',
    dependencies: 'PostgreSQL through SQLAlchemy 2.x and Psycopg 3.',
    implementation:
      'Repositories persist matching evaluation atomically. Alembic owns schema version. Source CSV files are never rewritten.',
    technologies: ['SQLAlchemy', 'Psycopg 3', 'Alembic', 'Polars'],
    href: 'https://github.com/elhussienysabry/Mizan/tree/main/src/mizan/infrastructure',
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    layer: 'storage',
    responsibility: 'Stores snapshots, lineage, runs, outcomes, evidence, and investigation records.',
    inputs: 'Transactional writes from persistence adapters',
    outputs: 'Queryable run history for CLI, API, and UI',
    dependencies: 'Local Docker Compose for development. Demo runs use isolated mizan_demo.',
    implementation:
      'Business tables cover ingestion, canonical records, matching, evidence, discrepancies, exceptions, comparison, and technical processing.',
    technologies: ['PostgreSQL', 'Docker'],
    href: 'https://github.com/elhussienysabry/Mizan/blob/main/docker-compose.yml',
  },
];

export const architectureFlows = [
  { from: 'web-ui', to: 'api', label: 'HTTP reads/writes' },
  { from: 'cli', to: 'application', label: 'use cases' },
  { from: 'api', to: 'application', label: 'use cases' },
  { from: 'application', to: 'domain', label: 'rules' },
  { from: 'application', to: 'persistence', label: 'ports' },
  { from: 'persistence', to: 'postgres', label: 'SQL' },
] as const;
