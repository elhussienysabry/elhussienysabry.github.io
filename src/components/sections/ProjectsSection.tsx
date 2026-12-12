import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Github, Plus } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { projects } from '@/data/portfolio';
import { Artifact, type ArtifactKind } from '@/three/artifact/Artifact';
import { Link } from '@/lib/router';

const categoryLabels: Record<string, string> = {
  all: 'All',
  'data-engineering': 'Data engineering',
  analytics: 'Analytics',
  tools: 'Tools',
  learning: 'Learning',
};

const filters = ['all', 'data-engineering', 'learning', 'analytics', 'tools'];

/**
 * Every project carries its own object. The geometry is chosen from the
 * engineering idea behind the project, not from a shared template: a lakehouse
 * stack, an executor cluster, a columnar store, a merge, a socket pair.
 */
const identities: Record<string, { kind: ArtifactKind; caption: string }> = {
  'retailflow-pipeline': { kind: 'lakehouse', caption: 'Medallion layers · one storage spine' },
  'spark-docker': { kind: 'cluster', caption: 'One shard · nine executors · one driver' },
  salespulse: { kind: 'columns', caption: 'Columnar store · five measures' },
  mergemate: { kind: 'merge', caption: 'Two schemas · one consolidated table' },
  termchat: { kind: 'socket', caption: 'Two sockets · one open channel' },
};

export function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState<string | null>(projects[0].id);

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section
      id="projects"
      index="04"
      kicker="Selected work"
      title={
        <>
          Built to be <em>poked at.</em>
        </>
      }
      lede="Real projects with real engineering decisions. Open a row for the long description, the highlights and the source."
      className="sec-work"
      meta={
        <>
          <b>{String(projects.length).padStart(2, '0')} projects</b>
          <br />
          Tests · docs
          <br />
          Reproducible setup
        </>
      }
    >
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

      <div>
        {visible.map((project) => {
          const index = projects.findIndex((p) => p.id === project.id);
          const open = openId === project.id;
          const identity = identities[project.id];

          return (
            <article className="proj" key={project.id} data-open={open ? 'true' : 'false'}>
              <button
                type="button"
                className="proj-row"
                aria-expanded={open}
                aria-controls={`project-${project.id}`}
                onClick={() => setOpenId((current) => (current === project.id ? null : project.id))}
              >
                <span className="proj-n">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <span className="proj-title">{project.title}</span>
                  <span className="proj-sub">{project.subtitle}</span>
                </span>
                <span className="proj-tech">{project.tech.slice(0, 4).join(' · ')}</span>
                <span className="proj-cat">{categoryLabels[project.category]}</span>
                <span className="proj-plus" aria-hidden="true">
                  <Plus size={13} />
                </span>
              </button>

              <div className="proj-body" id={`project-${project.id}`} inert={!open}>
                <div className="proj-inner">
                  <div className="proj-detail">
                    <div className="proj-block">
                      <h4>Overview</h4>
                      <p>{project.longDescription}</p>
                    </div>

                    <div className="proj-block">
                      <h4>Engineering highlights</h4>
                      <ul className="proj-list">
                        {project.highlights.map((item) => (
                          <li key={item}>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="proj-block proj-block--wide">
                      <h4>Key features</h4>
                      <ul className="proj-features">
                        {project.features.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="proj-links">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={12} aria-hidden="true" />
                        Source code
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </a>
                      {project.docsUrl && (
                        <Link href={project.docsUrl}>
                          <BookOpen size={12} aria-hidden="true" />
                          Documentation
                          <ArrowUpRight size={11} aria-hidden="true" />
                        </Link>
                      )}
                      {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          Live demo
                          <ArrowUpRight size={11} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {identity ? (
                    <div className="proj-visual">
                      <p className="proj-visual-kicker">
                        {String(index + 1).padStart(2, '0')} · System object
                      </p>
                      <Artifact kind={identity.kind} caption={identity.caption} />
                      <p className="proj-visual-note">{project.tech.slice(0, 3).join(' · ')}</p>
                    </div>
                  ) : null}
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
    </Section>
  );
}
