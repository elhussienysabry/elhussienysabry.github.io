// Centralized portfolio data — edit this file to update all content
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const siteConfig = {
  name: 'Elhussieny Sabry',
  title: 'Junior Data Engineer',
  tagline: 'Building reliable data systems — from ingestion to insight.',
  description:
    'I build tested data pipelines and analytics workflows — from ingestion and data quality to reporting — and study how modern data systems work under the hood.',
  email: 'elhussienysabry@gmail.com',
  phone: '+20 120 678 0850',
  location: 'Menoufia, Egypt',
  social: {
    github: 'https://github.com/elhussienysabry',
    linkedin: 'https://www.linkedin.com/in/elhussienysabry/',
    linkedinCertifications: 'https://www.linkedin.com/in/elhussienysabry/details/certifications/',
  },
  cvUrl: asset('CV.pdf'),
  education: {
    degree: 'Business Information Systems (BIS)',
    institution: 'Faculty of Commerce, Menoufia University',
    country: 'Egypt',
    period: '2024 - 2028',
    status: 'Third-year student · expected 2028',
  },
} as const;

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** A phrase of `description` that the project card marks with a highlighter. */
  highlight?: string;
  longDescription: string;
  /** Business framing for featured projects: problem → challenge → solution → value. */
  problem?: string;
  dataChallenge?: string;
  solution?: string;
  value?: string;
  tech: string[];
  highlights: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
  docsUrl?: string;
  /** Dedicated in-portfolio overview page for the project. */
  overviewUrl?: string;
  category: 'data-engineering' | 'analytics' | 'tools' | 'learning' | 'systems';
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 'mizan',
    title: 'MIZAN',
    subtitle: 'Financial Reconciliation & Investigation Engine',
    description:
      'A local financial reconciliation engine: it traces Orders → Payments → Gateway Settlements and keeps every unresolved match visible.',
    longDescription:
      'MIZAN is a local financial reconciliation and investigation engine built around Northstar Commerce, a fictional Egyptian e-commerce company. It ingests synthetic CSV exports, canonicalizes eligible records, and matches Orders to Payments and Payments to Gateway Settlements with exact keys and exact EGP amounts. Confirmed matches, ambiguous candidate sets, and unmatched exceptions stay attached to source evidence. Bank transactions are ingested and canonicalized; matching settlements to bank credits remains deferred. Operators use a Typer CLI, a local FastAPI adapter, a React Web UI, and PostgreSQL. The system never edits source files or posts financial adjustments.',
    highlight: 'keeps every unresolved match visible',
    tech: ['Python', 'PostgreSQL', 'Polars', 'FastAPI', 'Typer', 'React', 'Docker', 'Alembic'],
    highlights: [
      'Built a local reconciliation engine for a fictional e-commerce case study so Finance Operations can see which Orders, Payments, and Gateway Settlements can be linked, and which remain unresolved.',
      'Matched records with exact keys and exact EGP amounts, and kept confirmed, ambiguous, and unmatched outcomes attached to source files and rows.',
      'Exposed the same workflow through a CLI, FastAPI, and React UI over PostgreSQL; source files stay unchanged, and bank matching remains deferred.',
      'Evidence packets cite source files, rows, comparison units, and the matching run',
      'Read-only source integrity: invalid amounts are quarantined and source files stay unchanged',
    ],
    features: [
      'Orders → Payments and Payments → Gateway Settlements matching with 0.00 EGP tolerance',
      'Partial processing: invalid rows never become canonical records, undetermined units keep a run limited',
      'Financial discrepancies kept separate from technical validation conditions',
      'Modular monolith: interfaces → application → domain, with infrastructure implementing application ports',
      'Synthetic Northstar Commerce demonstration dataset and reproducible local demo workflow',
      'Not a production service: no authentication, no public API, and no settlement-to-bank matching',
    ],
    problem:
      'Orders, gateway payments, and settlement lines can disagree, and an unresolved match is easy to lose if it is not kept next to the source records.',
    dataChallenge:
      'Synthetic Northstar CSV exports need read-only ingestion, exact-key matching at 0.00 EGP, quarantine for invalid amounts, and evidence for confirmed, ambiguous, and unmatched outcomes.',
    solution:
      'A local Python engine with PostgreSQL, a Typer CLI, a FastAPI adapter, and a React Web UI that matches Orders to Payments and Payments to Gateway Settlements and keeps every unresolved outcome attached to source evidence.',
    value:
      'Operators can inspect confirmed matches, ambiguous candidate sets, and unmatched exceptions without editing source files. Bank matching remains deferred.',
    githubUrl: 'https://github.com/elhussienysabry/Mizan',
    overviewUrl: '/projects/mizan',
    category: 'systems',
    featured: true,
  },
  {
    id: 'retailflow-pipeline',
    title: 'RetailFlow Pipeline',
    subtitle: 'End-to-End Retail Data Lakehouse Pipeline',
    description:
      'A portfolio ELT lakehouse project for a simulated retailer — strict schema governance, idempotent PostgreSQL loading, and quality gates before reporting.',
    longDescription:
      'RetailFlow is a portfolio ELT lakehouse project that simulates a retail data engineering scenario: ingesting multi-format retail data, validating schemas dynamically, loading into a lakehouse architecture, transforming with dbt, and monitoring pipeline health. It emphasizes engineering rigor over raw tooling — schema drift detection guards against silent data corruption, idempotent loading makes retries and backfills safer, and automated circuit breakers stop the pipeline when data quality degrades beyond acceptable thresholds.',
    problem:
      'Retail reporting breaks quietly when source files change shape, a retry duplicates rows, or bad data reaches a dashboard.',
    dataChallenge:
      'Multi-format retail files need schema-drift detection, contract validation, quarantine handling, idempotent PostgreSQL loads, SCD Type 2 history, lineage and profiling.',
    solution:
      'An 11-step Python and dbt pipeline with Pandera contracts, schema-drift quarantine, PII hashing, DuckDB and Parquet harmonisation, 47 dbt tests, 155+ pytest tests and GitHub Actions CI.',
    value:
      'Makes retries and backfills safer, surfaces bad data earlier, and leaves an auditable path from raw files to marts — on simulated portfolio data.',
    highlight: 'strict schema governance',
    tech: ['Python', 'PostgreSQL', 'DuckDB', 'Parquet', 'dbt', 'Docker', 'pytest', 'GitHub Actions', 'Streamlit'],
    highlights: [
      'Built a reproducible 11-step ELT pipeline for simulated retail data that detects schema drift, validates contracts, hashes PII, and quarantines bad files before warehouse load.',
      'Implemented idempotent PostgreSQL loads, DuckDB and Parquet harmonisation, and dbt SCD Type 2 snapshots so retries stay safe and reporting tables keep an auditable history.',
      'Added 47 dbt tests and 155+ pytest tests with GitHub Actions CI, plus a Streamlit operations dashboard; portfolio data only, not a company deployment.',
      'Schema drift validation detects column additions, removals, and type mismatches before ingestion',
      'Data quality circuit breakers halt ingestion when null rates or constraint violations exceed thresholds',
      'SLA telemetry monitors execution timing and triggers alerts on breaches',
    ],
    features: [
      'Multi-format data ingestion (CSV, JSON, Parquet)',
      'Schema validation and drift detection engine',
      'Idempotent load with deduplication',
      'dbt transformations with tests and documentation',
      'Operational monitoring dashboard with Streamlit',
      'CI/CD pipeline with GitHub Actions',
      'Data lineage visualization with NetworkX',
      'Portfolio project built on simulated retail data — not a deployed company system',
    ],
    githubUrl: 'https://github.com/elhussienysabry/retailflow-pipeline',
    overviewUrl: '/projects/retailflow-pipeline',
    category: 'data-engineering',
    featured: true,
  },
  {
    id: 'salespulse',
    title: 'SalesPulse',
    subtitle: 'End-to-End Sales Analytics Platform',
    description:
      'A reproducible sales analytics platform: deterministic synthetic data, validated SQLite ingestion with audit trails, 20 parameterized SQL analyses, and a five-section Streamlit dashboard.',
    longDescription:
      'SalesPulse is a portfolio analytics project that demonstrates the full lifecycle of a data analytics workflow: generating structured synthetic sales datasets with reproducible random seeds, validating and ingesting them into an SQLite database, running analytical SQL queries to compute business KPIs, and presenting insights through an interactive Streamlit dashboard. The focus is on deterministic reproducibility — the same seed always produces the same dataset, making testing and debugging straightforward.',
    problem:
      'Sales reporting from inconsistent, messy spreadsheets is slow to reconcile and hard to audit.',
    dataChallenge:
      'The project needed reproducible source data, row-level ingestion validation, one shared definition of revenue, and reporting exports that could be inspected.',
    solution:
      'A seeded synthetic data generator, validated SQLite ingestion with audited rejections, 20 parameterized SQL queries, a five-section Streamlit dashboard, and 19-sheet Excel / 18-CSV reporting with 82 tests.',
    value:
      'Reproducible numbers from seed to report, rejected rows kept traceable, and one shared revenue definition across the dashboard, CLI and exports.',
    highlight: 'validated SQLite ingestion',
    tech: ['Python', 'SQL', 'SQLite', 'SQLAlchemy', 'Pandas', 'Streamlit', 'Plotly', 'openpyxl', 'pytest'],
    highlights: [
      'Built a reproducible sales analytics workflow over six related CSV datasets, with validated SQLite ingestion, 43 audited rejections, and idempotent re-imports.',
      'Defined revenue once in SQL and reused it across 20 parameterized analyses, a five-section Streamlit dashboard, and a 19-sheet Excel / 18-CSV report bundle.',
      'Added 25 quality checks and 82 automated tests so rejected rows stay traceable; synthetic data only.',
      'Validated SQLite ingestion with structural integrity checks',
      'Interactive Streamlit dashboard with multi-dimensional filtering',
      'Export pipeline supporting Excel and CSV formats',
    ],
    features: [
      'Configurable synthetic data generator with seeded determinism',
      'Data validation and cleansing pipeline',
      'Multi-dimensional analytical SQL queries',
      'Interactive dashboard with Plotly charts',
      'Automated KPI aggregation and reporting',
      'Excel and CSV export functionality',
      'Synthetic data only: all customers, products, orders, payments and returns are fictional',
    ],
    githubUrl: 'https://github.com/elhussienysabry/SalesPulse',
    overviewUrl: '/projects/salespulse',
    category: 'analytics',
    featured: true,
  },
  {
    id: 'spark-docker',
    title: 'Spark-Docker Lab',
    subtitle: 'Apache Spark Learning & Engineering Lab',
    description:
      'A self-contained Apache Spark 4.2.1 lab in Docker Compose: a standalone master, two workers, JupyterLab, and a History Server, plus 81 curriculum notebooks.',
    longDescription:
      'Spark-Docker is a local Apache Spark 4.2.1 learning lab built for learning distributed data processing by operating it. Docker Compose starts a standalone master, two workers, a History Server, and JupyterLab on one bridge network. The curriculum spans 14 modules and 81 notebooks — 77 core topics plus four end-to-end business case studies — with controlled experiments for shuffles, joins, caching, memory, adaptive query execution, streaming, and data skew. Event logs are shared with the History Server, datasets are deterministic, and every notebook is validated for structure and Python syntax. It is a teaching lab, not a production benchmark.',
    problem:
      'Distributed processing is hard to learn from slides alone; Spark execution, shuffles, memory and failures only become concrete when you operate a cluster.',
    dataChallenge:
      'The lab needed a reproducible cluster, deterministic datasets, and a curriculum that connects Spark APIs to execution internals and failure modes.',
    solution:
      'Docker Compose runs a Spark 4.2.1 master, two workers, History Server and JupyterLab; 14 modules and 81 curriculum notebooks (77 core topics plus 4 case studies) use controlled experiments and validation.',
    value:
      'Hands-on evidence of Spark architecture, SQL/DataFrames, performance tuning and fault tolerance — a learning lab, not a production benchmark.',
    highlight: '81 curriculum notebooks',
    tech: ['Apache Spark', 'PySpark', 'Docker Compose', 'JupyterLab', 'Python', 'Parquet'],
    highlights: [
      'Built a local standalone Spark cluster in Docker Compose (master, two workers, History Server, JupyterLab) so distributed jobs can be run and inspected without a cloud account.',
      'Developed an 81-notebook curriculum across 14 modules, including four business case studies, covering DataFrames, Spark SQL, shuffles, memory, fault tolerance, and tuning.',
      'Added sample spark-submit jobs and CI checks for notebook structure and Python syntax; this is a learning lab, not a production benchmark.',
      '734 code cells validated for JSON structure and Python syntax, with zero broken local doc links',
      'Controlled experiments for shuffles, joins, caching, memory, AQE, and data skew',
      'Deterministic synthetic datasets, seeded case-study inputs, and partitioned Parquet outputs',
    ],
    features: [
      'One-command startup with Docker Compose and a Makefile',
      'Spark Master, Worker, Driver, and History Server UIs',
      'JupyterLab with PySpark 4.2.1 and Python 3.13',
      '14-module path from cluster fundamentals to production-style patterns',
      'Shared event logs that survive container recreation',
      'Repository validation for notebook JSON, Python syntax, and documentation links',
    ],
    githubUrl: 'https://github.com/elhussienysabry/Spark-Docker',
    overviewUrl: '/projects/spark-docker',
    docsUrl: '/spark',
    category: 'learning',
    featured: true,
  },
  {
    id: 'mergemate',
    title: 'MergeMate',
    subtitle: 'Smart File Consolidation & Mapping Utility',
    description:
      'A Python utility for consolidating Excel and CSV files with intelligent column mapping, data validation, and automated reporting.',
    longDescription:
      'MergeMate solves a common data engineering problem: merging files with inconsistent schemas. It features smart column mapping that handles exact matches automatically while surfacing ambiguous matches for manual review. Three configurable policies handle missing columns — fill with blanks, exclude, or reject — giving users control over data completeness. A dual CLI and Streamlit interface shares the same modular core logic, with SHA-256 cryptographic hashing verifying input file immutability.',
    highlight: 'intelligent column mapping',
    tech: ['Python', 'Pandas', 'Streamlit', 'openpyxl', 'CLI'],
    highlights: [
      'Smart column mapping with normalized header matching',
      'Three configurable policies for missing column handling (fill, exclude, reject)',
      'Data integrity verification via cryptographic content hashing',
      'Dual interface: Command Line (CLI) and interactive Streamlit web app',
    ],
    features: [
      'Automatic column mapping with similarity detection',
      'Custom column renaming and exclusion rules',
      'Missing column policy configuration',
      'Input file integrity verification via SHA-256 hashes',
      'Automated consolidation audit reports',
      'Unified core logic serving both CLI and web app',
    ],
    githubUrl: 'https://github.com/elhussienysabry/MergeMate',
    overviewUrl: '/projects/mergemate',
    category: 'tools',
    featured: false,
  },
  {
    id: 'termchat',
    title: 'Termchat',
    subtitle: 'Multi-Client Terminal Chat Server',
    description:
      'A Python-based multi-client chat server built to explore networking fundamentals, socket programming, and concurrency patterns.',
    longDescription:
      'Termchat is a systems learning project focused on understanding how network applications work at the socket level. It implements a multi-client chat server using raw Python TCP socket programming and threading, handling concurrent connections and broadcasting messages between clients. The project demonstrates practical low-level networking and concurrency concepts without relying on high-level frameworks.',
    highlight: 'socket programming',
    tech: ['Python', 'Sockets', 'Threading', 'TCP/IP', 'CLI'],
    highlights: [
      'Multi-client support with concurrent connection handling',
      'Threaded message routing and broadcasting between connected clients',
      'Built purely with Python standard library sockets — no external dependencies',
    ],
    features: [
      'TCP socket-based connection management',
      'Multi-threaded client session handling',
      'Real-time message broadcasting',
      'Clean terminal-based interface',
    ],
    githubUrl: 'https://github.com/elhussienysabry/Termchat',
    overviewUrl: '/projects/termchat',
    category: 'tools',
    featured: false,
  },
];

/** Canonical display order for the featured projects across the site and CV. Latest work first. */
export const featuredProjectOrder = [
  'mizan',
  'retailflow-pipeline',
  'salespulse',
  'spark-docker',
] as const;

export const featuredProjects: Project[] = featuredProjectOrder
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project));

export const orderedProjects: Project[] = [
  ...featuredProjects,
  ...projects.filter((project) => !project.featured),
];

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
  color: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Data Engineering',
    icon: 'database',
    skills: ['Python', 'SQL', 'ETL/ELT', 'Data Pipelines', 'Data Quality'],
    color: '#2f55ff',
  },
  {
    title: 'Data Processing',
    icon: 'cpu',
    skills: ['Apache Spark', 'Hadoop', 'HDFS', 'YARN', 'MapReduce'],
    color: '#7357ff',
  },
  {
    title: 'Orchestration',
    icon: 'workflow',
    skills: ['Apache Airflow'],
    color: '#7357ff',
  },
  {
    title: 'Storage & Databases',
    icon: 'hard-drive',
    skills: ['PostgreSQL', 'DuckDB', 'SQLite', 'Parquet'],
    color: '#0b9e73',
  },
  {
    title: 'Analytics & Transformation',
    icon: 'bar-chart-3',
    skills: ['dbt', 'Pandas', 'Streamlit', 'Plotly'],
    color: '#ff7a2f',
  },
  {
    title: 'Infrastructure & Dev',
    icon: 'container',
    skills: ['Docker', 'Git', 'GitHub', 'Linux'],
    color: '#e8478c',
  },
  {
    title: 'Systems Knowledge',
    icon: 'book-open',
    skills: ['Database Internals', 'Distributed Systems', 'Storage Engines', 'Indexing', 'Concurrency Control'],
    color: '#e3ac1f',
  },
];

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  concepts: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'data-pipeline',
    title: 'How a Data Pipeline Works',
    subtitle: 'From Raw Sources to Analytical Tables',
    description:
      'A data pipeline moves data systematically through structured stages: extraction from raw sources, validation for quality and drift, transformation into curated analytical models, and loading into lakehouse storage. Each stage presents failure modes — schema changes, duplicate records, partial writes — that require engineering solutions like ingestion idempotency, circuit breakers, and schema registries.',
    icon: 'arrow-right-left',
    color: '#2f55ff',
    concepts: ['Source Extraction', 'Schema Validation', 'Idempotent Loading', 'Transformation Modeling', 'Data Quality Gates'],
  },
  {
    id: 'database-indexing',
    title: 'Database Indexing & B-Trees',
    subtitle: 'How Databases Find Data in O(log n) Time',
    description:
      'B-Tree indexes organize row pointers in a balanced, multi-way search tree where each disk page contains sorted keys and pointers. A query traverses from the root page to a leaf page in logarithmic disk I/O operations instead of scanning every sequential data page. Understanding page layouts, fill factors, composite key ordering, and covering indexes explains why query performance differs by orders of magnitude.',
    icon: 'git-branch',
    color: '#7357ff',
    concepts: ['B-Tree Structure', 'Disk Page Layout', 'Composite Index Order', 'Index Scan vs. Seq Scan', 'Covering Indexes'],
  },
  {
    id: 'spark-execution',
    title: 'Spark Execution Architecture',
    subtitle: 'DAGs, Stages, and Shuffle Boundaries',
    description:
      'Apache Spark breaks logical computations into physical execution graphs: Actions trigger Jobs, which the DAG Scheduler divides into Stages at shuffle boundaries (wide dependencies like groupBy or join), which are executed as parallel Tasks across worker cores. Understanding narrow vs. wide transformations and partition counts is critical to preventing shuffle bottlenecks and memory spills.',
    icon: 'network',
    color: '#7357ff',
    concepts: ['DAG Scheduling', 'Narrow vs. Wide Transformations', 'Shuffle Partitions', 'Task Parallelism', 'Catalyst Optimizer'],
  },
  {
    id: 'airflow-architecture',
    title: 'Apache Airflow Architecture',
    subtitle: 'Schedulers, Executors, and Metadata State',
    description:
      'Airflow models workflows as Directed Acyclic Graphs (DAGs). The Scheduler constantly parses DAG definitions, evaluates dependency states in the metadata database, and creates DagRuns and TaskInstances. The Executor (Local, Celery, or Kubernetes) queues tasks to worker processes. This decoupled architecture enables retries, backfills, dynamic task mapping, and SLA monitoring.',
    icon: 'calendar-clock',
    color: '#0b9e73',
    concepts: ['DAG Parsing Loop', 'Scheduler Heartbeat', 'Executor Queues', 'Task Lifecycle States', 'XCom Data Passing'],
  },
  {
    id: 'schema-evolution',
    title: 'Data Quality & Schema Evolution',
    subtitle: 'Handling Inevitable Schema Changes Safely',
    description:
      'Production schemas inevitably drift: upstream APIs add fields, alter column types, or drop deprecated keys. Resilient pipelines implement automated schema detection at ingestion time. By defining explicit contracts, supporting additive changes, and triggering alerts or quarantine tables for breaking drift, data engineering systems protect downstream marts and BI dashboards from silent corruption.',
    icon: 'shield-check',
    color: '#ff7a2f',
    concepts: ['Schema Drift Detection', 'Backward Compatibility', 'Data Contracts', 'Quarantine Routing', 'Data Lineage'],
  },
  {
    id: 'distributed-processing',
    title: 'Distributed Data Systems',
    subtitle: 'Partitioning, Replication, and Fault Tolerance',
    description:
      'Distributed systems partition datasets across nodes for scalability and replicate data across racks for fault tolerance. This introduces trade-offs between consistency, availability, and partition tolerance (CAP Theorem). Understanding how consensus protocols (Raft/Paxos) work and how write-ahead logs guarantee durability provides the conceptual foundation for designing resilient big data platforms.',
    icon: 'server',
    color: '#e8478c',
    concepts: ['Data Partitioning', 'Replication Topologies', 'CAP Trade-offs', 'Write-Ahead Logs (WAL)', 'Fault Recovery'],
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  credentialId?: string;
  imageUrl?: string;
  verified: boolean;
  type: 'achievement' | 'certification';
  description: string;
  badgeColor: string;
}

export const certifications: Certification[] = [
  {
    id: 'appsec-practitioner-v2',
    title: 'Certified AppSec Practitioner (CAP) V2',
    issuer: 'The SecOps Group',
    date: 'April 2025',
    credentialUrl: siteConfig.social.linkedinCertifications,
    credentialId: '10001696',
    verified: true,
    type: 'certification',
    description:
      'Certification validating knowledge of application security principles, defensive architecture, secure data handling, and vulnerability assessment.',
    badgeColor: '#7357ff',
  },
  {
    id: 'cnsp',
    title: 'Certified Network Security Practitioner (CNSP)',
    issuer: 'The SecOps Group',
    date: 'February 2025',
    credentialUrl: siteConfig.social.linkedinCertifications,
    credentialId: '9706051',
    verified: true,
    type: 'certification',
    description:
      'Professional credential verifying practical understanding of network security, protocols, secure communications, and infrastructure defense.',
    badgeColor: '#0b9e73',
  },
  {
    id: 'fullstack-dev',
    title: 'Full Stack Web Development',
    issuer: 'Information Technology Institute (ITI)',
    date: 'August 2025',
    credentialUrl: siteConfig.social.linkedinCertifications,
    verified: true,
    type: 'certification',
    description:
      'Intensive program covering modern frontend development, backend API architecture, relational database management, and deployment fundamentals.',
    badgeColor: '#ff7a2f',
  },
  {
    id: 'career-dev-1',
    title: 'Career Development Level 1',
    issuer: 'Professional Development Institute',
    date: '2026',
    credentialUrl: siteConfig.social.linkedinCertifications,
    verified: true,
    type: 'certification',
    description:
      'Professional development credential focusing on technical communication, business alignment, and collaborative engineering practices.',
    badgeColor: '#e8478c',
  },
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA Space Apps Challenge 2026',
    issuer: 'National Aeronautics and Space Administration (NASA)',
    date: 'November 2026',
    credentialUrl: siteConfig.social.linkedinCertifications,
    imageUrl: asset('certificates/nasa_space_apps_2026.webp'),
    verified: true,
    type: 'achievement',
    description:
      'Participated in the global NASA International Space Apps Challenge 2026, collaborating on space data solutions and engineering challenges using open data.',
    badgeColor: '#00a6c4',
  },
];

export type RoadmapStatus = 'completed' | 'explored' | 'current' | 'next' | 'planned';

export interface RoadmapMilestone {
  id: string;
  phase: string;
  title: string;
  description: string;
  skills: string[];
  icon: string;
  color: string;
  status: RoadmapStatus;
  evidence?: string;
  learningObjectives?: string[];
  businessRelevance?: string;
  useCases?: string[];
  connections?: { targetId: string; label: string }[];
}

export const skillEcosystemRoles: Record<string, { role: string; layer: string; relatedProject?: string }> = {
  Python: { role: 'General-purpose data manipulation, ETL scripting, and pipeline automation', layer: 'Compute & Scripting', relatedProject: 'retailflow-pipeline' },
  SQL: { role: 'Declarative data extraction, relational transformations, and analytical aggregations', layer: 'Query Engine', relatedProject: 'salespulse' },
  'ETL/ELT': { role: 'Extraction, transformation, and idempotent loading across lakehouse architectures', layer: 'Pipeline Pattern', relatedProject: 'retailflow-pipeline' },
  'Data Pipelines': { role: 'Automated, observable DAG execution with circuit breakers and schema verification', layer: 'Architecture', relatedProject: 'retailflow-pipeline' },
  'Data Quality': { role: 'Automated schema validation, anomaly detection, null tests, and SLA thresholds', layer: 'Governance', relatedProject: 'retailflow-pipeline' },
  'Apache Spark': { role: 'Distributed in-memory computation, Catalyst optimization, and shuffle execution', layer: 'Distributed Compute', relatedProject: 'spark-docker' },
  Hadoop: { role: 'Foundational distributed storage (HDFS) and compute resource allocation (YARN)', layer: 'Big Data Ecosystem' },
  HDFS: { role: 'Distributed block-level storage with multi-node replication and fault tolerance', layer: 'Storage Engine' },
  YARN: { role: 'Cluster resource negotiation and multi-tenant job scheduling at scale', layer: 'Cluster Management' },
  MapReduce: { role: 'Batch two-stage distributed computation paradigm for large datasets', layer: 'Processing Model' },
  'Apache Airflow': { role: 'Programmatic DAG orchestration, scheduler state machines, and task retries', layer: 'Orchestration' },
  PostgreSQL: { role: 'ACID-compliant relational database with advanced indexing and query optimization', layer: 'Relational Store', relatedProject: 'retailflow-pipeline' },
  DuckDB: { role: 'Embedded columnar analytical OLAP engine with zero-copy vectorized execution', layer: 'Analytical Engine', relatedProject: 'retailflow-pipeline' },
  SQLite: { role: 'Serverless relational database for deterministic analytical queries and testing', layer: 'Embedded Database', relatedProject: 'salespulse' },
  Parquet: { role: 'Columnar storage format with snappy compression, dictionary encoding, and statistics', layer: 'Storage Format', relatedProject: 'retailflow-pipeline' },
  dbt: { role: 'Version-controlled SQL transformations, automated data testing, and lineage graphs', layer: 'Data Modeling', relatedProject: 'retailflow-pipeline' },
  Pandas: { role: 'DataFrame manipulation, time series analysis, and structured file munging', layer: 'Data Analysis', relatedProject: 'mergemate' },
  Streamlit: { role: 'Interactive analytical dashboards and real-time operational telemetry monitoring', layer: 'Visualization', relatedProject: 'retailflow-pipeline' },
  Plotly: { role: 'Interactive charting engine for multi-dimensional business KPI exploratory dashboards', layer: 'Visualization', relatedProject: 'salespulse' },
  Docker: { role: 'Containerized environments for isolated reproducible local clusters and microservices', layer: 'Infrastructure', relatedProject: 'spark-docker' },
  Git: { role: 'Distributed version control and collaboration for infrastructure and pipeline code', layer: 'Developer Tooling' },
  GitHub: { role: 'CI/CD pipeline automation, automated testing, and version control workflows', layer: 'Developer Tooling' },
  Linux: { role: 'Kernel-level process management, cron jobs, file systems, and bash scripting', layer: 'Operating System' },
  'Database Internals': { role: 'Deep study of storage pages, write-ahead logs (WAL), and query planner execution', layer: 'Core Systems' },
  'Distributed Systems': { role: 'Consensus protocols (Raft/Paxos), partition tolerance, and network fault models', layer: 'Core Systems' },
  'Storage Engines': { role: 'B-Tree vs. LSM-Tree trade-offs for write-heavy vs. read-heavy data workloads', layer: 'Core Systems' },
  Indexing: { role: 'B-Trees, Hash indexes, and composite covering indexes for logarithmic query lookups', layer: 'Database Architecture' },
  'Concurrency Control': { role: 'Multi-Version Concurrency Control (MVCC), transaction isolation, and locking protocols', layer: 'Transaction Management' },
  'Apache Kafka': { role: 'Distributed pub/sub event streaming with partitioned logs and consumer rebalancing', layer: 'Real-Time Streaming (Future Goal)' },
  'Cloud Storage': { role: 'Object storage (S3/GCS/Blob) with lifecycle policies, tiering, and data lakes', layer: 'Cloud Infrastructure (Future Goal)' },
  Databricks: { role: 'Unified lakehouse platform uniting data engineering, streaming, governance, and analytics on Apache Spark', layer: 'Unified Platform (Future Goal)' },
  'Delta Lake': { role: 'Open storage framework providing ACID transactions, time travel, and metadata indexing on object stores', layer: 'Lakehouse Storage (Future Goal)' },
  'Unity Catalog': { role: 'Centralized governance solution for data, files, models, and dashboards with unified audit logs and lineage', layer: 'Data Governance (Future Goal)' },
  'Delta Live Tables': { role: 'Declarative framework for building reliable, maintainable, and testable data processing pipelines in Databricks', layer: 'Pipeline Framework (Future Goal)' },
  'Medallion Architecture': { role: 'Multi-layer data design pattern (Bronze → Silver → Gold) ensuring data quality and progressive refinement', layer: 'Architectural Pattern (Future Goal)' },
  Snowflake: { role: 'Cloud-native data cloud supporting decoupled compute, Snowpark, Dynamic Tables, and Apache Iceberg tables', layer: 'Unified Data Cloud (Ecosystem Comparison)' },
  'Microsoft Fabric': { role: 'All-in-one analytics platform centered around OneLake and native Delta format for cross-engine interoperability', layer: 'Unified Platform (Ecosystem Comparison)' },
  'Apache Iceberg': { role: 'High-performance open table format for huge analytic datasets with schema evolution and hidden partitioning', layer: 'Open Table Format (Ecosystem Comparison)' },
};

export const roadmapMilestones: RoadmapMilestone[] = [
  {
    id: 'fundamentals',
    phase: 'Foundation',
    title: 'Programming & Data Fundamentals',
    description: 'Started with Python and foundational computer science principles. Built deep understanding of data structures, algorithmic complexity, and clean code architecture.',
    skills: ['Python', 'Data Structures', 'Algorithmic Thinking'],
    icon: 'code',
    color: '#2f55ff',
    status: 'completed',
    evidence: 'Applied in every pipeline and project on this site — from ingestion scripts to reusable validation utilities.',
    learningObjectives: [
      'Core Python programming and OOP design principles',
      'Data structures and algorithmic complexity (Big-O analysis)',
      'Clean code architecture, modular packaging, and unit testing patterns',
    ],
    businessRelevance: 'Programming fundamentals form the base layer for every data system — from scripting ETL logic to authoring reusable framework code.',
    useCases: ['ETL scripting', 'Data validation logic', 'Automation utilities'],
    connections: [{ targetId: 'sql-databases', label: 'Python + SQL → Foundation for Data Engineering' }],
  },
  {
    id: 'sql-databases',
    phase: 'Databases',
    title: 'SQL & Database Systems',
    description: 'Mastered relational database modeling, complex SQL analytical queries, indexing mechanisms, and relational integrity. Began studying how databases structure disk storage and handle transactions.',
    skills: ['SQL', 'PostgreSQL', 'SQLite', 'Relational Design'],
    icon: 'database',
    color: '#7357ff',
    status: 'completed',
    evidence: 'Relational modeling and analytical SQL used in the RetailFlow and SalesPulse projects.',
    learningObjectives: [
      'Relational modeling and normalization',
      'Complex analytical SQL queries',
      'Index design and query plan analysis',
      'Transaction isolation and integrity',
    ],
    businessRelevance: 'SQL is the universal language of analytical workloads. Understanding how databases execute queries is critical to building performant data systems.',
    useCases: ['Analytical reporting', 'Data warehousing', 'Application backends'],
    connections: [{ targetId: 'fundamentals', label: 'Python + SQL → Data pipeline scripting' }],
  },
  {
    id: 'etl-engineering',
    phase: 'Data Engineering',
    title: 'ETL / ELT & Pipeline Architecture',
    description: 'Built end-to-end data pipelines for portfolio projects: multi-source extraction, transformation modeling, schema drift detection, idempotent loading, and data quality circuit breakers.',
    skills: ['ETL/ELT', 'Data Pipelines', 'Data Quality', 'dbt'],
    icon: 'arrow-right-left',
    color: '#7357ff',
    status: 'completed',
    evidence: 'RetailFlow Pipeline — an 11-step ELT build with schema checks, idempotent loads and quality gates.',
    learningObjectives: [
      'Multi-source data extraction patterns',
      'Schema drift detection at ingestion time',
      'Idempotent load strategies',
      'dbt transformation modeling and testing',
      'Data quality circuit breakers',
    ],
    businessRelevance: 'Reliable data pipelines are the backbone of analytics. Schema validation and idempotent loading prevent the silent data corruption that breaks downstream reports.',
    useCases: ['Enterprise data platforms', 'BI and reporting infrastructure', 'Data lake ingestion'],
    connections: [{ targetId: 'sql-databases', label: 'SQL + ETL → Warehouse loading' }],
  },
  {
    id: 'big-data',
    phase: 'Big Data',
    title: 'Hadoop Ecosystem',
    description: 'Explored distributed file systems and resource orchestration: HDFS for block storage, YARN for cluster management, and MapReduce paradigms for batch processing execution.',
    skills: ['Hadoop', 'HDFS', 'YARN', 'MapReduce'],
    icon: 'hard-drive',
    color: '#0b9e73',
    status: 'explored',
    evidence: 'Studied HDFS block storage, YARN scheduling and MapReduce — concepts explored, not run as a production cluster.',
    learningObjectives: [
      'HDFS block storage architecture',
      'YARN resource management',
      'MapReduce execution model',
      'Data locality and rack awareness',
    ],
    businessRelevance: 'The Hadoop ecosystem introduced the distributed storage and processing paradigms that power modern big data infrastructure.',
    useCases: ['Batch data processing', 'Distributed storage', 'Cluster resource management'],
    connections: [{ targetId: 'etl-engineering', label: 'ETL at scale → Distributed processing' }],
  },
  {
    id: 'spark',
    phase: 'Spark',
    title: 'Apache Spark & Distributed Computing',
    description: 'Built distributed standalone Spark clusters with Docker Compose. Analyzed execution internals: DAG compilation, shuffle operations, partition sizing, and Catalyst query optimization.',
    skills: ['Apache Spark', 'PySpark', 'Docker', 'Distributed Systems'],
    icon: 'cpu',
    color: '#ff7a2f',
    status: 'completed',
    evidence: 'Spark-Docker Lab — a working standalone cluster with DAG, shuffle and Catalyst optimization exercises.',
    learningObjectives: [
      'Spark execution architecture (DAGs, Stages, Tasks)',
      'Shuffle mechanics and partition tuning',
      'Catalyst optimizer and query planning',
      'Docker-based cluster deployment',
    ],
    businessRelevance: 'Spark is the dominant engine for large-scale data processing, enabling batch and streaming workloads with unified APIs.',
    useCases: ['Large-scale data transformations', 'Machine learning pipelines', 'Streaming analytics'],
    connections: [
      { targetId: 'big-data', label: 'Hadoop → Spark: next-gen memory-speed compute' },
      { targetId: 'kafka', label: 'Apache Spark + Apache Kafka → Real-Time Stream Processing' },
      { targetId: 'unified-platforms', label: 'Apache Spark → Core engine behind Databricks & Delta Lake' },
    ],
  },
  {
    id: 'orchestration',
    phase: 'Orchestration',
    title: 'Workflow Orchestration with Airflow',
    description: 'Studied DAG design and workflow scheduling in Apache Airflow — scheduler heartbeats, executor architectures, backfills, and task dependency graphs.',
    skills: ['Apache Airflow', 'DAGs', 'Task Lifecycle', 'Observability'],
    icon: 'workflow',
    color: '#e8478c',
    status: 'explored',
    evidence: 'Studied scheduler and executor architecture, including scheduler heartbeats, executor queues, and task lifecycle states.',
    learningObjectives: [
      'DAG design and dependency modeling',
      'Scheduler internals and heartbeat loops',
      'Executor architectures (Local, Celery, Kubernetes)',
      'Backfill, retry, and SLA monitoring',
    ],
    businessRelevance: 'Orchestration is what transforms individual scripts into observable, retryable workflows.',
    useCases: ['Pipeline scheduling', 'SLA monitoring', 'Cross-system data orchestration'],
    connections: [
      { targetId: 'etl-engineering', label: 'Airflow orchestrates ETL pipelines' },
      { targetId: 'kafka', label: 'Airflow + Kafka → Orchestrated real-time streaming' },
    ],
  },
  {
    id: 'systems',
    phase: 'Systems',
    title: 'Database Internals & Distributed Systems',
    description: 'Actively studying data system architectures: B-Tree vs. LSM-Tree storage engines, Write-Ahead Logging (WAL), MVCC concurrency control, and distributed consensus algorithms.',
    skills: ['Storage Engines', 'B-Tree Indexing', 'Concurrency Control', 'Distributed Internals'],
    icon: 'book-open',
    color: '#e3ac1f',
    status: 'current',
    evidence: 'Active study — B-Tree/LSM storage, WAL, MVCC and consensus — applied to query and storage decisions in projects.',
    learningObjectives: [
      'B-Tree vs. LSM-Tree storage engine trade-offs',
      'Write-Ahead Logging and crash recovery',
      'MVCC and transaction isolation',
      'Distributed consensus (Raft, Paxos)',
      'CAP theorem and partition tolerance',
    ],
    businessRelevance: 'Understanding how systems work internally is what separates troubleshooting from guessing. These fundamentals explain why queries are slow and how data can be lost.',
    useCases: ['System design decisions', 'Performance debugging', 'Architecture reviews'],
    connections: [{ targetId: 'sql-databases', label: 'SQL → Deep dive into engine internals' }],
  },
  {
    id: 'kafka',
    phase: 'Streaming',
    title: 'Apache Kafka — Distributed Event Streaming',
    description: 'Learn Apache Kafka as a distributed event streaming platform and understand how it supports real-time data pipelines and event-driven architectures.',
    skills: ['Apache Kafka', 'Event Streaming', 'Real-Time Pipelines', 'Pub/Sub'],
    icon: 'radio',
    color: '#00a6c4',
    status: 'next',
    learningObjectives: [
      'Event Streaming Fundamentals',
      'Producers and Consumers',
      'Topics and Partitions',
      'Brokers and Clusters',
      'Consumer Groups',
      'Offsets and Consumer Rebalancing',
      'Replication and Fault Tolerance',
      'Delivery Semantics (at-least-once, exactly-once)',
      'Kafka Architecture and Internals',
      'Kafka Integration with Apache Spark and Airflow',
      'Building a Practical Real-Time Data Pipeline',
    ],
    businessRelevance: 'Kafka enables real-time event ingestion, decoupled services, scalable data pipelines, and near-real-time analytics — the foundation of modern event-driven data infrastructure.',
    useCases: [
      'Real-time event ingestion',
      'Decoupled microservice communication',
      'Change Data Capture (CDC)',
      'Stream processing with Spark Structured Streaming',
    ],
    connections: [
      { targetId: 'spark', label: 'Apache Spark + Apache Kafka → Real-Time Stream Processing' },
      { targetId: 'orchestration', label: 'Airflow + Kafka → Orchestrated streaming' },
      { targetId: 'cloud-storage', label: 'Kafka → Cloud Storage → Scalable Data Lake' },
      { targetId: 'unified-platforms', label: 'Kafka → Real-Time Lakehouse Streaming (Bronze Ingestion)' },
    ],
  },
  {
    id: 'cloud-storage',
    phase: 'Cloud',
    title: 'Cloud Storage & Cloud Data Infrastructure',
    description: 'Understand cloud-based object storage and how modern data engineering platforms use cloud infrastructure for scalable and cost-effective data storage.',
    skills: ['Object Storage', 'AWS S3', 'Azure Blob', 'GCS', 'Data Lake Architecture'],
    icon: 'cloud',
    color: '#9a7bff',
    status: 'planned',
    learningObjectives: [
      'Object Storage Fundamentals',
      'Buckets and Objects',
      'Amazon S3 Concepts',
      'Azure Blob Storage',
      'Google Cloud Storage',
      'Data Lake Architecture',
      'Parquet and Columnar Storage',
      'Storage Classes and Lifecycle Policies',
      'Access Control and IAM Fundamentals',
      'Data Lake vs Data Warehouse',
      'Cloud Storage Integration with Spark and Data Pipelines',
      'Cost, Scalability, Durability, and Performance Trade-offs',
    ],
    businessRelevance: 'Cloud storage supports scalable data lakes, analytical workloads, data retention, and cost-efficient storage infrastructure — the modern standard for enterprise data platforms.',
    useCases: [
      'Scalable data lake architecture',
      'Cold/warm/hot storage tiering',
      'Cross-cloud data portability',
      'Columnar analytics with Parquet + Spark',
    ],
    connections: [
      { targetId: 'kafka', label: 'Kafka → Cloud Storage → Scalable Data Lake' },
      { targetId: 'spark', label: 'Cloud Storage + Parquet + Spark → Scalable Data Lake Architecture' },
      { targetId: 'unified-platforms', label: 'Cloud Storage (S3/ADLS/GCS) → Unified Lakehouse Storage' },
    ],
  },
  {
    id: 'unified-platforms',
    phase: 'Lakehouse',
    title: 'Unified Data Platforms & Lakehouse Architecture',
    description:
      'Master modern unified lakehouse platforms with Databricks as the primary engine — uniting data engineering, streaming, and governance on open formats. Study Medallion Architecture, Delta Lake ACID transaction logs, Unity Catalog, Delta Live Tables (DLT), and comparative architectures across Snowflake and Microsoft Fabric.',
    skills: [
      'Databricks',
      'Delta Lake',
      'Unity Catalog',
      'Delta Live Tables',
      'Medallion Architecture',
      'Snowflake',
      'Microsoft Fabric',
      'Apache Iceberg',
    ],
    icon: 'layers',
    color: '#ff3621',
    status: 'planned',
    learningObjectives: [
      'Lakehouse Architectural Paradigm: Merging the low cost and open flexibility of data lakes with the ACID transactions, schema enforcement, and sub-second BI query speed of enterprise warehouses.',
      'Databricks Core Platform Architecture: Managed Spark clusters, Serverless SQL warehouses, workspace orchestration, and the Photon C++ vectorized query execution engine.',
      'Medallion Architecture Implementation: Engineering reliable Bronze (raw immutable append-only), Silver (cleansed, deduplicated, enriched), and Gold (aggregated business marts & feature stores) data tiers.',
      'Delta Lake Storage Internals: Atomic commit protocols via the _delta_log JSON transaction log, parquet file layout, ACID isolation, schema evolution, time travel (historical rollbacks), OPTIMIZE compaction, and Liquid Clustering.',
      'Declarative ETL with Delta Live Tables (DLT): Authoring declarative streaming and batch pipelines with built-in expectation gates (WARN, DROP, FAIL) and automatic infrastructure scaling.',
      'Centralized Governance with Unity Catalog: Three-level namespace (catalog.schema.table), unified access control (RBAC & ABAC), audit logging, and automated end-to-end data lineage across multi-cloud environments.',
      'Comparative Unified Platforms: Analyzing Snowflake (virtual warehouses, decoupled storage, Snowpark Python, Dynamic Tables, Iceberg integration) and Microsoft Fabric (OneLake SaaS lakehouse, Synapse Spark, Direct Lake mode).',
      'Open Table Formats Interoperability: Architectural trade-offs between Delta Lake, Apache Iceberg, and Apache Hudi (metadata snapshot tracking, hidden partitioning, file compaction, and multi-engine read/write).',
    ],
    businessRelevance:
      'Unified lakehouse platforms eliminate the costly and fragile dual-system anti-pattern of copying raw data from storage lakes into separate proprietary warehouses. By providing a single governance layer (Unity Catalog), ACID reliability on open formats, and unified batch/streaming compute, platforms like Databricks slash infrastructure overhead, prevent data drift, and accelerate reliable enterprise analytics.',
    useCases: [
      'Enterprise Medallion Lakehouse deployments (Bronze → Silver → Gold)',
      'Unified enterprise data governance, compliance auditing, and lineage via Unity Catalog',
      'Automated declarative ingestion pipelines with Delta Live Tables and quality expectations',
      'High-performance BI and analytical querying over open Delta Lake and Apache Iceberg tables',
      'Multi-cloud data mesh architecture bridging Databricks, Snowflake, and Microsoft Fabric',
    ],
    connections: [
      { targetId: 'spark', label: 'Apache Spark → Core distributed compute engine behind Databricks & Delta' },
      { targetId: 'cloud-storage', label: 'Cloud Storage (S3/ADLS/GCS) → Scalable Lakehouse object storage tier' },
      { targetId: 'kafka', label: 'Apache Kafka → Continuous real-time streaming into Delta Lake Bronze layer' },
      { targetId: 'etl-engineering', label: 'dbt / ETL → Medallion curation modeled into Gold analytics marts' },
    ],
  },
];

export const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const;
