import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  layerById,
  layerTechs,
  linksForLayer,
  statusLabels,
  toolkitEvidence,
  toolkitLayers,
  toolkitLinks,
  type ToolkitTech,
} from '@/data/toolkit';

const NODE_X = 20;
const NODE_GAP = 44;
const MAP_TOP = 28;
const MAP_WIDTH = 92;

function nodeY(index: number) {
  return MAP_TOP + index * NODE_GAP;
}

function linkPath(fromIndex: number, toIndex: number) {
  const y1 = nodeY(fromIndex);
  const y2 = nodeY(toIndex);
  const bend = 18 + Math.abs(toIndex - fromIndex) * 4;
  return `M ${NODE_X} ${y1} C ${NODE_X + bend} ${y1}, ${NODE_X + bend} ${y2}, ${NODE_X} ${y2}`;
}

/**
 * Interactive catalogue of the nine toolkit layers.
 * Layer content stays in toolkit.ts; this file only handles exploration.
 */
export function ToolkitIndex() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [openId, setOpenId] = useState<string>(toolkitLayers[0].id);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [selected, setSelected] = useState<{ layerId: string; tech: ToolkitTech } | null>(null);
  const [armed, setArmed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [live, setLive] = useState(false);

  const activeId = hoverId ?? openId;
  const relatedIds = useMemo(() => {
    if (!activeId) return new Set<string>();
    return new Set(
      linksForLayer(activeId)
        .flatMap((link) => [link.from, link.to])
        .filter((id) => id !== activeId),
    );
  }, [activeId]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setRevealed(true);
      return undefined;
    }

    setArmed(true);
    let intersecting = false;
    const syncLive = () => {
      setLive(intersecting && document.visibilityState === 'visible');
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        intersecting = entry.isIntersecting;
        if (entry.isIntersecting) setRevealed(true);
        syncLive();
      },
      { threshold: 0.08, rootMargin: '80px 0px' },
    );

    const onVisibility = () => syncLive();

    observer.observe(node);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (live) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [live]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
    setSelected(null);
  };

  const selectTech = (layerId: string, tech: ToolkitTech) => {
    setOpenId(layerId);
    setSelected((current) =>
      current?.tech.name === tech.name && current.layerId === layerId ? null : { layerId, tech },
    );
  };

  return (
    <div
      ref={rootRef}
      className="tki-layout"
      data-armed={armed ? 'true' : 'false'}
      data-revealed={revealed ? 'true' : 'false'}
      data-live={live ? 'true' : 'false'}
      data-active={activeId || undefined}
    >
      <aside className="tki-map" aria-label="Data ecosystem map">
        <div className="tki-map-stage">
          <svg
            ref={svgRef}
            className="tki-map-svg"
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_TOP + (toolkitLayers.length - 1) * NODE_GAP + 20}`}
            aria-hidden="true"
          >
            {toolkitLinks.map((link) => {
              const fromIndex = toolkitLayers.findIndex((layer) => layer.id === link.from);
              const toIndex = toolkitLayers.findIndex((layer) => layer.id === link.to);
              if (fromIndex < 0 || toIndex < 0) return null;
              const d = linkPath(fromIndex, toIndex);
              const activeLink = Boolean(activeId) && (activeId === link.from || activeId === link.to);
              const hot =
                activeLink ||
                (relatedIds.has(link.from) && relatedIds.has(link.to) && Boolean(activeId));
              return (
                <g key={`${link.from}-${link.to}`}>
                  <path className="tki-map-link" data-hot={hot ? 'true' : 'false'} d={d} />
                  {activeLink ? (
                    <circle className="tki-particle" r="2.1">
                      <animateMotion dur="2.6s" repeatCount="indefinite" path={d} />
                    </circle>
                  ) : null}
                </g>
              );
            })}
            {toolkitLayers.map((layer, index) => (
              <g key={layer.id} className="tki-map-node" data-on={activeId === layer.id ? 'true' : 'false'}>
                <circle cx={NODE_X} cy={nodeY(index)} r="7" style={{ stroke: layer.color }} />
                <text x={NODE_X} y={nodeY(index) + 3}>
                  {layer.number}
                </text>
              </g>
            ))}
          </svg>

          <div className="tki-map-nodes">
            {toolkitLayers.map((layer, index) => (
              <button
                key={layer.id}
                type="button"
                className="tki-map-btn"
                data-on={openId === layer.id ? 'true' : 'false'}
                data-hot={activeId === layer.id ? 'true' : 'false'}
                style={{ '--layer': layer.color, '--i': index } as React.CSSProperties}
                aria-pressed={openId === layer.id}
                aria-expanded={openId === layer.id}
                aria-controls={`layer-${layer.id}`}
                onMouseEnter={() => setHoverId(layer.id)}
                onMouseLeave={() => setHoverId(null)}
                onFocus={() => setHoverId(layer.id)}
                onBlur={() => setHoverId(null)}
                onClick={() => toggle(layer.id)}
              >
                <i>{layer.number}</i>
                <span>{layer.short}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="tki-map-label">Connected layers · not a required order</p>
      </aside>

      <div className="tki">
        {toolkitLayers.map((layer, index) => {
          const techs = layerTechs(layer);
          const open = openId === layer.id;
          const selectedTech = selected?.layerId === layer.id ? selected.tech : null;
          const evidence = selectedTech ? toolkitEvidence[selectedTech.name] : undefined;
          const selectedLayer = selectedTech ? layerById(layer.id) : null;

          return (
            <article
              className="tki-row"
              key={layer.id}
              data-open={open ? 'true' : 'false'}
              data-hot={activeId === layer.id ? 'true' : 'false'}
              data-related={relatedIds.has(layer.id) ? 'true' : 'false'}
              style={{ '--layer': layer.color, '--i': index } as React.CSSProperties}
              onMouseEnter={() => setHoverId(layer.id)}
              onMouseLeave={() => setHoverId(null)}
            >
              <button
                type="button"
                className="tki-head"
                aria-expanded={open}
                aria-controls={`layer-${layer.id}`}
                onFocus={() => setHoverId(layer.id)}
                onBlur={() => setHoverId(null)}
                onClick={() => toggle(layer.id)}
              >
                <span className="tki-n">{layer.number}</span>
                <span>
                  <span className="tki-title">{layer.title}</span>
                  <span className="tki-short">{layer.short}</span>
                </span>
                <span className="tki-count">{String(techs.length).padStart(2, '0')} tools</span>
                <Plus className="tki-caret" size={14} aria-hidden="true" />
              </button>

              <div className="tki-body" id={`layer-${layer.id}`} inert={!open}>
                <div>
                  <div className="tki-inner">
                    <div>
                      <p className="tki-desc">{layer.description}</p>
                      <p className="tki-role">{layer.role}</p>
                      <div className="tki-focus">
                        {layer.focus.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                      {linksForLayer(layer.id).length > 0 && (
                        <p className="tki-links">
                          {linksForLayer(layer.id)
                            .map((link) => {
                              const other = link.from === layer.id ? link.to : link.from;
                              const otherLayer = layerById(other);
                              return otherLayer ? `${link.label} · ${otherLayer.short}` : link.label;
                            })
                            .join('  ·  ')}
                        </p>
                      )}
                      {selectedTech && selectedLayer && (
                        <div className="tki-note" role="dialog" aria-label={`${selectedTech.name} details`}>
                          <b>
                            {selectedTech.name} · {statusLabels[selectedTech.status]}
                          </b>
                          <p>
                            <strong>What it does.</strong> {selectedTech.role}
                          </p>
                          <p>
                            <strong>Architectural role.</strong> {selectedLayer.role}
                          </p>
                          {selectedTech.useCase ? (
                            <p>
                              <strong>Practical use.</strong> {selectedTech.useCase}
                            </p>
                          ) : null}
                          {selectedTech.related?.length ? (
                            <p>
                              <strong>Related.</strong> {selectedTech.related.join(' · ')}
                            </p>
                          ) : null}
                          {evidence?.length ? (
                            <p className="tki-evidence">
                              {evidence.map((item) => (
                                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                                  {item.label}
                                </a>
                              ))}
                            </p>
                          ) : (
                            <p className="tki-evidence-none">No project link is claimed for this entry.</p>
                          )}
                          <button type="button" className="tki-note-close" onClick={() => setSelected(null)}>
                            Close
                          </button>
                        </div>
                      )}
                    </div>

                    <div>
                      {layer.groups.map((group) => (
                        <div key={group.label ?? `${layer.id}-techs`} className="tki-group">
                          {group.label ? <p className="tki-group-label">{group.label}</p> : null}
                          <div className="tki-techs">
                            {group.techs.map((tech) => (
                              <button
                                type="button"
                                key={tech.name}
                                className="tki-tech"
                                data-status={tech.status}
                                data-on={selectedTech?.name === tech.name ? 'true' : 'false'}
                                aria-pressed={selectedTech?.name === tech.name}
                                title={`${tech.name} · ${statusLabels[tech.status]}`}
                                onClick={() => selectTech(layer.id, tech)}
                              >
                                <i data-s={tech.status} aria-hidden="true" />
                                {tech.name}
                                <span className="sr-only">{statusLabels[tech.status]}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
