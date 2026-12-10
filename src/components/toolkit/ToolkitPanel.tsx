import React from 'react';
import {
  Database, Cpu, Workflow, HardDrive, BarChart3, Container, BookOpen,
  Cloud, Layers, Radio, Info, X, ArrowUpRight, ChevronDown,
} from 'lucide-react';
import type { SkillStatus, ToolkitLayer, ToolkitTech } from '@/data/toolkit';
import { layerTechCount, statusLabels } from '@/data/toolkit';

const iconMap: Record<string, React.ElementType> = {
  database: Database,
  cpu: Cpu,
  workflow: Workflow,
  'hard-drive': HardDrive,
  'bar-chart-3': BarChart3,
  container: Container,
  'book-open': BookOpen,
  cloud: Cloud,
  layers: Layers,
  radio: Radio,
};

function StatusDot({ status }: { status: SkillStatus }) {
  return <span className={`tk-dot tk-dot--${status}`} aria-hidden="true" />;
}

interface TechButtonProps {
  tech: ToolkitTech;
  accent: string;
  selected: boolean;
  onSelect: (name: string) => void;
}

function TechButton({ tech, accent, selected, onSelect }: TechButtonProps) {
  return (
    <button
      type="button"
      className="tk-skill"
      aria-pressed={selected}
      aria-label={`${tech.name} — ${statusLabels[tech.status].toLowerCase()}`}
      title={`${tech.name} — ${statusLabels[tech.status]}`}
      style={{ '--tk-accent': accent } as React.CSSProperties}
      onClick={() => onSelect(tech.name)}
    >
      <StatusDot status={tech.status} />
      {tech.name}
    </button>
  );
}

interface PanelProps {
  layer: ToolkitLayer;
  activeTech: ToolkitTech | null;
  onSelect: (name: string) => void;
  onClear: () => void;
  compact?: boolean;
  /** Compact only: the layer body is open. */
  open?: boolean;
  /** Compact only: called by the header row. */
  onToggle?: () => void;
}

/** The information panel for the active layer. */
export function ToolkitPanel({ layer, activeTech, onSelect, onClear, compact = false, open = true, onToggle }: PanelProps) {
  const Icon = iconMap[layer.icon] || Database;
  const count = layerTechCount(layer);
  const grouped = layer.groups.length > 1;

  return (
    <article
      className={`tk-panel${compact ? ' tk-panel--compact' : ''}`}
      data-open={compact ? (open ? 'true' : 'false') : undefined}
      style={{ '--tk-accent': layer.color } as React.CSSProperties}
      aria-labelledby={`tk-layer-${layer.id}-title`}
    >
      <div className="tk-panel-grid" aria-hidden="true" />
      <span className="tk-panel-figure" aria-hidden="true">
        {layer.number}
      </span>

      {compact ? (
        <button
          type="button"
          className="tk-layer-row"
          aria-expanded={open}
          aria-controls={`tk-layer-${layer.id}-body`}
          onClick={onToggle}
        >
          <span className="tk-icon" aria-hidden="true">
            <Icon size={16} />
          </span>
          <span className="tk-row-main">
            <span className="tk-row-number">Layer {layer.number}</span>
            <span className="tk-row-title">{layer.title}</span>
          </span>
          <span className="tk-row-count">{count}</span>
          <ChevronDown size={15} className="tk-chevron" aria-hidden="true" />
        </button>
      ) : (
        <header className="tk-panel-head">
          <span className="tk-icon" aria-hidden="true">
            <Icon size={17} />
          </span>
          <span className="tk-kicker">
            Layer <strong>{layer.number}</strong>
          </span>
          <span className="tk-count">
            {count} {count === 1 ? 'technology' : 'technologies'}
          </span>
        </header>
      )}

      {(!compact || open) && (
      <div className="tk-panel-body" id={`tk-layer-${layer.id}-body`}>
      <h3 className="tk-title" id={`tk-layer-${layer.id}-title`}>
        {layer.title}
      </h3>
      <p className="tk-desc">{layer.description}</p>

      <div className="tk-groups">
        {layer.groups.map((group, groupIndex) => (
          <div className="tk-group" key={group.label ?? `group-${groupIndex}`}>
            {grouped && group.label && <span className="tk-group-label">{group.label}</span>}
            <ul className="tk-skills">
              {group.techs.map((tech) => (
                <li key={`${group.label ?? ''}-${tech.name}`}>
                  <TechButton
                    tech={tech}
                    accent={layer.color}
                    selected={activeTech?.name === tech.name}
                    onSelect={onSelect}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* One fixed-height dock: layer focus by default, technology detail on select. */}
      <div className="tk-dock" data-idle={activeTech ? undefined : ''}>
        {activeTech ? (
          <div className="tk-detail" aria-live="polite">
            <div className="tk-detail-head">
              <span className="tk-detail-name">
                <StatusDot status={activeTech.status} />
                {activeTech.name}
              </span>
              <span className="tk-detail-status">{statusLabels[activeTech.status]}</span>
              <button type="button" className="tk-detail-close" onClick={onClear} aria-label="Close technology detail">
                <X size={12} />
              </button>
            </div>
            <p className="tk-detail-role">{activeTech.role}</p>
            {activeTech.useCase && (
              <p className="tk-detail-use">
                <span>In practice</span> {activeTech.useCase}
              </p>
            )}
            {activeTech.related && activeTech.related.length > 0 && (
              <p className="tk-detail-related">
                <span>Works with</span> {activeTech.related.join(' · ')}
              </p>
            )}
          </div>
        ) : (
          <div className="tk-focus">
            <p className="tk-focus-label">
              <Info size={12} aria-hidden="true" />
              Architectural focus
            </p>
            <p className="tk-focus-text">{layer.role}</p>
            <ul className="tk-focus-chips">
              {layer.focus.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <p className="tk-legend">
        <span>
          <StatusDot status="hands-on" /> Hands-on
        </span>
        <span>
          <StatusDot status="learning" /> Learning
        </span>
        <span>
          <StatusDot status="exploring" /> Exploring
        </span>
        <a className="tk-legend-link" href="#projects">
          Evidence
          <ArrowUpRight size={11} aria-hidden="true" />
        </a>
      </p>
      </div>
      )}
    </article>
  );
}
