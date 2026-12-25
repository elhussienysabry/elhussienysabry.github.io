import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, FileText } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { ChalkDoodles } from '@/components/ui/Sketch';
import { NeofetchCard } from '@/components/terminal/NeofetchCard';
import { Link } from '@/lib/router';

const tools = [
  'Python',
  'SQL',
  'ETL / ELT',
  'Data Quality',
  'PostgreSQL',
  'DuckDB',
  'Parquet',
  'dbt',
  'Apache Spark',
  'PySpark',
  'Pandas',
  'Streamlit',
  'Docker',
  'GitHub Actions',
];

const figures = [
  { value: '09', label: 'toolkit layers' },
  { value: '14', label: 'core tools' },
  { value: '06', label: 'projects & studies' },
  { value: '81', label: 'Spark notebooks' },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section id="hero" className="hero">
      <ChalkDoodles />

      <div className="shell hero-shell">
        <div className="hero-copy">
          <motion.p
            className="hero-eyebrow"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span aria-hidden="true">✳</span>
            A junior data engineer&apos;s sketchbook · 2026
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease }}
          >
            Hello <span>World!</span>
          </motion.h1>

          <motion.p
            className="hero-lede"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
          >
            I&apos;m <strong>Elhussieny Sabry</strong>, a junior data engineer who cares about what
            happens beneath the query. I build pipelines with schema checks, idempotent loads and
            quality gates — and I study the systems that make them trustworthy.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease }}
          >
            <a href="#projects" className="note-btn note-btn--yellow">
              See my work
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a
              href={siteConfig.cvUrl}
              download="Elhussieny-Sabry-CV.pdf"
              className="note-btn note-btn--paper"
            >
              <Download size={15} aria-hidden="true" />
              Download CV
            </a>
            <Link href="/blog" className="note-btn note-btn--mint">
              Read the blog
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.p
            className="hero-scrawl"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Hmm… I wonder what the terminal does.
            <span aria-hidden="true"> ↴</span>
          </motion.p>

          <motion.div
            className="hero-tape-row"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease }}
          >
            <span className="tape-note">Open to junior roles &amp; internships</span>
            <span className="tape-note tape-note--pink">Currently: database internals</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-terminal"
          initial={reduced ? false : { opacity: 0, y: 22, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0.8 }}
          transition={{ duration: 1, delay: 0.3, ease }}
        >
          <NeofetchCard />
          <p className="hero-term-hint">
            <Link href="/console">Type in the real console →</Link>
          </p>
        </motion.div>
      </div>

      <div className="shell">
        <div className="hero-stack" aria-label="Technology stack">
          <span className="lead">Stack</span>
          {tools.map((tool) => (
            <span key={tool} className="tool">
              {tool}
            </span>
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

        <p className="hero-note">
          <FileText size={13} aria-hidden="true" />
          Source, docs and build notes are linked where they exist — open the work and judge it yourself.
        </p>
      </div>
    </section>
  );
}
