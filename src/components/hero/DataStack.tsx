import React from 'react';

/**
 * The hero object: one dataset drawn as five stacked planes, from raw files to
 * the served table. It is built with CSS 3D transforms only, so it stays sharp,
 * weighs nothing to download, and animates on the compositor.
 *
 * The planes are a real reference: they mirror the lakehouse stages of the
 * RetailFlow project (raw files → validation → dbt models → marts → serving).
 */

type Plane = {
  label: string;
  title: string;
  note: string;
};

const planes: Plane[] = [
  { label: 'Raw', title: 'Landed files', note: 'CSV · JSON · Parquet' },
  { label: 'Stage', title: 'Typed and deduplicated', note: 'Schema checks · drift' },
  { label: 'Model', title: 'Modelled with dbt', note: 'Tests · snapshots' },
  { label: 'Mart', title: 'Business tables', note: 'Facts · dimensions' },
  { label: 'Serve', title: 'Dashboards and extracts', note: 'SQL · Streamlit' },
];

export function DataStack() {
  const objectRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef(0);
  const [active, setActive] = React.useState(4);

  React.useEffect(() => {
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const ny = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;

    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      const object = objectRef.current;
      if (!object) return;
      object.style.setProperty('--tx', `${nx * 5}deg`);
      object.style.setProperty('--ty', `${-ny * 4}deg`);
    });
  };

  const handlePointerLeave = () => {
    const object = objectRef.current;
    if (!object) return;
    object.style.setProperty('--tx', '0deg');
    object.style.setProperty('--ty', '0deg');
  };

  return (
    <div className="ds" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <div className="ds-scene" aria-hidden="true">
        <div className="ds-object" ref={objectRef}>
          {planes.map((plane, index) => (
            <div
              key={plane.label}
              className="ds-plate"
              data-label={plane.label}
              data-on={active === index ? 'true' : 'false'}
              data-served={index === planes.length - 1 ? 'true' : 'false'}
              style={{ '--i': index } as React.CSSProperties}
            >
              {index === planes.length - 1 && <span className="ds-keyline" />}
            </div>
          ))}
        </div>
      </div>

      <p className="ds-foot">
        <span>One dataset · five planes</span>
        <span>Lakehouse reference</span>
      </p>

      <div className="ds-catalog" role="group" aria-label="Data layers">
        {planes.map((plane, index) => (
          <button
            key={plane.label}
            type="button"
            className="ds-item"
            data-on={active === index ? 'true' : 'false'}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <span className="n">0{index + 1}</span>
            <span className="t">{plane.title}</span>
            <span className="c">{plane.note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
