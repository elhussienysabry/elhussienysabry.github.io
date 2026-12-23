import React from 'react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { ProjectExplorer } from '@/components/projects/ProjectExplorer';
import { projects } from '@/data/portfolio';

export function ProjectsPage() {
  const systems = projects.filter((project) => project.category === 'systems').length;
  const builds = projects.length - systems;

  return (
    <PageShell>
      <PageHeader
        kicker="Work · archive 03"
        title={
          <>
            Every project, <em>with the notes.</em>
          </>
        }
        lede="Six projects and studies with the decisions, documentation and trade-offs left in. Open a card to read the project notes — sourced from the repository."
        meta={
          <>
            <b>{String(projects.length).padStart(2, '0')} projects</b>
            <br />
            {String(builds).padStart(2, '0')} build projects · {String(systems).padStart(2, '0')} systems design study
            <br />
            docs · design · reproducible setup
          </>
        }
      />

      <ProjectExplorer />
    </PageShell>
  );
}
