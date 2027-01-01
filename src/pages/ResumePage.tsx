import React from 'react';
import { ArrowUpRight, Download, FileText, Printer } from 'lucide-react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { Link } from '@/lib/router';
import { certifications, featuredProjects, siteConfig } from '@/data/portfolio';
import {
  resumeEducation,
  resumeLearningFocus,
  resumeSkillGroups,
  resumeSummary,
} from '@/data/resume';

export function ResumePage() {
  return (
    <PageShell className="resume-shell">
      <PageHeader
        kicker="Resume · 2026"
        title={
          <>
            The one-page <em>version.</em>
          </>
        }
        lede="Education, selected projects and the hands-on tools I can defend in a code review. The PDF mirrors this page in a one-page, ATS-friendly format."
        meta={
          <>
            <b>{siteConfig.location}</b>
            <br />
            Open to junior roles
            <br />
            Remote or on-site
          </>
        }
      />

      <div className="resume-actions">
        <a
          href={siteConfig.cvUrl}
          download="Elhussieny-Sabry-CV.pdf"
          className="note-btn note-btn--yellow"
        >
          <Download size={15} aria-hidden="true" />
          Download PDF
        </a>
        <button type="button" className="note-btn note-btn--paper" onClick={() => window.print()}>
          <Printer size={15} aria-hidden="true" />
          Print this page
        </button>
        <a href={siteConfig.cvUrl} target="_blank" rel="noopener noreferrer" className="note-btn note-btn--mint">
          <FileText size={15} aria-hidden="true" />
          View CV
        </a>
      </div>

      <article className="resume-sheet" aria-label="Resume of Elhussieny Sabry">
        <header className="resume-top">
          <div>
            <h2>{siteConfig.name}</h2>
            <p className="resume-role">Junior Data Engineer · pipelines, data quality, analytics</p>
          </div>
          <div className="resume-contact">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}>{siteConfig.phone}</a>
            <a href="https://elhussieny.site" target="_blank" rel="noopener noreferrer">
              elhussieny.site
            </a>
            <span>{siteConfig.location}</span>
            <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              github.com/elhussienysabry
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/elhussienysabry
            </a>
          </div>
        </header>

        <section className="resume-block">
          <h3>Overview</h3>
          <p>{resumeSummary}</p>
        </section>

        <section className="resume-block">
          <h3>Selected projects</h3>
          {featuredProjects.map((project) => (
            <div className="resume-item" key={project.id}>
              <div className="resume-item-head">
                <b>{project.title}</b>
                <span>
                  {project.category === 'learning'
                    ? 'Learning lab'
                    : project.category === 'systems'
                      ? 'Systems project'
                      : 'Portfolio project'}
                </span>
              </div>
              <p className="resume-item-sub">{project.subtitle}</p>
              <ul>
                {project.highlights.slice(0, 3).map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="resume-stack">{project.tech.join(' · ')}</p>
            </div>
          ))}
        </section>

        <section className="resume-block">
          <h3>Technical skills</h3>
          <dl className="resume-skills">
            {resumeSkillGroups.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
          <p className="resume-learning">{resumeLearningFocus}</p>
        </section>

        <section className="resume-block">
          <h3>Education</h3>
          <div className="resume-item">
            <div className="resume-item-head">
              <b>{resumeEducation.degree}</b>
              <span>
                {resumeEducation.period} · {resumeEducation.expected}
              </span>
            </div>
            <p className="resume-item-sub">
              {resumeEducation.institution} · {resumeEducation.location}
            </p>
            <p>{resumeEducation.detail}</p>
          </div>
        </section>

        <section className="resume-block">
          <h3>Certifications</h3>
          <ul className="resume-list">
            {certifications.map((item) => (
              <li key={item.id}>
                <b>
                  {item.title}
                  {item.type === 'achievement' ? ' · Achievement' : ''}
                </b>
                <span>
                  {item.issuer} · {item.date}
                  {item.credentialId ? ` · Credential ID ${item.credentialId}` : ''}
                </span>
              </li>
            ))}
          </ul>
          <a
            href={siteConfig.social.linkedinCertifications}
            target="_blank"
            rel="noopener noreferrer"
            className="link-u"
            style={{ marginTop: 12 }}
          >
            LinkedIn credential records
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </section>

        <footer className="resume-foot">
          <span>Credentials listed on LinkedIn · references available on request.</span>
          <Link href="/#contact" className="link-u">
            Get in touch
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </footer>
      </article>
    </PageShell>
  );
}
