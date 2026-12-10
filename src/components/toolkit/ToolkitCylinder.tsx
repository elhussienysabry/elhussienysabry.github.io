import React from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import type { MotionValue, MotionStyle } from 'framer-motion';
import { toolkitLayers } from '@/data/toolkit';

/**
 * The cylinder: nine ring segments stacked on one axis.
 *
 * Every segment keeps its place in the barrel. Scroll lifts the active ring and
 * turns the barrel once per layer change; nothing is measured per frame. The
 * 108 facets are static CSS transforms with static light baked in, so each
 * frame is a compositor update.
 */

const FACETS = 12;
const RADIUS = 112;
const RING_H = 38;
const STEP = 38;
const FACET_W = 2 * RADIUS * Math.tan(Math.PI / FACETS);
const LAST = toolkitLayers.length - 1;
/** Vertical offset of a ring from the centre of the barrel. */
const ringY = (index: number) => (index - LAST / 2) * STEP;

/**
 * Facet light, computed once. A facet faces the viewer at cos = 1 and turns
 * away at cos = -1: the lit side gets a white top edge, the dark side a soft
 * black veil, and the front edge a narrow specular line.
 */
const facets = Array.from({ length: FACETS }, (_, index) => {
  const angle = (index * 2 * Math.PI) / FACETS;
  const facing = Math.max(0, Math.cos(angle));
  const diffuse = 0.24 + 0.76 * facing ** 1.2;
  const specular = 0.24 * facing ** 26;
  const shade = 0.38 * (1 - diffuse);

  return {
    key: index,
    transform: `rotateY(${(index * 360) / FACETS}deg) translateZ(${RADIUS}px)`,
    backgroundImage: `linear-gradient(180deg, rgba(255,255,255,${(0.1 * diffuse + specular).toFixed(3)}) 0%, rgba(255,255,255,0) 34%, rgba(0,0,0,${(0.1 + 0.16 * (1 - diffuse)).toFixed(3)}) 100%)`,
    boxShadow: `inset 0 0 0 999px rgba(0,0,0,${shade.toFixed(3)})`,
  };
});

/** How close a ring is to the focus point, from 0 (far) to 1 (focused). */
const near = (progress: number, index: number) => {
  const position = Math.min(LAST, Math.max(0, progress * LAST));
  return Math.max(0, 1 - Math.abs(position - index));
};

function Ring({ index, progress, active }: { index: number; progress: MotionValue<number>; active: boolean }) {
  // Only the active ring leaves the barrel surface. One cheap transform.
  const lift = useTransform(progress, (value) => 5 + 16 * near(value, index));
  const scale = useTransform(progress, (value) => 1 + 0.018 * near(value, index));

  return (
    <motion.div
      className="tk-ring"
      data-active={active ? 'true' : 'false'}
      style={{
        y: ringY(index),
        z: lift,
        scale,
        '--tk-accent': toolkitLayers[index].color,
      } as MotionStyle}
    >
      {facets.map((facet) => (
        <span
          key={facet.key}
          className="tk-ring-facet"
          style={{
            transform: facet.transform,
            backgroundImage: facet.backgroundImage,
            boxShadow: facet.boxShadow,
          }}
        />
      ))}
    </motion.div>
  );
}

interface CylinderProps {
  progress: MotionValue<number>;
  activeIndex: number;
}

export function ToolkitCylinder({ progress, activeIndex }: CylinderProps) {
  // The barrel turns once per layer change, not on every scroll frame: a
  // continuous rotation would re-composite all 108 facets on every frame.
  const rotateY = useMotionValue(-6);

  React.useEffect(() => {
    const controls = animate(rotateY, -6 + activeIndex * 1.4, {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [activeIndex, rotateY]);

  return (
    <div className="tk-stage" aria-hidden="true">
      <div className="tk-cyl">
        <div className="tk-cyl-cap tk-cyl-cap--top" />
        <motion.div className="tk-rotor" style={{ rotateY }}>
          {toolkitLayers.map((layer, index) => (
            <Ring
              key={layer.id}
              index={index}
              progress={progress}
              active={index === activeIndex}
            />
          ))}
        </motion.div>
        <div className="tk-cyl-cap tk-cyl-cap--bottom" />
      </div>

      <div className="tk-labels">
        {toolkitLayers.map((layer, index) => (
          <div
            key={layer.id}
            className="tk-label"
            data-active={index === activeIndex ? 'true' : 'false'}
            style={{ top: `calc(50% + ${ringY(index)}px)`, '--tk-accent': layer.color } as React.CSSProperties}
          >
            <span className="tk-label-number">{layer.number}</span>
            {index === activeIndex && <span className="tk-label-title">{layer.short}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
