import React, { Suspense, lazy, useCallback, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { HERO_NODES, type NodeKey } from './nodes';
import { useEscape, useField, useScrollProgress } from '../field/useField';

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

/**
 * Plan drawing of the same platform: shown before the renderer loads, on low
 * power devices, and when the user prefers reduced motion. It is drawn on the
 * page, not in a panel, so the section keeps its shape either way.
 */
function PlanFallback({ active }: { active: NodeKey | null }) {
  return (
    <div className="field-plan" aria-hidden="true">
      <span className="field-plan-rail" />
      {HERO_NODES.map((node) => (
        <span
          key={node.key}
          className="field-plan-node"
          data-on={active === node.key ? 'true' : 'false'}
          style={{
            left: `${((node.position[0] + 3.2) / 6.6) * 100}%`,
            top: `${44 + node.position[1] * 13}%`,
          }}
        >
          <i />
          {node.label}
        </span>
      ))}
    </div>
  );
}

export function InfraStage() {
  const [selected, setSelected] = useState<NodeKey | null>(null);
  const [hovered, setHovered] = useState<NodeKey | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const { live, inView, compact } = useField(frameRef);
  const scrollRef = useScrollProgress(frameRef);

  const node = selected ? HERO_NODES.find((entry) => entry.key === selected) ?? null : null;
  const shown = node ?? (hovered ? HERO_NODES.find((entry) => entry.key === hovered) ?? null : null);

  const close = useCallback(() => setSelected(null), []);
  useEscape(Boolean(selected), close);

  const select = useCallback((key: NodeKey | null) => {
    setSelected(key);
    setHovered(null);
  }, []);

  return (
    <>
      <div className="hero-veil" aria-hidden="true" />

      <div className="hero-field" ref={frameRef}>
        <div className="field-canvas">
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

        {selected && node ? (
          <aside className="field-note" role="dialog" aria-label={`${node.title} — explanation`}>
            <button
              type="button"
              className="field-note-close"
              onClick={close}
              aria-label="Close explanation"
            >
              <X size={13} aria-hidden="true" />
            </button>
            <p className="field-note-kicker">
              {node.index} · {node.note}
            </p>
            <h3 className="field-note-title">{node.title}</h3>
            <p className="field-note-body">{node.role}</p>
            <p className="field-note-foot">Connects to {CONNECTIONS[node.key].join(' · ')}</p>
          </aside>
        ) : null}
      </div>

      <div className="hero-legend" role="group" aria-label="Infrastructure parts">
        <p className="hero-legend-lead">
          <b>{shown ? shown.title : 'Data infrastructure'}</b>
          <span>
            {shown
              ? shown.role
              : compact
                ? 'Tap a part to inspect · drag to orbit'
                : 'Drag to orbit · hover a part · click to inspect'}
          </span>
        </p>
        {HERO_NODES.map((entry) => (
          <button
            key={entry.key}
            type="button"
            className="hero-legend-item"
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
    </>
  );
}
