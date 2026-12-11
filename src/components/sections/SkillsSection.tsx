import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { ToolkitIndex } from '@/components/toolkit/ToolkitIndex';
import { layerTechCount, toolkitLayers } from '@/data/toolkit';

const totalTools = toolkitLayers.reduce((sum, layer) => sum + layerTechCount(layer), 0);

export function SkillsSection() {
  return (
    <Section
      id="skills"
      index="02"
      kicker="Toolkit"
      title={
        <>
          Tools I use, <em>and why.</em>
        </>
      }
      lede="Nine layers of one data ecosystem, from ingestion to serving. Scroll to travel the stack, then hover or click a technology on the model to read its role."
      meta={
        <>
          {String(toolkitLayers.length).padStart(2, '0')} layers
          <br />
          <b>{totalTools} catalogue entries</b>
          <br />
          One ecosystem
        </>
      }
    >
      <ToolkitIndex />

      <div className="tki-foot">
        <span>
          Hands-on = used in a project on this site · learning · exploring. No tool is listed as
          hands-on without project evidence.
        </span>
        <a href="#projects" className="link-u">
          See the projects
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
