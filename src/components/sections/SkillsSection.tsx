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
      lede="Nine connected layers of one data ecosystem. Hover a layer to see its relationships, click to inspect the tools, and follow the paths between ingestion, processing, storage, and serving."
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
