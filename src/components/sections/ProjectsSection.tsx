import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/Components';
import { ProjectExplorer } from '@/components/projects/ProjectExplorer';
import { projects } from '@/data/portfolio';
import { Link } from '@/lib/router';

/**
 * Selected work on the home page: a short teaser with the shared explorer.
 * The full page at /projects lists the same records.
 */
export function ProjectsSection() {
  return (
    <Section
      id="projects"
      index="03"
      kicker="Selected work"
      title={
        <>
          Things I built, <em>with the notes left in.</em>
        </>
      }
      lede="Each card has two actions: Read More opens the project page, and Source Code opens the GitHub repository."
      meta={
        <>
          <b>{String(projects.length).padStart(2, '0')} projects</b>
          <br />
          docs · design
          <br />
          reproducible setup
        </>
      }
    >
      <ProjectExplorer />

      <p className="work-more">
        <Link href="/projects" className="link-u">
          Open the full project archive
          <ArrowUpRight size={12} aria-hidden="true" />
        </Link>
      </p>
    </Section>
  );
}
