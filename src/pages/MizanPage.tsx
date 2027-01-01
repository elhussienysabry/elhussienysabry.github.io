import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  CircleDashed,
  Github,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { Link } from '@/lib/router';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import {
  mizanBoundaries,
  mizanCapabilities,
  mizanChallenges,
  mizanDemoCommit,
  mizanDemoGuideUrl,
  mizanDispositions,
  mizanDocsUrl,
  mizanLimitations,
  mizanRepoUrl,
  mizanShots,
  mizanSourceLinks,
  mizanStack,
  mizanStages,
} from '@/data/mizan';
import { ArchitectureMap } from '@/mizan/ArchitectureMap';
import { DemoPlayer } from '@/mizan/DemoPlayer';
import '@/styles/mizan.css';

const PipelineSimulator = React.lazy(() => import('@/mizan/PipelineSimulator'));

const SITE_URL = 'https://elhussieny.site';
const MIZAN_PATH = '/projects/mizan';
const MIZAN_URL = `${SITE_URL}${MIZAN_PATH}`;
const MIZAN_TITLE = 'MIZAN — Financial Reconciliation & Investigation Engine | Elhussieny Sabry';
const MIZAN_DESCRIPTION =
  'MIZAN is a local financial reconciliation engine for Northstar Commerce. It ingests synthetic EGP exports, matches Orders to Payments and Payments to Gateway Settlements with exact keys and amounts, and keeps every outcome tied to source evidence.';
const MIZAN_IMAGE = `${SITE_URL}/projects/mizan-og.png`;
const MIZAN_IMAGE_ALT =
  'MIZAN financial reconciliation engine case study covering ingestion, matching, and evidence';

const BASE_TITLE = 'Elhussieny Sabry';
const BASE_DESCRIPTION =
  'Elhussieny Sabry — Junior Data Engineer building tested data pipelines and analytics workflows with Python, SQL, PostgreSQL, dbt, Apache Spark, and Docker.';
const BASE_KEYWORDS =
  'Elhussieny Sabry, Elhussieny, Junior Data Engineer, Data Engineering, Python, SQL, Data Pipelines, Apache Spark, dbt, Data Systems, elhussienysabry';
const BASE_OG_DESCRIPTION =
  'Personal portfolio of Elhussieny Sabry — Junior Data Engineer building tested data pipelines, analytics workflows, and data quality systems.';
const BASE_IMAGE = `${SITE_URL}/og-image.png`;
const BASE_IMAGE_ALT = 'Elhussieny Sabry — Junior Data Engineer Portfolio';

const mizanStructuredData = [
  {
    '@type': 'SoftwareSourceCode',
    '@id': `${MIZAN_URL}#project`,
    name: 'MIZAN',
    alternateName: 'Financial Reconciliation & Investigation Engine',
    description: MIZAN_DESCRIPTION,
    url: MIZAN_URL,
    codeRepository: mizanRepoUrl,
    programmingLanguage: ['Python', 'TypeScript'],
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
      'FastAPI',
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
      'MIZAN, financial reconciliation, investigation engine, Conservative Matching, data engineering, Python, PostgreSQL, FastAPI',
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
        kicker="MIZAN · engineering case study"
        title={
          <>
            Prove the match, <em>or say why not.</em>
          </>
        }
        lede="MIZAN is a local financial reconciliation and investigation engine. It reads synthetic Northstar Commerce exports, matches records with declared exact rules, and leaves every unresolved outcome attached to its source evidence."
        meta={
          <>
            <b>Local developer tool</b>
            <br />
            2 implemented boundaries
            <br />
            Bank matching deferred
          </>
        }
        back={{ label: 'Back to project archive', href: '/projects' }}
      />

      <div className="mzn-actions">
        <a href={mizanRepoUrl} target="_blank" rel="noopener noreferrer" className="note-btn note-btn--yellow">
          <Github size={15} aria-hidden="true" />
          View source
        </a>
        <a href="#mzn-sim-heading" className="note-btn note-btn--paper">
          Run the pipeline simulation
        </a>
        <a href="#mzn-demo-heading" className="note-btn note-btn--mint">
          Watch the demo
        </a>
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
              Northstar Commerce is a fictional Egyptian e-commerce company. The same sale appears as
              an order, a gateway capture, a settlement line, and later a bank credit. Those records
              use different identifiers, timestamps, and batching rules. A forced one-to-one match can
              hide a real discrepancy.
            </p>
            <p>
              Finance Operations need to know which relationships the available evidence can confirm,
              which remain ambiguous, and which records failed validation before matching. MIZAN
              reads the files, keeps them unchanged, and stores engine-evaluated results. It never
              issues refunds, posts journal entries, or adjusts balances.
            </p>
            <blockquote className="mzn-quote">
              “An unmatched record is not proof of loss. An ambiguous candidate is not a match.”
              <cite>Core guardrail</cite>
            </blockquote>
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
                <dd>EGP only · synthetic CSV exports · local workflows</dd>
              </div>
              <div>
                <dt>Users</dt>
                <dd>Finance Operations, through CLI, local API, and Web UI</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Implemented local workflows at commit {mizanDemoCommit}</dd>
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

      <section className="mzn-section" aria-labelledby="mzn-problem-heading">
        <SectionHead
          id="mzn-problem-heading"
          kicker="Business problem"
          title={
            <>
              Four systems, <em>no shared proof.</em>
            </>
          }
          lede="Reconciliation is hard because the commercial event, the capture, the settlement, and the bank credit are produced independently. Identifiers collide, amounts diverge, and a missing reference is not the same thing as a missing payment."
        />
        <div className="mzn-problem-grid">
          <article>
            <h3>Orders and payments disagree</h3>
            <p>
              An order can have no capture, two captures with the same merchant reference, or a
              capture whose amount does not match. Treating amount proximity as proof creates false
              confirmations.
            </p>
          </article>
          <article>
            <h3>Settlements batch the money</h3>
            <p>
              Gateway settlement lines should explain which captures were paid out. An extra line
              with no payment counterpart is an investigation item, not a silent remainder.
            </p>
          </article>
          <article>
            <h3>Bank matching is a later seam</h3>
            <p>
              The 1,220.00 EGP credit can be stored and traced. Matching that credit to the
              settlement batch is still deferred, so the page does not claim it.
            </p>
          </article>
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-flow-heading">
        <SectionHead
          id="mzn-flow-heading"
          kicker="Solution"
          title={
            <>
              Read the sources. <em>Keep the evidence.</em>
            </>
          }
          lede="MIZAN sits beside the financial workflow as a read-only layer. It validates source rows, canonicalizes eligible records, evaluates declared comparison units, and stores outcomes with evidence."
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

        <ul className="mzn-boundaries" aria-label="Reconciliation boundaries">
          {mizanBoundaries.map((boundary) => (
            <li
              key={boundary.id}
              className={`mzn-boundary${boundary.status === 'deferred' ? ' is-deferred' : ''}`}
            >
              <span className="mzn-boundary-code">{boundary.code}</span>
              <h3>
                <span aria-hidden="true">↔</span> {boundary.pair}
              </h3>
              <p>{boundary.question}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-sim-heading">
        <SectionHead
          id="mzn-sim-heading"
          kicker="Interactive pipeline"
          title={
            <>
              Watch one synthetic week <em>move through the engine.</em>
            </>
          }
          lede="The simulator follows the implemented processing flow: source data, ingestion, canonicalization, matching run, comparison units, matching engine, finalization, evidence, financial analysis, and results."
        />
        <React.Suspense
          fallback={
            <p className="mzn-aside" aria-live="polite">
              Loading the pipeline simulation…
            </p>
          }
        >
          <PipelineSimulator />
        </React.Suspense>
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
          lede="Every eligible comparison unit receives exactly one disposition. Ambiguity and missing evidence stay visible."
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
      </section>

      <section className="mzn-section" aria-labelledby="mzn-architecture-heading">
        <SectionHead
          id="mzn-architecture-heading"
          kicker="Architecture"
          title={
            <>
              One process, <em>clear layers.</em>
            </>
          }
          lede="MIZAN is a modular monolith. Select a component to read its responsibility, inputs, outputs, and dependencies. Domain and application code do not depend on FastAPI, Typer, PostgreSQL, or Polars."
        />
        <ArchitectureMap />
      </section>

      <section className="mzn-section" aria-labelledby="mzn-stack-heading">
        <SectionHead
          id="mzn-stack-heading"
          kicker="Technology stack"
          title={
            <>
              The tools that <em>actually run.</em>
            </>
          }
        />
        <ul className="mzn-stack mzn-stack--page">
          {mizanStack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-challenges-heading">
        <SectionHead
          id="mzn-challenges-heading"
          kicker="Engineering decisions"
          title={
            <>
              Where the implementation <em>had to stay strict.</em>
            </>
          }
        />
        <div className="mzn-principles">
          {mizanChallenges.map((item, index) => (
            <article className="mzn-principle" key={item.title}>
              <span className="mzn-principle-num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-caps-heading">
        <SectionHead
          id="mzn-caps-heading"
          kicker="Implemented capabilities"
          title={
            <>
              What the repository <em>can do today.</em>
            </>
          }
        />
        <ul className="mzn-list mzn-list--chalk">
          {mizanCapabilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-limits-heading">
        <SectionHead
          id="mzn-limits-heading"
          kicker="Limitations"
          title={
            <>
              What is still <em>out of scope.</em>
            </>
          }
        />
        <ul className="mzn-list mzn-list--chalk">
          {mizanLimitations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-demo-heading">
        <SectionHead
          id="mzn-demo-heading"
          kicker="Demo"
          title={
            <>
              The recorded <em>product walkthrough.</em>
            </>
          }
          lede="This is the selected 60-second kinetic film of the synthetic Northstar week, including the live CLI and Web UI. It is not a live backend session."
        />
        <DemoPlayer />
      </section>

      <section className="mzn-section" aria-labelledby="mzn-shots-heading">
        <SectionHead
          id="mzn-shots-heading"
          kicker="Local Web UI"
          title={
            <>
              Screens captured from <em>the real demo database.</em>
            </>
          }
        />
        <div className="mzn-shots">
          {mizanShots.map((shot) => (
            <figure key={shot.src}>
              <img src={shot.src} alt={shot.alt} width={1440} height={1046} loading="lazy" decoding="async" />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mzn-section" aria-labelledby="mzn-source-heading">
        <SectionHead
          id="mzn-source-heading"
          kicker="Source code"
          title={
            <>
              Read the implementation, <em>not a summary of it.</em>
            </>
          }
        />
        <ul className="mzn-source-links">
          {mizanSourceLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a href={mizanDocsUrl} target="_blank" rel="noopener noreferrer">
              Documentation index
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={mizanDemoGuideUrl} target="_blank" rel="noopener noreferrer">
              Demonstration guide
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </li>
        </ul>
      </section>

      <section className="mzn-cta" aria-labelledby="mzn-cta-heading">
        <div>
          <p className="mzn-kicker">Inspect the work</p>
          <h2 id="mzn-cta-heading">
            Run the local demo, <em>then challenge the rules.</em>
          </h2>
          <p>
            The repository documents the Northstar scenario, the matching engine, and the remaining
            owner decisions. This page reflects main at commit <code>{mizanDemoCommit}</code>.
          </p>
        </div>
        <div className="mzn-cta-links">
          <a href={mizanRepoUrl} target="_blank" rel="noopener noreferrer" className="note-btn note-btn--yellow">
            <Github size={15} aria-hidden="true" />
            Repository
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
