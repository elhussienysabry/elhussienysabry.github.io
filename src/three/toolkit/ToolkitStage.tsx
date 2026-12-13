import React, { Suspense, lazy, useCallback, useRef } from 'react';
import { X } from 'lucide-react';
import { layerTechs, statusLabels, toolkitLayers } from '@/data/toolkit';
import { useEscape, useField } from '../field/useField';

const ToolkitScene = lazy(() =>
  import('./ToolkitScene').then((module) => ({ default: module.ToolkitScene })),
);

function techByName(name: string | null) {
  if (!name) return null;
  for (const layer of toolkitLayers) {
    const found = layerTechs(layer).find((tech) => tech.name === name);
    if (found) return { tech: found, layer };
  }
  return null;
}

/** Stack drawing for reduced motion and missing WebGL. Drawn on the page. */
function StackFallback({ active }: { active: number }) {
  return (
    <div className="field-stack" aria-hidden="true">
      {toolkitLayers.map((layer, index) => (
        <span
          key={layer.id}
          className="field-stack-row"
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
  progressRef,
}: {
  active: number;
  selected: string | null;
  hovered: string | null;
  onHover: (name: string | null) => void;
  onSelect: (name: string | null) => void;
  progressRef: React.MutableRefObject<number>;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { live, inView, compact } = useField(frameRef);

  const close = useCallback(() => onSelect(null), [onSelect]);
  useEscape(Boolean(selected), close);

  const match = techByName(selected);
  const tech = match?.tech ?? null;
  const techLayer = match?.layer ?? toolkitLayers[active];
  const layer = toolkitLayers[active];

  return (
    <div className="tks-field" ref={frameRef}>
      <div className="field-canvas">
        {live ? (
          <Suspense fallback={<StackFallback active={active} />}>
            <ToolkitScene
              active={active}
              selected={selected}
              hovered={hovered}
              onHover={onHover}
              onSelect={onSelect}
              scrollRef={progressRef}
              compact={compact}
              paused={!inView}
            />
          </Suspense>
        ) : (
          <StackFallback active={active} />
        )}
      </div>

      {tech ? (
        <aside className="field-note field-note--stack" role="dialog" aria-label={`${tech.name} — explanation`}>
          <button type="button" className="field-note-close" onClick={close} aria-label="Close explanation">
            <X size={13} aria-hidden="true" />
          </button>
          <p className="field-note-kicker">
            {techLayer.number} · {statusLabels[tech.status]}
          </p>
          <h3 className="field-note-title">{tech.name}</h3>
          <p className="field-note-body">{tech.role}</p>
          {tech.related?.length ? (
            <p className="field-note-foot">Works with {tech.related.join(' · ')}</p>
          ) : null}
        </aside>
      ) : (
        <p className="tks-caption">
          <b>
            {layer.number} · {layer.title}
          </b>
          <span>{hovered ? `Hovering ${hovered} — click to inspect` : layer.role}</span>
        </p>
      )}
    </div>
  );
}
