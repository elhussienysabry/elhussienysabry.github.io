import {
  BookMarked,
  Boxes,
  ExternalLink,
  FileText,
  Github,
  Library,
  Link2,
  NotebookPen,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Callout, DocPageHeader, DocSection, DocTable } from '../DocUI';
import { REPO_URL, docUrl, resourceGroups } from '../content';

export function ResourcesPage() {
  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Reference"
        title="Resources"
        description="Official Spark documentation, project guides, notebooks, and verified external references."
        meta={
          <>
            <Badge tone="blue">Spark 4.2.1</Badge>
            <Badge tone="green">Verified links</Badge>
            <Badge>GitHub main branch</Badge>
          </>
        }
      />

      <Callout variant="note" title="How to use this page">
        <p>
          Start with the official documentation when you need exact API behavior. Use the project
          guides for the lab’s configuration, datasets, architecture, and validation procedures.
          Notebook links open the actual files on GitHub; this site does not duplicate them.
        </p>
      </Callout>

      <DocSection id="official" title="Official documentation">
        <p>
          The lab pins Spark 4.2.1. Versioned links are preferred over “latest” so the reference
          matches the running environment. The latest documentation is still useful for
          cross-checking features that changed after the pinned version.
        </p>
        <div className="resource-list">
          {resourceGroups
            .find((group) => group.id === 'official')
            ?.resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <span className="resource-icon">
                  <Link2 size={16} />
                </span>
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  {resource.meta && <span className="resource-meta">{resource.meta}</span>}
                </div>
                <ExternalLink size={15} className="resource-external" />
              </a>
            ))}
        </div>
      </DocSection>

      <DocSection id="project-docs" title="Project documentation">
        <p>
          These guides are part of the repository. They explain the learning path, topic index,
          architecture, datasets, case studies, interview preparation, production checklist, and
          experiments.
        </p>
        <div className="resource-list">
          {resourceGroups
            .find((group) => group.id === 'project-docs')
            ?.resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <span className="resource-icon">
                  <FileText size={16} />
                </span>
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                </div>
                <ExternalLink size={15} className="resource-external" />
              </a>
            ))}
        </div>
        <div className="resource-callout-grid">
          <div>
            <BookMarked size={17} />
            <strong>Version-matched</strong>
            <p>Commands and configuration come from the repository at the same revision.</p>
          </div>
          <div>
            <ShieldCheck size={17} />
            <strong>Validation-aware</strong>
            <p>The project documents distinguish implemented material from planned ideas.</p>
          </div>
          <div>
            <Boxes size={17} />
            <strong>Operations-focused</strong>
            <p>See the production checklist before treating any lab pattern as production-ready.</p>
          </div>
        </div>
      </DocSection>

      <DocSection id="notebooks" title="Notebook entry points">
        <p>
          If you want to run code first, start with the quickstart. The environment verification
          notebook proves the cluster is healthy; the template shows the structure used by the
          curriculum.
        </p>
        <div className="resource-list">
          {resourceGroups
            .find((group) => group.id === 'notebooks')
            ?.resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <span className="resource-icon">
                  <NotebookPen size={16} />
                </span>
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                </div>
                <ExternalLink size={15} className="resource-external" />
              </a>
            ))}
        </div>
      </DocSection>

      <DocSection id="related" title="Related references">
        <p>
          Supporting tools and formats used or discussed by the lab. None of these are required
          to start the cluster.
        </p>
        <div className="resource-list">
          {resourceGroups
            .find((group) => group.id === 'related')
            ?.resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <span className="resource-icon">
                  <Library size={16} />
                </span>
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                  {resource.meta && <span className="resource-meta">{resource.meta}</span>}
                </div>
                <ExternalLink size={15} className="resource-external" />
              </a>
            ))}
        </div>
      </DocSection>

      <DocSection id="repository" title="Repository">
        <p>
          Source, notebooks, data generators, validation scripts, and policies live in one GitHub
          repository. The site only documents them.
        </p>
        <div className="resource-list">
          {resourceGroups
            .find((group) => group.id === 'repository')
            ?.resources.map((resource) => (
              <a
                key={resource.url}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-item"
              >
                <span className="resource-icon">
                  <Github size={16} />
                </span>
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                </div>
                <ExternalLink size={15} className="resource-external" />
              </a>
            ))}
        </div>

        <DocTable
          columns={['Resource', 'Location']}
          rows={[
            ['Repository', <a href={REPO_URL} target="_blank" rel="noopener noreferrer">{REPO_URL.replace('https://', '')}</a>],
            ['Quickstart guide', <a href={docUrl('01-quickstart.md')} target="_blank" rel="noopener noreferrer">docs/01-quickstart.md</a>],
            ['Architecture guide', <a href={docUrl('SPARK_ARCHITECTURE.md')} target="_blank" rel="noopener noreferrer">docs/SPARK_ARCHITECTURE.md</a>],
            ['Learning roadmap', <a href={docUrl('LEARNING_ROADMAP.md')} target="_blank" rel="noopener noreferrer">docs/LEARNING_ROADMAP.md</a>],
          ]}
        />

        <Callout variant="tip" title="Link policy">
          <p>
            External links on this page were checked against their destinations. GitHub links
            point to the repository’s <code>main</code> branch, so they track the current source
            rather than a copied snapshot. External documentation can still change independently.
          </p>
        </Callout>
      </DocSection>
    </div>
  );
}
