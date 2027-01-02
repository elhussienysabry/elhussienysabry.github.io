/**
 * Resume content shared by the /resume page and mirrored in cv/Elhussieny-Sabry-CV.tex.
 * Keep claims aligned with src/data/portfolio.ts and the public project repositories.
 */

export const resumeSummary =
  'Junior Data Engineer and Business Information Systems student (Menoufia University, expected 2028) who builds tested ELT pipelines with Python, SQL, dbt, and Apache Spark. Built RetailFlow Pipeline, a Dockerized pipeline that loads four CSV and JSON sources into PostgreSQL with 47 automated dbt data quality tests. Seeking a Junior Data Engineer or Data Engineering Intern role.';

export const resumeEducation = {
  degree: 'Bachelor of Business Information Systems (BIS)',
  institution: 'Faculty of Commerce, Menoufia University',
  location: 'Egypt',
  period: '2024 – 2028',
  expected: 'Expected 2028',
  detail:
    'Third-year student. Relevant coursework: Databases, Applied Statistics, Artificial Intelligence, Supply Chain Operations.',
} as const;

export const resumeSkillGroups = [
  {
    label: 'Languages',
    items: ['Python', 'SQL'],
  },
  {
    label: 'Data Engineering',
    items: [
      'ETL / ELT',
      'batch ingestion',
      'data quality',
      'data validation',
      'schema drift detection',
      'Pandera contracts',
      'idempotent loading',
      'SQL / dimensional modeling',
      'SCD Type 2',
      'star schema',
      'data profiling',
      'data lineage',
    ],
  },
  {
    label: 'Databases & Storage',
    items: ['PostgreSQL', 'SQLite', 'DuckDB', 'Parquet', 'CSV', 'JSON'],
  },
  {
    label: 'Processing & Analytics',
    items: [
      'Apache Spark',
      'PySpark',
      'Spark SQL',
      'DataFrames',
      'Pandas',
      'PyArrow',
      'dbt',
      'SQLAlchemy',
      'Streamlit',
      'Plotly',
      'openpyxl',
      'Jupyter',
    ],
  },
  {
    label: 'DevOps & Testing',
    items: [
      'Docker',
      'Docker Compose',
      'Git',
      'GitHub',
      'GitHub Actions',
      'CI/CD',
      'pytest',
      'automated testing',
    ],
  },
] as const;

export const resumeLearningFocus =
  'Learning focus: Apache Airflow, Apache Kafka, Hadoop ecosystem (HDFS, YARN, MapReduce), database internals, distributed systems, and cloud data platforms.';

/** Compact skill summary for the recruiter snapshot near the top of the home page. */
export const coreSkillGroups = [
  { label: 'Languages', items: 'Python · SQL' },
  { label: 'Pipelines & quality', items: 'ETL/ELT · validation · schema drift · idempotent loads' },
  { label: 'Data & processing', items: 'PostgreSQL · DuckDB · Parquet · Spark · dbt' },
  { label: 'Delivery', items: 'Docker · Git · GitHub Actions · pytest · Streamlit' },
] as const;
