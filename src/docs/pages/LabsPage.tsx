import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Filter,
  FlaskConical,
  FlaskRound,
  Github,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link, useLocation } from '@/lib/router';
import {
  Badge,
  Callout,
  CodeBlock,
  DocPageHeader,
  DocSection,
  DocTable,
  SubHeading,
} from '../DocUI';
import {
  labAnchor,
  labModules,
  labs,
  caseStudies,
  caseStudyUrl,
  type Lab,
  type LabModule,
} from '../content';

const priorityTone = (priority: string): 'blue' | 'green' | 'purple' | 'neutral' => {
  if (priority === 'Essential') return 'blue';
  if (priority === 'Important') return 'green';
  if (priority === 'Advanced') return 'purple';
  return 'neutral';
};

function LabEntry({ lab, module }: { lab: Lab; module: LabModule }) {
  const experiment = lab.experiment;
  return (
    <details className="lab-entry" id={labAnchor(lab.path)}>
      <summary className="lab-summary">
        <div className="lab-summary-main">
          <div className="lab-summary-top">
            <span className="lab-module-label">
              {module.number} · {module.title}
            </span>
            <span className="lab-priority">
              <Badge tone={priorityTone(lab.priority)}>{lab.priority}</Badge>
              <span className="lab-effort">{lab.effort}</span>
            </span>
          </div>
          <h3>{lab.title}</h3>
          <p>{lab.objective}</p>
          <div className="lab-concepts">
            {lab.concepts.slice(0, 4).map((concept) => (
              <span key={concept}>{concept}</span>
            ))}
          </div>
        </div>
        <span className="lab-toggle" aria-hidden="true">
          <ChevronDown size={18} />
        </span>
      </summary>

      <div className="lab-body">
        <div className="lab-problem">
          <h4>Why it matters</h4>
          <p>{lab.problem}</p>
        </div>

        <div className="lab-detail-grid">
          <div>
            <h4>Prerequisites</h4>
            <p>{lab.prereqs || 'None'}</p>
          </div>
          <div>
            <h4>Notebook path</h4>
            <p>
              <code>{lab.path}</code>
            </p>
          </div>
        </div>

        <div className="lab-experiment">
          <div className="lab-experiment-head">
            <FlaskConical size={16} />
            <div>
              <p className="lab-experiment-kicker">Controlled experiment</p>
              <h4>{experiment.title}</h4>
            </div>
          </div>
          <ol>
            {experiment.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <dl className="lab-observations">
            <div>
              <dt>Observe</dt>
              <dd>{experiment.observe}</dd>
            </div>
            <div>
              <dt>Healthy result</dt>
              <dd>{experiment.healthy}</dd>
            </div>
            <div>
              <dt>Common problem</dt>
              <dd>{experiment.problem}</dd>
            </div>
            <div>
              <dt>Takeaway</dt>
              <dd>{experiment.takeaway}</dd>
            </div>
          </dl>
        </div>

        <div className="lab-footer">
          <div className="lab-footer-concepts">
            {lab.concepts.map((concept) => (
              <span key={concept}>{concept}</span>
            ))}
          </div>
          <a
            href={lab.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="doc-button doc-button-small"
          >
            <Github size={14} />
            Open notebook
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </details>
  );
}

function LabCatalog() {
  const [query, setQuery] = React.useState('');
  const [moduleFilter, setModuleFilter] = React.useState('all');
  const [priorityFilter, setPriorityFilter] = React.useState('all');

  const priorities = React.useMemo(
    () => Array.from(new Set(labs.map((lab) => lab.priority))),
    [],
  );

  const terms = React.useMemo(
    () => query.toLowerCase().split(/\s+/).filter(Boolean),
    [query],
  );

  const filtered = React.useMemo(() => {
    const moduleTitle = new Map(labModules.map((module) => [module.id, module.title]));
    return labs.filter((lab) => {
      if (moduleFilter !== 'all' && lab.module !== moduleFilter) return false;
      if (priorityFilter !== 'all' && lab.priority !== priorityFilter) return false;
      if (terms.length === 0) return true;
      const haystack = [
        lab.title,
        lab.objective,
        lab.problem,
        lab.prereqs,
        lab.experiment.title,
        moduleTitle.get(lab.module) ?? '',
        ...lab.concepts,
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [moduleFilter, priorityFilter, terms]);

  const grouped = React.useMemo(
    () =>
      labModules
        .map((module) => ({
          module,
          items: filtered.filter((lab) => lab.module === module.id),
        }))
        .filter((group) => group.items.length > 0),
    [filtered],
  );

  const activeFilters = moduleFilter !== 'all' || priorityFilter !== 'all' || query.trim() !== '';

  const clear = () => {
    setQuery('');
    setModuleFilter('all');
    setPriorityFilter('all');
  };

  return (
    <div className="lab-catalog">
      <div className="lab-filters" role="search" aria-label="Filter practical labs">
        <label className="lab-search-field">
          <Search size={16} aria-hidden="true" />
          <span className="docs-visually-hidden">Search labs</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search lab titles, concepts, and experiments…"
          />
        </label>
        <label className="lab-select-field">
          <span className="docs-visually-hidden">Filter by module</span>
          <Filter size={14} aria-hidden="true" />
          <select value={moduleFilter} onChange={(event) => setModuleFilter(event.target.value)}>
            <option value="all">All modules</option>
            {labModules.map((module) => (
              <option key={module.id} value={module.id}>
                {module.number} · {module.title}
              </option>
            ))}
          </select>
        </label>
        <label className="lab-select-field">
          <span className="docs-visually-hidden">Filter by priority</span>
          <SlidersHorizontal size={14} aria-hidden="true" />
          <select
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option value="all">All priorities</option>
            {priorities.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </label>
        {activeFilters && (
          <button type="button" className="lab-clear" onClick={clear}>
            <X size={14} />
            Clear
          </button>
        )}
      </div>

      <div className="lab-result-bar" aria-live="polite">
        <span>
          <strong>{filtered.length}</strong> of {labs.length} core labs
        </span>
        {activeFilters && <span>Filters applied</span>}
      </div>

      {grouped.length === 0 && (
        <div className="lab-empty">
          <Search size={22} />
          <p>No labs match “{query}”. Try “shuffle”, “streaming”, “join”, or “memory”.</p>
          <button type="button" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}

      {grouped.map(({ module, items }) => (
        <section key={module.id} className="lab-module-group" aria-labelledby={`catalog-${module.id}`}>
          <div className="lab-module-head">
            <div>
              <p className="doc-section-kicker">
                Module {module.number} · {module.count} core {module.count === 1 ? 'lab' : 'labs'}
              </p>
              <h3 id={`catalog-${module.id}`}>{module.title}</h3>
              <p>{module.description}</p>
            </div>
            <span className="lab-module-count">{items.length}</span>
          </div>
          <div className="lab-list">
            {items.map((lab) => (
              <LabEntry key={lab.path} lab={lab} module={module} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function LabsPage() {
  const location = useLocation();

  React.useEffect(() => {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target instanceof HTMLDetailsElement) {
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    }
  }, [location.key, location.hash]);

  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Understand"
        title="Practical Labs"
        description="An index of all 77 core notebooks and their controlled experiments, grouped by module and linked to GitHub."
        meta={
          <>
            <Badge tone="blue">77 core labs</Badge>
            <Badge tone="purple">14 modules</Badge>
            <Badge tone="green">4 case studies</Badge>
            <Badge>734 code cells</Badge>
          </>
        }
      />

      <DocSection id="how-labs-work" title="How the labs work">
        <p>
          Each core notebook is a self-contained lesson, not a loose collection of cells. The
          notebooks follow a consistent structure so you can move between topics without
          relearning the format.
        </p>
        <div className="doc-panel-grid">
          <div className="doc-panel">
            <div className="doc-panel-title">
              <BookOpen size={16} />
              Explanation first
            </div>
            <p>
              Markdown cells establish the problem, the mental model, and the production context
              before the implementation cells.
            </p>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <FlaskConical size={16} />
              Controlled experiment
            </div>
            <p>
              A short, repeatable experiment asks you to change one variable, observe the Spark
              behavior, and distinguish a healthy result from a failure mode.
            </p>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <Github size={16} />
              Source of truth
            </div>
            <p>
              This catalog summarizes each lab. The canonical content, code, and outputs live in
              the notebook on GitHub.
            </p>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <ArrowUpRight size={16} />
              Designed for practice
            </div>
            <p>
              The notebooks include exercises and interview questions alongside the walkthrough.
              Run them against the cluster rather than reading them as static code.
            </p>
          </div>
        </div>
        <Callout variant="tip" title="Expected notebook shape">
          <p>
            Expect objectives, context, implementation, production notes, a controlled experiment,
            exercises, and interview questions. The exact sections vary by topic, but the
            teaching intent is consistent.
          </p>
        </Callout>
        <SubHeading>What each entry tells you</SubHeading>
        <DocTable
          compact
          columns={['Field', 'Meaning']}
          rows={[
            ['Priority', 'Suggested depth: Essential, Important, or Advanced'],
            ['Effort', 'The notebook’s own estimated study time'],
            ['Prerequisites', 'Topics to understand before starting'],
            ['Objective', 'The working knowledge the lab is designed to build'],
            ['Experiment', 'A controlled change, what to observe, and the takeaway'],
            ['Concepts', 'The main mechanisms practiced in the notebook'],
          ]}
        />
      </DocSection>

      <DocSection id="module-index" title="Module index">
        <p>
          Fourteen modules cover the path from environment verification to end-to-end projects.
          The counts below are the actual number of core notebooks in each module.
        </p>
        <div className="lab-module-grid">
          {labModules.map((module) => (
            <Link
              key={module.id}
              href={`/spark/labs#module-${module.id}`}
              className="lab-module-card"
              id={`module-${module.id}`}
            >
              <span className="lab-module-number">{module.number}</span>
              <div>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <span className="lab-module-meta">
                  {module.count} {module.count === 1 ? 'lab' : 'labs'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </DocSection>

      <DocSection id="catalog" title="Lab catalog">
        <p>
          Filter by module, priority, or text. Expand a lab to see its problem statement,
          prerequisites, controlled experiment, and concepts. Every link opens the notebook on
          the repository’s <code>main</code> branch.
        </p>
        <LabCatalog />
      </DocSection>

      <DocSection id="case-study-labs" title="Case-study labs">
        <p>
          Four additional notebooks apply the core patterns to end-to-end business problems. They
          are not included in the 77-core count because they combine multiple modules in one
          workflow.
        </p>
        <div className="lab-case-grid">
          {caseStudies.map((study) => (
            <article key={study.id} className="lab-case-card">
              <div className="lab-case-card-head">
                <Badge tone="purple">{study.industry}</Badge>
                <span>{study.grain}</span>
              </div>
              <h3>{study.title}</h3>
              <p>{study.question}</p>
              <p className="lab-case-lesson">{study.lesson}</p>
              <div className="lab-case-links">
                <Link href={`/spark/case-studies#${study.id}`}>
                  Read the case study
                </Link>
                <a href={caseStudyUrl(study)} target="_blank" rel="noopener noreferrer">
                  <FlaskRound size={14} />
                  Notebook
                  <ExternalLink size={12} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="doc-link-row">
          <Link href="/spark/case-studies">Full case-study documentation</Link>
          <Link href="/spark/use-cases">Real-world use cases</Link>
        </div>
        <CodeBlock
          compact
          filename="notebook location"
          code={`notebooks/14_business_case_studies/
├── 01_ecommerce_analytics.ipynb
├── 02_telecom_network_analytics.ipynb
├── 03_financial_fraud_patterns.ipynb
└── 04_logistics_delivery_analytics.ipynb`}
        />
      </DocSection>
    </div>
  );
}
