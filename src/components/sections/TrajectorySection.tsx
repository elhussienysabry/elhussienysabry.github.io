import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { roadmapMilestones } from '@/data/portfolio';
import { Artifact } from '@/three/artifact/Artifact';

/**
 * The trajectory is a study path, not a job history. Each row is a real
 * milestone in the roadmap data: what is finished, what is current, and what
 * is planned. Selecting a row reads it in place; nothing is invented here.
 */

const PHASES = [
  'fundamentals',
  'sql-databases',
  'etl-engineering',
  'spark',
  'orchestration',
  'systems',
  'unified-platforms',
];

const STATUS_LABEL: Record<string, string> = {
  completed: 'Studied',
  explored: 'Explored',
  current: 'Studying now',
  next: 'Next',
  planned: 'Planned',
};

const chapters = PHASES.map((id) => roadmapMilestones.find((item) => item.id === id)).filter(
  (item): item is (typeof roadmapMilestones)[number] => Boolean(item),
);

export function TrajectorySection() {
  const initial = chapters.findIndex((item) => item.status === 'current');
  const [active, setActive] = useState(initial >= 0 ? initial : 0);
  const selected = chapters[active];

  const next = chapters.filter((item) => item.status === 'next' || item.status === 'planned');

  return (
    <section id="trajectory" className="traj">
      <div className="shell">
        <header className="traj-head">
          <p className="traj-num">§ 03</p>
          <div className="traj-intro">
            <p className="traj-kicker">Trajectory</p>
            <h2 className="traj-title">
              A study path, <em>not a job history.</em>
            </h2>
            <p className="traj-lede">
              The order I learned things in. Every step below is either a finished project, an
              active study, or the next thing on the list — stated as such.
            </p>
          </div>
          <div className="traj-legend">
            <span>
              <i data-status="completed" />
              Studied
            </span>
            <span>
              <i data-status="current" />
              Now
            </span>
            <span>
              <i data-status="next" />
              Next
            </span>
            <span>
              <i data-status="planned" />
              Planned
            </span>
          </div>
        </header>

        <div className="traj-body">
          <ol className="traj-list" aria-label="Study milestones">
            {chapters.map((item, index) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="traj-row"
                  data-on={index === active ? 'true' : 'false'}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span className="traj-phase">{item.phase}</span>
                  <span className="traj-name">{item.title}</span>
                  <span className="traj-state" data-status={item.status}>
                    <i />
                    {STATUS_LABEL[item.status] ?? item.status}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <aside className="traj-read" aria-live="polite">
            <Artifact kind="btree" className="traj-object" caption="B-tree · pages, keys, fan-out" />
            <div className="traj-read-body">
              <p className="traj-read-kicker">
                {selected.phase} · {STATUS_LABEL[selected.status] ?? selected.status}
              </p>
              <h3>{selected.title}</h3>
              <p className="traj-read-text">{selected.description}</p>
              {selected.evidence ? (
                <p className="traj-read-evidence">{selected.evidence}</p>
              ) : null}
              <p className="traj-read-skills">{selected.skills.join(' · ')}</p>
            </div>
          </aside>
        </div>

        <footer className="traj-foot">
          <p>
            <b>{String(chapters.length).padStart(2, '0')}</b> chapters ·{' '}
            <b>{String(next.length).padStart(2, '0')}</b> ahead · no role I have not held
          </p>
          <a href="#projects" className="link-u">
            See the work behind it
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
