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
          Things I built, <em>and studied.</em>
        </>
      }
      lede="Real projects and design studies with the engineering decisions left in. Pull the clip and the notes open in place."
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
