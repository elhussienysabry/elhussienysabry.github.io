import React from 'react';
import { architectureFlows, architectureNodes } from './architecture';

export function ArchitectureMap() {
  const [selectedId, setSelectedId] = React.useState(architectureNodes[0].id);
  const selected = architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[0];

  return (
    <div className="mzn-arch-live">
      <div className="mzn-arch-board" aria-label="MIZAN architecture components">
        {architectureNodes.map((node) => {
          const active = node.id === selected.id;
          return (
            <button
              key={node.id}
              type="button"
              className="mzn-arch-node"
              aria-pressed={active}
              onClick={() => setSelectedId(node.id)}
            >
              <span>{node.layer}</span>
              <b>{node.name}</b>
            </button>
          );
        })}
      </div>

      <ol className="mzn-arch-flow" aria-label="Data-flow relationships">
        {architectureFlows.map((flow) => (
          <li key={`${flow.from}-${flow.to}`}>
            <span>{architectureNodes.find((node) => node.id === flow.from)?.name}</span>
            <i aria-hidden="true">→</i>
            <span>{architectureNodes.find((node) => node.id === flow.to)?.name}</span>
            <small>{flow.label}</small>
          </li>
        ))}
      </ol>

      <article className="mzn-arch-detail" aria-live="polite">
        <p className="mzn-kicker">{selected.layer}</p>
        <h3>{selected.name}</h3>
        <dl>
          <div>
            <dt>Responsibility</dt>
            <dd>{selected.responsibility}</dd>
          </div>
          <div>
            <dt>Inputs</dt>
            <dd>{selected.inputs}</dd>
          </div>
          <div>
            <dt>Outputs</dt>
            <dd>{selected.outputs}</dd>
          </div>
          <div>
            <dt>Dependencies</dt>
            <dd>{selected.dependencies}</dd>
          </div>
          <div>
            <dt>Implementation</dt>
            <dd>{selected.implementation}</dd>
          </div>
        </dl>
        <ul className="mzn-stack">
          {selected.technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {selected.href && (
          <a href={selected.href} target="_blank" rel="noopener noreferrer" className="mzn-inline-link">
            Open this area in the repository
          </a>
        )}
      </article>
    </div>
  );
}
