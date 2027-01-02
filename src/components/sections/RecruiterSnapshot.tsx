import React from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Download,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
} from 'lucide-react';
import { certifications, featuredProjects, siteConfig } from '@/data/portfolio';
import { coreSkillGroups, resumeSummary } from '@/data/resume';
import { Link } from '@/lib/router';

const projectLabel: Record<string, string> = {
  'data-engineering': 'Portfolio project',
  analytics: 'Portfolio project',
  learning: 'Learning lab',
  systems: 'Systems project',
  tools: 'Utility',
};

/**
 * A compact recruiter-facing summary immediately below the hero.
 * It pulls from the same data as the project archive, toolkit and CV.
 */
export function RecruiterSnapshot() {
  return (
    <section id="overview" className="snapshot" aria-labelledby="snapshot-title">
      <div className="shell">
        <div className="snapshot-head">
          <div>
            <p className="sec-kicker">
              Recruiter snapshot · {siteConfig.name}
            </p>
            <h2 id="snapshot-title" className="snapshot-title">
              Junior Data Engineer, <em>ready to contribute.</em>
            </h2>
          </div>
          <div className="snapshot-actions">
            <a
              href={siteConfig.cvUrl}
              download="Elhussieny-Sabry-CV.pdf"
              className="note-btn note-btn--yellow"
            >
              <Download size={15} aria-hidden="true" />
              Download CV
            </a>
            <Link href="/resume" className="note-btn note-btn--paper">
              <FileText size={15} aria-hidden="true" />
              Read the resume
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p className="snapshot-lede">{resumeSummary}</p>

        <div className="snapshot-grid">
          <div className="snapshot-projects">
            <h3>Featured projects</h3>
            {featuredProjects.map((project) => (
              <Link className="snapshot-project" href={project.overviewUrl ?? `/projects/${project.id}`} key={project.id}>
                <span className="snapshot-project-top">
                  <span className="snapshot-project-kicker">
                    {projectLabel[project.category] ?? 'Project'} · {project.subtitle}
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
                <b className="snapshot-project-title">{project.title}</b>
                <span className="snapshot-project-value">{project.value ?? project.description}</span>
                <span className="snapshot-project-tech">{project.tech.slice(0, 5).join(' · ')}</span>
              </Link>
            ))}
          </div>

          <div className="snapshot-side">
            <article className="snapshot-card">
              <h3>
                <CheckCircle2 size={14} aria-hidden="true" />
                Core skills
              </h3>
              <dl className="snapshot-skills">
                {coreSkillGroups.map((group) => (
                  <div key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>{group.items}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <article className="snapshot-card">
              <h3>
                <GraduationCap size={14} aria-hidden="true" />
                Education
              </h3>
              <p>
                <b>{siteConfig.education.degree}</b>
                <br />
                {siteConfig.education.institution} · {siteConfig.education.country}
                <br />
                <span>{siteConfig.education.period} · {siteConfig.education.status}</span>
              </p>
            </article>

            <article className="snapshot-card">
              <h3>
                <Award size={14} aria-hidden="true" />
                Earned credentials
              </h3>
              <ul className="snapshot-creds">
                {certifications.map((item) => (
                  <li key={item.id}>
                    <span>{item.title}</span>
                    <span>{item.date}</span>
                  </li>
                ))}
              </ul>
              <a
                className="snapshot-creds-link"
                href={siteConfig.social.linkedinCertifications}
                target="_blank"
                rel="noopener noreferrer"
              >
                View LinkedIn credentials
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>

        <div className="snapshot-links">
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
            {siteConfig.email}
          </a>
        </div>
      </div>
    </section>
  );
}
