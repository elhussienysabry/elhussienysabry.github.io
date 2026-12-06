import type { ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  ExternalLink,
  Landmark,
  Package,
  RadioTower,
  ShoppingBag,
  Store,
} from 'lucide-react';
import { Link } from '@/lib/router';
import { Badge, Callout, DocPageHeader, DocSection, DocTable } from '../DocUI';
import { notebookUrl, useCases } from '../content';

const industryMeta: Record<string, { label: string; icon: ReactNode }> = {
  ecommerce: { label: 'E-commerce', icon: <ShoppingBag size={18} /> },
  retail: { label: 'Retail', icon: <Store size={18} /> },
  banking: { label: 'Banking and payments', icon: <Landmark size={18} /> },
  telecom: { label: 'Telecommunications', icon: <RadioTower size={18} /> },
  logistics: { label: 'Logistics', icon: <Package size={18} /> },
};

const sectionIds = ['ecommerce', 'retail', 'banking', 'telecom', 'logistics'];

function UseCaseSection({ id }: { id: string }) {
  const useCase = useCases.find((item) => item.id === id);
  if (!useCase) return null;
  const meta = industryMeta[id];

  return (
    <DocSection id={id} title={meta.label}>
      <div className="usecase-intro">
        <span className="usecase-icon">{meta.icon}</span>
        <div>
          <h3>{useCase.title}</h3>
          <p>{useCase.scenario}</p>
        </div>
      </div>

      <div className="doc-two-col">
        <div className="doc-panel">
          <div className="doc-panel-title">
            <AlertTriangle size={16} />
            Technical problem
          </div>
          <p>{useCase.problem}</p>
        </div>
        <div className="doc-panel">
          <div className="doc-panel-title">
            <BadgeCheck size={16} />
            Business value
          </div>
          <p>{useCase.value}</p>
        </div>
      </div>

      <h3>Spark mechanisms practiced</h3>
      <div className="usecase-mechanisms">
        {useCase.mechanisms.map((mechanism) => (
          <span key={mechanism}>{mechanism}</span>
        ))}
      </div>

      <h3>Related notebooks</h3>
      <div className="usecase-notebooks">
        {useCase.notebooks.map((notebook) => (
          <a
            key={notebook.path}
            href={notebookUrl(notebook.path)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{notebook.label}</span>
            <code>{notebook.path.split('/').pop()}</code>
            <ExternalLink size={13} />
          </a>
        ))}
      </div>

      {useCase.caveat && (
        <Callout variant="warning" title="Teaching caveat">
          <p>{useCase.caveat}</p>
        </Callout>
      )}
    </DocSection>
  );
}

export function UseCasesPage() {
  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Apply"
        title="Real-World Use Cases"
        description="How the Spark topics map to practical data engineering scenarios in e-commerce, retail, banking, telecom, and logistics."
        meta={
          <>
            <Badge tone="blue">5 industries</Badge>
            <Badge tone="purple">Synthetic teaching data</Badge>
            <Badge>Not production benchmarks</Badge>
          </>
        }
      />

      <DocSection id="overview" title="How to read the scenarios">
        <p>
          These scenarios connect individual Spark mechanisms to the business decisions they
          support. Each one starts from a plausible data problem, names the technical trap, and
          points to notebooks where the pattern is implemented.
        </p>
        <div className="doc-callout doc-callout-note">
          <Building2 size={18} aria-hidden="true" className="doc-callout-icon" />
          <div>
            <p className="doc-callout-title">Scenarios, not customer claims</p>
            <div className="doc-callout-body">
              <p>
                The companies, carriers, cells, merchants, and datasets are hypothetical. The
                scenarios are teaching examples built on deterministic synthetic data. They do
                not describe a specific company, production system, or measured business outcome.
              </p>
            </div>
          </div>
        </div>
        <div className="usecase-overview-grid">
          {sectionIds.map((id) => {
            const useCase = useCases.find((item) => item.id === id);
            const meta = industryMeta[id];
            if (!useCase) return null;
            return (
              <a key={id} href={`#${id}`} className="usecase-overview-card">
                <span>{meta.icon}</span>
                <div>
                  <strong>{meta.label}</strong>
                  <p>{useCase.title}</p>
                </div>
                <ArrowRight size={15} />
              </a>
            );
          })}
        </div>
      </DocSection>

      {sectionIds.map((id) => (
        <UseCaseSection key={id} id={id} />
      ))}

      <DocSection id="cross-industry" title="Cross-industry patterns">
        <p>
          The same Spark mechanisms recur across industries. The repository groups them into
          patterns so you can transfer a solution from one domain to another.
        </p>
        <DocTable
          columns={['Pattern', 'Typical industries', 'Spark mechanism', 'Watch out for']}
          rows={[
            [
              'Event-time windows',
              'Telecom, payments, IoT, media',
              'Window with rangeBetween, watermarks',
              'Late data, time zones, state size',
            ],
            [
              'Entity 360',
              'Retail, banking, telecom',
              'Joins, deduplication, window ranking',
              'Grain fan-out, PII, identity resolution',
            ],
            [
              'Incremental marts',
              'Any analytics team',
              'Partitioned writes, overwrite patterns',
              'Idempotency, backfills, small files',
            ],
            [
              'Anomaly review',
              'Payments, security, operations',
              'Velocity features, rules, percentiles',
              'Label delay, false positives, explainability',
            ],
            [
              'SLA scorecards',
              'Logistics, telecom, SaaS',
              'Aggregations, percentile metrics, volume filters',
              'Denominator definitions, missing scans',
            ],
            [
              'Data quality gates',
              'All industries',
              'Null/duplicate checks, quarantine, reconciliation',
              'Silent drops, schema drift, ownership',
            ],
          ]}
        />
      </DocSection>

      <DocSection id="limits" title="What the lab does not claim">
        <p>
          The lab validates mechanics and reasoning. It does not prove production performance,
          cost savings, or business outcomes.
        </p>
        <DocTable
          columns={['Not claimed', 'Why']}
          rows={[
            [
              'Production benchmarks',
              'The datasets are small and synthetic; timings reflect a four-core local cluster',
            ],
            [
              'Company-specific results',
              'The scenarios and organizations are hypothetical teaching examples',
            ],
            [
              'A calibrated fraud model',
              'The fraud score is an explainable prioritization device, not a probability',
            ],
            [
              'A complete telecom KPI',
              'Dropped events are an event-level flag, not a sessionized call-drop metric',
            ],
            [
              'A procurement recommendation',
              'Carrier differences in the logistics case are synthetic teaching signals',
            ],
          ]}
        />
        <div className="doc-link-row">
          <Link href="/spark/case-studies">
            Read the runnable case studies
            <ArrowRight size={14} />
          </Link>
          <a
            href="https://github.com/elhussienysabry/Spark-Docker/blob/main/docs/USE_CASES.md"
            target="_blank"
            rel="noopener noreferrer"
          >
            Full use-case map on GitHub
            <ExternalLink size={13} />
          </a>
        </div>
      </DocSection>
    </div>
  );
}
