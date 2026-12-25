import React from 'react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { Link } from '@/lib/router';
import { roadmapMilestones, siteConfig } from '@/data/portfolio';
import { toolkitLayers } from '@/data/toolkit';

const specs = [
  { label: 'Based in', value: siteConfig.location },
  { label: 'Studying', value: 'Business Information Systems · Menoufia University' },
  { label: 'Core stack', value: 'Python, SQL, Spark, dbt, Docker' },
  { label: 'Deep interest', value: 'Database internals, storage engines, distributed systems' },
  { label: 'Featured lab', value: 'Spark-Docker · 81 notebooks' },
];

const principles = [
  {
    n: '01',
    title: 'Checks at the door',
    body: 'Schema validation and drift detection run before a row is written. Bad records get caught at ingestion, not inside a report.',
  },
  {
    n: '02',
    title: 'Loads that survive a retry',
    body: 'Idempotent writes and deduplication make backfills and retries safe. A failed run is an inconvenience, not a second copy of the data.',
  },
  {
    n: '03',
    title: 'Gates before the report',
    body: 'Null rates and constraint checks stop a pipeline before bad data reaches a dashboard. The gate is part of the pipeline, not an afterthought.',
  },
];

const statusLabel: Record<string, string> = {
  completed: 'Built',
  explored: 'Studied',
  current: 'Learning now',
  next: 'Next',
  planned: 'Planned',
};

export function AboutPage() {
  const totalTools = toolkitLayers.reduce(
    (sum, layer) => sum + layer.groups.reduce((count, group) => count + group.techs.length, 0),
    0,
  );

  return (
    <PageShell>
      <PageHeader
        kicker="Profile · 01"
        title={
          <>
            Correctness first, <em>speed second.</em>
          </>
        }
        lede="I build data pipelines that end in tables people can trust. That means checks at the door, loads that survive a retry, and gates that stop bad data before it reaches a report."
        meta={
          <>
            <b>{siteConfig.location}</b>
            <br />
            BIS · 2024—2028
            <br />
            Open to junior roles &amp; internships
          </>
        }
      />

      <div className="about-page-grid">
        <aside className="about-side">
          <figure className="about-portrait">
            <span className="portrait-tape" aria-hidden="true" />
            <img
              src="/avatar.jpg"
              alt="Portrait of Elhussieny Sabry"
              width="240"
              height="240"
              loading="lazy"
            />
            <figcaption>Elhussieny · junior data engineer</figcaption>
          </figure>

          <dl className="about-kv">
            {specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="about-links">
            <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              <Github size={14} aria-hidden="true" />
              GitHub
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={14} aria-hidden="true" />
              LinkedIn
            </a>
            <a href={`mailto:${siteConfig.email}`}>
              <Mail size={14} aria-hidden="true" />
              Email
            </a>
          </div>

          <div className="about-facts">
            <div>
              <b>06</b>
              <span>Projects &amp; studies</span>
            </div>
            <div>
              <b>81</b>
              <span>Lab notebooks</span>
            </div>
            <div>
              <b>{String(toolkitLayers.length).padStart(2, '0')}</b>
              <span>Toolkit layers</span>
            </div>
            <div>
              <b>{String(totalTools).padStart(2, '0')}</b>
              <span>Tools catalogued</span>
            </div>
          </div>
        </aside>

        <div>
          <div className="about-prose about-page-prose">
            <p>
              I build data pipelines that end in tables people can trust. That means checks at the
              door, loads that survive a retry, and gates that stop bad data before it reaches a
              report.
            </p>
            <p>
              I care about the step between a raw event and the number a manager reads. A pipeline
              is only useful when its output answers a real question, with the right grain and the
              right latency. So I learn the business side of the data, not just the tools that move
              it.
            </p>
            <p>
              I study Business Information Systems at Menoufia University, which keeps me close to
              the questions behind a dashboard: what is this number, who uses it, and what happens
              if it is wrong. That habit is why I test the data and not only the code.
            </p>
            <p>
              Most of my work is public. An ELT lakehouse with dbt and PostgreSQL, a Spark lab in
              Docker with 81 notebooks, and an analytics platform on SQLite. I write the checks and
              the documentation too, because a pipeline nobody can explain is a pipeline that will
              break quietly.
            </p>
            <p>
              The site is built as a small simulator of that work. The terminal on the home page can
              run a pipeline, the toolkit opens layer by layer, and each project card carries the
              build notes instead of a marketing line.
            </p>
          </div>

          <blockquote className="about-quote">
            &ldquo;A pipeline nobody can explain is a pipeline that will break quietly.&rdquo;
            <cite>Working principle</cite>
          </blockquote>

          <div className="principles">
            {principles.map((item) => (
              <div className="principle" key={item.n}>
                <span className="p-n">{item.n}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <section className="log" aria-labelledby="log-heading">
            <div className="log-head">
              <h2 id="log-heading">Learning log</h2>
              <p>What is shipped, what is in progress, and what comes next.</p>
            </div>
            <ol className="log-list">
              {roadmapMilestones.map((milestone) => (
                <li key={milestone.id} data-status={milestone.status}>
                  <span className="log-phase">{milestone.phase}</span>
                  <span className="log-copy">
                    <b>{milestone.title}</b>
                    <span>{milestone.description}</span>
                  </span>
                  <span className="log-status">{statusLabel[milestone.status] ?? milestone.status}</span>
                </li>
              ))}
            </ol>
          </section>

          <div className="page-actions">
            <Link href="/projects" className="note-btn note-btn--yellow">
              Open the project archive
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/resume" className="note-btn note-btn--paper">
              Read the resume
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link href="/guestbook" className="note-btn note-btn--mint">
              Sign the board
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
