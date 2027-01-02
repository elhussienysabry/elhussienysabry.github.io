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
        lede="Six projects with the decisions, documentation and trade-offs left in. Read More opens the project page. Source Code opens the GitHub repository."
        meta={
          <>
            <b>{String(projects.length).padStart(2, '0')} projects</b>
            <br />
            {String(builds).padStart(2, '0')} build projects · {String(systems).padStart(2, '0')} systems project
            <br />
            docs · design · reproducible setup
          </>
        }
      />

      <ProjectExplorer />
    </PageShell>
  );
}
