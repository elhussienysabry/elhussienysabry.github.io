import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section, FadeInView } from '@/components/ui/Components';
import { siteConfig } from '@/data/portfolio';
import { useNearViewport } from '@/three/field/useField';

const Sculpture = React.lazy(() =>
  import('@/three/sculpture/Sculpture').then((module) => ({ default: module.Sculpture })),
);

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

/* One row = one business question and the engineering answer to it. Every
   answer is already described in the principles above; nothing is invented. */
const bridge = [
  { question: 'A number looks wrong', answer: 'Quality gates before publish' },
  { question: 'A backfill must be safe', answer: 'Idempotent loads and dedup' },
  { question: 'A report must be explained', answer: 'Tests, docs and lineage' },
];

const facts = [
  { value: '03', label: 'Year of study' },
  { value: '06', label: 'Projects & studies' },
  { value: '81', label: 'Lab notebooks' },
  { value: '11', label: 'Pipeline steps in RetailFlow' },
];

export function AboutSection() {
  const sculptureSlot = useRef<HTMLDivElement>(null);
  const sculptureNear = useNearViewport(sculptureSlot);

  return (
    <Section
      id="about"
      index="01"
      kicker="Profile"
      title={
        <>
          Correctness first, <em>speed second.</em>
        </>
      }
      lede={siteConfig.description}
      meta={
        <>
          Based in Menoufia
          <br />
          <b>BIS · 2024—2028</b>
          <br />
          Open to junior roles &amp; internships
        </>
      }
      className="sec-about"
    >
      <div className="about-grid">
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
          <a href="#contact" className="link-u" style={{ marginTop: 18 }}>
            Start a conversation
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>

          <div ref={sculptureSlot} className="about-sculpture">
            {sculptureNear ? (
              <React.Suspense fallback={null}>
                <Sculpture kind="engine" />
              </React.Suspense>
            ) : null}
          </div>
        </aside>

        <div>
          <FadeInView className="about-prose">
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
          </FadeInView>

          <FadeInView delay={0.08}>
            <blockquote className="about-quote">
              &ldquo;A pipeline nobody can explain is a pipeline that will break quietly.&rdquo;
              <cite>Working principle</cite>
            </blockquote>
          </FadeInView>

          <FadeInView delay={0.12}>
            <div className="principles">
              {principles.map((item) => (
                <div className="principle" key={item.n}>
                  <span className="p-n">{item.n}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInView>

          <FadeInView delay={0.14}>
            <div className="about-bridge">
              <div className="about-bridge-head">
                <span>Business question</span>
                <span>Data system</span>
              </div>
              {bridge.map((row) => (
                <div className="about-bridge-row" key={row.question}>
                  <span>{row.question}</span>
                  <i aria-hidden="true" />
                  <span>{row.answer}</span>
                </div>
              ))}
            </div>
          </FadeInView>

          <FadeInView delay={0.16}>
            <div className="about-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <b>{fact.value}</b>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </FadeInView>
        </div>
      </div>
    </Section>
  );
}
