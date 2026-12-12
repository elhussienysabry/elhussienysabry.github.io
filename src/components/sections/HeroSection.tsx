import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { InfraStage } from '@/three/hero/InfraStage';
import '@/styles/site.css';

const tools = [
  'Python',
  'SQL',
  'ETL / ELT',
  'Apache Airflow',
  'Apache Spark',
  'dbt',
  'PostgreSQL',
  'DuckDB',
  'Parquet',
  'Hadoop',
  'Docker',
  'Git',
  'Kafka',
  'Cloud storage',
];

const figures = [
  { value: '09', label: 'Toolkit layers' },
  { value: '14', label: 'Core tools' },
  { value: '05', label: 'Projects shipped' },
  { value: '81', label: 'Spark notebooks' },
];

const lines = ['Data systems', 'built for business.'];

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section id="hero" className="hero">
      <div className="shell">
        <div className="hero-top">
          <span>
            <span className="dot" aria-hidden="true" />
            Portfolio · 2026
          </span>
          <span>{siteConfig.title} · Menoufia, Egypt</span>
          <span>Open to junior roles and internships</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p
              className="hero-eyebrow"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span aria-hidden="true">01</span>
              Technology meets business
            </motion.p>

            <h1 className="hero-title">
              {lines.map((line, index) => (
                <span className="hero-line" key={line}>
                  <motion.span
                    className="hero-line-inner"
                    initial={reduced ? false : { y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 1.05,
                      delay: 0.08 + index * 0.09,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {index === 0 ? (
                      line
                    ) : (
                      <>
                        built for <em>business.</em>
                      </>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="hero-lede"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            >
              I build pipelines with schema checks, idempotent loads and quality gates. I also
              study the database internals that make them trustworthy — and the business question
              behind every table.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
            >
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
            </motion.div>

            <motion.div
              className="hero-meta"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.68 }}
            >
              <span>
                <MapPin size={11} aria-hidden="true" />
                {siteConfig.location}
              </span>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>

        <InfraStage />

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
      </div>
    </section>
  );
}
