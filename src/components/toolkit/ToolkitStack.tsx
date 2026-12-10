import React from 'react';
import {
  motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion';
import { toolkitLayers, layerTechs, layerTechCount } from '@/data/toolkit';
import { ToolkitPanel } from './ToolkitPanel';
import { ToolkitCylinder } from './ToolkitCylinder';
import '@/styles/toolkit.css';

const TOTAL = toolkitLayers.length;
const LAST = TOTAL - 1;
/** Scroll distance per layer, in viewport heights. Nine layers, so keep it tight. */
const STEP_VH = 12;

/** True only above the desktop breakpoint. Re-renders once per breakpoint change. */
function useDesktopStage(): boolean {
  const [desktop, setDesktop] = React.useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  );

  React.useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = () => setDesktop(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return desktop;
}

function techInLayer(layerIndex: number, name: string | null) {
  if (!name) return null;
  return layerTechs(toolkitLayers[layerIndex]).find((tech) => tech.name === name) ?? null;
}

interface StackProps {
  activeSkill: string | null;
  onSelect: (name: string) => void;
}

/** Desktop: pinned cylinder, scroll raises each segment in turn. */
function ScrollStage({ activeSkill, onSelect }: StackProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 40,
    mass: 0.32,
    restDelta: 0.0004,
  });

  // One state update per layer: the deck does not re-render while scrolling.
  useMotionValueEvent(progress, 'change', (value) => {
    const next = Math.min(LAST, Math.max(0, Math.round(value * LAST)));
    setActiveIndex((current) => (current === next ? current : next));
  });

  const fill = useTransform(progress, [0, 1], [0, 1]);

  const jumpTo = React.useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + (index / LAST) * distance, behavior: 'smooth' });
  }, []);

  const layer = toolkitLayers[activeIndex];
  const activeTech = techInLayer(activeIndex, activeSkill);
  const clear = React.useCallback(() => {
    if (activeSkill) onSelect(activeSkill);
  }, [activeSkill, onSelect]);

  return (
    <div className="tk">
      <div
        className="tk-track"
        ref={trackRef}
        style={{ height: `calc(100svh + ${LAST * STEP_VH}svh)` }}
      >
        <div className="tk-sticky">
          <div className="tk-inner">
            <div className="tk-cyl-col">
              <div className="tk-railhead">
                <span className="tk-railhead-label">Ecosystem stack</span>
                <span className="tk-railhead-count">
                  <b>{layer.number}</b> / {String(TOTAL).padStart(2, '0')}
                </span>
              </div>
              <ToolkitCylinder progress={progress} activeIndex={activeIndex} />
            </div>

            <div className="tk-right">
              <div className="tk-panel-card">
                <ToolkitPanel
                  layer={layer}
                  activeTech={activeTech}
                  onSelect={onSelect}
                  onClear={clear}
                />
              </div>

              <div className="tk-markers" role="group" aria-label="Jump to a toolkit layer">
                {toolkitLayers.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className="tk-marker"
                    data-active={activeIndex === index ? 'true' : 'false'}
                    style={{ '--tk-accent': item.color } as React.CSSProperties}
                    onClick={() => jumpTo(index)}
                    aria-label={`Jump to layer ${item.number}: ${item.title}`}
                    aria-current={activeIndex === index ? 'true' : undefined}
                  >
                    {item.number}
                    <span className="tk-marker-seg" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="tk-hint">
                <span>{layer.short}</span>
                <span className="tk-hint-line" aria-hidden="true">
                  <motion.span className="tk-hint-fill" style={{ scaleX: fill }} />
                </span>
                <span>Scroll to raise the next layer</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The cylinder is decorative; this list keeps every layer readable to assistive tech. */}
      <div className="sr-only">
        <h3>Toolkit by layer</h3>
        {toolkitLayers.map((item) => (
          <div key={`sr-${item.id}`}>
            <p>
              Layer {item.number}: {item.title}. {item.description} {layerTechCount(item)} technologies.
            </p>
            <ul>
              {layerTechs(item).map((tech) => (
                <li key={tech.name}>
                  {tech.name} ({tech.status})
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tablet, mobile and reduced motion: the same nine layers, read top to bottom. */
function StackedLayers({ activeSkill, onSelect }: StackProps) {
  // One layer open at a time: nine full panels would make the section four
  // screens tall on a phone.
  const [openId, setOpenId] = React.useState<string>(toolkitLayers[0].id);

  return (
    <div className="tk">
      <div className="tk-stack-list">
        {toolkitLayers.map((layer, index) => {
          const activeTech = techInLayer(index, activeSkill);
          const open = openId === layer.id;
          return (
            <motion.div
              key={layer.id}
              className="tk-stack-item"
              data-open={open ? 'true' : 'false'}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="tk-stack-marker" aria-hidden="true">
                {layer.number}
              </span>
              <ToolkitPanel
                layer={layer}
                activeTech={activeTech}
                onSelect={onSelect}
                onClear={() => activeSkill && onSelect(activeSkill)}
                compact
                open={open}
                onToggle={() => setOpenId((current) => (current === layer.id ? '' : layer.id))}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export function ToolkitStack({ activeSkill, onSelect }: StackProps) {
  const reduced = useReducedMotion();
  const desktop = useDesktopStage();

  if (!desktop || reduced) {
    return <StackedLayers activeSkill={activeSkill} onSelect={onSelect} />;
  }

  return <ScrollStage activeSkill={activeSkill} onSelect={onSelect} />;
}
