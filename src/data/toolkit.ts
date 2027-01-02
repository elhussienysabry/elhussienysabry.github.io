/* ---------------------------------------------------------------------------
   Toolkit ecosystem — the single source of truth.

   Add a technology  -> add one `t(...)` line to a layer's group.
   Add a layer       -> add one layer object. The cylinder, the panel and the
                        scroll stage all read this file, so no animation code
                        changes.
   Change a status   -> edit the second argument of that technology.

   Status means what this portfolio can prove:
   hands-on   used in a project on this site
   learning   actively studying, or the next step on the roadmap
   exploring  read about / studied the concept, no hands-on practice yet
   Never mark a technology hands-on without project evidence.
   --------------------------------------------------------------------------- */

export type SkillStatus = 'hands-on' | 'learning' | 'exploring';

export interface ToolkitEvidence {
  label: string;
  href: string;
}

export interface ToolkitTech {
  name: string;
  status: SkillStatus;
  /** What the technology does. */
  role: string;
  /** A practical company use case. */
  useCase?: string;
  /** Technologies it usually works with. */
  related?: string[];
}

export interface ToolkitLink {
  from: string;
  to: string;
  /** Short relationship label. Not a required pipeline order. */
  label: string;
}

export interface ToolkitGroup {
  /** Shown above the badges when a layer has more than one group. */
  label?: string;
  techs: ToolkitTech[];
}

export interface ToolkitLayer {
  id: string;
  /** Two digits, used by the cylinder and the panel. */
  number: string;
  title: string;
  /** Very short title for the cylinder label. */
  short: string;
  description: string;
  /** Lucide icon key. */
  icon: string;
  color: string;
  /** Architectural responsibilities, shown when no technology is selected. */
  focus: string[];
  /** One sentence about where this layer sits in the ecosystem. */
  role: string;
  groups: ToolkitGroup[];
}

const t = (
  name: string,
  status: SkillStatus,
  role: string,
  useCase?: string,
  related?: string[],
): ToolkitTech => ({ name, status, role, useCase, related });

export const toolkitLayers: ToolkitLayer[] = [
  {
    id: 'ingestion',
    number: '01',
    title: 'Data Engineering & Ingestion',
    short: 'Ingestion',
    description: 'Building reliable data pipelines and integrating data from multiple sources.',
    icon: 'database',
    color: '#2f55ff',
    role: 'The entry point: data arrives from files, APIs and databases, then becomes trusted records.',
    focus: ['Extraction patterns', 'Schema handling', 'Idempotent loads', 'Retries', 'Observability'],
    groups: [
      {
        techs: [
          t('Python', 'hands-on', 'General-purpose language for ingestion, transformation and pipeline automation.', 'Scripts that extract, validate and load retail data in the RetailFlow project.', ['Pandas', 'PySpark']),
          t('SQL', 'hands-on', 'Declarative language for extracting and shaping relational data.', 'Analytical reporting over a retail warehouse in SalesPulse.', ['PostgreSQL', 'dbt']),
          t('ETL / ELT', 'hands-on', 'Pipeline pattern that moves data through extract, transform and load stages.', 'Raw retail files are loaded first, then modeled with dbt inside the lakehouse.', ['dbt', 'Data Pipelines']),
          t('Data Pipelines', 'hands-on', 'Ordered, observable steps that carry data from source to table.', 'An 11-step pipeline with schema checks and quality gates in RetailFlow.', ['Apache Airflow', 'Data Quality']),
          t('API Integration', 'exploring', 'Pulling or pushing records through HTTP endpoints instead of files.', 'Collecting product and order data from storefront and ERP APIs.', ['Python', 'JSON']),
          t('Batch Ingestion', 'hands-on', 'Scheduled loads of bounded data sets, usually files or table extracts.', 'Nightly CSV, JSON and Parquet drops into a lakehouse landing zone.', ['Parquet', 'CSV']),
          t('Data Quality', 'hands-on', 'Rules that stop bad data before it reaches analysts.', 'Null-rate and constraint checks that halt a broken load in RetailFlow.', ['Data Validation', 'dbt']),
          t('Data Validation', 'hands-on', 'Type, range and schema checks applied at the pipeline boundary.', 'Column and type checks that reject malformed rows at ingestion time.', ['Data Quality', 'Python']),
        ],
      },
    ],
  },
  {
    id: 'streaming',
    number: '02',
    title: 'Streaming & Real-Time Data',
    short: 'Streaming',
    description: 'Processing continuous data streams and building event-driven architectures.',
    icon: 'radio',
    color: '#00a6c4',
    role: 'The moving edge of the ecosystem: events travel as a log instead of a nightly file.',
    focus: ['Event delivery', 'Partitioning', 'Offsets and replay', 'Delivery semantics', 'Backpressure'],
    groups: [
      {
        techs: [
          t('Apache Kafka', 'learning', 'Distributed event log that stores and replays streams across brokers.', 'Order and clickstream events feeding near real-time dashboards.', ['Apache Spark', 'Apache Airflow']),
          t('Producers & Consumers', 'learning', 'Clients that append events to a topic, or read them at their own pace.', 'Checkout services publishing events; analytics services reading them.', ['Apache Kafka']),
          t('Topics & Partitions', 'learning', 'A topic is a named stream; partitions make it parallel and ordered.', 'Partitioning orders by customer id so one customer stays ordered.', ['Apache Kafka']),
          t('Consumer Groups', 'exploring', 'Consumers that share partitions to scale reads without duplicates.', 'Several analytics workers splitting one event stream.', ['Topics & Partitions']),
          t('Kafka Connect', 'exploring', 'Managed connectors that move data between Kafka and external systems.', 'Streaming database changes into object storage without custom code.', ['Apache Kafka', 'Amazon S3']),
          t('Schema Registry', 'exploring', 'Central store of event schemas with compatibility rules.', 'Preventing a producer from breaking downstream consumers on deploy.', ['Apache Kafka', 'Data Validation']),
          t('Stream Processing', 'exploring', 'Continuous computation over unbounded data: windows, joins, aggregation.', 'Five-minute rolling revenue per store during a campaign.', ['Apache Spark', 'Apache Kafka']),
          t('Event-Driven Architecture', 'exploring', 'Services that react to events instead of polling each other.', 'A fraud check triggered the moment an order event lands.', ['Apache Kafka', 'Microservices']),
        ],
      },
    ],
  },
  {
    id: 'processing',
    number: '03',
    title: 'Distributed Data Processing',
    short: 'Processing',
    description: 'Processing large-scale datasets using distributed computing engines.',
    icon: 'cpu',
    color: '#7357ff',
    role: 'Where volume is handled: work is split into partitions and executed across a cluster.',
    focus: ['DAG and stages', 'Shuffle', 'Partition sizing', 'Catalyst optimizer', 'Fault tolerance'],
    groups: [
      {
        techs: [
          t('Apache Spark', 'hands-on', 'In-memory distributed engine for batch and streaming workloads.', 'A standalone 4.2.1 cluster with two workers in the Spark-Docker lab.', ['PySpark', 'Docker']),
          t('PySpark', 'hands-on', 'The Python API for Spark, with DataFrames and SQL.', '81 curriculum notebooks that test joins, caching and skew.', ['Apache Spark', 'Python']),
          t('DataFrames', 'hands-on', 'Typed, columnar tables with a query planner behind them.', 'Cleaning and joining retail transactions before writing Parquet.', ['Apache Spark', 'Spark SQL']),
          t('Spark SQL', 'hands-on', 'SQL and the Catalyst optimizer over the same DataFrame engine.', 'Rewriting a slow join as SQL to read the physical plan.', ['DataFrames', 'SQL']),
          t('RDD', 'hands-on', 'The low-level resilient distributed collection API.', 'Teaching shuffle and lineage by hand before using DataFrames.', ['Apache Spark', 'MapReduce']),
          t('Hadoop', 'exploring', 'The original distributed storage and batch processing stack.', 'On-premise clusters that still host long-running batch jobs.', ['HDFS', 'YARN', 'MapReduce']),
          t('HDFS', 'exploring', 'Block storage replicated across commodity machines.', 'Storing multi-terabyte logs on a shared cluster file system.', ['Hadoop', 'Parquet']),
          t('YARN', 'exploring', 'Cluster resource manager that schedules containers for jobs.', 'Sharing one cluster between Spark jobs and other services.', ['Hadoop', 'Executors']),
          t('MapReduce', 'exploring', 'Two-stage map then reduce batch model, the ancestor of Spark.', 'Large log aggregation where the pipeline is a simple count.', ['Hadoop', 'RDD']),
        ],
      },
    ],
  },
  {
    id: 'orchestration',
    number: '04',
    title: 'Workflow Orchestration',
    short: 'Orchestration',
    description: 'Coordinating pipelines, dependencies, schedules, retries, and execution states.',
    icon: 'workflow',
    color: '#e8478c',
    role: 'The control plane: it decides what runs, when, and what happens when a step fails.',
    focus: ['Scheduler heartbeat', 'Retries and backfills', 'Task states', 'SLAs', 'Dependencies'],
    groups: [
      {
        techs: [
          t('Apache Airflow', 'exploring', 'Python-defined workflow platform with a scheduler and a metadata database.', 'A nightly chain that loads, models and tests retail data.', ['DAGs', 'Apache Spark']),
          t('DAGs', 'exploring', 'Directed acyclic graphs that describe task order without loops.', 'Ingest, validate, transform and publish as four dependent tasks.', ['Apache Airflow']),
          t('Task Scheduling', 'exploring', 'Run times, intervals and catch-up behaviour for each workflow.', 'Hourly ingestion with a daily aggregation on top.', ['Apache Airflow', 'Sensors']),
          t('Sensors', 'exploring', 'Tasks that wait for a file, table or API before continuing.', 'Starting the load only after the upstream export lands.', ['Apache Airflow']),
          t('Executors', 'exploring', 'The component that places tasks on workers: local, Celery or Kubernetes.', 'Spreading heavy transformations over several workers.', ['Apache Airflow', 'Docker']),
          t('Workflow Management', 'exploring', 'One place to see runs, states and history across pipelines.', 'An operator checks last night’s failures in one screen.', ['Apache Airflow', 'Data Observability']),
          t('Dependency Management', 'exploring', 'Explicit ordering between datasets and teams.', 'Blocking a report refresh until the warehouse model passes tests.', ['DAGs', 'dbt']),
        ],
      },
    ],
  },
  {
    id: 'storage',
    number: '05',
    title: 'Storage & Database Systems',
    short: 'Storage',
    description: 'Managing structured data, analytical storage, and modern data formats.',
    icon: 'hard-drive',
    color: '#0b9e73',
    role: 'The durable base: pages, indexes and files that decide how fast a query answers.',
    focus: ['B-Tree indexes', 'Query planning', 'Transactions', 'Columnar files', 'Compression'],
    groups: [
      {
        techs: [
          t('PostgreSQL', 'hands-on', 'ACID relational database with a rich index and planner ecosystem.', 'The warehouse of the RetailFlow pipeline.', ['SQL', 'dbt']),
          t('DuckDB', 'hands-on', 'Embedded columnar engine for fast local analytical queries.', 'Querying Parquet lakehouse files without a server.', ['Parquet', 'SQL']),
          t('SQLite', 'hands-on', 'Serverless single-file relational database.', 'A reproducible analytical store for SalesPulse.', ['SQL', 'Pandas']),
          t('Parquet', 'hands-on', 'Columnar file format with compression and per-block statistics.', 'Partitioned lakehouse output that any engine can read.', ['DuckDB', 'Apache Spark']),
          t('Columnar Storage', 'hands-on', 'Storing values by column so analytics reads only what it needs.', 'Scanning three columns of a 40-column event table.', ['Parquet', 'DuckDB']),
          t('Relational Databases', 'hands-on', 'Tables, keys and constraints that keep records consistent.', 'Modeling customers, orders and products for reporting.', ['PostgreSQL', 'SQL']),
          t('CSV', 'hands-on', 'Plain text rows that every tool can read.', 'The exchange format of supplier and storefront exports.', ['Batch Ingestion']),
          t('JSON', 'hands-on', 'Nested key-value documents for semi-structured data.', 'API payloads flattened into typed columns on arrival.', ['API Integration', 'Python']),
        ],
      },
      {
        label: 'Systems knowledge',
        techs: [
          t('Database Internals', 'learning', 'Storage pages, write-ahead logs and the query planner under the SQL.', 'Explaining why one query reads pages and another scans the table.', ['PostgreSQL', 'Indexing']),
          t('Storage Engines', 'learning', 'B-Tree and LSM-Tree designs and their read and write trade-offs.', 'Choosing an append-heavy store for events and a B-Tree for lookups.', ['Database Internals']),
          t('Indexing', 'learning', 'B-Tree, hash and composite indexes that turn scans into lookups.', 'Adding a composite index that removes a report’s full scan.', ['Database Internals', 'PostgreSQL']),
          t('Concurrency Control', 'learning', 'Isolation levels, MVCC and locking between simultaneous writers.', 'Understanding why two sessions see different rows at once.', ['Database Internals']),
          t('Distributed Systems', 'learning', 'Partitioning, replication and consensus across several machines.', 'Deciding how much consistency a reporting system really needs.', ['Apache Spark', 'Apache Kafka']),
        ],
      },
    ],
  },
  {
    id: 'transformation',
    number: '06',
    title: 'Transformation & Analytics',
    short: 'Analytics',
    description: 'Transforming raw data into trusted analytical models and business-ready metrics.',
    icon: 'bar-chart-3',
    color: '#ff7a2f',
    role: 'The modeling layer: raw rows become documented, tested tables that a business can trust.',
    focus: ['Star schema', 'SCD type 2', 'Tests', 'Lineage', 'Business marts'],
    groups: [
      {
        techs: [
          t('dbt', 'hands-on', 'Version-controlled SQL models with tests, docs and lineage.', 'RetailFlow models, tests and snapshots.', ['SQL Modeling', 'PostgreSQL']),
          t('Pandas', 'hands-on', 'In-memory DataFrames for medium-size tabular work.', 'Cleaning and merging inconsistent files in MergeMate.', ['Python', 'CSV']),
          t('SQL Modeling', 'hands-on', 'Layered SELECT statements that build reusable datasets.', 'Staging, intermediate and mart models for retail sales.', ['dbt', 'SQL']),
          t('Dimensional Modeling', 'hands-on', 'Facts and dimensions shaped around business questions.', 'An SCD-2 customer dimension in the RetailFlow marts.', ['Fact & Dimension Tables', 'dbt']),
          t('Fact & Dimension Tables', 'hands-on', 'Measurable events beside the context that describes them.', 'Daily sales facts joined to product and store dimensions.', ['Dimensional Modeling']),
          t('Data Warehousing', 'learning', 'Central analytical store organized for reporting, not transactions.', 'A warehouse where finance and operations share one sales number.', ['Relational Databases', 'dbt']),
          t('Streamlit', 'hands-on', 'Python dashboards that turn a script into a small internal app.', 'The operational monitoring dashboard for RetailFlow.', ['Pandas', 'Plotly']),
          t('Plotly', 'hands-on', 'Interactive charting for analytical exploration.', 'Multi-dimensional KPI charts in SalesPulse.', ['Streamlit', 'Pandas']),
        ],
      },
    ],
  },
  {
    id: 'cloud',
    number: '07',
    title: 'Cloud Infrastructure & Object Storage',
    short: 'Cloud',
    description: 'Building scalable data platforms using cloud infrastructure and object storage.',
    icon: 'cloud',
    color: '#9a7bff',
    role: 'The elastic substrate: storage and compute scale apart, and you pay for what runs.',
    focus: ['Object storage', 'Cloud data lakes', 'Compute vs storage', 'IAM', 'Cloud networking'],
    groups: [
      {
        label: 'Microsoft Azure',
        techs: [
          t('Azure Data Lake Storage Gen2', 'exploring', 'Hierarchical namespace over blob storage, built for analytics.', 'A landing zone per source system with folder-level access.', ['Object Storage', 'Azure Databricks']),
          t('Azure Blob Storage', 'exploring', 'General object storage for any file type.', 'Archiving raw supplier files before processing.', ['Object Storage']),
          t('Azure Data Factory', 'exploring', 'Managed pipeline and data movement service with linked services.', 'Scheduled copy jobs from on-premise SQL Server into the lake.', ['Data Pipelines', 'Azure Data Lake Storage Gen2']),
          t('Azure Databricks', 'exploring', 'Managed Spark platform on Azure with notebooks and Unity Catalog.', 'Shared notebooks and jobs for a data team on Azure.', ['Apache Spark', 'Databricks']),
          t('Microsoft Fabric', 'exploring', 'Integrated analytics platform built around OneLake.', 'One tenant for ingestion, warehousing and Power BI reporting.', ['Microsoft Fabric', 'Lakehouse Architecture']),
        ],
      },
      {
        label: 'Amazon Web Services',
        techs: [
          t('Amazon S3', 'exploring', 'Durable object storage, the default data lake on AWS.', 'Bronze, silver and gold prefixes for a lakehouse.', ['Object Storage', 'AWS Glue']),
          t('AWS Glue', 'exploring', 'Serverless catalog and Spark-based ETL service.', 'Crawling S3 prefixes and running scheduled transforms.', ['Amazon S3', 'Apache Spark']),
          t('Amazon Redshift', 'exploring', 'Columnar cloud warehouse with a clustered query engine.', 'BI dashboards over curated sales marts.', ['Data Warehousing']),
          t('Amazon EMR', 'exploring', 'Managed Hadoop and Spark clusters on EC2 or EKS.', 'A temporary Spark cluster for a monthly backfill.', ['Apache Spark', 'YARN']),
        ],
      },
      {
        label: 'Google Cloud Platform',
        techs: [
          t('Google Cloud Storage', 'exploring', 'Object storage with classes for hot and cold data.', 'Long-term event archives in a cheap storage class.', ['Object Storage', 'BigQuery']),
          t('BigQuery', 'exploring', 'Serverless columnar warehouse with separated storage and compute.', 'Ad-hoc analysis over billions of rows without cluster setup.', ['Data Warehousing', 'Columnar Storage']),
          t('Dataflow', 'exploring', 'Managed runner for Apache Beam stream and batch pipelines.', 'A streaming pipeline that also runs the same code in batch.', ['Stream Processing', 'Schema Registry']),
          t('Dataproc', 'exploring', 'Managed Spark and Hadoop clusters on Google Cloud.', 'Short-lived clusters for periodic Spark jobs.', ['Apache Spark', 'Hadoop']),
        ],
      },
      {
        label: 'Core concepts',
        techs: [
          t('Object Storage', 'exploring', 'Flat buckets of files addressed by key, cheap and durable.', 'A data lake that many engines read at the same time.', ['Amazon S3', 'Cloud Data Lakes']),
          t('Cloud Data Lakes', 'exploring', 'Raw and refined files held in object storage with a table layer.', 'One place for raw exports plus curated tables.', ['Object Storage', 'Lakehouse Architecture']),
          t('Compute vs Storage Separation', 'exploring', 'Storage persists while compute starts and stops on demand.', 'A warehouse that scales compute for month-end only.', ['BigQuery', 'Snowflake']),
          t('IAM & Access Management', 'exploring', 'Identity and role rules that decide who reads which data.', 'Analysts read marts; only the pipeline writes raw data.', ['Cloud Networking Basics']),
          t('Cloud Networking Basics', 'exploring', 'Regions, private endpoints and firewalls around data services.', 'Keeping a warehouse off the public internet.', ['IAM & Access Management']),
        ],
      },
    ],
  },
  {
    id: 'lakehouse',
    number: '08',
    title: 'Lakehouse & Unified Data Platforms',
    short: 'Lakehouse',
    description: 'Combining data engineering, storage, governance, and analytics within integrated data platforms.',
    icon: 'layers',
    color: '#f25555',
    role: 'The integration layer: open files plus a transaction log, governed and queried as tables.',
    focus: ['ACID on files', 'Time travel', 'Metadata and catalogs', 'Governance', 'Interoperability'],
    groups: [
      {
        label: 'Unified platforms',
        techs: [
          t('Databricks', 'exploring', 'Unified data and AI platform around managed Spark and Delta Lake.', 'One workspace for pipelines, notebooks and model training.', ['Delta Lake', 'Apache Spark']),
          t('Microsoft Fabric', 'exploring', 'Integrated analytics platform built on OneLake and Delta format.', 'A single tenant from ingestion to Power BI on Delta tables.', ['Lakehouse Architecture', 'Delta Lake']),
          t('Snowflake', 'exploring', 'Cloud data platform with decoupled storage, warehouses and SQL engine.', 'Separate warehouses for loading, BI and ad-hoc analysis.', ['Data Warehousing', 'Apache Iceberg']),
        ],
      },
      {
        label: 'Table formats',
        techs: [
          t('Delta Lake', 'exploring', 'Parquet files plus a JSON transaction log for ACID and time travel.', 'Updating a customer table without rewriting the whole dataset.', ['Parquet', 'Databricks']),
          t('Apache Iceberg', 'exploring', 'Open table format with snapshots, hidden partitioning and schema evolution.', 'One table read by Spark, Trino and Snowflake at once.', ['Open Table Formats', 'Snowflake']),
          t('Apache Hudi', 'exploring', 'Table format focused on upserts and incremental pulls.', 'Keeping a near real-time copy of an operational table.', ['Open Table Formats', 'Delta Lake']),
        ],
      },
      {
        label: 'Architecture & governance',
        techs: [
          t('Lakehouse Architecture', 'exploring', 'Warehouse reliability on top of cheap object storage.', 'One copy of data serving BI and machine learning.', ['Delta Lake', 'Cloud Data Lakes']),
          t('Medallion Architecture', 'exploring', 'Bronze raw, silver clean and gold business layers.', 'Progressive refinement from raw exports to sales marts.', ['Lakehouse Architecture', 'dbt']),
          t('Open Table Formats', 'exploring', 'Table metadata that any engine can read: Delta, Iceberg, Hudi.', 'Avoiding a rewrite when a team changes compute engine.', ['Delta Lake', 'Apache Iceberg']),
          t('Data Catalogs', 'exploring', 'Searchable inventory of tables, owners and columns.', 'An analyst finds the right sales table without asking.', ['Data Governance', 'Unity Catalog']),
          t('Data Governance', 'exploring', 'Policies, lineage and audit for who may see what.', 'Restricting salary columns to a finance role, with an audit trail.', ['Data Catalogs', 'IAM & Access Management']),
        ],
      },
    ],
  },
  {
    id: 'infrastructure',
    number: '09',
    title: 'Infrastructure, DevOps & Observability',
    short: 'Operations',
    description: 'Building reproducible environments, automating deployments, and monitoring reliable data systems.',
    icon: 'container',
    color: '#e3ac1f',
    role: 'The production layer: the same run must be reproducible, tested and visible.',
    focus: ['Reproducibility', 'Automation', 'Monitoring', 'Failure detection', 'Deployment'],
    groups: [
      {
        label: 'Tools',
        techs: [
          t('Docker', 'hands-on', 'Containers that package an environment and its dependencies.', 'The Spark master, workers and JupyterLab in Spark-Docker.', ['Docker Compose', 'Linux']),
          t('Git', 'hands-on', 'Distributed version control for code and configuration.', 'Branch-based work on pipeline code and this portfolio.', ['GitHub']),
          t('GitHub', 'hands-on', 'Remote hosting, pull requests and review for repositories.', 'Every project on this site is public on GitHub.', ['Git', 'GitHub Actions']),
          t('GitHub Actions', 'hands-on', 'CI workflows that run on push and pull request.', 'Tests and validation on every RetailFlow change.', ['CI/CD', 'GitHub']),
          t('Linux', 'learning', 'The operating system under most data infrastructure.', 'Shell work, permissions and cron inside containers.', ['Docker', 'CI/CD']),
        ],
      },
      {
        label: 'Practices',
        techs: [
          t('CI/CD', 'hands-on', 'Automated build, test and release on every change.', 'A pipeline that blocks a merge when a model test fails.', ['GitHub Actions', 'Automated Testing']),
          t('Automated Testing', 'hands-on', 'Tests that check code and data on every run.', 'pytest suites and dbt tests in the retail pipeline.', ['CI/CD', 'Data Validation']),
          t('Environment Management', 'hands-on', 'One defined way to reproduce local and CI environments.', 'Docker Compose bringing the same cluster up on any laptop.', ['Docker', 'Linux']),
          t('Logging', 'learning', 'Structured run records that explain what happened.', 'Run logs that show which source file failed validation.', ['Monitoring', 'Data Observability']),
          t('Monitoring', 'learning', 'Alerts and dashboards on run health and data freshness.', 'An alert when the nightly load misses its SLA.', ['Data Observability', 'Apache Airflow']),
          t('Data Observability', 'learning', 'Freshness, volume, schema and distribution checks on tables.', 'Catching an empty table before a dashboard shows zero.', ['Data Quality', 'Monitoring']),
          t('Infrastructure as Code', 'exploring', 'Infrastructure defined in versioned files instead of clicks.', 'Recreating the same cloud landing zone for a second team.', ['Terraform', 'Git']),
          t('Deployment Automation', 'hands-on', 'Repeatable releases instead of manual uploads.', 'A Git push publishing the portfolio and its docs.', ['CI/CD', 'GitHub Actions']),
        ],
      },
    ],
  },
];

export const statusLabels: Record<SkillStatus, string> = {
  'hands-on': 'Hands-on',
  learning: 'Learning',
  exploring: 'Exploring',
};

/**
 * Architectural relationships between layers.
 * These are connections in a data ecosystem, not a required pipeline order.
 */
export const toolkitLinks: ToolkitLink[] = [
  { from: 'ingestion', to: 'storage', label: 'lands records' },
  { from: 'ingestion', to: 'processing', label: 'feeds batch jobs' },
  { from: 'streaming', to: 'processing', label: 'feeds event jobs' },
  { from: 'streaming', to: 'orchestration', label: 'can be scheduled' },
  { from: 'processing', to: 'storage', label: 'writes curated files' },
  { from: 'orchestration', to: 'ingestion', label: 'starts loads' },
  { from: 'orchestration', to: 'transformation', label: 'starts models' },
  { from: 'storage', to: 'transformation', label: 'supplies models' },
  { from: 'transformation', to: 'lakehouse', label: 'publishes tables' },
  { from: 'cloud', to: 'storage', label: 'hosts files' },
  { from: 'cloud', to: 'lakehouse', label: 'hosts platforms' },
  { from: 'infrastructure', to: 'orchestration', label: 'runs workflows' },
  { from: 'infrastructure', to: 'processing', label: 'packages clusters' },
  { from: 'infrastructure', to: 'ingestion', label: 'keeps runs visible' },
];

/**
 * Project evidence for technologies that already appear in public work.
 * A missing entry means no project link is claimed.
 */
export const toolkitEvidence: Record<string, ToolkitEvidence[]> = {
  Python: [
    { label: 'RetailFlow source', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/src' },
  ],
  SQL: [
    { label: 'SalesPulse project', href: 'https://elhussieny.site/projects/salespulse' },
  ],
  'ETL / ELT': [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  'Data Pipelines': [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  'Batch Ingestion': [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  'Data Quality': [
    { label: 'RetailFlow dbt tests', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/dbt/tests' },
  ],
  'Data Validation': [
    { label: 'RetailFlow source', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/src' },
  ],
  'Apache Spark': [
    { label: 'Spark-Docker lab', href: 'https://elhussieny.site/projects/spark-docker' },
    { label: 'Sample Spark job', href: 'https://github.com/elhussienysabry/Spark-Docker/blob/main/apps/sales_report.py' },
  ],
  PySpark: [
    { label: 'Spark-Docker notebooks', href: 'https://github.com/elhussienysabry/Spark-Docker/tree/main/notebooks' },
  ],
  DataFrames: [
    { label: 'Spark-Docker notebooks', href: 'https://github.com/elhussienysabry/Spark-Docker/tree/main/notebooks' },
  ],
  'Spark SQL': [
    { label: 'Spark-Docker notebooks', href: 'https://github.com/elhussienysabry/Spark-Docker/tree/main/notebooks' },
  ],
  RDD: [
    { label: 'Spark-Docker notebooks', href: 'https://github.com/elhussienysabry/Spark-Docker/tree/main/notebooks' },
  ],
  'Apache Airflow': [
    { label: 'rf-dbt local DAG', href: 'https://github.com/elhussienysabry/rf-dbt/blob/main/airflow/dags/retailflow_dag.py' },
  ],
  DAGs: [
    { label: 'rf-dbt local DAG', href: 'https://github.com/elhussienysabry/rf-dbt/blob/main/airflow/dags/retailflow_dag.py' },
  ],
  PostgreSQL: [
    { label: 'RetailFlow SQL schemas', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/sql/schema' },
    { label: 'MIZAN database layer', href: 'https://github.com/elhussienysabry/Mizan/tree/main/src/mizan/infrastructure/database' },
  ],
  DuckDB: [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  SQLite: [
    { label: 'SalesPulse source', href: 'https://github.com/elhussienysabry/SalesPulse/tree/main/salespulse' },
  ],
  Parquet: [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  'Columnar Storage': [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  'Relational Databases': [
    { label: 'RetailFlow SQL schemas', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/sql/schema' },
  ],
  CSV: [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  JSON: [
    { label: 'RetailFlow pipeline', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
  ],
  dbt: [
    { label: 'RetailFlow dbt models', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/dbt/models' },
  ],
  Pandas: [
    { label: 'MergeMate', href: 'https://github.com/elhussienysabry/MergeMate' },
  ],
  'SQL Modeling': [
    { label: 'RetailFlow dbt models', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/dbt/models' },
  ],
  'Dimensional Modeling': [
    { label: 'RetailFlow dbt models', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/dbt/models' },
  ],
  'Fact & Dimension Tables': [
    { label: 'RetailFlow dbt models', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/dbt/models' },
  ],
  Streamlit: [
    { label: 'RetailFlow dashboard', href: 'https://elhussieny.site/projects/retailflow-pipeline' },
    { label: 'SalesPulse dashboard', href: 'https://elhussieny.site/projects/salespulse' },
  ],
  Plotly: [
    { label: 'SalesPulse project', href: 'https://elhussieny.site/projects/salespulse' },
  ],
  Docker: [
    { label: 'Spark-Docker Compose', href: 'https://github.com/elhussienysabry/Spark-Docker/blob/main/docker-compose.yml' },
    { label: 'RetailFlow Compose', href: 'https://github.com/elhussienysabry/retailflow-pipeline/blob/main/docker-compose.yml' },
  ],
  Git: [
    { label: 'GitHub profile', href: 'https://github.com/elhussienysabry' },
  ],
  GitHub: [
    { label: 'GitHub profile', href: 'https://github.com/elhussienysabry' },
  ],
  'GitHub Actions': [
    { label: 'RetailFlow repository', href: 'https://github.com/elhussienysabry/retailflow-pipeline' },
  ],
  'CI/CD': [
    { label: 'RetailFlow repository', href: 'https://github.com/elhussienysabry/retailflow-pipeline' },
  ],
  'Automated Testing': [
    { label: 'RetailFlow dbt tests', href: 'https://github.com/elhussienysabry/retailflow-pipeline/tree/main/dbt/tests' },
  ],
  'Environment Management': [
    { label: 'Spark-Docker Compose', href: 'https://github.com/elhussienysabry/Spark-Docker/blob/main/docker-compose.yml' },
  ],
  'Deployment Automation': [
    { label: 'Portfolio site', href: 'https://elhussieny.site' },
  ],
};

/** Layer technologies as one flat list, in configuration order. */
export function layerTechs(layer: ToolkitLayer): ToolkitTech[] {
  return layer.groups.flatMap((group) => group.techs);
}

export function layerTechCount(layer: ToolkitLayer): number {
  return layerTechs(layer).length;
}

export function layerById(id: string): ToolkitLayer | undefined {
  return toolkitLayers.find((layer) => layer.id === id);
}

export function linksForLayer(id: string): ToolkitLink[] {
  return toolkitLinks.filter((link) => link.from === id || link.to === id);
}
