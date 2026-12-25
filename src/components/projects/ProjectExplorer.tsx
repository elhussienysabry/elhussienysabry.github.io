import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Maximize2,
  Scale,
  Wrench,
} from 'lucide-react';
import { ProjectSketch } from '@/components/ui/Sketch';
import { orderedProjects, type Project } from '@/data/portfolio';
import { Link } from '@/lib/router';

const categoryLabels: Record<string, string> = {
  all: 'All',
  'data-engineering': 'Data pipeline',
  systems: 'Systems design',
  analytics: 'Analytics',
  tools: 'Tool',
  learning: 'Learning lab',
};

const categoryIcons: Record<Project['category'], React.ComponentType<{ size?: number }>> = {
  'data-engineering': Database,
  systems: Scale,
  analytics: BarChart3,
  tools: Wrench,
  learning: GraduationCap,
};

const filters = ['all', 'data-engineering', 'systems', 'learning', 'analytics', 'tools'];

const tilts = ['-0.6deg', '0.5deg', '-0.4deg', '0.45deg', '-0.5deg', '0.4deg'];

/** Split a description around its highlighted phrase so the card can mark it. */
function describe(project: Project) {
  const phrase = project.highlight;
  if (!phrase) return project.description;
  const at = project.description.indexOf(phrase);
  if (at < 0) return project.description;
  return (
    <>
      {project.description.slice(0, at)}
      <mark>{phrase}</mark>
      {project.description.slice(at + phrase.length)}
    </>
  );
}

/**
 * Filter row and paper cards for the project list. The home page and the
 * Projects page share this component so both stay in step.
 */
export function ProjectExplorer({ initialFilter = 'all' }: { initialFilter?: string }) {
  const [filter, setFilter] = useState(initialFilter);
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = filter === 'all' ? orderedProjects : orderedProjects.filter((p) => p.category === filter);

  React.useEffect(() => {
    let timer: number | undefined;

    const openFromHash = () => {
      const id = window.location.hash.replace('#', '');
      if (!id || !orderedProjects.some((project) => project.id === id)) return;
      setFilter('all');
      setOpenId(id);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, []);

  return (
    <>
      <div className="work-filter" role="group" aria-label="Filter projects by category">
        {filters.map((key) => {
          const count =
            key === 'all' ? orderedProjects.length : orderedProjects.filter((p) => p.category === key).length;
          return (
            <button
              key={key}
              type="button"
              className="wf"
              data-on={filter === key ? 'true' : 'false'}
              aria-pressed={filter === key}
              onClick={() => {
                setFilter(key);
                setOpenId(null);
              }}
            >
              {categoryLabels[key]}
              <span>{String(count).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>

      <div className="pgrid">
        {visible.map((project) => {
          const index = orderedProjects.findIndex((p) => p.id === project.id);
          const open = openId === project.id;
          const Icon = categoryIcons[project.category];

          return (
            <article
              className="pcard"
              key={project.id}
              id={project.id}
              data-open={open ? 'true' : 'false'}
              style={{ '--tilt': tilts[index % tilts.length] } as React.CSSProperties}
            >
              <span className="pcard-tape pcard-tape--left" aria-hidden="true" />
              <span className="pcard-tape pcard-tape--right" aria-hidden="true" />

              <div className="pcard-shot">
                <ProjectSketch id={project.id} />
              </div>

              <div className="pcard-titlerow">
                <h3 className="pcard-title">{project.title}</h3>
                <span className="pcard-chip">
                  <Icon size={11} />
                  {categoryLabels[project.category]}
                </span>
              </div>

              <p className="pcard-tech">{project.tech.slice(0, 3).join(' / ')}</p>
              <p className="pcard-desc">{describe(project)}</p>

              <ul className="pcard-tags">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="pcard-foot">
                <div className="pcard-links">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    Source
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      Live demo
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  )}
                  {project.overviewUrl && (
                    <Link href={project.overviewUrl}>
                      Overview
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  )}
                  {project.docsUrl && (
                    <Link href={project.docsUrl}>
                      Docs
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <button
                  type="button"
                  className="pcard-more"
                  aria-expanded={open}
                  aria-controls={`project-${project.id}`}
                  onClick={() => setOpenId((current) => (current === project.id ? null : project.id))}
                >
                  {open ? 'Close notes' : 'Read more'}
                  <Maximize2 size={12} aria-hidden="true" />
                </button>
              </div>

              <div className="work-body" id={`project-${project.id}`} inert={!open}>
                <div className="work-body-in">
                  {(project.problem || project.dataChallenge || project.solution || project.value) && (
                    <div className="work-block">
                      <h4>Business framing</h4>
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
                            <span>Value enabled</span>
                            <p>{project.value}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="work-block">
                    <h4>Overview</h4>
                    <p>{project.longDescription}</p>
                  </div>

                  <div className="work-block">
                    <h4>Engineering highlights</h4>
                    <ul className="work-list">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="work-block">
                    <h4>Key features</h4>
                    <ul className="work-list">
                      {project.features.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="work-links">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={13} aria-hidden="true" />
                      Source code
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                    {project.overviewUrl && (
                      <Link href={project.overviewUrl}>
                        <BookOpen size={13} aria-hidden="true" />
                        Project overview
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </Link>
                    )}
                    {project.docsUrl && (
                      <Link href={project.docsUrl}>
                        <BookOpen size={13} aria-hidden="true" />
                        Documentation
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="work-foot">
        <span>Featured projects are portfolio work and learning labs — not company deployments</span>
        <a
          href="https://github.com/elhussienysabry"
          target="_blank"
          rel="noopener noreferrer"
          className="link-u"
        >
          More on GitHub
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
