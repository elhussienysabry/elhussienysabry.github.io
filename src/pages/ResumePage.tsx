import React from 'react';
import { ArrowUpRight, Download, FileText, Printer } from 'lucide-react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { Link } from '@/lib/router';
import { certifications, projects, siteConfig } from '@/data/portfolio';
import { toolkitLayers } from '@/data/toolkit';

const featured = projects.filter((project) => project.featured);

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
        lede="Education, shipped work and the tools I can defend in a code review. The PDF is the same content, formatted for a recruiter."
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
            <p className="resume-role">Data Engineer · pipelines, storage, distributed compute</p>
          </div>
          <div className="resume-contact">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              github.com/elhussienysabry
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/elhussienysabry
            </a>
            <span>{siteConfig.location}</span>
          </div>
        </header>

        <section className="resume-block">
          <h3>Summary</h3>
          <p>
            Data engineering student who builds pipelines with schema checks, idempotent loads and
            quality gates. Comfortable across Python, SQL and Spark, with a strong interest in the
            storage engines and query engines underneath. Ships documentation and tests with every
            project.
          </p>
        </section>

        <section className="resume-block">
          <h3>Selected projects</h3>
          {featured.map((project) => (
            <div className="resume-item" key={project.id}>
              <div className="resume-item-head">
                <b>{project.title}</b>
                <span>{project.category === 'learning' ? 'Lab' : project.category === 'systems' ? 'Systems design' : 'Data platform'}</span>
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

        <div className="resume-columns">
          <section className="resume-block">
            <h3>Education</h3>
            <div className="resume-item">
              <div className="resume-item-head">
                <b>Business Information Systems (BIS)</b>
                <span>2024—2028</span>
              </div>
              <p className="resume-item-sub">Faculty of Commerce, Menoufia University · Egypt</p>
              <p>
                Coursework ties information systems to the business questions behind a report:
                data modelling, databases and process analysis.
              </p>
            </div>
          </section>

          <section className="resume-block">
            <h3>Certifications</h3>
            <ul className="resume-list">
              {certifications.map((item) => (
                <li key={item.id}>
                  <b>{item.title}</b>
                  <span>
                    {item.issuer} · {item.date}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="resume-block">
          <h3>Toolkit</h3>
          <dl className="resume-skills">
            {toolkitLayers.map((layer) => {
              const handsOn = layer.groups
                .flatMap((group) => group.techs)
                .filter((tech) => tech.status === 'hands-on')
                .map((tech) => tech.name);
              if (handsOn.length === 0) return null;
              return (
                <div key={layer.id}>
                  <dt>{layer.short}</dt>
                  <dd>{handsOn.join(' · ')}</dd>
                </div>
              );
            })}
          </dl>
        </section>

        <footer className="resume-foot">
          <span>Certificates and references are available on request.</span>
          <Link href="/#contact" className="link-u">
            Get in touch
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </footer>
      </article>
    </PageShell>
  );
}
