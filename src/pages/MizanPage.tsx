import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  CircleAlert,
  CircleDashed,
  FileText,
  Github,
  Layers3,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '@/lib/router';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import {
  mizanBoundaries,
  mizanBuilt,
  mizanDispositions,
  mizanDocs,
  mizanDocsUrl,
  mizanDocumented,
  mizanGates,
  mizanMetrics,
  mizanPrinciples,
  mizanReadmeUrl,
  mizanRepoUrl,
  mizanStages,
  mizanStack,
} from '@/data/mizan';
import '@/styles/mizan.css';

const SITE_URL = 'https://elhussieny.site';
const MIZAN_PATH = '/projects/mizan';
const MIZAN_URL = `${SITE_URL}${MIZAN_PATH}`;
const MIZAN_TITLE = 'MIZAN — Financial Reconciliation & Investigation Engine | Elhussieny Sabry';
const MIZAN_DESCRIPTION =
  'MIZAN is a documentation-first financial reconciliation and investigation engine designed around Northstar Commerce: four stages, three boundaries, Conservative Matching, traceable evidence, and read-only source integrity.';
const MIZAN_IMAGE = `${SITE_URL}/projects/mizan-og.png`;
const MIZAN_IMAGE_ALT = 'MIZAN — financial reconciliation and investigation engine project overview';

const BASE_TITLE = 'Elhussieny Sabry';
const BASE_DESCRIPTION =
  'Elhussieny Sabry — Data Engineer focused on data systems, engineering reliable data pipelines, database internals, and distributed compute with Python, SQL, Apache Spark, and Airflow.';
const BASE_KEYWORDS =
  'Elhussieny Sabry, Elhussieny, Data Engineer, Data Engineering, Python, SQL, Data Pipelines, Apache Airflow, Apache Spark, Data Systems, elhussienysabry';
const BASE_OG_DESCRIPTION =
  'Personal professional portfolio of Elhussieny Sabry — Data Engineer focused on data systems, reliable pipelines, and distributed compute.';
const BASE_IMAGE = `${SITE_URL}/og-image.png`;
const BASE_IMAGE_ALT = 'Elhussieny Sabry — Data Engineer Portfolio';

const mizanStructuredData = [
  {
    '@type': 'SoftwareSourceCode',
    '@id': `${MIZAN_URL}#project`,
    name: 'MIZAN',
    alternateName: 'Financial Reconciliation & Investigation Engine',
    description: MIZAN_DESCRIPTION,
    url: MIZAN_URL,
    codeRepository: mizanRepoUrl,
    programmingLanguage: ['Python'],
    author: {
      '@type': 'Person',
      name: 'Elhussieny Sabry',
      url: `${SITE_URL}/`,
    },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    keywords: [
      'Financial Reconciliation',
      'Conservative Matching',
      'Data Engineering',
      'Python',
      'PostgreSQL',
      'Polars',
    ],
  },
  {
    '@type': 'BreadcrumbList',
    '@id': `${MIZAN_URL}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
      { '@type': 'ListItem', position: 3, name: 'MIZAN', item: MIZAN_URL },
    ],
  },
];

function useMizanSeo() {
  React.useEffect(() => {
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    const setMeta = (selector: string, content: string, attribute: 'name' | 'property' = 'name') => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        const key = selector.match(/"([^"]+)"/)?.[1] ?? '';
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    document.title = MIZAN_TITLE;
    if (canonical) canonical.href = MIZAN_URL;

    setMeta('meta[name="description"]', MIZAN_DESCRIPTION);
    setMeta('meta[name="author"]', 'Elhussieny Sabry');
    setMeta(
      'meta[name="keywords"]',
      'MIZAN, financial reconciliation, investigation engine, Conservative Matching, data engineering, Python, PostgreSQL, Polars',
    );
    setMeta('meta[property="og:type"]', 'website', 'property');
    setMeta('meta[property="og:title"]', MIZAN_TITLE, 'property');
    setMeta('meta[property="og:description"]', MIZAN_DESCRIPTION, 'property');
    setMeta('meta[property="og:url"]', MIZAN_URL, 'property');
    setMeta('meta[property="og:image"]', MIZAN_IMAGE, 'property');
    setMeta('meta[property="og:image:alt"]', MIZAN_IMAGE_ALT, 'property');
    setMeta('meta[property="og:image:width"]', '1200', 'property');
    setMeta('meta[property="og:image:height"]', '630', 'property');
    setMeta('meta[name="twitter:title"]', MIZAN_TITLE);
    setMeta('meta[name="twitter:description"]', MIZAN_DESCRIPTION);
    setMeta('meta[name="twitter:image"]', MIZAN_IMAGE);
    setMeta('meta[name="twitter:image:alt"]', MIZAN_IMAGE_ALT);

    const scriptId = 'mizan-structured-data';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      document.head.appendChild(script);
    }
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': mizanStructuredData,
    });

    // Returning to a portfolio route restores the base template metadata and
    // drops the page-specific schema, even after a direct load of this route.
    return () => {
      document.title = BASE_TITLE;
      if (canonical) canonical.href = `${SITE_URL}/`;

      setMeta('meta[name="description"]', BASE_DESCRIPTION);
      setMeta('meta[name="author"]', 'Elhussieny Sabry');
      setMeta('meta[name="keywords"]', BASE_KEYWORDS);
      setMeta('meta[property="og:type"]', 'website', 'property');
      setMeta('meta[property="og:title"]', BASE_TITLE, 'property');
      setMeta('meta[property="og:description"]', BASE_OG_DESCRIPTION, 'property');
      setMeta('meta[property="og:url"]', `${SITE_URL}/`, 'property');
      setMeta('meta[property="og:image"]', BASE_IMAGE, 'property');
      setMeta('meta[property="og:image:alt"]', BASE_IMAGE_ALT, 'property');
      setMeta('meta[property="og:image:width"]', '1200', 'property');
      setMeta('meta[property="og:image:height"]', '630', 'property');
      setMeta('meta[name="twitter:title"]', BASE_TITLE);
      setMeta('meta[name="twitter:description"]', BASE_OG_DESCRIPTION);
      setMeta('meta[name="twitter:image"]', BASE_IMAGE);
      setMeta('meta[name="twitter:image:alt"]', BASE_IMAGE_ALT);
      script.remove();
    };
  }, []);
}

const dispositionIcons = {
  confirmed: CheckCircle2,
  ambiguous: CircleDashed,
  unmatched: CircleAlert,
};

function SectionHead({
  id,
  kicker,
  title,
  lede,
}: {
  id: string;
  kicker: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
}) {
  return (
    <header className="mzn-sec-head">
      <p className="mzn-kicker">{kicker}</p>
      <h2 id={id} className="mzn-sec-title">
        {title}
      </h2>
      {lede && <p className="mzn-sec-lede">{lede}</p>}
    </header>
  );
}

export function MizanPage() {
  useMizanSeo();

  return (
    <PageShell className="mzn-shell">
      <PageHeader
        kicker="MIZAN · project overview"
        title={
          <>
            Prove the match, <em>or say why not.</em>
          </>
        }
        lede="MIZAN is a documentation-first financial reconciliation and investigation engine designed around Northstar Commerce, a fictional Egyptian e-commerce company. It traces Orders → Payments → Gateway Settlements → Bank Transactions, keeps evidence attached to every outcome, and refuses to guess when records are ambiguous."
        meta={
          <>
            <b>59 docs · 10 folders</b>
            <br />
            4 stages · 3 boundaries
            <br />
            Docs complete in coverage · foundation only
          </>
        }
        back={{ label: 'Back to project archive', href: '/projects' }}
      />

      <div className="mzn-actions">
        <a
          href={mizanRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="note-btn note-btn--yellow"
        >
          <Github size={15} aria-hidden="true" />
          View source
        </a>
        <a
          href={mizanDocsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="note-btn note-btn--paper"
        >
          <BookOpen size={15} aria-hidden="true" />
          Documentation index
        </a>
        <Link href="/projects#mizan" className="note-btn note-btn--mint">
          <Layers3 size={15} aria-hidden="true" />
          Project card
        </Link>
      </div>

      <section className="mzn-section" aria-labelledby="mzn-about-heading">
        <div className="mzn-intro-grid">
          <div className="mzn-prose">
            <p className="mzn-eyebrow">
              <Scale size={14} aria-hidden="true" />
              Financial reconciliation &amp; investigation engine
            </p>
            <h2 id="mzn-about-heading" className="mzn-sec-title">
              One payment, <em>four paper trails.</em>
            </h2>
            <p>
              The same sale appears in an order system, a payment gateway, a settlement report, and
              a bank statement — with different identifiers, timestamps, granularities, and batching
              rules. Finance Operations has to piece those records together by hand, and a forced
              one-to-one match can hide a real discrepancy.
            </p>
            <p>
              MIZAN is designed to compare those records conservatively across three adjacent
              boundaries. Every eligible comparison unit gets exactly one boundary disposition, and
              every outcome stays traceable to the source evidence and run that produced it. The
              engine reads financial records; it never edits source data, issues refunds, posts
              journal entries, or adjusts balances.
            </p>
            <blockquote className="mzn-quote">
              “An unmatched record is not proof of loss. An ambiguous candidate is not a match.”
              <cite>Core guardrail · BR-013, BR-014</cite>
            </blockquote>
            <p>
              The scenario is explicitly fictional and uses synthetic EGP data. That boundary is
              part of the design: no real company, incident, loss, or performance claim is made
              anywhere in the project.
            </p>
          </div>

          <aside className="mzn-facts" aria-label="MIZAN at a glance">
            <dl>
              <div>
                <dt>Project</dt>
                <dd>Financial Reconciliation &amp; Investigation Engine</dd>
              </div>
              <div>
                <dt>Case study</dt>
                <dd>Northstar Commerce — fictional Egyptian B2C e-commerce</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>EGP only · online card payments · synthetic CSV exports</dd>
              </div>
              <div>
                <dt>Users</dt>
                <dd>Finance Operations (primary) · Data Team (secondary)</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Documentation-first foundation; engine not implemented yet</dd>
              </div>
              <div>
                <dt>Repository</dt>
                <dd>
                  <a href={mizanRepoUrl} target="_blank" rel="noopener noreferrer">
                    github.com/elhussienysabry/Mizan
                    <ArrowUpRight size={11} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mzn-facts-note">
              <i lang="ar" dir="rtl">
                ميزان
              </i>{' '}
              means “balance” in Arabic. Here, balance has to show its evidence.
            </p>
          </aside>
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-flow-heading">
        <SectionHead
          id="mzn-flow-heading"
          kicker="The workflow"
          title={
            <>
              Four stages, <em>three seams.</em>
            </>
          }
          lede="MIZAN sits beside the financial workflow as a read-only reconciliation layer. Each boundary compares adjacent stages and evaluates a declared comparison unit — not always a single record."
        />

        <ol className="mzn-flow" aria-label="Four-stage financial workflow">
          {mizanStages.map((stage, index) => (
            <React.Fragment key={stage.id}>
              <li className="mzn-stage">
                <span className="mzn-stage-top">
                  <span className="mzn-stage-num">{stage.number}</span>
                  <span className="mzn-stage-source">{stage.source}</span>
                </span>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
              </li>
              {index < mizanStages.length - 1 && (
                <li className="mzn-flow-arrow" aria-hidden="true">
                  →
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>

        <ul className="mzn-boundaries" aria-label="Three adjacent reconciliation boundaries">
          {mizanBoundaries.map((boundary) => (
            <li key={boundary.id} className="mzn-boundary">
              <span className="mzn-boundary-code">{boundary.code}</span>
              <h3>
                <span aria-hidden="true">↔</span> {boundary.pair}
              </h3>
              <p>{boundary.question}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-outcomes-heading">
        <SectionHead
          id="mzn-outcomes-heading"
          kicker="Boundary outcomes"
          title={
            <>
              Three verdicts, <em>no forced answer.</em>
            </>
          }
          lede="Conservative Matching gives every eligible comparison unit exactly one boundary disposition. Ambiguity and missing evidence are first-class outcomes, not failures to be smoothed over."
        />

        <div className="mzn-dispositions">
          {mizanDispositions.map((disposition) => {
            const Icon = dispositionIcons[disposition.tone];
            return (
              <article
                key={disposition.tone}
                className={`mzn-disposition mzn-disposition--${disposition.tone}`}
              >
                <span className="mzn-disposition-code">{disposition.code}</span>
                <span className="mzn-disposition-icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{disposition.title}</h3>
                <p>{disposition.body}</p>
                <p className="mzn-disposition-guard">
                  <ShieldCheck size={13} aria-hidden="true" />
                  {disposition.guardrail}
                </p>
              </article>
            );
          })}
        </div>

        <p className="mzn-aside">
          Stage-level processing outcomes — processed successfully, rejected with a reason, or not
          applicable — stay separate from boundary dispositions. A technical data-quality issue
          never becomes a financial discrepancy just because it is visible in the same run.
        </p>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-principles-heading">
        <SectionHead
          id="mzn-principles-heading"
          kicker="Design rules"
          title={
            <>
              Rules the design <em>will not bend.</em>
            </>
          }
          lede="These are safety properties, not feature promises. They constrain what a future implementation is allowed to do with money, evidence, and uncertainty."
        />

        <div className="mzn-principles">
          {mizanPrinciples.map((principle) => (
            <article className="mzn-principle" key={principle.number}>
              <span className="mzn-principle-num">{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-status-heading">
        <SectionHead
          id="mzn-status-heading"
          kicker="Current state"
          title={
            <>
              Design covered. <em>Built only at the base.</em>
            </>
          }
          lede="MIZAN is a documented design, not a running reconciliation product. Documentation covers all ten areas; the repository currently holds the layered package skeleton and an initial database foundation, while matching policy and interface decisions remain open."
        />

        <div className="mzn-metrics">
          {mizanMetrics.map((metric) => (
            <div className="mzn-metric" key={metric.label}>
              <b>{metric.value}</b>
              <span>{metric.label}</span>
              <small>{metric.detail}</small>
            </div>
          ))}
        </div>

        <div className="mzn-status-grid">
          <article className="mzn-panel mzn-panel--paper">
            <h3>
              <BadgeCheck size={19} aria-hidden="true" />
              Documented and approved at folder level
            </h3>
            <ul className="mzn-list">
              {mizanDocumented.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="mzn-panel mzn-panel--kraft">
            <h3>
              <FileText size={19} aria-hidden="true" />
              In the repository today
            </h3>
            <ul className="mzn-list">
              {mizanBuilt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mzn-gates">
          <h3 className="mzn-subhead">Selected gates still open</h3>
          <ol className="mzn-gate-list">
            {mizanGates.map((gate) => (
              <li key={gate.code}>
                <span className="mzn-gate-code">{gate.code}</span>
                <span className="mzn-gate-copy">
                  <b>{gate.title}</b>
                  <span>{gate.note}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-architecture-heading">
        <SectionHead
          id="mzn-architecture-heading"
          kicker="Architecture"
          title={
            <>
              Layered on purpose, <em>not distributed.</em>
            </>
          }
          lede="MIZAN is a modular monolith for a local developer tool. One process owns clear internal boundaries; interfaces coordinate use cases; domain rules stay pure; infrastructure implements the ports the application defines."
        />

        <div className="mzn-arch-grid">
          <div className="mzn-arch-diagram">
            <div className="mzn-layer-chain">
              <div className="mzn-layer">
                <span>Entry points</span>
                <b>interfaces</b>
                <small>FastAPI · Typer · no business logic</small>
              </div>
              <span className="mzn-layer-arrow" aria-hidden="true">
                →
              </span>
              <div className="mzn-layer">
                <span>Coordination</span>
                <b>application</b>
                <small>commands · queries · use cases · ports</small>
              </div>
              <span className="mzn-layer-arrow" aria-hidden="true">
                →
              </span>
              <div className="mzn-layer">
                <span>Core rules</span>
                <b>domain</b>
                <small>entities · value objects · domain services</small>
              </div>
            </div>

            <ul className="mzn-layer-support">
              <li>
                <b>infrastructure</b>
                <span>
                  database · ingestion · processing · persistence · logging — implements the ports
                  application defines
                </span>
              </li>
              <li>
                <b>shared</b>
                <span>configuration · constants · small utilities</span>
              </li>
            </ul>

            <p className="mzn-aside">
              Dependency rule: <code>interfaces → application → domain</code>. Domain and
              application code must not depend on FastAPI, Typer, PostgreSQL, or Polars.
            </p>
          </div>

          <aside className="mzn-panel mzn-panel--paper mzn-stack-panel">
            <h3>
              <Layers3 size={19} aria-hidden="true" />
              Intended stack
            </h3>
            <ul className="mzn-stack">
              {mizanStack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mzn-panel-note">
              ADR-006 (PostgreSQL) and ADR-007 (Python + Polars) remain <b>Proposed</b>. The current
              repository stops at the database foundation: SQLAlchemy 2.x, Psycopg 3, Alembic, and
              Docker Compose — with no MIZAN business tables.
            </p>
            <a
              href={mizanReadmeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mzn-inline-link"
            >
              Read the repository README
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-docs-heading">
        <SectionHead
          id="mzn-docs-heading"
          kicker="Documentation map"
          title={
            <>
              Ten folders, <em>one thread.</em>
            </>
          }
          lede="The design moves from business context to domain rules, product scope, architecture, technical design, reliability, testing, decisions, and delivery. Every downstream claim traces back to an upstream requirement or decision."
        />

        <ol className="mzn-docs">
          {mizanDocs.map((doc) => (
            <li className="mzn-doc" key={doc.folder}>
              <div className="mzn-doc-head">
                <span className="mzn-doc-num">{doc.number}</span>
                <span className="mzn-doc-count">{doc.count}</span>
              </div>
              <h3>{doc.folder}</h3>
              <p>{doc.body}</p>
            </li>
          ))}
        </ol>

        <p className="mzn-docs-foot">
          Plus four root documents — index, standards, governance, and status snapshot — for 59
          Markdown files in total.{' '}
          <a href={mizanDocsUrl} target="_blank" rel="noopener noreferrer" className="mzn-inline-link">
            Browse the documentation index
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </p>
      </section>

      <section className="mzn-cta" aria-labelledby="mzn-cta-heading">
        <div>
          <p className="mzn-kicker">Read the design</p>
          <h2 id="mzn-cta-heading">
            Inspect the docs, <em>then challenge the design.</em>
          </h2>
          <p>
            The repository is public from business registers to verification cases. The status on
            this page reflects the README and design set at commit <code>4e8473f</code> (22 December
            2026).
          </p>
        </div>
        <div className="mzn-cta-links">
          <a
            href={mizanRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="note-btn note-btn--yellow"
          >
            <Github size={15} aria-hidden="true" />
            Repository
          </a>
          <a
            href={mizanDocsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="note-btn note-btn--paper"
          >
            <BookOpen size={15} aria-hidden="true" />
            Documentation index
          </a>
          <Link href="/projects" className="note-btn note-btn--mint">
            <ArrowLeft size={15} aria-hidden="true" />
            All projects
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
