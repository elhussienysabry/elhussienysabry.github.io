import { labModules, labs, type Lab, type LabModule } from './labsData';

export const REPO_URL = 'https://github.com/elhussienysabry/Spark-Docker';
export const REPO_BLOB = `${REPO_URL}/blob/main`;
export const REPO_TREE = `${REPO_URL}/tree/main`;
export const SITE_URL = 'https://elhussieny.site';

export interface DocSection {
  id: string;
  title: string;
  summary: string;
  keywords?: string[];
}

export interface DocPage {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  group: string;
  sections: DocSection[];
}

export const docPages: DocPage[] = [
  {
    slug: 'overview',
    path: '/spark',
    title: 'Apache Spark Learning Lab',
    shortTitle: 'Overview',
    description:
      'A self-contained Apache Spark 4.2.1 cluster in Docker and a practical curriculum for learning distributed data engineering.',
    group: 'Start here',
    sections: [
      {
        id: 'what-this-is',
        title: 'What this is',
        summary:
          'A Docker Compose lab with one Spark master, two workers, JupyterLab, and a History Server, plus 81 curriculum notebooks.',
        keywords: ['overview', 'project', 'docker', 'standalone cluster', 'notebooks'],
      },
      {
        id: 'why',
        title: 'Why it exists',
        summary:
          'Spark internals are easier to understand when you can run a real cluster, inspect the UI, and break it deliberately.',
        keywords: ['motivation', 'learning by doing', 'observability'],
      },
      {
        id: 'objectives',
        title: 'Learning objectives',
        summary:
          'Understand the execution model, analyze plans and shuffles, tune memory, operate streaming jobs, and reason about reliability.',
        keywords: ['goals', 'learning outcomes', 'roadmap'],
      },
      {
        id: 'stack',
        title: 'Key technologies',
        summary:
          'Apache Spark 4.2.1, PySpark, Python 3.13, Java 21, Docker Compose, JupyterLab, and deterministic synthetic datasets.',
        keywords: ['stack', 'versions', 'pyspark', 'java', 'docker'],
      },
      {
        id: 'status',
        title: 'Project status',
        summary:
          'All 77 core topics and four case studies are implemented. Validation covers notebook JSON/AST and local links; full cluster-mode execution is not claimed for every notebook.',
        keywords: ['status', 'validation', 'completed', 'limitations'],
      },
      {
        id: 'start',
        title: 'Start exploring',
        summary:
          'Set up the cluster, study the architecture, browse the labs, or jump into the business case studies.',
        keywords: ['navigation', 'quick links'],
      },
    ],
  },
  {
    slug: 'getting-started',
    path: '/spark/getting-started',
    title: 'Getting Started',
    shortTitle: 'Getting started',
    description:
      'Start the Docker stack, verify the Spark cluster, open JupyterLab, and run the first applications.',
    group: 'Start here',
    sections: [
      {
        id: 'prerequisites',
        title: 'Prerequisites',
        summary:
          'Docker Engine 24+ with Compose v2, 8 GB RAM minimum, 15 GB free disk, Git, and the documented local ports.',
        keywords: ['requirements', 'docker', 'memory', 'ports'],
      },
      {
        id: 'setup',
        title: 'Clone and configure',
        summary:
          'Clone the repository, optionally copy .env.example, and review the worker capacity and Jupyter token defaults.',
        keywords: ['git clone', 'env', 'configuration', 'token'],
      },
      {
        id: 'start-cluster',
        title: 'Start the cluster',
        summary:
          'Run docker compose up -d. The first start builds spark-local:4.2.1 and pulls the JupyterLab image.',
        keywords: ['docker compose up', 'make up', 'build'],
      },
      {
        id: 'services',
        title: 'Access the services',
        summary:
          'JupyterLab, Spark Master UI, worker UIs, the active driver UI, and the History Server all bind to localhost.',
        keywords: ['jupyter', 'spark ui', 'history server', 'ports', 'urls'],
      },
      {
        id: 'verify-cluster',
        title: 'Verify the cluster',
        summary:
          'Confirm Spark 4.2.1 in both images, Python 3.13 on driver and executors, and two ALIVE workers with 2 cores and 4096 MB each.',
        keywords: ['health check', 'version', 'workers', 'master ui'],
      },
      {
        id: 'first-application',
        title: 'Run your first application',
        summary:
          'make test submits the Pi, word count, and sales report jobs. Results and Parquet output land in shared volumes.',
        keywords: ['make test', 'spark-submit', 'pi', 'wordcount', 'sales'],
      },
      {
        id: 'jupyter',
        title: 'Use JupyterLab',
        summary:
          'Open the quickstart notebook and create a SparkSession that advertises the jupyter container as the driver host.',
        keywords: ['jupyterlab', 'sparksession', 'driver host', 'default parallelism'],
      },
      {
        id: 'history-server',
        title: 'Inspect completed applications',
        summary:
          'The History Server reads event logs from the shared events directory and retains completed application UIs.',
        keywords: ['history server', 'event log', 'completed applications'],
      },
      {
        id: 'stop-clean',
        title: 'Stop and clean up',
        summary:
          'docker compose down keeps data and notebooks. make clean-output deletes generated outputs and event logs.',
        keywords: ['stop', 'cleanup', 'reset'],
      },
      {
        id: 'troubleshooting',
        title: 'Troubleshooting essentials',
        summary:
          'Check container health, port conflicts, worker registration, driver networking, executor imports, and event log permissions.',
        keywords: ['errors', 'debugging', 'ports', 'driver', 'permissions'],
      },
    ],
  },
  {
    slug: 'architecture',
    path: '/spark/architecture',
    title: 'Architecture',
    shortTitle: 'Architecture',
    description:
      'How the Docker environment, Spark Standalone cluster, driver, executors, JupyterLab, and History Server fit together.',
    group: 'Understand',
    sections: [
      {
        id: 'topology',
        title: 'Cluster topology',
        summary:
          'Five containers share a bridge network: master, two workers, JupyterLab, and the History Server, with four host-mounted volumes.',
        keywords: ['docker', 'topology', 'network', 'diagram', 'containers'],
      },
      {
        id: 'components',
        title: 'Components',
        summary:
          'The master schedules applications, workers advertise resources, executors run tasks, and JupyterLab hosts notebook drivers.',
        keywords: ['master', 'worker', 'executor', 'driver', 'history server'],
      },
      {
        id: 'worker-vs-executor',
        title: 'Worker vs executor',
        summary:
          'A worker is a long-lived daemon. An executor is a per-application JVM that executes tasks and holds cached blocks.',
        keywords: ['worker', 'executor', 'jvm', 'lifecycle'],
      },
      {
        id: 'communication',
        title: 'Communication flow',
        summary:
          'The driver registers with the master, the master launches executors, and executors connect directly to the driver for tasks and shuffle transfers.',
        keywords: ['netty', 'rpc', 'shuffle', 'communication', 'driver'],
      },
      {
        id: 'execution-lifecycle',
        title: 'Execution lifecycle',
        summary:
          'A SparkSession registers, resources are allocated, a DAG becomes stages and tasks, and results return to the driver.',
        keywords: ['dag', 'stages', 'tasks', 'lifecycle', 'execution'],
      },
      {
        id: 'network',
        title: 'Network and ports',
        summary:
          'Every published port binds to 127.0.0.1. Inside the bridge network, containers resolve each other by service hostname.',
        keywords: ['ports', 'network', '7077', '8080', '8888', '18080'],
      },
      {
        id: 'storage',
        title: 'Storage and configuration',
        summary:
          'Configuration, apps, data, and event logs are mounted into the Spark containers. Spark defaults live in conf/spark-defaults.conf.',
        keywords: ['volumes', 'storage', 'configuration', 'event logs'],
      },
      {
        id: 'memory',
        title: 'Memory model',
        summary:
          'Executor memory is JVM heap plus overhead. The workers advertise 4 GiB each, but the Compose file does not set Docker memory limits.',
        keywords: ['memory', 'heap', 'overhead', 'executor sizing'],
      },
      {
        id: 'deployment-mode',
        title: 'Deployment modes',
        summary:
          'Notebooks run the driver in the Jupyter container. spark-submit can run the driver in the master container or in cluster mode.',
        keywords: ['client mode', 'cluster mode', 'driver location'],
      },
    ],
  },
  {
    slug: 'roadmap',
    path: '/spark/roadmap',
    title: 'Learning Roadmap',
    shortTitle: 'Learning roadmap',
    description:
      'The 12-week learning path, six phases, 14 core modules, and role-specific routes through the curriculum.',
    group: 'Understand',
    sections: [
      {
        id: 'how-it-works',
        title: 'How the curriculum is organized',
        summary:
          'Fourteen core modules move from environment setup to execution internals, optimization, streaming, and end-to-end projects.',
        keywords: ['curriculum', 'modules', 'structure', '12 weeks'],
      },
      {
        id: 'phases',
        title: 'Six learning phases',
        summary:
          'Foundation, core data processing, execution engine, performance and internals, advanced topics, and production projects.',
        keywords: ['phases', 'weeks', 'learning path', 'roadmap'],
      },
      {
        id: 'module-map',
        title: 'Module map',
        summary:
          'Every module with its notebook count, focus, and a direct link into the practical lab catalog.',
        keywords: ['modules', 'notebook counts', 'topics'],
      },
      {
        id: 'status',
        title: 'Completed vs planned',
        summary:
          'All 77 core topics and four case studies are implemented in the repository. No planned notebook is presented as available.',
        keywords: ['status', 'completed', 'planned', 'implemented'],
      },
      {
        id: 'role-paths',
        title: 'Role-based paths',
        summary:
          'Data Engineer, Senior Data Engineer, Analytics Engineer, and Platform Engineer routes with different depth and duration.',
        keywords: ['roles', 'career', 'data engineer', 'platform engineer'],
      },
    ],
  },
  {
    slug: 'labs',
    path: '/spark/labs',
    title: 'Practical Labs',
    shortTitle: 'Practical labs',
    description:
      'An index of all 77 core notebooks and their controlled experiments, grouped by module and linked to GitHub.',
    group: 'Understand',
    sections: [
      {
        id: 'how-labs-work',
        title: 'How the labs work',
        summary:
          'Each core notebook follows the same A-L structure: objectives, context, implementation, production notes, experiments, exercises, and interview questions.',
        keywords: ['structure', 'notebook template', 'experiments', 'exercises'],
      },
      {
        id: 'module-index',
        title: 'Module index',
        summary:
          'Fourteen modules with notebook counts and focus areas, from environment verification to end-to-end projects.',
        keywords: ['modules', 'index', 'notebooks'],
      },
      {
        id: 'catalog',
        title: 'Lab catalog',
        summary:
          'All 77 core labs with priority, effort, prerequisites, objectives, experiment steps, concepts, and GitHub links.',
        keywords: ['labs', 'catalog', 'filter', 'experiments', 'github'],
      },
      {
        id: 'case-study-labs',
        title: 'Case-study labs',
        summary:
          'Four additional business notebooks apply the core patterns to e-commerce, telecom, fraud, and logistics datasets.',
        keywords: ['case studies', 'business', 'notebooks'],
      },
    ],
  },
  {
    slug: 'use-cases',
    path: '/spark/use-cases',
    title: 'Real-World Use Cases',
    shortTitle: 'Real-world use cases',
    description:
      'How the Spark topics map to practical data engineering scenarios in e-commerce, retail, banking, telecom, and logistics.',
    group: 'Apply',
    sections: [
      {
        id: 'overview',
        title: 'How to read the scenarios',
        summary:
          'The scenarios are teaching examples built on deterministic synthetic data, not claims about specific companies or production benchmarks.',
        keywords: ['scenarios', 'synthetic data', 'disclaimer'],
      },
      {
        id: 'ecommerce',
        title: 'E-commerce',
        summary:
          'Order enrichment, conversion analysis, windowed reporting, and partitioned Parquet marts for a retail business.',
        keywords: ['ecommerce', 'orders', 'conversion', 'retail'],
      },
      {
        id: 'retail',
        title: 'Retail',
        summary:
          'A standardized revenue mart, category rankings, customer quality, and cohort/RFM analysis with explicit metric definitions.',
        keywords: ['retail', 'revenue', 'rfm', 'cohort', 'category'],
      },
      {
        id: 'banking',
        title: 'Banking and payments',
        summary:
          'Transaction velocity, explainable fraud rules, precision/recall trade-offs, reconciliation, and delayed labels.',
        keywords: ['banking', 'fraud', 'payments', 'risk', 'precision', 'recall'],
      },
      {
        id: 'telecom',
        title: 'Telecommunications',
        summary:
          'Event-grain network analytics, p95 latency, busy-hour ranking, missing tower mappings, and hot-cell skew.',
        keywords: ['telecom', 'network', 'latency', 'p95', 'cell', 'capacity'],
      },
      {
        id: 'logistics',
        title: 'Logistics',
        summary:
          'SLA semantics, carrier and lane scorecards, p95 transit time, and missing delivery scans.',
        keywords: ['logistics', 'shipments', 'sla', 'carrier', 'delivery'],
      },
      {
        id: 'cross-industry',
        title: 'Cross-industry patterns',
        summary:
          'Event-time windows, Entity 360, incremental marts, anomaly review, SLA scorecards, and data quality gates.',
        keywords: ['patterns', 'windows', 'entity 360', 'quality gates'],
      },
      {
        id: 'limits',
        title: 'What the lab does not claim',
        summary:
          'The data is synthetic and small. The lab validates mechanics and reasoning, not production performance or business outcomes.',
        keywords: ['limitations', 'benchmarks', 'production'],
      },
    ],
  },
  {
    slug: 'case-studies',
    path: '/spark/case-studies',
    title: 'Business Case Studies',
    shortTitle: 'Business case studies',
    description:
      'Four runnable end-to-end projects with objectives, datasets, processing workflows, analytical outputs, and validation status.',
    group: 'Apply',
    sections: [
      {
        id: 'overview',
        title: 'What the case studies cover',
        summary:
          'E-commerce, telecom, fraud, and logistics cases, each with a different grain and a different correctness trap.',
        keywords: ['case studies', 'projects', 'overview'],
      },
      {
        id: 'ecommerce',
        title: 'E-commerce analytics',
        summary:
          'Build an order-grain fact and four marts: monthly revenue, product performance, cohort retention, and RFM segments.',
        keywords: ['ecommerce', 'revenue', 'cohort', 'rfm', 'parquet'],
      },
      {
        id: 'telecom',
        title: 'Telecom network analytics',
        summary:
          'Build a cell health scorecard, busy-hour ranking, region/technology comparison, and customer-impact proxy.',
        keywords: ['telecom', 'cell health', 'latency', 'busy hour'],
      },
      {
        id: 'fraud',
        title: 'Financial fraud patterns',
        summary:
          'Score transactions with explainable rules, evaluate thresholds with precision and recall, and build an analyst review queue.',
        keywords: ['fraud', 'rules', 'threshold', 'precision', 'recall'],
      },
      {
        id: 'logistics',
        title: 'Logistics delivery analytics',
        summary:
          'Define on-time delivery, build carrier and lane scorecards, and handle missing delivery scans explicitly.',
        keywords: ['logistics', 'carrier', 'lane', 'sla', 'transit'],
      },
      {
        id: 'comparison',
        title: 'Cross-case comparison',
        summary:
          'Compare grain, denominator risk, time semantics, label availability, tail metrics, skew, and correctness traps.',
        keywords: ['comparison', 'grain', 'denominator', 'correctness'],
      },
      {
        id: 'validation',
        title: 'Validation status',
        summary:
          'All four notebooks executed in local[2] mode on 2026-11-11 with zero cell errors. Cluster-mode execution is not claimed.',
        keywords: ['validation', 'execution', 'local mode', 'cluster mode'],
      },
    ],
  },
  {
    slug: 'resources',
    path: '/spark/resources',
    title: 'Resources',
    shortTitle: 'Resources',
    description:
      'Official Spark documentation, project guides, notebooks, and verified external references.',
    group: 'Reference',
    sections: [
      {
        id: 'official',
        title: 'Official documentation',
        summary:
          'Apache Spark 4.2.1 documentation, PySpark API reference, SQL reference, tuning guide, Docker Compose, and Parquet.',
        keywords: ['spark docs', 'pyspark api', 'sql reference', 'tuning'],
      },
      {
        id: 'project-docs',
        title: 'Project documentation',
        summary:
          'Roadmap, topic index, architecture, datasets, use cases, interview preparation, production checklist, and experiments guide.',
        keywords: ['project docs', 'github', 'guides'],
      },
      {
        id: 'notebooks',
        title: 'Notebook entry points',
        summary:
          'Quickstart, environment verification, notebook template, end-to-end projects, and business case studies.',
        keywords: ['notebooks', 'quickstart', 'template', 'case studies'],
      },
      {
        id: 'related',
        title: 'Related references',
        summary:
          'JupyterLab, Docker Compose, Apache Parquet, PyArrow, and the Spark repository itself.',
        keywords: ['jupyterlab', 'docker', 'parquet', 'pyarrow'],
      },
      {
        id: 'repository',
        title: 'Repository',
        summary:
          'Source code, notebooks, issues, contributing guide, license, code of conduct, and security policy.',
        keywords: ['github', 'source', 'issues', 'license'],
      },
    ],
  },
];

export const docGroups = ['Start here', 'Understand', 'Apply', 'Reference'];

export const pageByPath = new Map(docPages.map((page) => [page.path, page]));

export function getPageIndex(path: string): number {
  return docPages.findIndex((page) => page.path === path);
}

export function getPrevNext(path: string): { prev?: DocPage; next?: DocPage } {
  const index = getPageIndex(path);
  if (index < 0) return {};
  return {
    prev: index > 0 ? docPages[index - 1] : undefined,
    next: index < docPages.length - 1 ? docPages[index + 1] : undefined,
  };
}

export function labAnchor(path: string): string {
  return `lab-${path.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()}`;
}

export { labModules, labs, type Lab, type LabModule };

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  grain: string;
  question: string;
  notebookPath: string;
  inputPath: string;
  outputPaths: string[];
  dataset: { table: string; rows: string; fields: string }[];
  workflow: string[];
  results: { metric: string; value: string; note: string }[];
  lesson: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'ecommerce',
    title: 'E-commerce analytics',
    industry: 'Retail',
    grain: 'One order line',
    question: 'Where is profitable growth, and which customers retain?',
    notebookPath: '14_business_case_studies/01_ecommerce_analytics.ipynb',
    inputPath: '/opt/spark-data/retail/{orders,customers,products}.csv',
    outputPaths: ['/opt/spark-data/case_studies/curated/ecommerce_sales/'],
    dataset: [
      { table: 'orders', rows: '60,000', fields: 'order_id, customer_id, product_id, order_ts, quantity, unit_price, discount, status, channel' },
      { table: 'customers', rows: '8,000', fields: 'customer_id, country, region, segment, loyalty_tier, signup_date' },
      { table: 'products', rows: '300', fields: 'product_id, product_name, category, list_price, cost, launch_date, active' },
    ],
    workflow: [
      'Read the three CSVs with explicit schemas and apply a quality gate.',
      'Broadcast the customer and product dimensions, then build an enriched order-grain fact.',
      'Cache the fact only because five analyses reuse it.',
      'Produce monthly revenue and MoM growth, category/product rankings, cohort retention, RFM segments, and order outcomes.',
      'Write the curated marts as partitioned Parquet.',
    ],
    results: [
      { metric: 'Order lines', value: '60,000', note: 'One row per order line' },
      { metric: 'Completed orders', value: '50,930', note: '84.9% of all orders' },
      { metric: 'Net revenue, completed orders', value: '144,496,453.43', note: 'Deterministic lab output' },
      { metric: 'Guest orders', value: '655', note: 'About 1.1%, excluded from customer analysis' },
      { metric: 'Gross margin', value: 'about 34.5%', note: 'Varies by month and category' },
      { metric: 'Curated mart rows', value: '60,000', note: 'Read back from Parquet' },
    ],
    lesson: 'Most revenue disputes are definition disputes. Write the grain and metric definitions first.',
  },
  {
    id: 'telecom',
    title: 'Telecom network analytics',
    industry: 'Telecommunications',
    grain: 'One network event',
    question: 'Which cells need capacity, and where is the latency tail?',
    notebookPath: '14_business_case_studies/02_telecom_network_analytics.ipynb',
    inputPath: '/opt/spark-data/case_studies/telecom/{towers,network_events}.csv',
    outputPaths: [
      '/opt/spark-data/case_studies/curated/telecom_cell_health/',
      '/opt/spark-data/case_studies/curated/telecom_events/',
    ],
    dataset: [
      { table: 'network_events', rows: '36,000', fields: 'event_id, timestamp, customer, tower, event type, bytes, latency, throughput, PRB utilization, dropped, plan, device' },
      { table: 'towers', rows: '8', fields: 'tower_id, site, city, region, technology, capacity' },
    ],
    workflow: [
      'Read events with an explicit schema and quarantine rows with missing tower IDs.',
      'Broadcast the small tower dimension and cache the cleaned event fact.',
      'Build a cell health scorecard, busy-hour ranking, region/technology comparison, and customer-impact proxy.',
      'Use percentile_approx for the latency tail and rank hours within each cell.',
      'Write curated Parquet outputs for cells and events.',
    ],
    results: [
      { metric: 'Event rows', value: '36,000', note: 'One week of voice, SMS, and data events' },
      { metric: 'Missing tower IDs', value: '155', note: 'About 0.43%, quarantined from cell analysis' },
      { metric: 'Dropped events', value: '391', note: '1.09% overall' },
      { metric: 'Average data latency', value: '24.1 ms', note: 'Mean is not the SLA' },
      { metric: 'p95 data latency', value: '44 ms', note: 'Tail customers feel' },
      { metric: 'TWR-001 drop rate', value: '2.55%', note: 'Highest cell; flagged for review' },
    ],
    lesson: 'Capacity decisions need more than one ranking. TWR-001 has the highest drop rate but not the highest utilization.',
  },
  {
    id: 'fraud',
    title: 'Financial fraud patterns',
    industry: 'Payments / banking',
    grain: 'One authorization attempt',
    question: 'Which transactions should analysts review first?',
    notebookPath: '14_business_case_studies/03_financial_fraud_patterns.ipynb',
    inputPath: '/opt/spark-data/case_studies/fraud/{transactions,merchants}.csv',
    outputPaths: [
      '/opt/spark-data/case_studies/curated/fraud_alerts/',
      '/opt/spark-data/case_studies/curated/fraud_scored/',
    ],
    dataset: [
      { table: 'transactions', rows: '30,000', fields: 'transaction_id, card, customer, merchant, amount, channel, country, IP country, device, event time, synthetic label' },
      { table: 'merchants', rows: '12', fields: 'merchant_id, name, category, risk tier, country' },
    ],
    workflow: [
      'Read transactions with an explicit schema and validate the merchant dimension.',
      'Broadcast the 12-row merchant table.',
      'Compute a 10-minute event-time velocity window per card.',
      'Apply six explainable rules and produce an integer prioritization score.',
      'Sweep thresholds once from grouped counts, then write alerts and scored transactions.',
    ],
    results: [
      { metric: 'Transactions', value: '30,000', note: 'One authorization attempt per row' },
      { metric: 'Synthetic frauds', value: '600', note: '2.0% of transactions' },
      { metric: 'Alerts at threshold 2', value: '430', note: 'About 1.4% of transactions' },
      { metric: 'True / false positives', value: '402 / 28', note: 'Precision 0.935' },
      { metric: 'False negatives', value: '198', note: 'Recall 0.670' },
      { metric: 'Threshold 1', value: '2,434 alerts', note: 'Precision 0.247, recall 1.000' },
    ],
    lesson: 'Aggregate precision hides pattern-level recall. Account-takeover recall is only 49%.',
  },
  {
    id: 'logistics',
    title: 'Logistics delivery analytics',
    industry: 'Logistics',
    grain: 'One shipment',
    question: 'Which carriers and lanes are failing their promises?',
    notebookPath: '14_business_case_studies/04_logistics_delivery_analytics.ipynb',
    inputPath: '/opt/spark-data/case_studies/logistics/{hubs,shipments}.csv',
    outputPaths: [
      '/opt/spark-data/case_studies/curated/logistics_carrier_scorecard/',
      '/opt/spark-data/case_studies/curated/logistics_shipments/',
    ],
    dataset: [
      { table: 'shipments', rows: '20,000', fields: 'shipment_id, origin, destination, carrier, service, ship/promise/delivery timestamps, status, weight, cost, distance' },
      { table: 'hubs', rows: '10', fields: 'hub_id, city, region, country, coordinates' },
    ],
    workflow: [
      'Read shipments and hubs with explicit schemas and validate the delivery scans.',
      'Broadcast origin and destination hub dimensions.',
      'Define on-time delivery only for Delivered shipments with a valid scan.',
      'Build a carrier scorecard, lane ranking, service/distance view, and weekly trend.',
      'Report missing scans separately and write curated Parquet outputs.',
    ],
    results: [
      { metric: 'Shipments', value: '20,000', note: 'One row per shipment' },
      { metric: 'Delivered with a valid scan', value: '18,402', note: 'On-time denominator' },
      { metric: 'On-time rate', value: '81.36%', note: 'Delivered-only, scan-valid denominator' },
      { metric: 'Average transit', value: '2.93 days', note: 'Mean hides the tail' },
      { metric: 'p95 transit', value: '7.37 days', note: 'Tail used in contract review' },
      { metric: 'Exceptions', value: '357', note: '1.79% of shipments' },
    ],
    lesson: 'Missing data is not a value. Report the missing-scan rate next to every on-time rate.',
  },
];

export function caseStudyUrl(caseStudy: CaseStudy): string {
  return `${REPO_BLOB}/notebooks/${caseStudy.notebookPath}`;
}

export interface UseCase {
  id: string;
  title: string;
  industry: string;
  scenario: string;
  problem: string;
  mechanisms: string[];
  value: string;
  notebooks: { label: string; path: string }[];
  caveat?: string;
}

export const useCases: UseCase[] = [
  {
    id: 'ecommerce',
    title: 'Order enrichment and conversion analysis',
    industry: 'E-commerce',
    scenario:
      'A retailer joins a large order fact table to a small product catalog, then explores clickstream sessions and conversion behavior.',
    problem:
      'The order grain, the revenue definition, and the join strategy all affect the result. A careless join fans out rows; a careless metric definition changes the reported number.',
    mechanisms: ['Broadcast joins', 'Window functions', 'RDD sessionization', 'Partitioned Parquet'],
    value:
      'One order-grain fact supports revenue, product, and customer analysis without each team rebuilding the join differently.',
    notebooks: [
      { label: 'Distributed joins and complex aggregations', path: '03_dataframe_and_spark_sql/05_joins_and_aggregations.ipynb' },
      { label: 'RDD transformations and actions', path: '02_rdd/02_rdd_transformations_and_actions.ipynb' },
    ],
  },
  {
    id: 'retail',
    title: 'A standardized retail revenue mart',
    industry: 'Retail',
    scenario:
      'Finance, merchandising, and marketing each report a different revenue number. The lab builds one order-grain fact and defines net revenue, margin, AOV, and completed orders explicitly.',
    problem:
      'Cancelled and returned orders, guest orders, discounts, and product cost all change the denominator. Rankings also hide a deliberately hot product.',
    mechanisms: ['Explicit schemas', 'Broadcast dimensions', 'Cohort retention', 'RFM segmentation', 'Parquet partitions'],
    value:
      'A shared metric dictionary and one curated mart reduce reconciliation work and make retention and assortment decisions comparable.',
    notebooks: [
      { label: 'Analytical window functions', path: '03_dataframe_and_spark_sql/06_window_functions.ipynb' },
      { label: 'Null handling and data quality', path: '03_dataframe_and_spark_sql/07_nulls_and_data_quality.ipynb' },
    ],
    caveat: 'Product 1 is deliberately hot. The ranking teaches mechanics, not merchandising strategy.',
  },
  {
    id: 'banking',
    title: 'Fraud review and reconciliation',
    industry: 'Banking and payments',
    scenario:
      'A risk team computes transaction velocity, applies explainable rules, and ranks a limited analyst review queue. Finance separately reconciles transactions against ledger entries.',
    problem:
      'Labels arrive late, a rule can have high recall and terrible precision, and a threshold that maximizes recall can overwhelm analysts. Joining labels at decision time can leak future information.',
    mechanisms: ['Event-time windows', 'Rule flags', 'Threshold sweep', 'Precision/recall', 'Broadcast dimensions'],
    value:
      'The team can choose a threshold at a fixed analyst capacity, explain why an alert fired, and keep a human in the loop.',
    notebooks: [
      { label: 'Transaction velocity with windows', path: '03_dataframe_and_spark_sql/06_window_functions.ipynb' },
      { label: 'Financial fraud case study', path: '14_business_case_studies/03_financial_fraud_patterns.ipynb' },
    ],
    caveat: 'The score is a prioritization device, not a calibrated probability of fraud.',
  },
  {
    id: 'telecom',
    title: 'Network quality and capacity',
    industry: 'Telecommunications',
    scenario:
      'A network operations team sees averages but not tails. Capacity requests are argued from raw event counts, and some events have no tower mapping.',
    problem:
      'The event grain, data-vs-voice filtering, missing tower IDs, and p95 latency all change the capacity story. One hot cell can also create a shuffle straggler.',
    mechanisms: ['Event-grain aggregation', 'percentile_approx', 'Busy-hour ranking', 'Broadcast tower dimension', 'Skew handling'],
    value:
      'The team compares drop rate, utilization, and tail latency on one scorecard instead of optimizing a single ranking.',
    notebooks: [
      { label: 'Telecom network case study', path: '14_business_case_studies/02_telecom_network_analytics.ipynb' },
      { label: 'Data skew and solutions', path: '05_partitions_and_shuffle/06_data_skew_and_solutions.ipynb' },
    ],
    caveat: 'Dropped events are an event-level flag, not a session-level call-drop KPI.',
  },
  {
    id: 'logistics',
    title: 'SLA and carrier performance',
    industry: 'Logistics',
    scenario:
      'Operations renegotiates carrier contracts and needs one on-time definition across four carriers with different status conventions.',
    problem:
      'The denominator must be Delivered shipments with a valid scan. Missing scans are not late, and the promise may be a date or a timestamp. Cost per kg excludes invalid weights.',
    mechanisms: ['SLA semantics', 'Carrier/lane scorecards', 'p95 transit', 'Broadcast hubs', 'Missing-data reporting'],
    value:
      'The scorecard separates carrier performance from lane mix and reports completeness next to every on-time rate.',
    notebooks: [
      { label: 'Logistics delivery case study', path: '14_business_case_studies/04_logistics_delivery_analytics.ipynb' },
      { label: 'Joins and complex aggregations', path: '03_dataframe_and_spark_sql/05_joins_and_aggregations.ipynb' },
    ],
    caveat: 'Synthetic carrier differences are teaching signals, not a procurement recommendation.',
  },
];

export function notebookUrl(path: string): string {
  return `${REPO_BLOB}/notebooks/${path}`;
}

export function docUrl(path: string): string {
  return `${REPO_BLOB}/docs/${path}`;
}

export interface Resource {
  title: string;
  description: string;
  url: string;
  meta?: string;
}

export const resourceGroups: { id: string; title: string; description: string; resources: Resource[] }[] = [
  {
    id: 'official',
    title: 'Official documentation',
    description: 'Primary references for the runtime, APIs, SQL, and storage formats used in the lab.',
    resources: [
      {
        title: 'Apache Spark 4.2.1 documentation',
        description: 'The versioned Spark documentation that matches the lab runtime.',
        url: 'https://spark.apache.org/docs/4.2.1/',
        meta: 'spark.apache.org',
      },
      {
        title: 'PySpark API reference',
        description: 'Python API reference for SparkSession, DataFrames, functions, and SQL.',
        url: 'https://spark.apache.org/docs/4.2.1/api/python/',
        meta: 'spark.apache.org',
      },
      {
        title: 'Spark SQL reference',
        description: 'SQL syntax, built-in functions, and data types.',
        url: 'https://spark.apache.org/docs/4.2.1/sql-ref.html',
        meta: 'spark.apache.org',
      },
      {
        title: 'Spark tuning guide',
        description: 'Memory, serialization, parallelism, and shuffle tuning guidance.',
        url: 'https://spark.apache.org/docs/4.2.1/tuning.html',
        meta: 'spark.apache.org',
      },
      {
        title: 'Apache Spark latest documentation',
        description: 'Useful for cross-checking features that changed after the pinned version.',
        url: 'https://spark.apache.org/docs/latest/',
        meta: 'spark.apache.org',
      },
    ],
  },
  {
    id: 'project-docs',
    title: 'Project documentation',
    description: 'Guides maintained in the repository, linked directly from the main branch.',
    resources: [
      { title: 'Learning roadmap', description: 'The 12-week path, phases, topic matrix, and role paths.', url: docUrl('LEARNING_ROADMAP.md') },
      { title: 'Topic index', description: 'Every core notebook with priority, effort, prerequisites, and experiment.', url: docUrl('TOPIC_INDEX.md') },
      { title: 'Spark architecture', description: 'Execution lifecycle, memory layout, networking, and schedulers.', url: docUrl('SPARK_ARCHITECTURE.md') },
      { title: 'Datasets', description: 'Dataset inventory, container paths, row counts, and regeneration commands.', url: docUrl('DATASETS.md') },
      { title: 'Case studies', description: 'Objectives, schemas, expected results, production notes, and caveats.', url: docUrl('CASE_STUDIES.md') },
      { title: 'Real-world use cases', description: 'Topic-specific scenarios across all 77 core notebooks.', url: docUrl('USE_CASES.md') },
      { title: 'Interview preparation', description: 'Questions across junior, mid, senior, and staff levels.', url: docUrl('INTERVIEW_PREPARATION.md') },
      { title: 'Production checklist', description: 'Readiness checks for cluster sizing, storage, shuffle, memory, and streaming.', url: docUrl('PRODUCTION_CHECKLIST.md') },
      { title: 'Experiments guide', description: 'Controlled experiments for spills, retries, skew, and shuffle bottlenecks.', url: docUrl('EXPERIMENTS_GUIDE.md') },
    ],
  },
  {
    id: 'notebooks',
    title: 'Notebook entry points',
    description: 'Start here if you want to run code before reading the rest of the documentation.',
    resources: [
      { title: 'Quickstart notebook', description: 'Create a SparkSession and verify the cluster from JupyterLab.', url: notebookUrl('00_spark_quickstart.ipynb') },
      { title: 'Environment verification', description: 'Inspect the cluster, versions, and driver-worker communication.', url: notebookUrl('00_environment_and_spark_setup/00_spark_environment.ipynb') },
      { title: 'Notebook template', description: 'The A-L structure and quality checklist used by the curriculum.', url: notebookUrl('templates/00_topic_template.ipynb') },
      { title: 'End-to-end projects', description: 'Batch ETL, sales analytics, data quality, and streaming analytics.', url: `${REPO_TREE}/notebooks/13_end_to_end_projects` },
      { title: 'Business case studies', description: 'E-commerce, telecom, fraud, and logistics notebooks.', url: `${REPO_TREE}/notebooks/14_business_case_studies` },
    ],
  },
  {
    id: 'related',
    title: 'Related references',
    description: 'Supporting tools and formats used or discussed by the lab.',
    resources: [
      { title: 'JupyterLab documentation', description: 'Notebook interface, kernels, and extensions.', url: 'https://jupyterlab.readthedocs.io/' },
      { title: 'Docker Compose documentation', description: 'Compose file reference, networking, and volumes.', url: 'https://docs.docker.com/compose/' },
      { title: 'Apache Parquet documentation', description: 'Columnar storage format and encoding concepts.', url: 'https://parquet.apache.org/docs/' },
      { title: 'PyArrow documentation', description: 'Arrow-based Python interop and pandas UDF support.', url: 'https://arrow.apache.org/docs/python/' },
    ],
  },
  {
    id: 'repository',
    title: 'Repository',
    description: 'The GitHub repository remains the source of truth for code, notebooks, and data generators.',
    resources: [
      { title: 'Spark-Docker repository', description: 'Source code, notebooks, Docker configuration, and datasets.', url: REPO_URL },
      { title: 'Issues', description: 'Report a problem or follow repository work.', url: `${REPO_URL}/issues` },
      { title: 'Contributing guide', description: 'How to propose changes and run the validation suite.', url: `${REPO_BLOB}/CONTRIBUTING.md` },
      { title: 'License', description: 'MIT License.', url: `${REPO_BLOB}/LICENSE` },
      { title: 'Code of conduct', description: 'Community expectations for contributions.', url: `${REPO_BLOB}/CODE_OF_CONDUCT.md` },
      { title: 'Security policy', description: 'How to report security issues.', url: `${REPO_BLOB}/SECURITY.md` },
    ],
  },
];

export interface SearchEntry {
  pagePath: string;
  pageTitle: string;
  sectionId: string;
  sectionTitle: string;
  text: string;
}

const moduleTitle = new Map(labModules.map((module) => [module.id, module.title]));

export const searchIndex: SearchEntry[] = [
  ...docPages.flatMap((page) =>
    page.sections.map((section) => ({
      pagePath: page.path,
      pageTitle: page.shortTitle,
      sectionId: section.id,
      sectionTitle: section.title,
      text: [section.summary, ...(section.keywords ?? [])].join(' '),
    })),
  ),
  ...labs.map((lab) => ({
    pagePath: '/spark/labs',
    pageTitle: 'Practical labs',
    sectionId: labAnchor(lab.path),
    sectionTitle: lab.title,
    text: [
      moduleTitle.get(lab.module) ?? lab.module,
      lab.priority,
      lab.effort,
      lab.objective,
      lab.experiment.title,
      ...lab.concepts,
    ].join(' '),
  })),
  ...caseStudies.map((study) => ({
    pagePath: '/spark/case-studies',
    pageTitle: 'Business case studies',
    sectionId: study.id,
    sectionTitle: study.title,
    text: [study.industry, study.grain, study.question, study.lesson, ...study.workflow].join(' '),
  })),
  ...useCases.map((useCase) => ({
    pagePath: '/spark/use-cases',
    pageTitle: 'Real-world use cases',
    sectionId: useCase.id,
    sectionTitle: useCase.title,
    text: [useCase.industry, useCase.scenario, useCase.problem, useCase.value, ...useCase.mechanisms].join(' '),
  })),
];
