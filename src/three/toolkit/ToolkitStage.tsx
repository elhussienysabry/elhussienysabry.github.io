import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { layerTechs, statusLabels, toolkitLayers } from '@/data/toolkit';

const ToolkitScene = lazy(() =>
  import('./ToolkitScene').then((module) => ({ default: module.ToolkitScene })),
);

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

function techByName(name: string | null) {
  if (!name) return null;
  for (const layer of toolkitLayers) {
    const found = layerTechs(layer).find((tech) => tech.name === name);
    if (found) return { tech: found, layer };
  }
  return null;
}

/** Stack drawing for reduced motion and missing WebGL. */
function StackFallback({ active }: { active: number }) {
  return (
    <div className="stack-fallback" aria-hidden="true">
      {toolkitLayers.map((layer, index) => (
        <span
          key={layer.id}
          className="stack-fallback-row"
          data-on={index === active ? 'true' : 'false'}
          style={{ '--i': index } as React.CSSProperties}
        >
          <i>{layer.number}</i>
          {layer.short}
        </span>
      ))}
    </div>
  );
}

export function ToolkitStage({
  active,
  selected,
  hovered,
  onHover,
  onSelect,
  onLayer,
  progressRef,
}: {
  active: number;
  selected: string | null;
  hovered: string | null;
  onHover: (name: string | null) => void;
  onSelect: (name: string | null) => void;
  onLayer: (index: number) => void;
  progressRef: React.MutableRefObject<number>;
}) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(true);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSupported(hasWebGL());
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSelect(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, onSelect]);

  const match = techByName(selected);
  const tech = match?.tech ?? null;
  const techLayer = match?.layer ?? toolkitLayers[active];
  const layer = toolkitLayers[active];
  const live = supported !== false && !reduced;

  return (
    <div className="tks-stage">
      <div className="stage" ref={frameRef}>
        <span className="stage-corner stage-corner--tl" aria-hidden="true" />
        <span className="stage-corner stage-corner--tr" aria-hidden="true" />
        <span className="stage-corner stage-corner--bl" aria-hidden="true" />
        <span className="stage-corner stage-corner--br" aria-hidden="true" />

        <div className="stage-canvas">
          {live ? (
            <Suspense fallback={<StackFallback active={active} />}>
              <ToolkitScene
                active={active}
                selected={selected}
                hovered={hovered}
                onHover={onHover}
                onSelect={onSelect}
                scrollRef={progressRef}
                compact={window.innerWidth < 820}
                paused={!inView}
              />
            </Suspense>
          ) : (
            <StackFallback active={active} />
          )}
        </div>

        <div className="stage-hud">
          <span>Fig. 02 — layer stack</span>
          <span className="stage-live">
            <i data-live={live && inView ? 'true' : 'false'} aria-hidden="true" />
            {live ? 'WebGL · interactive' : 'Static stack'}
          </span>
        </div>

        {tech ? (
          <div className="stage-panel" role="dialog" aria-label={`${tech.name} — explanation`}>
            <button
              type="button"
              className="stage-panel-close"
              onClick={() => onSelect(null)}
              aria-label="Close explanation"
            >
              <X size={13} aria-hidden="true" />
            </button>
            <p className="stage-panel-kicker">
              {techLayer.number} · {statusLabels[tech.status]}
            </p>
            <h3 className="stage-panel-title">{tech.name}</h3>
            <p className="stage-panel-body">{tech.role}</p>
            {tech.related?.length ? (
              <p className="stage-panel-foot">Works with {tech.related.join(' · ')}</p>
            ) : null}
          </div>
        ) : (
          <p className="stage-caption">
            <b>
              {layer.number} · {layer.title}
            </b>
            <span>{hovered ? `Hovering ${hovered} — click to inspect` : layer.role}</span>
          </p>
        )}
      </div>
    </div>
  );
}
