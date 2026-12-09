import React from 'react';
import { useTheme } from '@/lib/theme';
import { Link } from '@/lib/router';
import './../styles/intro.css';

export function IntroPage() {
  const theme = useTheme();

  return (
    <div className="intro" data-theme={theme}>
      <div className="intro-sky" aria-hidden="true" />
      <div className="intro-sun" aria-hidden="true" />
      <div className="intro-cloud intro-cloud--1" aria-hidden="true" />
      <div className="intro-cloud intro-cloud--2" aria-hidden="true" />
      <div className="intro-cloud intro-cloud--3" aria-hidden="true" />

      <div className="intro-content">
        <h1 className="intro-name" lang="ar" dir="rtl">
          يقطين الحلال
        </h1>
        <div className="intro-rule" aria-hidden="true" />
        <h2 className="intro-title">Engineering Data. Building Possibilities.</h2>
        <p className="intro-lead">
          I am Yaqeen Alhalal, a Data Engineer who cares about what happens beneath the query.
          I build pipelines with schema checks, idempotent loads and quality gates — and study the
          database internals that make them trustworthy.
        </p>

        <div className="intro-actions">
          <Link href="/#projects" className="intro-cta intro-cta--primary">
            Explore my work
            <svg aria-hidden="true" viewBox="0 0 24 24" className="intro-arrow">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <Link href="/#contact" className="intro-cta intro-cta--ghost">
            Get in touch
          </Link>
        </div>
      </div>

      <button
        type="button"
        className="intro-skip"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Skip intro"
      >
        Skip intro
      </button>
    </div>
  );
}
