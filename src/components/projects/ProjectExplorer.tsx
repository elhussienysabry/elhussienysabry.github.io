import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Github, Plus } from 'lucide-react';
import { ProjectSketch } from '@/components/ui/Sketch';
import { projects } from '@/data/portfolio';
import { Link } from '@/lib/router';

const categoryLabels: Record<string, string> = {
  all: 'All',
  'data-engineering': 'Data engineering',
  analytics: 'Analytics',
  tools: 'Tools',
  learning: 'Learning',
};

const filters = ['all', 'data-engineering', 'learning', 'analytics', 'tools'];

const tilts = ['-0.5deg', '0.6deg', '-0.35deg', '0.4deg', '-0.6deg'];

/**
 * Filters and notebook cards for the project list. The home page and the
 * Projects page share this component so both stay in step.
 */
export function ProjectExplorer({ initialFilter = 'all' }: { initialFilter?: string }) {
  const [filter, setFilter] = useState(initialFilter);
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  React.useEffect(() => {
    const id = window.location.hash.replace('#', '');
    if (!id || !projects.some((project) => project.id === id)) return;
    setOpenId(id);
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="work-filter" role="group" aria-label="Filter projects by category">
        {filters.map((key) => {
          const count =
            key === 'all' ? projects.length : projects.filter((p) => p.category === key).length;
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

      <div className="work-grid">
        {visible.map((project) => {
          const index = projects.findIndex((p) => p.id === project.id);
          const open = openId === project.id;

          return (
            <article
              className="work-card"
              key={project.id}
              id={project.id}
              data-open={open ? 'true' : 'false'}
              style={{ '--tilt': tilts[index % tilts.length] } as React.CSSProperties}
            >
              <span className="work-clip" aria-hidden="true" />
              <button
                type="button"
                className="work-head"
                aria-expanded={open}
                aria-controls={`project-${project.id}`}
                onClick={() => setOpenId((current) => (current === project.id ? null : project.id))}
              >
                <span className="work-thumb">
                  <ProjectSketch id={project.id} />
                </span>

                <span className="work-head-copy">
                  <span className="work-meta">
                    <i>no. {String(index + 1).padStart(2, '0')}</i>
                    <i>{categoryLabels[project.category]}</i>
                  </span>
                  <span className="work-title">{project.title}</span>
                  <span className="work-sub">{project.subtitle}</span>
                  <span className="work-desc">{project.description}</span>
                  <span className="work-tags">
                    {project.tech.slice(0, 4).map((tech) => (
                      <i key={tech}>{tech}</i>
                    ))}
                  </span>
                </span>

                <span className="work-toggle" aria-hidden="true">
                  {open ? 'Close notes' : 'Build notes'}
                  <span className="work-plus">
                    <Plus size={14} />
                  </span>
                </span>
              </button>

              <div className="work-body" id={`project-${project.id}`} inert={!open}>
                <div className="work-body-in">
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

                  <div className="work-block work-block--wide">
                    <h4>Key features</h4>
                    <ul className="work-features">
                      {project.features.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="work-links">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={13} aria-hidden="true" />
                      Source code
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                    {project.docsUrl && (
                      <Link href={project.docsUrl}>
                        <BookOpen size={13} aria-hidden="true" />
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
              </div>
            </article>
          );
        })}
      </div>

      <div className="work-foot">
        <span>Every project ships with tests, docs and a reproducible setup</span>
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
