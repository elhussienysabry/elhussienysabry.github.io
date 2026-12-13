import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { toolkitLayers, layerTechs, statusLabels, type ToolkitTech } from '@/data/toolkit';

/**
 * The toolkit as a catalogue: nine layers, each one expandable.
 * Technologies are listed as mono entries; selecting one shows what it does in
 * the layer. Status is honest: hands-on, learning, or exploring.
 */
export function ToolkitIndex() {
  const [openId, setOpenId] = useState<string>(toolkitLayers[0].id);
  const [selected, setSelected] = useState<ToolkitTech | null>(null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? '' : id));
    setSelected(null);
  };

  return (
    <div className="tki-layout">
      <aside className="tki-tower" aria-hidden="true">
        <div className="tki-tower-inner">
          {toolkitLayers.map((layer, index) => (
            <span
              key={layer.id}
              className="tki-tower-plate"
              data-on={openId === layer.id ? 'true' : 'false'}
              style={{ '--i': index } as React.CSSProperties}
            >
              <i>{layer.number}</i>
            </span>
          ))}
        </div>
        <p className="tki-tower-label">{toolkitLayers.length} layers · exploded view</p>
      </aside>

      <div className="tki">
      {toolkitLayers.map((layer) => {
        const techs = layerTechs(layer);
        const open = openId === layer.id;

        return (
          <div
            className="tki-row"
            key={layer.id}
            data-open={open ? 'true' : 'false'}
            style={{ '--layer': layer.color } as React.CSSProperties}
          >
            <button
              type="button"
              className="tki-head"
              aria-expanded={open}
              aria-controls={`layer-${layer.id}`}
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

            <div className="tki-body" id={`layer-${layer.id}`}>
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
                    {selected && (
                      <div className="tki-note">
                        <b>
                          {selected.name} · {statusLabels[selected.status]}
                        </b>
                        {selected.role}
                        {selected.useCase ? ` ${selected.useCase}` : ''}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="tki-techs">
                      {techs.map((tech) => (
                        <button
                          type="button"
                          key={tech.name}
                          className="tki-tech"
                          data-status={tech.status}
                          data-on={selected?.name === tech.name ? 'true' : 'false'}
                          aria-pressed={selected?.name === tech.name}
                          title={`${tech.name} · ${statusLabels[tech.status]}`}
                          onClick={() =>
                            setSelected((current) => (current?.name === tech.name ? null : tech))
                          }
                        >
                          <i data-s={tech.status} aria-hidden="true" />
                          {tech.name}
                          <span className="sr-only">{statusLabels[tech.status]}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        })}
      </div>
    </div>
  );
}
