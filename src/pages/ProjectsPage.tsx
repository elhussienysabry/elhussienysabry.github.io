import React from 'react';
import { PageShell, PageHeader } from '@/components/layout/PageShell';
import { ProjectExplorer } from '@/components/projects/ProjectExplorer';
import { projects } from '@/data/portfolio';

export function ProjectsPage() {
  const licensed = projects.filter((project) => project.category === 'data-engineering').length;

  return (
    <PageShell>
      <PageHeader
        kicker="Work · archive 03"
        title={
          <>
            Every project, <em>with the notes.</em>
          </>
        }
        lede="Five builds with the decisions, checks and trade-offs left in. Open a card to read the build notes — the same text lives in the repository."
        meta={
          <>
            <b>{String(projects.length).padStart(2, '0')} projects</b>
            <br />
            {licensed} data platform builds
            <br />
            tests · docs · setup
          </>
        }
      />

      <ProjectExplorer />
    </PageShell>
  );
}
