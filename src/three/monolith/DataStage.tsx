import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';

const DataMonolith = lazy(() =>
  import('./DataMonolith').then((module) => ({ default: module.DataMonolith })),
);

const plates = [
  { label: 'Raw', title: 'Landed files', note: 'CSV · JSON · Parquet' },
  { label: 'Stage', title: 'Typed and deduplicated', note: 'Schema checks · drift' },
  { label: 'Model', title: 'Modelled with dbt', note: 'Tests · snapshots' },
  { label: 'Mart', title: 'Business tables', note: 'Facts · dimensions' },
  { label: 'Serve', title: 'Dashboards and extracts', note: 'SQL · Streamlit' },
];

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

/** Static plate drawing used while the renderer loads and on low-power devices. */
function PlateFallback({ active }: { active: number }) {
  return (
    <div className="stage-static" aria-hidden="true">
      {plates.map((plate, index) => (
        <div
          key={plate.label}
          className="stage-static-plate"
          data-on={active === index ? 'true' : 'false'}
          data-served={index === plates.length - 1 ? 'true' : 'false'}
          style={{ '--i': index } as React.CSSProperties}
        >
          <span>{plate.label}</span>
        </div>
      ))}
    </div>
  );
}

export function DataStage() {
  const [active, setActive] = useState(plates.length - 1);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const spreadRef = useRef(0);

  useEffect(() => {
    setSupported(hasWebGL());
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  // Render only while the stage is on screen.
  useEffect(() => {
    const node = frameRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Scroll drives the plate gap. One rAF write, no React renders.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const node = frameRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const progress = 1 - Math.min(1, Math.max(0, (rect.top + rect.height) / (window.innerHeight + rect.height)));
      spreadRef.current = progress;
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
            <Suspense fallback={<PlateFallback active={active} />}>
              <DataMonolith
                active={active}
                spreadRef={spreadRef}
                lowPower={window.innerWidth < 900}
                compact={window.innerWidth < 700}
                paused={!inView}
              />
            </Suspense>
          ) : (
            <PlateFallback active={active} />
          )}
        </div>

        <div className="stage-hud">
          <span>Fig. 01 — data monolith</span>
          <span className="stage-live">
            <i data-live={live && inView ? 'true' : 'false'} aria-hidden="true" />
            {live ? 'WebGL · live' : 'Static view'}
          </span>
        </div>

        <p className="stage-caption">
          <b>{plates[active].title}</b>
          <span>{plates[active].note}</span>
        </p>
      </div>

      <div className="stage-catalog" role="group" aria-label="Data layers">
        {plates.map((plate, index) => (
          <button
            key={plate.label}
            type="button"
            className="stage-item"
            data-on={active === index ? 'true' : 'false'}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <span className="n">0{index + 1}</span>
            <span className="t">{plate.title}</span>
            <span className="c">{plate.note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
