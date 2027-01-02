import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Link } from '@/lib/router';
import { projects, type Project } from '@/data/portfolio';

const categoryLabel: Record<Project['category'], string> = {
  'data-engineering': 'Portfolio project',
  systems: 'Systems project',
  analytics: 'Portfolio project',
  tools: 'Utility',
  learning: 'Learning lab',
};

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const project = projects.find((item) => item.id === projectId);

  React.useEffect(() => {
    if (!project) {
      document.title = 'Project not found | Elhussieny Sabry';
      return;
    }
    document.title = `${project.title} | Elhussieny Sabry`;
  }, [project]);

  if (!project) {
    return (
      <PageShell>
        <PageHeader
          kicker="Work"
          title="Project not found"
          lede="That project page is not in the archive. Return to the project list to choose another record."
        />
        <p>
          <Link href="/projects" className="link-u">
            Back to projects
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>
        </p>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <PageHeader
        kicker={`${categoryLabel[project.category]} · ${project.subtitle}`}
        title={project.title}
        lede={project.description}
        meta={
          <>
            <b>{project.tech.slice(0, 4).join(' · ')}</b>
            <br />
            Portfolio work
            <br />
            not a company deployment
          </>
        }
        back={{ label: 'Back to projects', href: '/projects' }}
      />

      <div className="project-detail">
        {(project.problem || project.dataChallenge || project.solution || project.value) && (
          <section className="work-block" aria-labelledby={`${project.id}-framing`}>
            <h2 id={`${project.id}-framing`}>Business framing</h2>
            <div className="work-brief-grid">
              {project.problem && (
                <div className="work-brief-item">
                  <span>Business problem</span>
                  <p>{project.problem}</p>
                </div>
              )}
              {project.dataChallenge && (
                <div className="work-brief-item">
                  <span>Data challenge</span>
                  <p>{project.dataChallenge}</p>
                </div>
              )}
              {project.solution && (
                <div className="work-brief-item">
                  <span>Engineering solution</span>
                  <p>{project.solution}</p>
                </div>
              )}
              {project.value && (
                <div className="work-brief-item">
                  <span>Practical value</span>
                  <p>{project.value}</p>
                </div>
              )}
            </div>
          </section>
        )}

        <section className="work-block">
          <h2>What I built</h2>
          <p>{project.longDescription}</p>
        </section>

        <section className="work-block">
          <h2>Engineering highlights</h2>
          <ul className="work-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="work-block">
          <h2>Key features</h2>
          <ul className="work-list">
            {project.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="work-block">
          <h2>Technology</h2>
          <ul className="pcard-tags">
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <div className="work-links">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github size={13} aria-hidden="true" />
            Source Code
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          {project.docsUrl && (
            <Link href={project.docsUrl}>
              Documentation
              <ArrowUpRight size={12} aria-hidden="true" />
            </Link>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              Live demo
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </PageShell>
  );
}
