import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { HERO_NODES, type NodeKey } from './nodes';

const InfraScene = lazy(() =>
  import('./InfraScene').then((module) => ({ default: module.InfraScene })),
);

const CONNECTIONS: Record<NodeKey, string[]> = {
  sources: ['Compute cluster'],
  stream: ['Compute cluster'],
  compute: ['dbt models', 'Event stream'],
  model: ['Lakehouse'],
  lakehouse: ['Serving layer'],
  serve: ['Dashboards', 'SQL extracts'],
};

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/** Plan view of the same platform: shown before the renderer loads, on low
 *  power devices, and when the user prefers reduced motion. */
function PlanFallback({ active }: { active: NodeKey | null }) {
  return (
    <div className="stage-plan" aria-hidden="true">
      <div className="stage-plan-rail" />
      {HERO_NODES.map((node) => (
        <span
          key={node.key}
          className="stage-plan-node"
          data-on={active === node.key ? 'true' : 'false'}
          style={{ left: `${((node.position[0] + 3.4) / 7.2) * 100}%`, top: `${38 + node.position[1] * 14}%` }}
        >
          <i />
          {node.label}
        </span>
      ))}
      <span className="stage-plan-note">Static plan · WebGL unavailable</span>
    </div>
  );
}

export function InfraStage() {
  const [selected, setSelected] = useState<NodeKey | null>(null);
  const [hovered, setHovered] = useState<NodeKey | null>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);

  const node = selected ? HERO_NODES.find((entry) => entry.key === selected) ?? null : null;
  const shown = node ?? (hovered ? HERO_NODES.find((entry) => entry.key === hovered) ?? null : null);

  useEffect(() => {
    setSupported(hasWebGL());
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setCompact(window.matchMedia('(max-width: 699px)').matches);
  }, []);

  useEffect(() => {
    const element = frameRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '160px 0px',
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = frameRef.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const progress = 1 - Math.min(1, Math.max(0, (rect.top + rect.height) / (window.innerHeight + rect.height)));
      scrollRef.current = progress;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const select = useCallback((key: NodeKey | null) => {
    setSelected(key);
    setHovered(null);
  }, []);

  const live = supported !== false && !reduced;

  return (
    <div className="stage-wrap">
      <div className="stage" ref={frameRef}>
        <span className="stage-corner stage-corner--tl" aria-hidden="true" />
        <span className="stage-corner stage-corner--tr" aria-hidden="true" />
        <span className="stage-corner stage-corner--bl" aria-hidden="true" />
        <span className="stage-corner stage-corner--br" aria-hidden="true" />

        <div className="stage-canvas">
          {live ? (
            <Suspense fallback={<PlanFallback active={selected} />}>
              <InfraScene
                selected={selected}
                hovered={hovered}
                onHover={setHovered}
                onSelect={select}
                scrollRef={scrollRef}
                lowPower={window.innerWidth < 900}
                compact={compact}
                paused={!inView}
              />
            </Suspense>
          ) : (
            <PlanFallback active={selected} />
          )}
        </div>

        <div className="stage-hud">
          <span>Fig. 01 — data infrastructure</span>
          <span className="stage-live">
            <i data-live={live && inView ? 'true' : 'false'} aria-hidden="true" />
            {live ? 'WebGL · interactive' : 'Static plan'}
          </span>
        </div>

        {selected && node ? (
          <div className="stage-panel" role="dialog" aria-label={`${node.title} — explanation`}>
            <button type="button" className="stage-panel-close" onClick={() => setSelected(null)} aria-label="Close explanation">
              <X size={13} aria-hidden="true" />
            </button>
            <p className="stage-panel-kicker">
              {node.index} · {node.note}
            </p>
            <h3 className="stage-panel-title">{node.title}</h3>
            <p className="stage-panel-body">{node.role}</p>
            <p className="stage-panel-foot">Connects to {CONNECTIONS[node.key].join(' · ')}</p>
          </div>
        ) : (
          <p className="stage-caption">
            <b>{shown ? shown.title : 'Data infrastructure'}</b>
            <span>
              {shown
                ? shown.role
                : compact
                  ? 'Tap a part to inspect · drag to orbit'
                  : 'Drag to orbit · hover a part · click to inspect'}
            </span>
          </p>
        )}
      </div>

      <div className="stage-catalog" role="group" aria-label="Infrastructure parts">
        {HERO_NODES.map((entry) => (
          <button
            key={entry.key}
            type="button"
            className="stage-item"
            data-on={selected === entry.key || (!selected && hovered === entry.key) ? 'true' : 'false'}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(entry.key)}
            onPointerLeave={(event) => event.pointerType === 'mouse' && setHovered(null)}
            onFocus={() => setHovered(entry.key)}
            onBlur={() => setHovered(null)}
            onClick={() => select(selected === entry.key ? null : entry.key)}
            aria-pressed={selected === entry.key}
          >
            <span className="n">{entry.index}</span>
            <span className="t">{entry.title}</span>
            <span className="c">{entry.note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
