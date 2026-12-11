import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { layerTechs, statusLabels, toolkitLayers } from '@/data/toolkit';
import { ToolkitStage } from '@/three/toolkit/ToolkitStage';

/**
 * The toolkit as one stack of nine layers. The left stage is a live 3D model:
 * scroll moves the camera down the stack, and the layer near the reading line
 * becomes active. Every technology on the right is also a 3D object: hover to
 * identify, click to select and read its role.
 */
export function ToolkitIndex() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef(0);

  const setActiveIndex = useCallback((index: number) => {
    setActive(index);
    setSelected(null);
  }, []);

  // The layer nearest the reading line is the active one.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      const line = window.innerHeight * 0.42;
      const compact = window.matchMedia('(max-width: 819px)').matches;

      const rows = rowRefs.current;
      let best = -1;
      let bestDistance = Number.POSITIVE_INFINITY;
      rows.forEach((row, index) => {
        if (!row) return;
        const distance = Math.abs(row.getBoundingClientRect().top - line);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      if (!compact && best >= 0) {
        setActive((current) => (current === best ? current : best));
      }

      const rect = track.getBoundingClientRect();
      const raw = (line - rect.top) / Math.max(1, rect.height * 0.5);
      progressRef.current = Math.min(1, Math.max(0, raw));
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

  const jumpTo = (index: number) => {
    const row = rowRefs.current[index];
    setActiveIndex(index);
    if (!row) return;
    const compact = window.matchMedia('(max-width: 819px)').matches;
    const line = window.innerHeight * (compact ? 0.18 : 0.42);
    const top = row.getBoundingClientRect().top + window.scrollY - line;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const select = useCallback((name: string | null) => {
    setSelected(name);
    if (!name) return;
    const index = toolkitLayers.findIndex((layer) =>
      layerTechs(layer).some((tech) => tech.name === name),
    );
    if (index >= 0) setActive(index);
    const row = rowRefs.current[index];
    if (row) {
      const line = window.innerHeight * 0.42;
      const top = row.getBoundingClientRect().top + window.scrollY - line;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const layer = toolkitLayers[active];
  const techs = layerTechs(layer);

  return (
    <div className="tks" ref={trackRef}>
      <div className="tks-visual">
        <div className="tks-sticky">
          <ToolkitStage
            active={active}
            selected={selected}
            hovered={hovered}
            onHover={setHovered}
            onSelect={select}
            onLayer={jumpTo}
            progressRef={progressRef}
          />

          <div className="tks-detail">
            <p className="tks-role">{layer.role}</p>
            <div className="tks-chips">
              {techs.map((tech) => (
                <button
                  key={tech.name}
                  type="button"
                  className="tks-chip"
                  data-status={tech.status}
                  data-on={selected === tech.name || hovered === tech.name ? 'true' : 'false'}
                  aria-pressed={selected === tech.name}
                  onPointerEnter={() => setHovered(tech.name)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(tech.name)}
                  onBlur={() => setHovered(null)}
                  onClick={() => setSelected(selected === tech.name ? null : tech.name)}
                >
                  <i data-s={tech.status} aria-hidden="true" />
                  {tech.name}
                  <span className="sr-only"> · {statusLabels[tech.status]}</span>
                </button>
              ))}
            </div>
            <p className="tks-focus">
              {layer.focus.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
            <a href="#projects" className="tks-link">
              Where this layer shows up
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="tks-index">
        {toolkitLayers.map((entry, index) => {
          const isActive = index === active;
          return (
            <div
              key={entry.id}
              className="tks-row"
              data-on={isActive ? 'true' : 'false'}
              ref={(node) => {
                rowRefs.current[index] = node;
              }}
            >
              <button
                type="button"
                className="tks-head"
                aria-pressed={isActive}
                onClick={() => jumpTo(index)}
              >
                <span className="tks-n">{entry.number}</span>
                <span className="tks-title">{entry.title}</span>
                <span className="tks-count">
                  {String(layerTechs(entry).length).padStart(2, '0')} tools
                </span>
              </button>
            </div>
          );
        })}
        <p className="tks-hint">
          Scroll to move the camera through the stack. Each row brings its layer forward.
        </p>
      </div>
    </div>
  );
}
