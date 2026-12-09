import React from 'react';
import { Cite, Figure } from './BlogUI';
import { MermaidDiagram } from './Mermaid';

/* -------------------------------------------------------------------------- */
/* Figure 1 — the bottleneck shifts                                           */
/* -------------------------------------------------------------------------- */

export function BottleneckShiftDiagram() {
  return (
    <Figure
      number="Figure 1"
      title="The bottleneck moves from compute to data"
      caption={
        <>
          In the compute-scaling era, capability improved predictably as models and FLOPs grew. As
          public text becomes scarcer and training runs get more expensive, the marginal return
          shifts toward the quality and composition of the data. The curves are conceptual, not a
          reproduction of a specific scaling law.
        </>
      }
      source={
        <>
          Synthesis of scaling-law and data-curation research <Cite ids={['hoffmann2022', 'sorscher2022', 'muennighoff2023']} />.
        </>
      }
    >
      <svg
        viewBox="0 0 960 430"
        className="blog-diagram"
        role="img"
        aria-labelledby="fig1-title fig1-desc"
      >
        <title id="fig1-title">Conceptual shift from compute-bound to data-bound model improvement</title>
        <desc id="fig1-desc">
          Two panels. The left shows capability versus compute flattening. The right shows a steeper
          curve where capability improves with data quality and signal per token.
        </desc>
        <defs>
          <linearGradient id="fig1-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2f55ff" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#7357ff" stopOpacity="0.12" />
          </linearGradient>
          <marker id="fig1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <rect x="20" y="22" width="440" height="386" rx="14" className="dg-panel" fill="url(#fig1-fill)" />
        <rect x="500" y="22" width="440" height="386" rx="14" className="dg-panel" fill="url(#fig1-fill)" />

        <text x="48" y="56" className="dg-eyebrow">2020–2023</text>
        <text x="48" y="82" className="dg-title">Compute-bound</text>
        <text x="528" y="56" className="dg-eyebrow">2024 onward</text>
        <text x="528" y="82" className="dg-title">Data-bound</text>

        <line x1="78" y1="342" x2="420" y2="342" className="dg-axis" />
        <line x1="78" y1="342" x2="78" y2="118" className="dg-axis" />
        <text x="248" y="366" textAnchor="middle" className="dg-axis-label">Compute (FLOPs)</text>
        <text x="62" y="230" textAnchor="middle" className="dg-axis-label" transform="rotate(-90 62 230)">Capability</text>

        <path d="M92 320 C170 270 260 210 348 180 C378 170 398 166 414 164" className="dg-line dg-line-accent" />
        <path d="M92 320 C170 270 260 210 348 180 C378 170 398 166 414 164 L414 342 L92 342 Z" className="dg-area" />
        <circle cx="414" cy="164" r="4.5" className="dg-dot dg-dot-accent" />
        <text x="402" y="150" textAnchor="end" className="dg-note">diminishing returns</text>

        <line x1="558" y1="342" x2="900" y2="342" className="dg-axis" />
        <line x1="558" y1="342" x2="558" y2="118" className="dg-axis" />
        <text x="729" y="366" textAnchor="middle" className="dg-axis-label">Data quality / signal per token</text>
        <text x="542" y="230" textAnchor="middle" className="dg-axis-label" transform="rotate(-90 542 230)">Capability</text>

        <path d="M572 326 C650 300 720 244 790 186 C830 154 866 132 888 122" className="dg-line dg-line-warm" />
        <path d="M572 326 C650 300 720 244 790 186 C830 154 866 132 888 122 L888 342 L572 342 Z" className="dg-area dg-area-warm" />
        <circle cx="888" cy="122" r="4.5" className="dg-dot dg-dot-warm" />
        <text x="888" y="108" textAnchor="end" className="dg-note">the curve moves</text>

        <path d="M462 204 H 496" className="dg-line" markerEnd="url(#fig1-arrow)" />
        <text x="479" y="194" textAnchor="middle" className="dg-note">shift</text>

        <text x="48" y="390" className="dg-small">More compute alone → smaller gains</text>
        <text x="528" y="390" className="dg-small">Better data → more capability per unit of compute</text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 2 — the data-centric flywheel                                       */
/* -------------------------------------------------------------------------- */

const FLYWHEEL_NODES = [
  { n: '01', label: 'Define the capability', angle: -90 },
  { n: '02', label: 'Source & curate', angle: -30 },
  { n: '03', label: 'Train the model', angle: 30 },
  { n: '04', label: 'Evaluate failures', angle: 90 },
  { n: '05', label: 'Generate / augment', angle: 150 },
  { n: '06', label: 'Re-mix & retrain', angle: 210 },
];

export function DataFlywheelDiagram() {
  const cx = 410;
  const cy = 272;
  const radius = 168;

  return (
    <Figure
      number="Figure 2"
      title="The data-centric loop"
      caption={
        <>
          Data-centric AI treats evaluation as a control signal for data work, not only as a final
          scorecard. Failures identify coverage gaps; curation, generation, and mixture design close
          those gaps; the next training run tests whether the intervention worked.
        </>
      }
      source={<>Author&apos;s synthesis of data-centric evaluation practice and the research cited in this article.</>}
    >
      <svg
        viewBox="0 0 820 560"
        className="blog-diagram"
        role="img"
        aria-labelledby="fig2-title fig2-desc"
      >
        <title id="fig2-title">Six-stage data-centric AI flywheel</title>
        <desc id="fig2-desc">
          A circular loop from defining a capability through sourcing and curating data, training,
          evaluating failures, generating or augmenting data, and re-mixing before retraining.
        </desc>
        <defs>
          <marker id="fig2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <circle cx={cx} cy={cy} r={228} className="dg-ring" />
        <circle cx={cx} cy={cy} r={92} className="dg-ring-inner" />

        {FLYWHEEL_NODES.map((node, index) => {
          const angle = (node.angle * Math.PI) / 180;
          const x = cx + radius * Math.cos(angle);
          const y = cy + radius * Math.sin(angle);
          const nextAngle = ((FLYWHEEL_NODES[(index + 1) % FLYWHEEL_NODES.length].angle) * Math.PI) / 180;
          const midAngle = angle + (nextAngle > angle ? (nextAngle - angle) / 2 : (nextAngle + Math.PI * 2 - angle) / 2);
          const ax = cx + 228 * Math.cos(midAngle);
          const ay = cy + 228 * Math.sin(midAngle);
          const rotation = (midAngle * 180) / Math.PI + 90;
          return (
            <g key={node.n}>
              <rect x={x - 66} y={y - 27} width="132" height="54" rx="10" className={index === 3 ? 'dg-box-accent' : 'dg-box'} />
              <text x={x - 52} y={y - 8} className="dg-node-number">{node.n}</text>
              <text x={x - 52} y={y + 11} className="dg-node-label">{node.label}</text>
              <g transform={`translate(${ax} ${ay}) rotate(${rotation})`}>
                <path d="M-7 -5 L7 0 L-7 5 Z" className="dg-arrowhead" />
              </g>
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r="74" className="dg-center" />
        <text x={cx} y={cy - 8} textAnchor="middle" className="dg-center-title">Data-centric</text>
        <text x={cx} y={cy + 12} textAnchor="middle" className="dg-center-title">loop</text>
        <text x={cx} y={cy + 32} textAnchor="middle" className="dg-center-note">evaluation as control plane</text>

        <rect x="34" y="42" width="158" height="38" rx="8" className="dg-chip" />
        <text x="52" y="66" className="dg-chip-label">Business signals</text>
        <rect x="600" y="478" width="186" height="38" rx="8" className="dg-chip" />
        <text x="618" y="502" className="dg-chip-label">Human expertise</text>
        <text x="410" y="544" textAnchor="middle" className="dg-small">
          Each turn should produce a measurable change in a named evaluation.
        </text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 3 — synthetic data taxonomy                                         */
/* -------------------------------------------------------------------------- */

export function SyntheticTaxonomyDiagram() {
  return (
    <Figure
      number="Figure 3"
      title="Synthetic data is a family, not a single artifact"
      caption={
        <>
          The useful distinction is not &ldquo;real versus fake&rdquo; but how far a record travels
          from direct observation, what it is meant to preserve, and which risks it introduces.
          De-identified, rephrased, augmented, and generated data all sit on the same spectrum.
        </>
      }
      source={
        <>
          Taxonomy informed by NVIDIA&apos;s synthetic-data documentation and MOSTLY AI&apos;s
          platform descriptions <Cite ids={['nvidia_sdg', 'mostlyai']} />.
        </>
      }
    >
      <svg
        viewBox="0 0 960 520"
        className="blog-diagram"
        role="img"
        aria-labelledby="fig3-title fig3-desc"
      >
        <title id="fig3-title">Taxonomy of real, derived, and synthetic data</title>
        <desc id="fig3-desc">
          Three columns: directly observed real data, derived data produced by transforming real
          records, and synthetic data generated from models or simulators, with examples for tabular,
          text, code, multimodal, and environment data.
        </desc>
        <defs>
          <marker id="fig3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <text x="36" y="46" className="dg-eyebrow">direct observation</text>
        <text x="924" y="46" textAnchor="end" className="dg-eyebrow">generated conditions</text>
        <line x1="190" y1="40" x2="760" y2="40" className="dg-line" markerEnd="url(#fig3-arrow)" />
        <text x="475" y="32" textAnchor="middle" className="dg-small">increasing distance from the source record</text>

        <rect x="30" y="72" width="270" height="356" rx="14" className="dg-panel" />
        <rect x="330" y="72" width="270" height="356" rx="14" className="dg-panel" />
        <rect x="630" y="72" width="300" height="356" rx="14" className="dg-panel dg-panel-accent" />

        <text x="52" y="106" className="dg-col-title">Real data</text>
        <text x="352" y="106" className="dg-col-title">Derived data</text>
        <text x="652" y="106" className="dg-col-title">Synthetic data</text>

        <text x="52" y="130" className="dg-small">Observed in the world</text>
        <text x="352" y="130" className="dg-small">Transformed from real records</text>
        <text x="652" y="130" className="dg-small">Generated by models or simulators</text>

        {[
          ['Web corpora', '52', '148'],
          ['Transactions', '52', '184'],
          ['Documents', '52', '220'],
          ['Sensor & image data', '52', '256'],
          ['Interaction logs', '52', '292'],
        ].map(([label, x, y]) => (
          <g key={label}>
            <rect x={x} y={y} width="226" height="26" rx="6" className="dg-chip" />
            <text x={Number(x) + 12} y={Number(y) + 17} className="dg-chip-label">{label}</text>
          </g>
        ))}

        {[
          ['De-identified records', '352', '148'],
          ['Rephrased documents', '352', '184'],
          ['Augmented examples', '352', '220'],
          ['Relabeled / adjudicated', '352', '256'],
          ['Subset / pruned corpus', '352', '292'],
        ].map(([label, x, y]) => (
          <g key={label}>
            <rect x={x} y={y} width="226" height="26" rx="6" className="dg-chip" />
            <text x={Number(x) + 12} y={Number(y) + 17} className="dg-chip-label">{label}</text>
          </g>
        ))}

        {[
          ['Tabular records', '652', '148'],
          ['Text & code', '652', '184'],
          ['Multimodal pairs', '652', '220'],
          ['Agent trajectories', '652', '256'],
          ['Simulated environments', '652', '292'],
        ].map(([label, x, y]) => (
          <g key={label}>
            <rect x={x} y={y} width="256" height="26" rx="6" className="dg-chip dg-chip-accent" />
            <text x={Number(x) + 12} y={Number(y) + 17} className="dg-chip-label">{label}</text>
          </g>
        ))}

        <text x="52" y="398" className="dg-note">Preserves observed distribution</text>
        <text x="352" y="398" className="dg-note">Preserves selected properties</text>
        <text x="652" y="398" className="dg-note">Optimizes for coverage or control</text>

        <line x1="36" y1="462" x2="924" y2="462" className="dg-axis" />
        <text x="36" y="490" className="dg-small">high direct fidelity</text>
        <text x="924" y="490" textAnchor="end" className="dg-small">high coverage of unseen conditions</text>
        <text x="480" y="510" textAnchor="middle" className="dg-note">
          Every category trades off fidelity, coverage, privacy, cost, and evaluation validity.
        </text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 4 — synthetic data pipeline (Mermaid)                               */
/* -------------------------------------------------------------------------- */

export function SyntheticPipelineDiagram() {
  return (
    <Figure
      number="Figure 4"
      title="A defensible synthetic-data pipeline"
      caption={
        <>
          A synthetic dataset is not the output of a single prompt. It is the output of a pipeline
          that designs a schema, seeds generation with representative data, validates candidates,
          filters for quality and diversity, and holds out an evaluation slice. The loop is the
          important part: rejected samples should teach the next generation step.
        </>
      }
      source={
        <>
          Synthesis of NVIDIA&apos;s documented NeMo Data Designer workflow <Cite id="nvidia_sdg" /> and
          standard synthetic-data evaluation practice.
        </>
      }
    >
      <MermaidDiagram
        ariaLabel="Synthetic data generation pipeline from seed corpus through schema design, generation, validation, filtering, evaluation, and training mixture."
        chart={`flowchart LR
  A["Seed corpus<br/>real or licensed"] --> B["Schema & prompt design<br/>columns, constraints"]
  B --> C["Generator<br/>LLM, tabular model, simulator"]
  C --> D["Candidate records"]
  D --> E{"Validate"}
  E -- pass --> F["Quality & diversity filters"]
  E -- fail --> G["Reject / repair"]
  G --> C
  F --> H["Held-out evaluation slice"]
  H --> I["Training mixture"]
  I -. "eval failures" .-> B`}
        caption="A generation loop with validation and a held-out evaluation slice. The dotted edge is the feedback path from evaluation failures back into design."
      />
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 5 — curation pipeline                                               */
/* -------------------------------------------------------------------------- */

const CURATION_STAGES = [
  {
    title: 'Ingest',
    tone: 'blue',
    lines: ['web, proprietary,', 'licensed, synthetic', 'provenance capture'],
  },
  {
    title: 'Normalize',
    tone: 'blue',
    lines: ['encoding repair', 'schema unification', 'language ID'],
  },
  {
    title: 'Deduplicate',
    tone: 'purple',
    lines: ['exact hashes', 'near-duplicate', 'embedding similarity'],
  },
  {
    title: 'Filter',
    tone: 'purple',
    lines: ['length / symbols', 'quality classifiers', 'safety & PII'],
  },
  {
    title: 'Decontaminate',
    tone: 'green',
    lines: ['benchmark leakage', 'n-gram overlap', 'canary checks'],
  },
  {
    title: 'Compose',
    tone: 'orange',
    lines: ['mixture weights', 'stage curriculum', 'eval-driven tuning'],
  },
];

export function CurationPipelineDiagram() {
  return (
    <Figure
      wide
      number="Figure 5"
      title="Curation is a measurable pipeline, not a cleanup script"
      caption={
        <>
          Each stage has a measurable output: retention rate, duplicate rate, quality distribution,
          leakage count, and mixture weights. The evaluation loop is what turns a one-off filter
          into a repeatable data process.
        </>
      }
      source={
        <>
          Synthesis of open curation workflows and vendor documentation <Cite ids={['nvidia_curator', 'datology_product', 'penedo2024']} />.
        </>
      }
    >
      <svg
        viewBox="0 0 1040 440"
        className="blog-diagram blog-diagram-wide"
        role="img"
        aria-labelledby="fig5-title fig5-desc"
      >
        <title id="fig5-title">Six-stage data curation pipeline with an evaluation feedback loop</title>
        <desc id="fig5-desc">
          Stages from ingest and normalization through deduplication, filtering, decontamination, and
          mixture composition, with evaluation feeding back into the pipeline.
        </desc>
        <defs>
          <marker id="fig5-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <text x="30" y="42" className="dg-eyebrow">raw corpus</text>
        <text x="1010" y="42" textAnchor="end" className="dg-eyebrow">training mixture</text>
        <line x1="30" y1="54" x2="1010" y2="54" className="dg-line" markerEnd="url(#fig5-arrow)" />

        {CURATION_STAGES.map((stage, index) => {
          const x = 26 + index * 168;
          const toneClass =
            stage.tone === 'purple'
              ? 'dg-box-purple'
              : stage.tone === 'green'
                ? 'dg-box-green'
                : stage.tone === 'orange'
                  ? 'dg-box-warm'
                  : 'dg-box';
          return (
            <g key={stage.title}>
              <rect x={x} y="94" width="148" height="182" rx="12" className={toneClass} />
              <text x={x + 16} y="122" className="dg-node-number">{String(index + 1).padStart(2, '0')}</text>
              <text x={x + 16} y="148" className="dg-node-label-strong">{stage.title}</text>
              {stage.lines.map((line, lineIndex) => (
                <text key={line} x={x + 16} y={176 + lineIndex * 20} className="dg-small">{line}</text>
              ))}
              <rect x={x + 16} y="244" width="116" height="18" rx="4" className="dg-meter" />
              <rect x={x + 16} y="244" width={116 - index * 13} height="18" rx="4" className="dg-meter-fill" />
              <text x={x + 16} y={292} className="dg-note">yield / signal</text>
              {index < CURATION_STAGES.length - 1 && (
                <path d={`M${x + 148} 185 H ${x + 162}`} className="dg-line" markerEnd="url(#fig5-arrow)" />
              )}
            </g>
          );
        })}

        <path d="M 1000 318 C 1000 372 900 386 802 386 H 604 C 540 386 520 360 520 326" className="dg-line dg-line-warm" markerEnd="url(#fig5-arrow)" />
        <text x="760" y="404" textAnchor="middle" className="dg-note">evaluation failures → filter and mixture updates</text>

        <text x="30" y="424" className="dg-small">Data plane: every stage emits metrics, lineage, and a reproducible artifact.</text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 6 — pruning changes the scaling curve                               */
/* -------------------------------------------------------------------------- */

export function PruningScalingDiagram() {
  return (
    <Figure
      number="Figure 6"
      title="Data pruning can bend the scaling curve"
      caption={
        <>
          Sorscher and coauthors showed that pruning training examples can change the scaling
          behavior of models, in some settings beating power-law scaling by a wide margin. The chart
          is a conceptual illustration of the reported direction, not a reproduction of their
          measurements.
        </>
      }
      source={
        <>
          Independent research: Sorscher et al., &ldquo;Beyond neural scaling laws&rdquo; <Cite id="sorscher2022" />.
        </>
      }
    >
      <svg
        viewBox="0 0 820 470"
        className="blog-diagram"
        role="img"
        aria-labelledby="fig6-title fig6-desc"
      >
        <title id="fig6-title">Conceptual chart comparing unpruned power-law scaling with pruned scaling</title>
        <desc id="fig6-desc">
          Error falls with dataset size. The unpruned curve follows a power law; the pruned curve
          falls more steeply in this conceptual illustration.
        </desc>
        <defs>
          <marker id="fig6-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <rect x="60" y="50" width="710" height="330" rx="12" className="dg-panel" />
        <line x1="110" y1="350" x2="740" y2="350" className="dg-axis" />
        <line x1="110" y1="350" x2="110" y2="88" className="dg-axis" />

        {[0, 1, 2, 3].map((line) => (
          <line key={line} x1="110" y1={350 - line * 65} x2="740" y2={350 - line * 65} className="dg-grid-line" />
        ))}
        {[0, 1, 2, 3, 4].map((line) => (
          <line key={line} x1={110 + line * 150} y1="88" x2={110 + line * 150} y2="350" className="dg-grid-line" />
        ))}

        <path d="M 120 330 C 300 300 520 252 728 208" className="dg-line dg-line-muted" />
        <path d="M 120 338 C 320 270 520 176 728 96" className="dg-line dg-line-warm" />

        <circle cx="728" cy="208" r="4" className="dg-dot dg-dot-muted" />
        <circle cx="728" cy="96" r="4.5" className="dg-dot dg-dot-warm" />

        <text x="700" y="198" textAnchor="end" className="dg-note">unpruned: power law</text>
        <text x="700" y="86" textAnchor="end" className="dg-note">pruned: steeper decay</text>

        <text x="110" y="384" className="dg-axis-label">small dataset</text>
        <text x="728" y="384" textAnchor="end" className="dg-axis-label">large dataset</text>
        <text x="92" y="220" textAnchor="middle" className="dg-axis-label" transform="rotate(-90 92 220)">Error</text>

        <path d="M 640 268 H 700" className="dg-line" markerEnd="url(#fig6-arrow)" />
        <text x="670" y="258" textAnchor="middle" className="dg-note">same data budget</text>

        <text x="410" y="418" textAnchor="middle" className="dg-small">
          The result depends on the pruning method, model, data distribution, and evaluation.
        </text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 7 — the AI data stack                                               */
/* -------------------------------------------------------------------------- */

const STACK_LAYERS = [
  {
    label: 'Sources',
    title: 'Raw supply',
    chips: ['web corpora', 'proprietary data', 'licensed data', 'synthetic data', 'interaction logs'],
    tone: 'blue',
  },
  {
    label: 'Storage',
    title: 'Storage & catalog',
    chips: ['object storage', 'lakehouse tables', 'Parquet / Arrow', 'metadata & lineage'],
    tone: 'blue',
  },
  {
    label: 'Processing',
    title: 'Processing & tokenization',
    chips: ['Spark / Ray', 'GPU pipelines', 'embeddings', 'tokenizer', 'sharding'],
    tone: 'purple',
  },
  {
    label: 'Curation',
    title: 'Curation & composition',
    chips: ['deduplication', 'quality filters', 'decontamination', 'PII handling', 'mixture design'],
    tone: 'purple',
  },
  {
    label: 'Delivery',
    title: 'Training-data delivery',
    chips: ['deterministic loaders', 'curriculum stages', 'checkpoint replay', 'dataset versioning'],
    tone: 'green',
  },
  {
    label: 'Evaluation',
    title: 'Evaluation & observability',
    chips: ['capability evals', 'contamination checks', 'drift', 'cost per useful token'],
    tone: 'orange',
  },
  {
    label: 'Governance',
    title: 'Governance & controls',
    chips: ['licensing', 'consent', 'retention', 'access control', 'audit trail'],
    tone: 'warm',
  },
];

export function AIStackDiagram() {
  return (
    <Figure
      wide
      number="Figure 7"
      title="The AI data stack is a loop with a control plane"
      caption={
        <>
          The layers are not a one-way pipeline. Evaluation and governance feed back into sourcing,
          filtering, and mixture design. The practical question for a data engineer is where
          reproducibility, lineage, and cost accounting live in this stack.
        </>
      }
      source={<>Author&apos;s synthesis of documented curation, storage, and evaluation workflows.</>}
    >
      <svg
        viewBox="0 0 980 650"
        className="blog-diagram blog-diagram-wide"
        role="img"
        aria-labelledby="fig7-title fig7-desc"
      >
        <title id="fig7-title">Layered AI data stack from sources through governance</title>
        <desc id="fig7-desc">
          Seven layers: sources, storage and catalog, processing and tokenization, curation and
          composition, training-data delivery, evaluation and observability, and governance. The last
          two layers act as a control plane.
        </desc>
        <defs>
          <marker id="fig7-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <text x="28" y="34" className="dg-eyebrow">data plane</text>
        <text x="952" y="34" textAnchor="end" className="dg-eyebrow">control plane</text>

        {STACK_LAYERS.map((layer, index) => {
          const y = 56 + index * 80;
          const toneClass =
            layer.tone === 'purple'
              ? 'dg-layer-purple'
              : layer.tone === 'green'
                ? 'dg-layer-green'
                : layer.tone === 'orange'
                  ? 'dg-layer-orange'
                  : layer.tone === 'warm'
                    ? 'dg-layer-warm'
                    : 'dg-layer-blue';
          return (
            <g key={layer.label}>
              <rect x="28" y={y} width="126" height="62" rx="9" className="dg-layer-label" />
              <text x="91" y={y + 26} textAnchor="middle" className="dg-node-number">{String(index + 1).padStart(2, '0')}</text>
              <text x="91" y={y + 46} textAnchor="middle" className="dg-chip-label">{layer.label}</text>
              <rect x="168" y={y} width="784" height="62" rx="9" className={toneClass} />
              <text x="188" y={y + 25} className="dg-node-label-strong">{layer.title}</text>
              {layer.chips.map((chip, chipIndex) => {
                const chipX = 188 + chipIndex * 150;
                return (
                  <g key={chip}>
                    <rect x={chipX} y={y + 35} width="138" height="18" rx="4" className="dg-chip dg-chip-soft" />
                    <text x={chipX + 8} y={y + 48} className="dg-chip-label">{chip}</text>
                  </g>
                );
              })}
              {index < STACK_LAYERS.length - 1 && (
                <path d={`M 560 ${y + 62} V ${y + 78}`} className="dg-line" markerEnd="url(#fig7-arrow)" />
              )}
            </g>
          );
        })}

        <path d="M 952 620 C 952 636 900 642 840 642 H 160 C 100 642 64 626 64 604" className="dg-line dg-line-warm" markerEnd="url(#fig7-arrow)" />
        <text x="510" y="636" textAnchor="middle" className="dg-note">evaluation and governance update the data plane</text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 8 — the compute-multiplier arithmetic                               */
/* -------------------------------------------------------------------------- */

export function ComputeMultiplierDiagram() {
  return (
    <Figure
      number="Figure 8"
      title="Why data quality behaves like additional compute"
      caption={
        <>
          If curation raises the amount of learning signal per token, a fixed compute budget can buy
          more capability, a smaller model, or a lower training cost. The arithmetic is simple; the
          hard part is measuring the denominator honestly.
        </>
      }
      source={
        <>
          Concept adapted from DatologyAI&apos;s public compute-multiplier framing, which is
          company-reported <Cite id="datology_compute" />.
        </>
      }
    >
      <svg
        viewBox="0 0 980 460"
        className="blog-diagram"
        role="img"
        aria-labelledby="fig8-title fig8-desc"
      >
        <title id="fig8-title">Cost per useful token and three ways to spend a data-quality multiplier</title>
        <desc id="fig8-desc">
          A formula divides total data and compute cost by yield times signal gain. Three levers show
          more capability, a smaller model, or lower cost at the same quality target.
        </desc>
        <defs>
          <marker id="fig8-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <rect x="28" y="56" width="438" height="322" rx="14" className="dg-panel" />
        <text x="52" y="92" className="dg-eyebrow">the useful unit</text>
        <text x="52" y="124" className="dg-col-title">Cost per useful token</text>

        <text x="52" y="168" className="dg-formula-label">total data &amp; compute cost</text>
        <line x1="52" y1="190" x2="430" y2="190" className="dg-axis" />
        <text x="52" y="222" className="dg-formula-label">yield × signal gain</text>
        <text x="52" y="268" className="dg-small">yield = retained share of the raw corpus</text>
        <text x="52" y="292" className="dg-small">signal gain = capability per token, measured on evals</text>
        <text x="52" y="330" className="dg-note">A cheaper corpus with lower yield can cost more per useful token.</text>

        <rect x="500" y="56" width="452" height="322" rx="14" className="dg-panel" />
        <text x="524" y="92" className="dg-eyebrow">same multiplier, three choices</text>

        {[
          ['01', 'More capability', 'Keep compute fixed; move the curve.'],
          ['02', 'Smaller model', 'Reach the target with fewer parameters.'],
          ['03', 'Lower cost', 'Reach the target with fewer FLOPs.'],
        ].map(([n, title, body], index) => {
          const y = 122 + index * 78;
          return (
            <g key={n}>
              <rect x="524" y={y} width="404" height="58" rx="8" className="dg-box" />
              <text x="540" y={y + 22} className="dg-node-number">{n}</text>
              <text x="576" y={y + 22} className="dg-node-label-strong">{title}</text>
              <text x="576" y={y + 44} className="dg-small">{body}</text>
              <path d={`M 916 ${y + 29} H 932`} className="dg-line" markerEnd="url(#fig8-arrow)" />
            </g>
          );
        })}

        <text x="28" y="416" className="dg-small">
          Datology reports 4–10× compute reductions in its public studies; those figures are company-reported and require independent replication.
        </text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 9 — company landscape                                               */
/* -------------------------------------------------------------------------- */

const LANDSCAPE = [
  {
    title: 'Curation & composition',
    tone: 'blue',
    vendors: [
      ['DatologyAI', 'Curation Studio · four stages'],
      ['NVIDIA NeMo Curator', 'Open-source multimodal curation'],
      ['Hugging Face', 'Datasets library · open hub'],
    ],
  },
  {
    title: 'Synthetic & privacy',
    tone: 'purple',
    vendors: [
      ['NVIDIA + Gretel', 'Synthetic data generation'],
      ['MOSTLY AI', 'Synthetic tabular & text'],
      ['Tonic.ai', 'De-identification · synthesis'],
    ],
  },
  {
    title: 'Labeling & evaluation',
    tone: 'green',
    vendors: [
      ['Scale AI', 'Data, evals, model development'],
      ['Snorkel AI', 'Expert data development'],
    ],
  },
  {
    title: 'Open data & infrastructure',
    tone: 'warm',
    vendors: [
      ['Hugging Face', 'Open datasets & model hub'],
      ['Together AI', 'Inference, fine-tuning, GPUs'],
    ],
  },
];

export function CompanyLandscapeDiagram() {
  return (
    <Figure
      wide
      number="Figure 9"
      title="A capability map of the data-for-AI market"
      caption={
        <>
          Vendors increasingly span categories, and cloud platforms sell adjacent storage, compute,
          and governance. This map is about capability, not market share; it is intentionally
          non-exhaustive and excludes companies whose current status could not be verified.
        </>
      }
      source={
        <>
          Vendor descriptions from public product pages <Cite ids={['datology_product', 'nvidia_curator', 'gretel_nvidia', 'mostlyai', 'tonic', 'scale', 'snorkel', 'huggingface_datasets', 'together']} />.
        </>
      }
    >
      <svg
        viewBox="0 0 1040 560"
        className="blog-diagram blog-diagram-wide"
        role="img"
        aria-labelledby="fig9-title fig9-desc"
      >
        <title id="fig9-title">Capability map of data-for-AI vendors</title>
        <desc id="fig9-desc">
          Four columns: curation and composition; synthetic and privacy; labeling and evaluation;
          open data and infrastructure, each listing example vendors.
        </desc>
        {LANDSCAPE.map((column, columnIndex) => {
          const x = 24 + columnIndex * 256;
          const toneClass =
            column.tone === 'purple'
              ? 'dg-header-purple'
              : column.tone === 'green'
                ? 'dg-header-green'
                : column.tone === 'warm'
                  ? 'dg-header-warm'
                  : 'dg-header-blue';
          return (
            <g key={column.title}>
              <rect x={x} y="38" width="232" height="452" rx="12" className="dg-panel" />
              <rect x={x} y="38" width="232" height="54" rx="12" className={toneClass} />
              <text x={x + 16} y="70" className="dg-col-title">{column.title}</text>
              {column.vendors.map(([name, role], vendorIndex) => {
                const y = 116 + vendorIndex * 118;
                return (
                  <g key={name}>
                    <rect x={x + 14} y={y} width="204" height="98" rx="9" className="dg-box" />
                    <text x={x + 28} y={y + 24} className="dg-node-label-strong">{name}</text>
                    <text x={x + 28} y={y + 48} className="dg-small">{role}</text>
                    <line x1={x + 28} y1={y + 68} x2={x + 190} y2={y + 68} className="dg-grid-line" />
                  </g>
                );
              })}
            </g>
          );
        })}
        <text x="24" y="522" className="dg-small">
          Adjacent: cloud data platforms, object storage, lakehouse engines, and model-evaluation providers.
        </text>
      </svg>
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 10 — DatologyAI workflow (Mermaid)                                  */
/* -------------------------------------------------------------------------- */

export function DatologyWorkflowDiagram() {
  return (
    <Figure
      number="Figure 10"
      title="DatologyAI&apos;s four-stage Curation Studio"
      caption={
        <>
          Datology&apos;s public product page names the stages Clean, Calibrate, Create, and Compose.
          Some secondary summaries describe the second stage as &ldquo;Curate&rdquo;; the official
          page uses &ldquo;Calibrate,&rdquo; which covers quality annotation, redundancy reduction,
          resampling, and task-distribution matching.
        </>
      }
      source={
        <>
          Company-reported product documentation <Cite id="datology_product" />. Deployment runs in
          the customer&apos;s VPC according to the same page.
        </>
      }
    >
      <MermaidDiagram
        ariaLabel="DatologyAI Curation Studio four stages: Clean, Calibrate, Create, and Compose, running inside a customer VPC."
        chart={`flowchart LR
  subgraph VPC["Customer VPC · data curated in place"]
    A["Clean<br/>filter · decontaminate"] --> B["Calibrate<br/>quality · taxonomy · mix"]
    B --> C["Create<br/>targeted rephrasing"]
    C --> D["Compose<br/>staged mixtures"]
  end
  D --> E["Training-ready datasets"]`}
        caption="The public product description emphasizes in-environment execution: data is curated where it already lives."
      />
    </Figure>
  );
}

/* -------------------------------------------------------------------------- */
/* Figure 11 — future lifecycle                                               */
/* -------------------------------------------------------------------------- */

export function FutureLifecycleDiagram() {
  return (
    <Figure
      wide
      number="Figure 11"
      title="A proposed operating model for continuous data supply"
      caption={
        <>
          This is my projection of how data engineering teams will organize around model training:
          a fast inner loop for diagnosis and re-mixing, and a slower outer loop for sourcing,
          licensing, and curation. The governance band is not optional; it is part of the data
          product.
        </>
      }
      source={<>Author&apos;s analysis and prediction, informed by the sources in this article.</>}
    >
      <svg
        viewBox="0 0 1040 540"
        className="blog-diagram blog-diagram-wide"
        role="img"
        aria-labelledby="fig11-title fig11-desc"
      >
        <title id="fig11-title">Proposed continuous data-supply operating model</title>
        <desc id="fig11-desc">
          A top row from source and license through ingest, curate, synthesize, compose, and train,
          with a bottom feedback loop from evaluate to diagnose to re-mix, plus a governance band.
        </desc>
        <defs>
          <marker id="fig11-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
          </marker>
        </defs>

        <text x="24" y="38" className="dg-eyebrow">outer loop · data supply</text>
        <text x="1016" y="38" textAnchor="end" className="dg-eyebrow">inner loop · model iteration</text>

        {[
          ['Source & license', '24'],
          ['Ingest', '194'],
          ['Curate', '364'],
          ['Synthesize', '534'],
          ['Compose', '704'],
          ['Train', '874'],
        ].map(([label, x], index) => (
          <g key={label}>
            <rect x={Number(x)} y="66" width="142" height="74" rx="9" className={index === 5 ? 'dg-box-warm' : 'dg-box'} />
            <text x={Number(x) + 14} y="92" className="dg-node-number">{String(index + 1).padStart(2, '0')}</text>
            <text x={Number(x) + 14} y="118" className="dg-node-label-strong">{label}</text>
            {index < 5 && (
              <path d={`M ${Number(x) + 142} 103 H ${Number(x) + 156}`} className="dg-line" markerEnd="url(#fig11-arrow)" />
            )}
          </g>
        ))}

        {[
          ['Evaluate', '874'],
          ['Diagnose', '620'],
          ['Re-mix', '366'],
        ].map(([label, x], index) => (
          <g key={label}>
            <rect x={Number(x)} y="260" width="142" height="66" rx="9" className={index === 0 ? 'dg-box-green' : 'dg-box-purple'} />
            <text x={Number(x) + 14} y="286" className="dg-node-number">{String(index + 7).padStart(2, '0')}</text>
            <text x={Number(x) + 14} y="310" className="dg-node-label-strong">{label}</text>
          </g>
        ))}

        <path d="M 945 140 V 254" className="dg-line dg-line-warm" markerEnd="url(#fig11-arrow)" />
        <text x="958" y="202" className="dg-note">eval</text>
        <path d="M 874 293 H 768" className="dg-line" markerEnd="url(#fig11-arrow)" />
        <path d="M 620 293 H 514" className="dg-line" markerEnd="url(#fig11-arrow)" />
        <path d="M 436 260 V 154" className="dg-line dg-line-accent" markerEnd="url(#fig11-arrow)" />
        <text x="448" y="224" className="dg-note">retrain</text>

        <rect x="24" y="368" width="992" height="58" rx="10" className="dg-band" />
        <text x="44" y="392" className="dg-chip-label">cross-cutting controls</text>
        <text x="44" y="412" className="dg-small">
          provenance · privacy · licensing · lineage · cost accounting · access control · audit trail
        </text>

        <text x="24" y="462" className="dg-small">
          The inner loop decides which data intervention to try next; the outer loop decides which data the organization is allowed to use.
        </text>
        <text x="24" y="488" className="dg-small">
          A data engineer&apos;s leverage is making both loops measurable and reproducible.
        </text>
      </svg>
    </Figure>
  );
}
