import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { DataStack } from '@/components/hero/DataStack';
import '@/styles/site.css';

const tools: Array<{ name: string; note?: string }> = [
  { name: 'Python' },
  { name: 'SQL' },
  { name: 'ETL / ELT' },
  { name: 'Apache Airflow' },
  { name: 'Apache Spark' },
  { name: 'dbt' },
  { name: 'PostgreSQL' },
  { name: 'DuckDB' },
  { name: 'Parquet' },
  { name: 'Hadoop' },
  { name: 'Docker' },
  { name: 'Git' },
  { name: 'Apache Kafka', note: 'learning' },
  { name: 'Cloud Storage', note: 'planned' },
];

const figures = [
  { value: '09', label: 'Toolkit layers' },
  { value: '14', label: 'Tools in the daily stack' },
  { value: '05', label: 'Projects shipped' },
  { value: '81', label: 'Spark lab notebooks' },
];

export function HeroSection() {
  const reduced = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="hero" className="hero">
      <div className="shell">
        <div className="hero-top">
          <span>
            <span className="dot" aria-hidden="true" />
            Portfolio · 2026
          </span>
          <span>Data engineering · Menoufia, Egypt</span>
          <span>Open to junior roles and internships</span>
        </div>

        <div className="hero-grid">
          <div>
            <motion.p className="hero-eyebrow" {...rise(0)}>
              Elhussieny Sabry · {siteConfig.title}
            </motion.p>

            <motion.h1 className="hero-title" {...rise(0.06)}>
              Data systems
              <br />
              that <em>hold up.</em>
            </motion.h1>

            <motion.p className="hero-lede" {...rise(0.14)}>
              I build pipelines with schema checks, idempotent loads and quality gates — and I
              study the database internals that make them trustworthy.
            </motion.p>

            <motion.div className="hero-actions" {...rise(0.22)}>
              <a href="#projects" className="btn btn--ink">
                See the work
                <ArrowDown size={15} aria-hidden="true" />
              </a>
              <a
                href={siteConfig.cvUrl}
                download="Elhussieny-Sabry-CV.pdf"
                className="btn btn--line"
              >
                <Download size={15} aria-hidden="true" />
                Download CV
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-u"
              >
                GitHub
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div className="hero-meta" {...rise(0.3)}>
              <span>
                <MapPin size={11} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }} />
                {siteConfig.location}
              </span>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={11} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }} />
                LinkedIn
              </a>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </motion.div>
          </div>

          <motion.div className="hero-stage" {...rise(0.18)}>
            <DataStack />
          </motion.div>
        </div>

        <div className="hero-stack" aria-label="Technology stack">
          <span style={{ color: 'var(--color-ink)' }}>Stack</span>
          <span className="sep" aria-hidden="true">
            /
          </span>
          {tools.map((tool, index) => (
            <React.Fragment key={tool.name}>
              <span>
                <b>{tool.name}</b>
                {tool.note && <i style={{ fontStyle: 'normal', opacity: 0.7 }}> · {tool.note}</i>}
              </span>
              {index < tools.length - 1 && (
                <span className="sep" aria-hidden="true">
                  /
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="hero-foot">
          {figures.map((figure) => (
            <div className="hf" key={figure.label}>
              <b>{figure.value}</b>
              <span>{figure.label}</span>
            </div>
          ))}
        </div>

        <p
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            paddingBlock: 16,
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-muted)',
          }}
        >
          <Github size={11} aria-hidden="true" />
          Every project is public · every link is real
        </p>
      </div>
    </section>
  );
}
