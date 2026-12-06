import {
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  FlaskConical,
  FolderOutput,
  GitBranch,
  Info,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { Link } from '@/lib/router';
import {
  Badge,
  Callout,
  DocPageHeader,
  DocSection,
  DocTable,
  SubHeading,
} from '../DocUI';
import { caseStudies, caseStudyUrl, type CaseStudy } from '../content';

const caveats: Record<string, string> = {
  ecommerce:
    'Most revenue disputes are definition disputes. Cancelled and returned orders, guest orders, discounts, and product cost all change the denominator. The companies and products are hypothetical.',
  telecom:
    'Dropped is an event-level flag, not a session outcome. A real network-quality model needs sessionization and a call-quality dataset. TWR-001 is deliberately hot, so the ranking is illustrative.',
  fraud:
    'The score prioritizes a review queue; it is not a calibrated probability of fraud. Labels arrive late, and the threshold analysis uses the synthetic labels in the lab data.',
  logistics:
    'The lab simplifies a shipment to one delivery timestamp. Production parcel networks have many scan events, late feeds, and carrier-specific status mappings. Synthetic carrier differences are teaching signals, not procurement advice.',
};

const patterns: Record<string, string[]> = {
  ecommerce: ['Broadcast joins', 'Window functions', 'Cohort retention', 'RFM segmentation', 'Partitioned Parquet'],
  telecom: ['Event-grain aggregation', 'percentile_approx', 'Busy-hour ranking', 'Broadcast dimension', 'Skew awareness'],
  fraud: ['Event-time velocity', 'Explainable rules', 'Threshold sweep', 'Precision / recall', 'Broadcast merchants'],
  logistics: ['SLA semantics', 'Carrier/lane scorecards', 'p95 transit', 'Broadcast hubs', 'Missing-data reporting'],
};

function CaseStudySection({ study }: { study: CaseStudy }) {
  return (
    <DocSection id={study.id} title={study.title}>
      <div className="case-head">
        <div className="case-head-meta">
          <Badge tone="purple">{study.industry}</Badge>
          <span>Grain: {study.grain}</span>
        </div>
        <p className="case-question">
          <Target size={17} />
          {study.question}
        </p>
      </div>

      <SubHeading>Dataset</SubHeading>
      <DocTable
        compact
        columns={['Table', 'Rows', 'Key fields']}
        rows={study.dataset.map((item) => [item.table, item.rows, item.fields])}
      />
      <div className="case-paths">
        <div>
          <span>Inputs</span>
          <code>{study.inputPath}</code>
        </div>
        <div>
          <span>Outputs</span>
          {study.outputPaths.map((path) => (
            <code key={path}>{path}</code>
          ))}
        </div>
      </div>

      <SubHeading>Processing workflow</SubHeading>
      <ol className="case-workflow">
        {study.workflow.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{step}</p>
          </li>
        ))}
      </ol>

      <SubHeading>Analytical outputs</SubHeading>
      <p>
        These values are deterministic outputs from the lab data. They illustrate the workflow;
        they are not production benchmarks.
      </p>
      <DocTable
        columns={['Metric', 'Value', 'Note']}
        rows={study.results.map((result) => [
          result.metric,
          <strong className="case-result-value">{result.value}</strong>,
          result.note,
        ])}
      />

      <Callout variant="tip" title="The transferable lesson">
        <p>{study.lesson}</p>
      </Callout>

      <Callout variant="warning" title="Caveat">
        <p>{caveats[study.id]}</p>
      </Callout>

      <div className="case-footer">
        <div className="case-patterns">
          {patterns[study.id].map((pattern) => (
            <span key={pattern}>{pattern}</span>
          ))}
        </div>
        <a
          href={caseStudyUrl(study)}
          target="_blank"
          rel="noopener noreferrer"
          className="doc-button doc-button-small"
        >
          <FlaskConical size={14} />
          Open notebook on GitHub
          <ExternalLink size={12} />
        </a>
      </div>
    </DocSection>
  );
}

export function CaseStudiesPage() {
  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Apply"
        title="Business Case Studies"
        description="Four runnable end-to-end projects with objectives, datasets, processing workflows, analytical outputs, and validation status."
        meta={
          <>
            <Badge tone="blue">4 case studies</Badge>
            <Badge tone="green">local[2] validated</Badge>
            <Badge>2026-11-11</Badge>
            <Badge>Synthetic data</Badge>
          </>
        }
      />

      <Callout variant="note" title="What these are">
        Four teaching cases that bridge individual Spark topics and the messy shape of real work:
        ambiguous metrics, missing timestamps, delayed labels, skewed keys, and stakeholders who
        need a decision rather than a DataFrame. They are runnable, but they are not production
        systems.
      </Callout>

      <DocSection id="overview" title="What the case studies cover">
        <p>
          Each case uses a different grain and a different correctness trap. The point is not to
          memorize four notebooks; it is to recognize the same questions in a new domain: What is
          the grain? What is the denominator? What is missing? What does the plan actually do?
          Who acts on the result?
        </p>
        <DocTable
          columns={['Case study', 'Industry', 'Grain', 'Central question']}
          rows={caseStudies.map((study) => [
            <Link href={`#${study.id}`}>{study.title}</Link>,
            study.industry,
            study.grain,
            study.question,
          ])}
        />
        <div className="case-overview-grid">
          {caseStudies.map((study) => (
            <a key={study.id} href={`#${study.id}`} className="case-overview-card">
              <div>
                <Badge tone="purple">{study.industry}</Badge>
                <h3>{study.title}</h3>
                <p>{study.question}</p>
              </div>
              <ArrowRight size={16} />
            </a>
          ))}
        </div>
      </DocSection>

      {caseStudies.map((study) => (
        <CaseStudySection key={study.id} study={study} />
      ))}

      <DocSection id="comparison" title="Cross-case comparison">
        <p>
          Comparing the four cases is the real lesson. The same Spark engine supports very
          different grains, denominators, time semantics, and failure modes.
        </p>
        <DocTable
          columns={['Question', 'E-commerce', 'Telecom', 'Fraud', 'Logistics']}
          rows={[
            ['Grain', 'Order line', 'Network event', 'Authorization', 'Shipment'],
            [
              'Main denominator risk',
              'Cancelled/returned orders',
              'All events vs data events',
              'All transactions vs labelled frauds',
              'All shipments vs delivered with scan',
            ],
            [
              'Time semantics',
              'Order month, cohort month',
              'Event hour, busy hour',
              '10-minute event-time window',
              'Promise vs delivery timestamp',
            ],
            [
              'Label availability',
              'Status is immediate',
              'No label; quality proxy',
              'Labels arrive weeks later',
              'Delivery scan may be late or missing',
            ],
            ['Tail metric', 'MoM growth, RFM', 'p95 latency', 'Recall by pattern', 'p95 transit'],
            ['Main skew risk', 'Hot product', 'Hot cell', 'High-volume card', 'Hot lane/carrier'],
            [
              'Main correctness trap',
              'Revenue definition',
              'Missing tower mapping',
              'Label leakage',
              'Missing delivery scan',
            ],
          ]}
        />
        <div className="doc-callout doc-callout-tip">
          <Info size={18} aria-hidden="true" className="doc-callout-icon" />
          <div>
            <p className="doc-callout-title">Three rules that transfer</p>
            <div className="doc-callout-body">
              <ol className="doc-compact-list">
                <li>
                  Write the grain and denominator down before the query. Most metric disputes are
                  definition disputes.
                </li>
                <li>
                  A successful job is not correctness. Reconcile totals, test invariants, and
                  inspect the plan.
                </li>
                <li>Missing data is not a value. Report completeness separately from the metric.</li>
              </ol>
            </div>
          </div>
        </div>
      </DocSection>

      <DocSection id="validation" title="Validation status">
        <p>
          All four notebooks are valid JSON, all code cells parse as Python, and all four
          completed in <code>local[2]</code> on 2026-11-11 with zero cell errors. Curated Parquet
          outputs were written and read back in the lab.
        </p>
        <DocTable
          columns={['Check', 'Result']}
          rows={[
            ['Notebook JSON', 'Valid for all four case studies'],
            ['Python AST syntax', 'Valid for all code cells'],
            ['Local execution, local[2]', 'All four completed with zero cell errors on 2026-11-11'],
            ['Curated Parquet outputs', 'Written and read back in the lab'],
            ['Cluster-mode execution', 'Not re-run for the current notebooks'],
            ['Production realism', 'Not claimed; data is synthetic and small'],
          ]}
        />
        <div className="doc-icon-list">
          <div>
            <Database size={17} />
            <div>
              <strong>Deterministic inputs</strong>
              <p>
                The case-study data is generated by <code>data/generate_case_studies.py</code>{' '}
                with seeded randomness. Re-running the generator produces the same files.
              </p>
            </div>
          </div>
          <div>
            <FolderOutput size={17} />
            <div>
              <strong>Curated outputs</strong>
              <p>
                Each notebook writes partitioned Parquet under{' '}
                <code>data/case_studies/curated/</code> and reads selected marts back for
                validation.
              </p>
            </div>
          </div>
          <div>
            <ShieldAlert size={17} />
            <div>
              <strong>Not a cluster benchmark</strong>
              <p>
                The local run is a correctness check. The four-core cluster was not used for the
                current validation run; no performance claim is made.
              </p>
            </div>
          </div>
          <div>
            <CheckCircle2 size={17} />
            <div>
              <strong>Limitations are explicit</strong>
              <p>
                Each case names its caveats and the production question it does not answer.
              </p>
            </div>
          </div>
        </div>
        <SubHeading>Continue from here</SubHeading>
        <div className="doc-link-row">
          <Link href="/spark/labs#case-study-labs">
            <GitBranch size={14} />
            Case-study lab index
          </Link>
          <Link href="/spark/use-cases">
            Real-world use cases
            <ArrowRight size={14} />
          </Link>
          <a
            href="https://github.com/elhussienysabry/Spark-Docker/blob/main/docs/CASE_STUDIES.md"
            target="_blank"
            rel="noopener noreferrer"
          >
            Full case-study guide on GitHub
            <ExternalLink size={13} />
          </a>
        </div>
      </DocSection>
    </div>
  );
}
