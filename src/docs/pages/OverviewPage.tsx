import {
  ArrowRight,
  Boxes,
  Code2,
  Compass,
  Database,
  FlaskConical,
  Github,
  Layers,
  ListChecks,
  Network,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import { Link } from '@/lib/router';
import { Badge, CardGrid, DocCard, DocSection, DocTable, StatGrid } from '../DocUI';
import { REPO_URL } from '../content';

export function OverviewPage() {
  return (
    <div className="doc-prose">
      <header className="doc-hero">
        <div className="doc-hero-copy">
          <p className="doc-eyebrow">Apache Spark Learning Lab</p>
          <h1>A real Spark cluster you can inspect, break, and understand.</h1>
          <p className="doc-page-description">
            A self-contained Apache Spark 4.2.1 environment in Docker with a standalone master,
            two workers, JupyterLab, a History Server, and a curriculum that goes from first
            transformations to execution internals and end-to-end case studies.
          </p>
          <div className="doc-hero-actions">
            <Link className="doc-button doc-button-primary" href="/spark/getting-started">
              <PlayCircle size={16} />
              Start the lab
            </Link>
            <a
              className="doc-button"
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} />
              View repository
            </a>
          </div>
          <div className="doc-hero-meta">
            <span>Spark 4.2.1</span>
            <span>PySpark</span>
            <span>Docker Compose</span>
            <span>MIT License</span>
          </div>
        </div>

        <div className="doc-hero-panel">
          <p className="doc-hero-panel-title">Cluster at a glance</p>
          <dl>
            <div>
              <dt>Docker services</dt>
              <dd>5</dd>
            </div>
            <div>
              <dt>Worker capacity</dt>
              <dd>4 cores</dd>
            </div>
            <div>
              <dt>Advertised memory</dt>
              <dd>8 GiB</dd>
            </div>
            <div>
              <dt>Curriculum notebooks</dt>
              <dd>81</dd>
            </div>
          </dl>
          <p className="doc-hero-panel-note">
            77 core topics and 4 business case studies, built on the same running environment.
          </p>
        </div>
      </header>

      <DocSection id="what-this-is" title="What this is">
        <p>
          <strong>Spark-Docker</strong> is a local data engineering lab, not a slide deck. One
          command starts a real Spark Standalone cluster inside Docker Compose. Notebooks run
          against that cluster from JupyterLab, applications submit through{' '}
          <code>spark-submit</code>, and every completed run is recorded in shared event logs
          that the History Server can replay.
        </p>
        <p>
          The repository contains the cluster definition, deterministic dataset generators,
          validation scripts, and 81 curriculum notebooks. This website is the documentation
          interface; GitHub remains the source of truth for code, notebooks, and data.
        </p>

        <StatGrid
          stats={[
            {
              value: '81',
              label: 'Curriculum notebooks',
              detail: '77 core + 4 case studies',
            },
            {
              value: '14',
              label: 'Core modules',
              detail: 'Setup through production projects',
            },
            {
              value: '5',
              label: 'Docker services',
              detail: 'Master, 2 workers, Jupyter, history',
            },
            {
              value: '734',
              label: 'Code cells validated',
              detail: '0 JSON, structure, or syntax errors',
            },
          ]}
        />
      </DocSection>

      <DocSection id="why" title="Why it exists">
        <p>
          Distributed systems are difficult to learn from diagrams alone. Spark internals become
          much clearer when you can watch partitions move through a real job, open the Spark UI
          while a stage is running, force a shuffle, spill to disk, or stop a worker and observe
          how the scheduler responds.
        </p>
        <p>
          The lab is designed around that feedback loop: <strong>predict, run, explain</strong>.
          Each core notebook introduces a mechanism, connects it to a realistic scenario, and
          includes a controlled experiment that makes the behavior observable. The cluster is
          small enough to run on a laptop and real enough to produce the same jobs, stages,
          tasks, shuffles, event logs, and failure modes you meet in larger environments.
        </p>
        <div className="doc-callout doc-callout-tip">
          <Sparkles size={18} aria-hidden="true" className="doc-callout-icon" />
          <div>
            <p className="doc-callout-title">A lab, not a benchmark</p>
            <div className="doc-callout-body">
              <p>
                The synthetic datasets are deterministic and intentionally small. Measured
                timings illustrate mechanics on this four-core environment; they are not
                production benchmarks.
              </p>
            </div>
          </div>
        </div>
      </DocSection>

      <DocSection id="objectives" title="Learning objectives">
        <p>
          The curriculum is organized around the decisions a data engineer actually makes when
          running Spark workloads:
        </p>
        <div className="doc-objective-grid">
          {[
            {
              icon: <Network size={18} />,
              title: 'Reason about the cluster',
              body: 'Explain what the driver, master, workers, and executors each do, and how an application obtains resources.',
            },
            {
              icon: <Layers size={18} />,
              title: 'Read the execution model',
              body: 'Trace an action into jobs, stages, and tasks; identify shuffle boundaries and recomputation paths.',
            },
            {
              icon: <Database size={18} />,
              title: 'Build reliable pipelines',
              body: 'Use explicit schemas, joins, windows, data-quality checks, and partitioned Parquet without fan-out mistakes.',
            },
            {
              icon: <Compass size={18} />,
              title: 'Diagnose performance',
              body: 'Use the Spark UI and query plans to find skew, spills, unnecessary shuffles, and poor join choices.',
            },
            {
              icon: <FlaskConical size={18} />,
              title: 'Run controlled experiments',
              body: 'Change one variable at a time, observe the physical behavior, and distinguish a symptom from its cause.',
            },
            {
              icon: <ListChecks size={18} />,
              title: 'Connect work to decisions',
              body: 'Translate technical patterns into metrics, caveats, and business questions through four end-to-end cases.',
            },
          ].map((item) => (
            <div key={item.title} className="doc-objective">
              <span className="doc-objective-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="stack" title="Key technologies">
        <p>
          The environment is pinned to one Spark version end to end. Driver and executors use the
          same Python minor version so Python RDDs and UDFs work without extra packaging.
        </p>
        <DocTable
          columns={['Component', 'Version', 'Role']}
          rows={[
            ['Apache Spark', '4.2.1', 'Distributed execution engine and standalone cluster'],
            ['PySpark', '4.2.1', 'Python API used by the notebooks'],
            ['Scala', '2.13.18', 'Spark runtime build line'],
            ['Java', '21.0.13', 'JVM runtime for the Spark services'],
            ['Python', '3.13.18', 'Driver, executor, and Jupyter runtime'],
            ['JupyterLab', '4.6.4', 'Notebook interface and notebook driver host'],
            ['Docker Compose', 'v2+', 'Five-service local stack and shared volumes'],
            ['pandas / PyArrow / NumPy', '2.3.3 / 25.0.0 / 2.5.4', 'Local data handling and pandas UDF support'],
          ]}
        />
        <p>
          Spark defaults are maintained in{' '}
          <a
            href={`${REPO_URL}/blob/main/conf/spark-defaults.conf`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <code>conf/spark-defaults.conf</code>
          </a>
          . The stack enables adaptive query execution, uses 8 shuffle partitions for the small
          cluster, and writes event logs to a shared host directory.
        </p>
      </DocSection>

      <DocSection id="status" title="Project status">
        <p>
          All 77 core topics and all four business case studies are implemented in the
          repository. The last validation run reported <strong>734</strong> code cells inspected,
          no JSON or notebook-structure errors, no Python syntax errors, and{' '}
          <strong>358</strong> local documentation links with zero broken links.
        </p>
        <DocTable
          columns={['Check', 'Result', 'What it proves']}
          rows={[
            ['Notebook inventory', '77 core / 4 case study / 2 supplementary / 1 template', 'Curriculum is present and classified'],
            ['Code cells', '734 inspected', 'Every cell parses as Python'],
            ['JSON and structure', '0 errors', 'Notebook files are valid and consistently shaped'],
            ['Local links', '358 checked, 0 broken', 'Documentation links resolve inside the repository'],
            [
              'Case-study execution',
              '4 notebooks in local[2], 2026-11-11, zero cell errors',
              'Analytical outputs are reproducible on the lab data',
            ],
          ]}
        />
        <div className="doc-callout doc-callout-note">
          <ListChecks size={18} aria-hidden="true" className="doc-callout-icon" />
          <div>
            <p className="doc-callout-title">What is not claimed</p>
            <div className="doc-callout-body">
              <p>
                Static validation is not proof that every notebook has been executed in cluster
                mode. The four case studies were last run in <code>local[2]</code>; the remaining
                notebooks are validated for structure and Python syntax. There is no production
                deployment, benchmark suite, or Delta Lake integration in this repository.
              </p>
            </div>
          </div>
        </div>
      </DocSection>

      <DocSection id="start" title="Start exploring">
        <p>
          Choose a path based on what you need: run the stack, understand the architecture, study
          the curriculum, or read the applied case studies.
        </p>
        <CardGrid columns={3}>
          <DocCard
            title="Getting started"
            description="Prerequisites, cluster startup, service URLs, verification, and the first jobs."
            href="/spark/getting-started"
            icon={<PlayCircle size={18} />}
            linkLabel="Set up the lab"
            badge={<Badge tone="blue">Start here</Badge>}
          />
          <DocCard
            title="Architecture"
            description="The five containers, driver and executor communication, ports, volumes, and memory model."
            href="/spark/architecture"
            icon={<Boxes size={18} />}
            linkLabel="Explore architecture"
          />
          <DocCard
            title="Learning roadmap"
            description="The 12-week path, six phases, 14 modules, and role-specific routes through the material."
            href="/spark/roadmap"
            icon={<Compass size={18} />}
            linkLabel="View roadmap"
          />
          <DocCard
            title="Practical labs"
            description="All 77 core notebooks with objectives, prerequisites, experiments, and GitHub links."
            href="/spark/labs"
            icon={<Code2 size={18} />}
            linkLabel="Browse labs"
          />
          <DocCard
            title="Real-world use cases"
            description="How the topics map to e-commerce, retail, banking, telecom, and logistics scenarios."
            href="/spark/use-cases"
            icon={<Network size={18} />}
            linkLabel="Read scenarios"
          />
          <DocCard
            title="Business case studies"
            description="Four end-to-end pipelines with datasets, workflows, outputs, and explicit caveats."
            href="/spark/case-studies"
            icon={<FlaskConical size={18} />}
            linkLabel="Open case studies"
          />
        </CardGrid>

        <div className="doc-next-read">
          <p>New to the project?</p>
          <Link href="/spark/getting-started">
            Start with prerequisites and a clean cluster launch
            <ArrowRight size={15} />
          </Link>
        </div>
      </DocSection>
    </div>
  );
}
