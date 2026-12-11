import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/lib/router';
import { siteConfig } from '@/data/portfolio';
import '@/styles/site.css';

/**
 * The story page. It holds the short version of the narrative and links back
 * into the portfolio. The opening animation lives on the home page.
 */
export function IntroPage() {
  return (
    <div className="site-root">
      <div className="site-grain" aria-hidden="true" />

      <main className="shell" style={{ paddingBlock: 'clamp(48px, 9vw, 120px)' }}>
        <div className="hero-top">
          <span>
            <span className="dot" aria-hidden="true" />
            Story · 2026
          </span>
          <span>{siteConfig.location}</span>
        </div>

        <p className="hero-eyebrow" style={{ marginTop: 40 }}>
          {siteConfig.title} · Elhussieny Sabry
        </p>

        <h1 className="hero-title" style={{ maxWidth: '16ch' }}>
          Data systems
          <br />
          that <em>hold up.</em>
        </h1>

        <p className="hero-lede" style={{ maxWidth: '52ch' }}>
          I care about what happens beneath the query. I build pipelines with schema checks,
          idempotent loads and quality gates — and study the database internals that make them
          trustworthy.
        </p>

        <div className="hero-actions">
          <Link href="/#projects" className="btn btn--ink">
            Explore the work
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/#contact" className="btn btn--line">
            Get in touch
          </Link>
          <Link href="/" className="link-u">
            Back to the portfolio
          </Link>
        </div>

        <div className="hero-foot" style={{ marginTop: 56 }}>
          <div className="hf">
            <b>09</b>
            <span>Toolkit layers</span>
          </div>
          <div className="hf">
            <b>14</b>
            <span>Tools catalogued</span>
          </div>
          <div className="hf">
            <b>05</b>
            <span>Projects shipped</span>
          </div>
          <div className="hf">
            <b>81</b>
            <span>Spark lab notebooks</span>
          </div>
        </div>

        <p
          style={{
            marginTop: 24,
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--color-muted)',
          }}
        >
          elhussieny.site · pipelines, storage, distributed compute
        </p>
      </main>
    </div>
  );
}
