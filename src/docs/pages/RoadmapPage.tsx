import {
  BarChart3,
  BookOpenCheck,
  CalendarRange,
  CheckCircle2,
  GitBranch,
  Layers,
  Map,
  Route,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { Link } from '@/lib/router';
import { Badge, Callout, DocPageHeader, DocSection, DocTable } from '../DocUI';
import { labModules, notebookUrl, docUrl } from '../content';

const phases = [
  {
    number: '01',
    title: 'Foundation',
    weeks: 'Weeks 1–2',
    summary:
      'Understand what Spark is, how the cluster operates, and write the first transformations.',
    topics: [
      'Docker Compose cluster setup and service verification',
      'Spark master, workers, executors, and the application lifecycle',
      'SparkSession, SparkContext, and configuration',
      'Lazy evaluation, transformations, and actions',
      'Navigating the Master, Worker, and Driver UIs',
    ],
    checkpoint: 'Explain the driver/executor split and find a running application in the UI.',
  },
  {
    number: '02',
    title: 'Core data processing',
    weeks: 'Weeks 3–4',
    summary:
      'Become fluent in Spark’s primary APIs: RDDs, DataFrames, and Spark SQL.',
    topics: [
      'RDD mechanics, pair RDDs, lineage, and persistence',
      'DataFrame transforms, schemas, and nested types',
      'Temporary views and SQL execution',
      'Joins, aggregations, and window functions',
      'Null handling, data quality, and UDF trade-offs',
    ],
    checkpoint: 'Build a joined, deduplicated, windowed analytical query with an explicit schema.',
  },
  {
    number: '03',
    title: 'Execution engine',
    weeks: 'Weeks 5–6',
    summary:
      'Understand how Spark executes code: the DAG, stages, tasks, and shuffle boundaries.',
    topics: [
      'Jobs, stages, tasks, and the DAG scheduler',
      'Narrow vs wide transformations',
      'Partitioning and default parallelism',
      'Shuffle map writes and reduce-side fetch',
      'Data skew detection and remediation',
    ],
    checkpoint: 'Read a physical plan and explain where a job will shuffle and recompute.',
  },
  {
    number: '04',
    title: 'Performance and internals',
    weeks: 'Weeks 7–8',
    summary:
      'Master Spark’s memory model and optimizer, then use the UI to diagnose real slowdowns.',
    topics: [
      'Unified memory, executor sizing, and spill',
      'Cache and persist storage levels',
      'Catalyst logical and physical plans',
      'Tungsten, whole-stage codegen, and join strategies',
      'Adaptive query execution and skew handling',
    ],
    checkpoint: 'Use the SQL tab, stage metrics, and executor metrics to explain a slowdown.',
  },
  {
    number: '05',
    title: 'Advanced topics',
    weeks: 'Weeks 9–10',
    summary:
      'Extend the core model to file formats, streaming, and fault tolerance.',
    topics: [
      'CSV, JSON, Parquet, ORC, and partitioned layouts',
      'Schema evolution and reader/writer options',
      'Structured Streaming, triggers, and output modes',
      'Watermarks, checkpoints, and stateful recovery',
      'Executor failures, task retries, and lineage recomputation',
    ],
    checkpoint: 'Design a recoverable streaming pipeline and explain its checkpoint boundary.',
  },
  {
    number: '06',
    title: 'Production and projects',
    weeks: 'Weeks 11–12',
    summary:
      'Apply the full toolkit to optimization, production patterns, and end-to-end pipelines.',
    topics: [
      'Spark UI forensics and reproducible benchmarks',
      'Query, shuffle, memory, and storage tuning',
      'Production checklists and operational trade-offs',
      'Batch ETL, sales analytics, and data quality projects',
      'Streaming analytics with watermarks and checkpoints',
    ],
    checkpoint: 'Ship a runnable pipeline with quality gates, partitioned output, and a known failure story.',
  },
];

const rolePaths = [
  {
    name: 'Data Engineer',
    duration: '8 weeks',
    focus: 'Reliable ETL/ELT pipelines, data quality, and data layouts.',
    mustKnow: 'Environment, core APIs, SQL, joins, windows, execution model, partitions, shuffle, caching, broadcast joins, skew, fault tolerance, end-to-end ETL.',
    defer: 'Catalyst details, codegen, dynamic allocation, advanced configuration.',
    icon: <GitBranch size={18} />,
  },
  {
    name: 'Senior Data Engineer',
    duration: '10 weeks',
    focus: 'Everything in the data-engineering path plus tuning, Catalyst, and production monitoring.',
    mustKnow: 'All data-engineering topics, plus memory management, Catalyst, AQE, CBO, codegen, dynamic allocation, and History Server analysis.',
    defer: 'Specialist-only scheduler internals where external tooling already answers the question.',
    icon: <Layers size={18} />,
  },
  {
    name: 'Analytics Engineer',
    duration: '6 weeks',
    focus: 'SQL-centric analysis, windows, exploration, and reporting pipelines.',
    mustKnow: 'Setup, DataFrames, SQL, file formats, joins, windows, aggregations, execution-model basics, partitions, caching, and broadcast joins.',
    defer: 'RDD internals, memory tuning, Catalyst internals, fault-tolerance internals, streaming, advanced infrastructure.',
    icon: <BarChart3 size={18} />,
  },
  {
    name: 'Platform / Big Data Engineer',
    duration: '10 weeks',
    focus: 'Cluster tuning, resource management, monitoring, and infrastructure-level optimization.',
    mustKnow: 'Architecture, DAG and UI, partitions, shuffle, memory, Catalyst, Tungsten, AQE, speculative execution, dynamic allocation, fault tolerance, History Server, skew, bucketing, advanced configuration.',
    defer: 'Deep SQL modeling and application-level metric definition.',
    icon: <Wrench size={18} />,
  },
];

export function RoadmapPage() {
  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Understand"
        title="Learning Roadmap"
        description="The 12-week learning path, six phases, 14 core modules, and role-specific routes through the curriculum."
        meta={
          <>
            <Badge tone="blue">12 weeks</Badge>
            <Badge tone="purple">6 phases</Badge>
            <Badge tone="green">77 core labs</Badge>
            <Badge>14 modules</Badge>
          </>
        }
      />

      <DocSection id="how-it-works" title="How the curriculum is organized">
        <p>
          The repository organizes 77 core notebooks into 14 modules, then groups them into six
          learning phases. The sequence is deliberate: you meet the cluster first, then the APIs,
          then the execution model, and only then the optimizer and production patterns.
        </p>
        <div className="doc-panel-grid">
          <div className="doc-panel">
            <div className="doc-panel-title">
              <Map size={16} />
              Module sequence
            </div>
            <p>
              Modules 00–13 move from environment verification to end-to-end projects. Each module
              contains focused notebooks in a numbered sequence.
            </p>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <CalendarRange size={16} />
              Time estimate
            </div>
            <p>
              The roadmap is designed as a 12-week path, but effort varies by topic. Notebooks
              list their own effort estimate, from roughly one hour to several hours.
            </p>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <BookOpenCheck size={16} />
              Study method
            </div>
            <p>
              The recommended loop is predict, run, explain. Read the markdown, predict the
              result, run the cell, then explain the physical behavior in the Spark UI.
            </p>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <ShieldCheck size={16} />
              Role paths
            </div>
            <p>
              Four role-based paths reuse the same notebooks with different depth. They are
              prioritization guides, not separate curricula.
            </p>
          </div>
        </div>
      </DocSection>

      <DocSection id="phases" title="Six learning phases">
        <p>
          Each phase has a goal and a checkpoint. The phase boundaries mirror the dependency order
          of the topics: resource allocation, programming APIs, execution mechanics, optimization,
          advanced sources and streams, then production projects.
        </p>
        <div className="doc-phase-list">
          {phases.map((phase) => (
            <article key={phase.number} className="doc-phase">
              <div className="doc-phase-head">
                <span className="doc-phase-number">{phase.number}</span>
                <div>
                  <h3>{phase.title}</h3>
                  <p className="doc-phase-weeks">{phase.weeks}</p>
                </div>
              </div>
              <p>{phase.summary}</p>
              <ul className="doc-compact-list">
                {phase.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <p className="doc-phase-checkpoint">
                <CheckCircle2 size={15} />
                <span>
                  <strong>Checkpoint:</strong> {phase.checkpoint}
                </span>
              </p>
            </article>
          ))}
        </div>
      </DocSection>

      <DocSection id="module-map" title="Module map">
        <p>
          Every module, its notebook count, and its focus. The link opens the matching module
          group in the practical-lab catalog.
        </p>
        <DocTable
          columns={['#', 'Module', 'Labs', 'Focus']}
          rows={labModules.map((module) => [
            module.number,
            <Link href={`/spark/labs#module-${module.id}`}>{module.title}</Link>,
            module.count,
            module.description,
          ])}
        />
        <div className="doc-link-row">
          <Link href="/spark/labs">
            Browse the full lab catalog
          </Link>
          <a href={notebookUrl('00_spark_quickstart.ipynb')} target="_blank" rel="noopener noreferrer">
            Open the quickstart notebook
          </a>
          <a href={docUrl('LEARNING_ROADMAP.md')} target="_blank" rel="noopener noreferrer">
            Full roadmap on GitHub
          </a>
        </div>
      </DocSection>

      <DocSection id="status" title="Completed vs planned">
        <p>
          The repository distinguishes implemented material from future ideas. Every notebook
          referenced by the core curriculum and the four case studies exists in the repository
          today.
        </p>
        <DocTable
          columns={['Status', 'Material', 'Evidence']}
          rows={[
            [
              <Badge tone="green">Implemented</Badge>,
              '77 core topic notebooks across 14 modules',
              'Present in notebooks/ and validated by the repository script',
            ],
            [
              <Badge tone="green">Implemented</Badge>,
              '4 end-to-end business case studies',
              'Present in notebooks/14_business_case_studies/',
            ],
            [
              <Badge tone="blue">Implemented</Badge>,
              'Quickstart, environment verification, template, 4 end-to-end projects',
              'Supplementary notebooks outside the 77-core count',
            ],
            [
              <Badge tone="amber">Optional</Badge>,
              'Kafka streaming exercise',
              'A notebook exists, but no Kafka service is configured in Compose',
            ],
            [
              <Badge>Not claimed</Badge>,
              'Production cluster operation or benchmark results',
              'The lab is local, synthetic, and teaching-oriented',
            ],
          ]}
        />
        <Callout variant="note" title="What “implemented” means here">
          <p>
            Implemented means the notebook is present, structurally valid, and parses as Python.
            The four case studies were also executed in <code>local[2]</code> on 2026-11-11 with
            zero cell errors. It does not mean every notebook has been executed in cluster mode.
          </p>
        </Callout>
      </DocSection>

      <DocSection id="role-paths" title="Role-based paths">
        <p>
          Not everyone needs the same depth. The roadmap defines four routes with different
          durations and priorities. Each route points back to the same notebooks, so you can
          expand later without switching curricula.
        </p>
        <div className="doc-role-grid">
          {rolePaths.map((role) => (
            <article key={role.name} className="doc-role-card">
              <div className="doc-role-head">
                <span className="doc-role-icon">{role.icon}</span>
                <div>
                  <h3>{role.name}</h3>
                  <p>{role.duration}</p>
                </div>
              </div>
              <p>{role.focus}</p>
              <div className="doc-role-detail">
                <strong>Prioritize</strong>
                <p>{role.mustKnow}</p>
              </div>
              <div className="doc-role-detail">
                <strong>Can defer</strong>
                <p>{role.defer}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="doc-callout doc-callout-tip">
          <Route size={18} aria-hidden="true" className="doc-callout-icon" />
          <div>
            <p className="doc-callout-title">Start with a role path, not the whole table</p>
            <div className="doc-callout-body">
              <p>
                Pick the route closest to your work, finish its must-know topics, then use the
                module map to fill gaps. The topic priority matrix in the repository has the
                complete mapping.
              </p>
            </div>
          </div>
        </div>
      </DocSection>
    </div>
  );
}
