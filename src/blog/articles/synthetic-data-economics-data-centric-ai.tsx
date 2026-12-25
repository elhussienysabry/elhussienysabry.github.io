import React from 'react';
import {
  ArticleDivider,
  Callout,
  Cite,
  CodeBlock,
  DataTable,
  DefinitionGrid,
  H2,
  H3,
  KeyTakeaways,
  Lead,
  PullQuote,
  References,
  StatGrid,
  TagList,
} from '../components/BlogUI';
import {
  AIStackDiagram,
  BottleneckShiftDiagram,
  CompanyLandscapeDiagram,
  ComputeMultiplierDiagram,
  CurationPipelineDiagram,
  DataFlywheelDiagram,
  DatologyWorkflowDiagram,
  FutureLifecycleDiagram,
  PruningScalingDiagram,
  SyntheticPipelineDiagram,
  SyntheticTaxonomyDiagram,
} from '../components/BlogDiagrams';
import type { ArticleMeta } from '../types';

export const meta: ArticleMeta = {
  slug: 'synthetic-data-economics-data-centric-ai',
  title:
    'The New Economics of Data: How Synthetic Data, Data Curation, and Data-Centric AI Are Reshaping AI Infrastructure.',
  subtitle:
    'A technical and business analysis of why data quality is becoming the real scaling lever — and how it changes costs, margins, and competitive advantage for the companies that build with AI.',
  excerpt:
    'Compute was the headline. Data is the constraint. This research article examines the shift from compute-bound to data-bound AI, the real taxonomy of synthetic data, the engineering of curation, the unit economics of a “compute multiplier,” and how the emerging data-for-AI market changes budgets, build-vs-buy decisions, and competitive strategy.',
  author: {
    name: 'Elhussieny Sabry',
    role: 'Junior Data Engineer',
    avatar: '/avatar.jpg',
    bio: 'Data engineer focused on reliable pipelines, distributed compute, and the systems that turn raw data into trustworthy products.',
  },
  publishedAt: '2026-12-08',
  displayDate: 'December 8, 2026',
  updatedAt: '2026-12-08',
  readingTime: '20 min read',
  categories: ['AI & Machine Learning', 'Data Engineering', 'Data Infrastructure', 'Engineering Research'],
  tags: [
    'synthetic data',
    'data curation',
    'data-centric AI',
    'AI infrastructure',
    'data quality',
    'model training',
    'evaluation',
    'AI economics',
    'build vs buy',
  ],
  keywords: [
    'synthetic data generation',
    'data curation pipeline',
    'data-centric AI',
    'compute multiplier',
    'training data infrastructure',
    'data pruning',
    'DatologyAI',
    'NVIDIA NeMo Curator',
    'MOSTLY AI',
    'foundation model data',
    'AI unit economics',
    'data infrastructure ROI',
    'data strategy',
  ],
  featured: true,
  cover: {
    src: '/blog/synthetic-data-economics-cover.webp',
    alt: 'Editorial cover illustration of layered data records flowing into a model training pipeline, with the title “The New Economics of Data”.',
    width: 1600,
    height: 900,
    caption:
      'The training-data path is becoming a first-class infrastructure system: sourced, curated, versioned, evaluated, and governed.',
  },
  seo: {
    title: 'The New Economics of Data — Synthetic Data, Curation & Data-Centric AI',
    description:
      'A sourced technical and business analysis of synthetic data, data curation, data-centric AI, compute multipliers, the data-for-AI market, and the future of data engineering.',
  },
  references: [
    {
      id: 'hoffmann2022',
      title: 'Training Compute-Optimal Large Language Models',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2203.15556',
      date: '2022',
      type: 'research',
      note: 'The Chinchilla paper. Establishes that model size and training tokens should be scaled together for a fixed compute budget.',
    },
    {
      id: 'villalobos2024',
      title: 'Will We Run Out of Data? Limits of LLM Scaling Based on Human-Generated Data',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2211.04325',
      date: '2022 (revised 2024)',
      type: 'research',
      note: 'Projects when publicly available human-generated text could become a binding constraint on scaling.',
    },
    {
      id: 'muennighoff2023',
      title: 'Scaling Data-Constrained Language Models',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2305.16264',
      date: '2023 (revised 2025)',
      type: 'research',
      note: 'Studies repeated training data and finds diminishing returns from additional epochs.',
    },
    {
      id: 'sorscher2022',
      title: 'Beyond Neural Scaling Laws: Beating Power Law Scaling via Data Pruning',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2206.14486',
      date: '2022',
      type: 'research',
      note: 'Shows that data pruning can change scaling behavior in some settings. Results depend on the pruning method and evaluation setup.',
    },
    {
      id: 'penedo2024',
      title: 'The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2406.17557',
      date: '2024',
      type: 'research',
      note: 'A detailed public account of large-scale web curation, filtering, deduplication, and evaluation.',
    },
    {
      id: 'lee2021dedup',
      title: 'Deduplicating Training Data Makes Language Models Better',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2107.06499',
      date: '2021',
      type: 'research',
      note: 'Finds that training on deduplicated data reduces memorization and improves language-model behavior.',
    },
    {
      id: 'gunasekar2023',
      title: 'Textbooks Are All You Need',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2306.11644',
      date: '2023',
      type: 'research',
      note: 'Demonstrates that carefully synthesized textbook-style data can support strong small models.',
    },
    {
      id: 'wang2022selfinstruct',
      title: 'Self-Instruct: Aligning Language Models with Self-Generated Instructions',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2212.10560',
      date: '2022',
      type: 'research',
      note: 'A widely used approach for bootstrapping instruction data from a small seed set.',
    },
    {
      id: 'bai2022constitutional',
      title: 'Constitutional AI: Harmlessness from AI Feedback',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2212.08073',
      date: '2022',
      type: 'research',
      note: 'Uses model-generated critiques and revisions under an explicit set of principles to produce training signal.',
    },
    {
      id: 'shumailov2024',
      title: 'AI Models Collapse When Trained on Recursively Generated Data',
      publisher: 'Nature',
      url: 'https://www.nature.com/articles/s41586-024-07566-y',
      date: '2024',
      type: 'research',
      note: 'Shows that unrestricted recursive training on model-generated data can degrade model behavior over generations.',
    },
    {
      id: 'datacomp2023',
      title: 'DataComp: In Search of the Next Generation of Multimodal Datasets',
      publisher: 'arXiv',
      url: 'https://arxiv.org/abs/2304.14108',
      date: '2023',
      type: 'research',
      note: 'A benchmark for studying how data curation choices affect multimodal model performance.',
    },
    {
      id: 'datology_series_b',
      title: 'Announcing Our Series B to Enable Every Enterprise to Build Frontier-Level AI from Its Own Data',
      publisher: 'DatologyAI',
      url: 'https://www.datologyai.com/blog/announcing-our-series-b-to-enable-every-enterprise-to-build-frontier-level-ai-from-its-own-data',
      date: 'December 2026',
      type: 'company',
      note: 'Company announcement. Reports a $100M Series B at a $1B valuation, product staging, customer names, and internal benchmark results.',
    },
    {
      id: 'datology_product',
      title: 'Inside the Data Refinery — Curation Studio',
      publisher: 'DatologyAI',
      url: 'https://www.datologyai.com/product',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Describes the Clean, Calibrate, Create, Compose stages and in-environment execution.',
    },
    {
      id: 'datology_compute',
      title: 'The Compute Multiplier',
      publisher: 'DatologyAI',
      url: 'https://www.datologyai.com/compute-multiplier',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Company-reported claims about compute reductions across multilingual, CLIP, and vision-language experiments, including 4–10× fewer FLOPs for ÜberWeb, up to 8× for CLIP, and up to 100–150× for vision-language models.',
    },
    {
      id: 'datology_about',
      title: 'About DatologyAI',
      publisher: 'DatologyAI',
      url: 'https://www.datologyai.com/about',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Company mission, team, and backers.',
    },
    {
      id: 'nvidia_curator',
      title: 'NVIDIA NeMo Curator Documentation',
      publisher: 'NVIDIA',
      url: 'https://docs.nvidia.com/nemo/curator/latest/index.html',
      date: 'Accessed December 2026',
      type: 'verified',
      note: 'Open-source, scalable data curation for text, image, video, and audio.',
    },
    {
      id: 'nvidia_sdg',
      title: 'Synthetic Data Generation for Agentic AI',
      publisher: 'NVIDIA',
      url: 'https://www.nvidia.com/en-us/use-cases/synthetic-data-generation-for-agentic-ai/',
      date: 'Accessed December 2026',
      type: 'verified',
      note: 'NVIDIA documentation describing synthetic data workflows for agentic AI, including NeMo Data Designer.',
    },
    {
      id: 'gretel_nvidia',
      title: 'Gretel.ai is now NVIDIA',
      publisher: 'NVIDIA / Gretel',
      url: 'https://gretel.ai/',
      date: 'Redirect observed December 2026',
      type: 'verified',
      note: 'The gretel.ai domain redirects to NVIDIA’s synthetic data use-case page; Gretel’s robots.txt states “Gretel.ai is now NVIDIA” (updated 28 Oct 2025).',
    },
    {
      id: 'mostlyai',
      title: 'MOSTLY AI Data Intelligence Platform',
      publisher: 'MOSTLY AI',
      url: 'https://www.mostly.ai/',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Describes privacy-safe synthetic data, mock data, simulated data, and the open-source mostlyai SDK. The site now presents the brand as “MOSTLY AI powered by Syntho” (accessed December 2026); the corporate structure was not verified here.',
    },
    {
      id: 'tonic',
      title: 'Tonic.ai — AI Training and Development',
      publisher: 'Tonic.ai',
      url: 'https://www.tonic.ai/solutions/use-case/model-training',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Describes de-identification, synthetic values, model training, RL environments, and an LLM privacy proxy.',
    },
    {
      id: 'scale',
      title: 'Scale AI',
      publisher: 'Scale AI',
      url: 'https://scale.ai/',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Public positioning around data, evaluations, and model development. The “90%” homepage claim is company-reported and not independently verified here.',
    },
    {
      id: 'snorkel',
      title: 'Snorkel AI',
      publisher: 'Snorkel AI',
      url: 'https://snorkel.ai/',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Public positioning around expert-curated data development and specialized agents.',
    },
    {
      id: 'huggingface_datasets',
      title: 'Hugging Face Datasets Documentation',
      publisher: 'Hugging Face',
      url: 'https://huggingface.co/docs/datasets/index',
      date: 'Accessed December 2026',
      type: 'verified',
      note: 'Open-source library and hub for loading, processing, and sharing datasets.',
    },
    {
      id: 'together',
      title: 'Together AI',
      publisher: 'Together AI',
      url: 'https://www.together.ai/',
      date: 'Accessed December 2026',
      type: 'company',
      note: 'Public positioning around inference, fine-tuning, and GPU infrastructure.',
    },
  ],
};

export function Content() {
  return (
    <>
      <Lead>
        For most of the deep-learning era, the headline number was compute. More GPUs, more FLOPs,
        a larger model, a better benchmark score. Data was the input you fed into that machine. That
        framing is now incomplete. As public text becomes harder to scale, as training runs become
        more expensive, and as enterprises try to own models trained on their own domain knowledge,
        the marginal return is shifting toward a different question: <em>which data, arranged how,
        evaluated against what?</em>
      </Lead>

      <p>
        This is not a story about data replacing compute. Training a frontier model still requires
        enormous compute. It is a story about the <strong>composition of the production function</strong>.
        At the margin, better data can behave like additional compute: it can raise capability at a
        fixed budget, reduce the budget required to hit a target, or make a smaller model viable.
        That is the claim behind the phrase &ldquo;compute multiplier,&rdquo; and it is worth taking
        seriously precisely because it is measurable — and easy to overstate.
      </p>

      <p>
        The business question is not whether data curation is intellectually interesting. It is
        whether a company can convert its proprietary data into a capability that competitors cannot
        easily copy, at a cost that supports the product&apos;s margin. That question puts data
        acquisition, licensing, evaluation, and infrastructure in the same budget conversation as GPU
        capacity. It also explains why the market is moving from selling raw datasets to selling
        workflows that make data usable, auditable, and repeatable.
      </p>

      <p>
        The article is organized around the parts of that claim that a data engineer can actually
        build: the shift in the bottleneck, the operating model of data-centric AI, the taxonomy and
        pipeline of synthetic data, the engineering of curation, the infrastructure required to feed
        training, the unit economics, the vendor landscape, a company-by-company comparison, an
        investment decision framework, a sourced case study of DatologyAI, and the future of the data
        engineering role. Claims are labeled. Company-reported results are
        treated as company-reported, not as independent replication. Each technical section also
        connects the mechanism to the business problem it solves and the cost it changes.
      </p>

      <H2 id="executive-summary" kicker="Executive summary">
        The short version
      </H2>

      <DefinitionGrid
        items={[
          {
            term: 'The technology',
            definition: (
              <>
                The binding constraint is shifting from raw compute to <strong>useful learning
                signal</strong>. Deduplication, quality filtering, decontamination, mixture design,
                and verified synthetic data raise the capability produced per token. The
                &ldquo;compute multiplier&rdquo; is the measurable version of that claim, not a
                replacement for compute.
              </>
            ),
          },
          {
            term: 'The business opportunity',
            definition: (
              <>
                Enterprises can turn proprietary data into models they own, at a lower marginal cost
                than renting a general model for every task. Vendors are selling workflows for
                curation, generation, labeling, evaluation, and governance — not just static
                datasets.
              </>
            ),
          },
          {
            term: 'The industry shift',
            definition: (
              <>
                Value is moving from model access toward <strong>data access plus evaluation
                trust</strong>. Vendors are consolidating and deploying inside customer environments,
                and buyers now span R&amp;D, data platforms, security, legal, and finance.
              </>
            ),
          },
          {
            term: 'What the evidence supports',
            definition: (
              <>
                Independent research supports the direction: data quality and composition change
                scaling behavior. Most specific multipliers and customer results are
                <strong>company-reported</strong>. Treat them as hypotheses to test against your own
                baseline, not as settled facts.
              </>
            ),
          },
        ]}
      />

      <Callout variant="note" title="How to read this report">
        <p>
          Technical readers can start with the <a href="#bottleneck">bottleneck</a>,{' '}
          <a href="#curation">curation</a>, and <a href="#infrastructure">infrastructure</a> sections.
          Business readers can go directly to <a href="#economics">unit economics</a>,{' '}
          <a href="#market">market map</a>, and the <a href="#datology-case">DatologyAI case</a>.{' '}
          The <a href="#decision-framework">investment decision framework</a> and{' '}
          <a href="#claim-audit">evidence audit</a> are written to work as standalone references.
        </p>
      </Callout>

      <KeyTakeaways
        items={[
          <>
            Compute is still expensive. The change is that the <strong>marginal return on better
            data</strong> is now large enough to change training budgets, model size, and product
            strategy.
          </>,
          <>
            Synthetic data is not one thing. De-identified records, rephrased text, augmented
            examples, generated tabular data, and simulated environments have different failure
            modes and different evidence requirements.
          </>,
          <>
            Curation is an engineering pipeline with measurable stages: retention, duplicate rate,
            quality distribution, contamination, mixture weights, and evaluation deltas.
          </>,
          <>
            The &ldquo;compute multiplier&rdquo; is a useful accounting frame, but only if the
            denominator includes acquisition, curation, labeling, failed runs, and inference.
          </>,
          <>
            The market is forming around workflows — curation, generation, labeling, evaluation, and
            governance — not around a single static dataset product.
          </>,
          <>
            The strongest business case is not cheaper data by itself. It is a lower cost per
            <em>capability</em>, combined with a domain advantage that competitors cannot license or
            copy. Cost savings are easy to imitate; proprietary data plus a trusted evaluation loop
            is not.
          </>,
          <>
            For data engineers, the durable skill is not &ldquo;prompting a model.&rdquo; It is
            making a data supply chain reproducible, observable, licensed, and cheap per useful token.
          </>,
        ]}
      />

      <ArticleDivider />

      <H2 id="bottleneck" kicker="01 · The shift">
        The bottleneck moves from compute to data
      </H2>

      <p>
        The compute-scaling era produced a remarkably clean mental model. Given more compute, a
        larger model, and more tokens, loss tended to fall predictably. The Chinchilla result made
        the relationship more precise: for a fixed compute budget, model size and training tokens
        should be scaled together <Cite id="hoffmann2022" />. That was an argument for more tokens,
        not just more parameters.
      </p>

      <p>
        The next constraint is physical and economic. Research on data-constrained scaling projects
        that the stock of publicly available human-generated text may become a binding constraint
        within the current decade, depending on how aggressively models are trained
        <Cite id="villalobos2024" />. The exact date is uncertain; the direction is not. High-quality
        public text is finite, licensing is fragmented, and the web is increasingly generated or
        contaminated by synthetic content. At the same time, experiments with repeated data show
        diminishing returns: additional epochs help less than fresh, diverse tokens
        <Cite id="muennighoff2023" />.
      </p>

      <BottleneckShiftDiagram />

      <p>
        This is why the phrase &ldquo;data wall&rdquo; is both useful and misleading. It is useful
        because public text is not an infinite resource. It is misleading because the constraint is
        not a single wall. There are several distinct supplies: public web text, licensed and
        proprietary corpora, multimodal observations, interaction logs, human feedback, synthetic
        data, and simulated environments. Each has a different cost, legal status, quality profile,
        and rate limit. The practical question is not &ldquo;do we have enough data?&rdquo; but
        &ldquo;which supply can we legally and economically convert into useful learning signal?&rdquo;
      </p>

      <p>
        For a business, that portfolio view changes the budget conversation. Public web data looks
        cheap until licensing, provenance, and cleanup are counted. Proprietary data looks expensive
        until it is compared with the cost of renting a general model that does not understand the
        company&apos;s domain. The economically rational choice is rarely &ldquo;collect everything.&rdquo;
        It is to buy or license the sources with the highest expected signal per dollar, and to build
        the pipelines that raise the yield of the data the company already owns.
      </p>

      <Callout variant="key" title="The useful reframing">
        <p>
          Data is not a fuel tank that either has enough or does not. It is a portfolio of sources
          with different yields, risks, and marginal value. Data engineering is the discipline of
          improving that portfolio&apos;s conversion rate.
        </p>
      </Callout>

      <p>
        There is a second reason the bottleneck is moving. Model training is increasingly
        <em>post-training heavy</em>. Pretraining gives a model broad competence; post-training,
        domain adaptation, and reinforcement learning shape behavior on specific tasks. Those stages
        are even more sensitive to the distribution of examples, the quality of labels, and the
        coverage of failure modes. A small, well-constructed dataset can matter more than a large,
        generic one. That is the opening for curation and synthetic data — and the reason data work
        is moving from the beginning of the pipeline to the center of the iteration loop.
      </p>

      <p>
        The commercial consequence is that the most valuable data is often the data a company already
        has: contracts, claims, support transcripts, code, product telemetry, clinical notes, machine
        logs, and the decisions its experts make every day. That data is expensive to collect,
        difficult to license to a competitor, and directly connected to the work the model is meant
        to improve. The strategic opportunity is not to buy more generic data. It is to convert
        operational exhaust into a defensible capability.
      </p>

      <Callout variant="analysis" label="Business lens" title="The data wall is also a budget wall">
        <p>
          Inside a company, the data constraint appears as a set of line items: acquisition,
          licensing, storage, curation labor, evaluation, legal review, and the opportunity cost of
          waiting. A data strategy is credible only when it improves one of those numbers or creates a
          capability that supports pricing, retention, or risk reduction. &ldquo;More data&rdquo; is
          not a business case. &ldquo;More capability per dollar, in a domain we can defend&rdquo; is.
        </p>
      </Callout>

      <H3 id="bottleneck-nuance" toc>
        What the evidence does and does not say
      </H3>

      <p>
        The strongest evidence for data-centric improvement is not a single benchmark. It is a
        family of results showing that <em>selection and composition change the scaling curve</em>.
        Sorscher and coauthors showed that pruning training examples can, in some settings, beat
        power-law scaling <Cite id="sorscher2022" />. FineWeb documented how filtering and
        deduplication choices change downstream model quality at web scale <Cite id="penedo2024" />.
        Deduplication research found lower memorization and better language-model behavior after
        removing duplicates <Cite id="lee2021dedup" />. These are different interventions with
        different mechanisms, but they point in the same direction: the data distribution is a
        design variable.
      </p>

      <p>
        The caveat is equally important. A pruning result does not automatically transfer to every
        model, dataset, or compute regime. A synthetic-data result may depend on the generator, the
        verifier, and the evaluation. A vendor benchmark may use a baseline that is not the baseline
        you would have built. The right conclusion is not &ldquo;data always beats compute.&rdquo;
        It is &ldquo;data decisions have large, measurable effects, and those effects must be
        measured in your setting.&rdquo;
      </p>

      <ArticleDivider />

      <H2 id="operating-model" kicker="02 · The method">
        Data-centric AI is an operating model, not a slogan
      </H2>

      <p>
        &ldquo;Data-centric AI&rdquo; is often used to mean &ldquo;spend more time on data.&rdquo;
        That is true but not operational. A useful definition is narrower: <strong>data-centric AI
        is the practice of changing model behavior by systematically changing the data, with a
        stable evaluation loop that tells you whether the change worked.</strong> The evaluation is
        not a final report card. It is the control plane.
      </p>

      <DataFlywheelDiagram />

      <p>
        The loop has six practical stages. Define the capability in terms of observable tasks. Source
        and curate candidate data. Train or adapt the model. Evaluate failures at a granular level.
        Generate, augment, relabel, or reweight data to address those failures. Re-mix and retrain.
        Each turn should produce a measurable change in a named evaluation, not just a new dataset
        version.
      </p>

      <p>
        The operating model is also a risk-control mechanism. AI programs fail commercially for
        reasons that are not always model quality: the team cannot explain why a release changed
        behavior, cannot prove that evaluation data was independent, or cannot reproduce the run that
        produced a customer commitment. A disciplined data-centric loop creates the evidence trail
        that product, legal, and finance need. That is why evaluation is not a research luxury; it is
        part of the cost of doing business with AI.
      </p>

      <p>
        This is where many data-centric programs fail. They change the data and the model at the same
        time, then cannot attribute the result. Or they evaluate on a benchmark that has leaked into
        the training data. Or they optimize an aggregate score and miss a regression in an important
        slice. The discipline is experimental: one intervention, one hypothesis, one stable
        evaluation, one recorded result.
      </p>

      <DefinitionGrid
        items={[
          {
            term: 'Capability spec',
            definition: (
              <>
                A named task distribution, the slices that matter, and the failure modes that would
                make the model unusable. This is the target the data work is optimized against.
              </>
            ),
            tone: '#2f55ff',
          },
          {
            term: 'Data intervention',
            definition: (
              <>
                A specific change: add a source, remove a cluster, rephrase examples, synthesize a
                slice, reweight a mixture, or relabel a set. It must be versioned and reproducible.
              </>
            ),
            tone: '#7357ff',
          },
          {
            term: 'Evaluation harness',
            definition: (
              <>
                Contamination-resistant, disaggregated, and stable enough to detect small deltas.
                Includes held-out data, adversarial slices, and cost/latency measurements.
              </>
            ),
            tone: '#0a7d5c',
          },
          {
            term: 'Attribution record',
            definition: (
              <>
                The link between intervention, training configuration, evaluation result, and
                decision. Without it, the organization cannot learn from its own experiments.
              </>
            ),
            tone: '#ff7a2f',
          },
        ]}
      />

      <H3 id="evaluation-control-plane" toc>
        Evaluation is now a data infrastructure problem
      </H3>

      <p>
        A serious data-centric loop needs evaluation data that is curated as carefully as training
        data. That means provenance, versioning, access control, and contamination checks. It also
        means measuring the right thing: a legal model should be evaluated on legal tasks and failure
        modes, not only on a generic reasoning benchmark. A code model should be evaluated on
        repository-level tasks, not only on isolated functions. A tabular model should be evaluated
        on subgroup calibration and privacy leakage, not only on accuracy.
      </p>

      <p>
        The uncomfortable implication is that <strong>evaluation data is a product</strong>. It has
        owners, refresh cadence, licensing constraints, and a quality bar. Teams that treat it as an
        afterthought end up optimizing against a stale or contaminated proxy. Teams that treat it as
        infrastructure can run many data experiments cheaply and trust the results.
      </p>

      <p>
        For the business, that distinction shows up as time-to-market and credibility. A company that
        can test a data intervention in days, with a trustworthy holdout, can iterate on product
        behavior faster than a competitor that reruns a fragile notebook every quarter. It can also
        make claims to customers and regulators that survive scrutiny. Evaluation infrastructure is
        therefore not a cost center; it is the mechanism that turns data spending into repeatable
        product decisions.
      </p>

      <DataTable
        caption="Table 1. Data interventions and the evidence each one requires"
        columns={['Intervention', 'Mechanism', 'What to measure']}
        rows={[
          [
            'Add a source',
            'Increase coverage of a domain, language, or modality',
            'Slice-level gain, duplication with existing data, licensing risk',
          ],
          [
            'Remove or prune',
            'Reduce noise, redundancy, or harmful examples',
            'Retention rate, capability delta, variance across seeds',
          ],
          [
            'Rephrase or synthesize',
            'Increase density or fill a coverage gap',
            'Factuality, diversity, leakage, downstream transfer',
          ],
          [
            'Relabel or adjudicate',
            'Improve label quality in ambiguous regions',
            'Inter-annotator agreement, calibration, error analysis',
          ],
          [
            'Re-mix or curriculum',
            'Change the order and proportion of sources',
            'Per-stage loss, final benchmark, compute-to-target',
          ],
        ]}
        note={
          <>
            The evidence standard should scale with the claim. A source addition needs less evidence
            than a claim that a new synthetic pipeline replaces real data.
          </>
        }
      />

      <Callout variant="analysis" label="Business lens" title="Speed comes from measurement, not from skipping it">
        <p>
          The fastest teams are not the ones that skip evaluation. They are the ones that make
          evaluation cheap enough to run on every intervention. That is a direct competitive
          advantage: shorter experiment cycles, fewer expensive dead ends, and a clearer link between
          data spend and product outcomes. The business cost of a weak evaluation loop is not a bad
          slide; it is a quarter spent scaling the wrong dataset.
        </p>
      </Callout>

      <ArticleDivider />

      <H2 id="synthetic-data" kicker="03 · The supply">
        Synthetic data: a family, a pipeline, and a set of risks
      </H2>

      <p>
        &ldquo;Synthetic data&rdquo; is one of the most overloaded terms in the current AI
        vocabulary. A de-identified customer record, a paraphrased document, a rendered image, a
        generated instruction, and a simulated warehouse are all sometimes called synthetic. They
        are not the same artifact, and they do not carry the same guarantees.
      </p>

      <SyntheticTaxonomyDiagram />

      <p>
        A more useful taxonomy separates data by <strong>distance from direct observation</strong>.
        Real data is observed in the world. Derived data is produced by transforming real records —
        de-identification, rephrasing, augmentation, relabeling, or subsetting. Synthetic data is
        generated by a model or simulator, with no one-to-one source record. The further a record
        travels from observation, the more the pipeline must justify what it preserves: distributional
        fidelity, semantic validity, privacy, or coverage of conditions that are rare in the real
        world.
      </p>

      <p>
        The distinction matters commercially. MOSTLY AI describes synthetic tabular and text data
        designed to preserve statistical relationships while reducing privacy exposure
        <Cite id="mostlyai" />. Tonic.ai describes de-identification and synthetic values for model
        training and development <Cite id="tonic" />. NVIDIA documents synthetic data generation for
        agentic AI and multimodal workflows <Cite id="nvidia_sdg" />. These products overlap, but
        they are solving different problems: privacy-safe replacement, test-data generation,
        instruction-data bootstrapping, and environment simulation.
      </p>

      <p>
        The buyer is usually not purchasing &ldquo;synthetic data&rdquo; as an end in itself. The
        buyer is trying to unblock a capability that privacy, scarcity, or cost has made difficult.
        A bank wants to test fraud models without exposing customer records. A hospital wants to
        collaborate on a model without moving protected health information. A software team wants
        realistic test data without copying production. A robotics company wants edge cases that are
        too dangerous or expensive to collect in the real world. A model builder wants instruction
        coverage without commissioning every example from a human. Each is a different business
        problem with a different budget owner and a different definition of success.
      </p>

      <p>
        That framing matters because it changes the sales conversation. The value of synthetic data
        is not measured by how many rows it produces. It is measured by the cost of the capability it
        unlocks, the risk it removes, or the time it saves. A privacy-safe dataset that shortens a
        security review by three months can be worth more than a larger dataset that never clears
        legal. A simulated rare event that improves a safety model can be worth more than millions of
        ordinary examples. The technical quality of the generator matters, but the business case is
        usually about access, risk, or speed.
      </p>

      <H3 id="synthetic-methods" toc>
        Four families of generation
      </H3>

      <p>
        <strong>Self-generated instructions.</strong> A model produces candidate instructions and
        responses from a small seed set, then filters them. Self-Instruct popularized this pattern
        for instruction tuning <Cite id="wang2022selfinstruct" />. The hard part is not generating
        volume; it is rejecting the plausible-but-wrong and the repetitive.
      </p>

      <p>
        <strong>Critique-and-revise.</strong> A model generates an answer, critiques it against a
        specification, and revises it. Constitutional AI applied this idea to harmlessness using an
        explicit set of principles <Cite id="bai2022constitutional" />. The same pattern can produce
        domain-specific reasoning traces, but it inherits the generator&apos;s blind spots.
      </p>

      <p>
        <strong>Curated synthesis.</strong> Rather than asking for more of the same, the pipeline
        designs a target distribution — a textbook explanation, a rare failure case, a multi-step
        code task — and generates against it. The &ldquo;Textbooks Are All You Need&rdquo; work
        showed that carefully synthesized textbook-style content can support strong small models
        <Cite id="gunasekar2023" />. The lesson is not that synthetic textbooks are universally
        better; it is that <em>density and structure</em> can matter more than raw volume.
      </p>

      <p>
        <strong>Simulation and environments.</strong> A simulator generates trajectories, transactions,
        or interactions under controlled conditions. This is the natural home for agentic data:
        tool-use traces, multi-step tasks, and rare operational states. The simulator&apos;s
        assumptions become the dataset&apos;s bias, so the evaluation must include real-world
        transfer.
      </p>

      <SyntheticPipelineDiagram />

      <p>
        The pipeline is the product. A prompt is not a dataset. A defensible pipeline designs a
        schema and constraints, seeds generation with representative data, validates each candidate,
        filters for quality and diversity, holds out an evaluation slice, and records provenance.
        Rejected samples should feed back into the design. Without that loop, synthetic generation
        scales whatever the generator already does well — including its mistakes.
      </p>

      <p>
        This is where the business model of synthetic-data vendors is decided. Generation is
        increasingly cheap; verification is not. The companies that win will be the ones that can
        prove a sample is valid, private, licensed, and useful at a lower cost than the buyer can
        manage internally. A generator that produces ten times more data but requires ten times more
        human review has not created value. A pipeline that produces fewer, verified samples and
        documents why they are safe can command a premium because it reduces the buyer&apos;s legal,
        engineering, and evaluation burden.
      </p>

      <DataTable
        caption="Table 2. Synthetic-data methods, controls, and the business problem they address"
        columns={['Method', 'Best used for', 'Primary risk', 'Control', 'Business problem solved']}
        rows={[
          [
            'Self-instruct',
            'Instruction diversity and format coverage',
            'Repetition, plausible errors',
            'Diversity filters, verifier, human spot checks',
            'Cheaper post-training coverage; faster model release cycles',
          ],
          [
            'Critique and revise',
            'Safety, style, reasoning traces',
            'Generator blind spots, verbose agreement',
            'Explicit rubric, adversarial prompts, independent judge',
            'Lower review cost for regulated assistants; audit-ready rationales',
          ],
          [
            'Curated synthesis',
            'Dense domain explanations, rare cases',
            'Factual drift, unnatural distribution',
            'Source grounding, citation checks, held-out evals',
            'Domain accuracy per token; smaller models at lower inference cost',
          ],
          [
            'Tabular generation',
            'Privacy-safe records, test data, imbalanced slices',
            'Relationship violations, re-identification',
            'Constraint checks, privacy attacks, distribution tests',
            'Unblocks data collaboration and dev/test without exposing PII',
          ],
          [
            'Simulation',
            'Agent trajectories, operational edge cases',
            'Simulator bias, sim-to-real gap',
            'Real-world validation, domain randomization',
            'Trains on rare, expensive, or dangerous events without waiting for them',
          ],
        ]}
      />

      <Callout variant="warning" title="Synthetic data is not free data">
        <p>
          The cost moves from collection to verification. You still pay for generation compute,
          filtering, human review, evaluation, and legal review. You also take on new risks:
          hallucinated facts, reduced diversity, license contamination, and privacy leakage. The
          question is not &ldquo;can we generate it?&rdquo; but &ldquo;can we verify it cheaply
          enough to make it worth using?&rdquo;
        </p>
      </Callout>

      <p>
        Recursive training deserves special caution. Research has shown that unrestricted training
        on model-generated data can degrade behavior across generations
        <Cite id="shumailov2024" />. The result does not mean synthetic data is unusable. It means
        synthetic data needs anchors: real data, human verification, diversity constraints, and
        evaluation that can detect drift. The safest synthetic pipeline is not a closed loop. It is
        an open loop with deliberate injections of ground truth.
      </p>

      <PullQuote attribution="A practical rule for synthetic pipelines" source="Author's analysis">
        Generate for a named gap. Verify against a named source of truth. Hold out a slice the
        generator never sees. If the downstream evaluation cannot tell the difference, you have not
        proved the data is good — only that your evaluation is weak.
      </PullQuote>

      <ArticleDivider />

      <H2 id="curation" kicker="04 · The engineering">
        Curation is the unglamorous multiplier
      </H2>

      <p>
        Synthetic data gets the attention, but curation is where most of the durable value sits.
        Curation is the set of decisions that turn a raw corpus into a training mixture: what to
        keep, what to remove, how to deduplicate, how to filter, how to decontaminate, and how to
        weight sources. It is a pipeline with metrics, not a cleanup script.
      </p>

      <CurationPipelineDiagram />

      <p>
        The stages are familiar to anyone who has built a data platform, but the stakes are different.
        A duplicate in an analytics table wastes storage. A duplicate in a training corpus can waste
        compute, distort evaluation, and increase memorization. A leaked benchmark example does not
        just inflate a score; it destroys the credibility of every experiment that follows.
      </p>

      <p>
        The business case is easier to see with a simple, explicitly illustrative example. Suppose a
        training program spends $2 million on GPU time per major run, and 30% of the tokens are
        near-duplicates or low-value text. Reducing the token count by 15% through curation saves
        roughly $300,000 per run, before counting faster iteration or better model quality. Across
        twenty runs, that is $6 million — often more than the cost of the curation platform and the
        data team that operates it. The numbers are hypothetical, but the structure is not: curation
        is a margin lever because it changes both the cost of a run and the number of runs required.
      </p>

      <p>
        There is a second, less obvious return. Every duplicate removed and every contaminated
        example caught reduces the chance that a model memorizes something it should not, or that a
        benchmark score reflects leakage rather than capability. Those are legal, reputational, and
        product risks that do not appear on a GPU invoice. A curation pipeline that prevents one bad
        release can pay for itself without improving a single benchmark.
      </p>

      <H3 id="dedup" toc>
        Deduplication is a modeling decision
      </H3>

      <p>
        Exact hashing catches identical documents. Near-duplicate detection catches boilerplate,
        mirrored pages, and minor edits. Embedding-based clustering catches semantic redundancy that
        lexical methods miss. Each method has a different cost and a different failure mode. Too
        aggressive, and you remove legitimate variation. Too conservative, and you train on the same
        paragraph thousands of times.
      </p>

      <p>
        The evidence for deduplication is strong enough to treat it as a default. Lee and coauthors
        found that deduplicating training data reduces memorization and improves language-model
        behavior <Cite id="lee2021dedup" />. FineWeb&apos;s public pipeline documents deduplication
        as part of a broader curation process <Cite id="penedo2024" />. NVIDIA&apos;s NeMo Curator
        provides scalable deduplication and filtering across modalities
        <Cite id="nvidia_curator" />. For image-text data, the DataComp benchmark made curation
        choices the independent variable and showed how much multimodal performance depends on the
        filtering and selection strategy <Cite id="datacomp2023" />. The implementation details
        matter, but the direction is clear.
      </p>

      <p>
        In business terms, deduplication is a direct reduction in the cost of a unique signal. It
        also reduces memorization risk, which can become a legal and reputational issue when a model
        reproduces licensed or private text. The engineering choice — exact, near-duplicate, or
        semantic — therefore has a procurement and risk dimension, not only a quality dimension.
      </p>

      <H3 id="pruning" toc>
        Pruning changes the curve — sometimes
      </H3>

      <p>
        Data pruning is the more aggressive cousin of filtering: score examples by their value to a
        model, keep the high-value subset, and train on less. Sorscher and coauthors showed that
        pruning can change scaling behavior, in some settings beating power-law scaling by a wide
        margin <Cite id="sorscher2022" />. The result is striking, but it is not a universal recipe.
        Pruning gains depend on the scoring method, the model, the data distribution, and the
        evaluation. A pruned dataset can also reduce diversity in ways that hurt robustness.
      </p>

      <PruningScalingDiagram />

      <p>
        The practical lesson is to treat pruning as an experiment, not a policy. Start with a
        reproducible scoring method. Measure both average capability and slice-level robustness.
        Check whether the pruned model is better because it learned more, or because the evaluation
        became easier. And keep a holdout that was never used for scoring.
      </p>

      <p>
        The business temptation is to prune aggressively because the compute savings are immediate
        and visible. The risk is a silent loss of robustness on rare but valuable cases. The right
        governance is a rollout gate: prune, evaluate on a protected holdout and real production
        slices, then expand only if the quality cost is understood. A cheaper model that fails on the
        customers who generate the most revenue is not a cost reduction; it is a revenue risk.
      </p>

      <DataTable
        caption="Table 3. Curation stages, decisions, metrics, and business consequences"
        columns={['Stage', 'Decision', 'Metric to record', 'Business consequence']}
        rows={[
          ['Ingest', 'Which sources, licenses, and provenance fields', 'Source count, license coverage, bytes', 'Legal exposure, stranded data investment'],
          ['Normalize', 'Encoding, schema, language, and format', 'Parse failure rate, language mix', 'Rework, downstream pipeline failures'],
          ['Deduplicate', 'Exact vs. near-duplicate vs. semantic', 'Duplicate rate, retained tokens, cluster sizes', 'Wasted GPU spend, memorization risk'],
          ['Filter', 'Quality, safety, length, PII, toxicity', 'Retention rate, score distribution, flagged share', 'Quality incidents, review cost, brand risk'],
          ['Decontaminate', 'Benchmark and eval overlap', 'Leakage count, n-gram overlap, canary hits', 'Invalid benchmarks, bad investment decisions'],
          ['Compose', 'Source weights, stages, curriculum', 'Mixture weights, per-stage tokens, eval delta', 'Cost per capability, time-to-market'],
        ]}
        note={
          <>
            The metric set is intentionally boring. Boring metrics are what make a data pipeline
            auditable six months later — and what let finance, legal, and engineering argue from the
            same facts.
          </>
        }
      />

      <H3 id="curation-manifest" toc>
        Make the mixture a versioned artifact
      </H3>

      <p>
        A training mixture should be reproducible from a manifest: the sources, their licenses,
        the filters, the deduplication method, the tokenizer, the sequence length, the mixture
        weights, and the evaluation holdout. This is the data-engineering equivalent of a build
        artifact. Without it, &ldquo;the model got better&rdquo; is an anecdote.
      </p>

      <CodeBlock
        language="yaml"
        filename="training-mixture.yaml"
        code={`
version: 2026-12-08
tokenizer: domain-bpe-v3
sequence_length: 8192

sources:
  - id: web-curated-v4
    license: mixed-open
    path: s3://corpus/web-curated/v4
    filters: [lang-en, quality-0.72, toxicity-0.02]
  - id: legal-proprietary-v2
    license: internal-only
    path: s3://corpus/legal/v2
    filters: [pii-redacted, privilege-review]
  - id: synthetic-reasoning-v1
    license: internal-generated
    path: s3://corpus/synthetic/reasoning/v1
    generator: verifier-gated-v2

dedup:
  exact: true
  minhash:
    threshold: 0.82
    shingles: 5
  embedding:
    model: bge-large
    threshold: 0.94

mixture:
  - { source: web-curated-v4, weight: 0.55, stage: pretrain }
  - { source: legal-proprietary-v2, weight: 0.30, stage: midtrain }
  - { source: synthetic-reasoning-v1, weight: 0.15, stage: posttrain }

evaluation:
  holdout: s3://evals/legal-holdout/v7
  contamination_check: required
  slices: [research, contracts, litigation, citations]
`}
        caption="A manifest is not red tape. It is the only way to reproduce a mixture, compare runs, and explain a regression."
      />

      <p>
        The SQL below is the kind of check that belongs in the pipeline. It is deliberately simple:
        retention and duplicate rate by source. In production, you would add quality distributions,
        PII counts, contamination checks, and per-slice token budgets. The point is that each stage
        emits a measured artifact, not just a new folder.
      </p>

      <CodeBlock
        language="sql"
        filename="curation_health.sql"
        code={`
WITH staged AS (
  SELECT
    source_id,
    stage,
    COUNT(*) AS rows_in,
    COUNT(DISTINCT content_hash) AS rows_unique,
    SUM(token_count) AS tokens_in
  FROM curation_runs
  WHERE run_id = :run_id
  GROUP BY source_id, stage
),

retained AS (
  SELECT
    source_id,
    COUNT(*) AS rows_out,
    SUM(token_count) AS tokens_out
  FROM training_examples
  WHERE run_id = :run_id
  GROUP BY source_id
)

SELECT
  s.source_id,
  s.stage,
  s.rows_in,
  r.rows_out,
  ROUND(r.rows_out * 1.0 / NULLIF(s.rows_in, 0), 4) AS retention_rate,
  ROUND((s.rows_in - s.rows_unique) * 1.0 / NULLIF(s.rows_in, 0), 4) AS duplicate_rate,
  r.tokens_out,
  ROUND(r.tokens_out * 1.0 / NULLIF(s.tokens_in, 0), 4) AS token_yield
FROM staged s
LEFT JOIN retained r USING (source_id)
ORDER BY s.source_id, s.stage;
`}
        caption="Retention and token yield are not vanity metrics. They determine the real cost of a curated token."
      />

      <Callout variant="analysis" label="Business lens" title="Curation is a P&amp;L line disguised as a pipeline">
        <p>
          The cheapest token is not the one with the lowest storage cost. It is the one that survives
          curation, improves the evaluation, and does not have to be replaced by another expensive
          training run. Once a team measures retention, duplicate rate, and evaluation delta per
          source, the conversation with finance changes from &ldquo;data cleanup&rdquo; to
          &ldquo;compute yield.&rdquo; That is a budget argument the business can act on.
        </p>
      </Callout>

      <ArticleDivider />

      <H2 id="infrastructure" kicker="05 · The stack">
        The data stack that training actually needs
      </H2>

      <p>
        Most data engineering tooling was designed for analytics: ingest, transform, store, query,
        dashboard. Training has a different access pattern. It reads enormous datasets sequentially
        and randomly, shards them across accelerators, needs deterministic replay, and is sensitive
        to the slowest input. A pipeline that is fine for a nightly dashboard can starve a GPU
        cluster.
      </p>

      <p>
        The business symptom of a bad training data path is not a failed pipeline. It is an expensive
        accelerator fleet waiting on I/O. At cloud GPU rates, idle compute is one of the most
        expensive forms of downtime a data team can cause, and it is often invisible in the analytics
        stack&apos;s service-level objectives. A data platform that looks healthy on freshness and
        query latency can still be destroying margin during training.
      </p>

      <AIStackDiagram />

      <p>
        The stack has seven layers. Sources are the raw supply. Storage and catalog provide durable
        objects, table formats, and lineage. Processing and tokenization turn records into model-ready
        sequences. Curation and composition decide what the model sees. Training-data delivery
        handles deterministic loaders, checkpoint replay, and curriculum stages. Evaluation and
        observability close the loop. Governance and controls cut across everything.
      </p>

      <p>
        The build-versus-buy decision is different at each layer. Commodity object storage, compute,
        and generic catalog software are usually better bought. The proprietary data, the domain
        evaluation, and the curation logic that encodes hard-won operational knowledge are closer to
        the core and more likely to justify in-house investment. A company that outsources its
        differentiation and builds its commodities has the economics backwards. The strategic
        question is not &ldquo;build or buy the stack?&rdquo; but &ldquo;which layer creates an
        advantage we can defend?&rdquo;
      </p>

      <p>
        The control plane is the part that is easy to underestimate. Evaluation is not a notebook
        that runs after training; it is a service with versioned datasets, access control, and
        contamination checks. Governance is not a PDF; it is a set of enforced fields — license,
        consent, retention, residency, and access scope — attached to data at ingest and carried
        through every derived artifact.
      </p>

      <H3 id="delivery" toc>
        The training data path is a distributed system
      </H3>

      <p>
        A useful exercise is to trace one token from source to gradient. It is fetched from object
        storage, decompressed, parsed, filtered, tokenized, packed into a sequence, sharded, shuffled,
        prefetched, and fed to an accelerator. At each step, failures are possible: corrupt objects,
        schema drift, tokenizer mismatch, uneven shards, hot spots, and stragglers. The observable
        symptom is often &ldquo;the model is slow,&rdquo; but the cause may be the data path.
      </p>

      <p>
        This is where classic distributed-systems skills matter. Idempotent ingestion. Backpressure.
        Checkpointing. Deterministic ordering. Partition pruning. Retry budgets. Data skew analysis.
        Exactly-once is rarely the right goal for training data; <em>reproducible-once</em> is. You
        want the same mixture, in the same order, with the same tokenizer, on every replay.
      </p>

      <p>
        Reproducibility is also a commercial control. A non-deterministic loader can invalidate a
        training run, a customer commitment, or a safety review. When a model release is delayed
        because no one can recreate the data mixture behind it, the cost is not only engineering
        time; it is a missed launch window and a loss of confidence from the business. Deterministic
        data delivery is how a team proves that a result is a product, not an accident.
      </p>

      <Callout variant="research" title="A useful distinction">
        <p>
          Analytics data engineering optimizes for <strong>freshness and correctness of queries</strong>.
          Training data engineering optimizes for <strong>yield, reproducibility, and cost per useful
          token</strong>. The same tools can serve both, but the service-level objectives are not the
          same.
        </p>
      </Callout>

      <DataTable
        caption="Table 4. Data-stack layers, failure modes, and business impact"
        columns={['Layer', 'Typical failure', 'Metric', 'Business impact']}
        rows={[
          ['Sources', 'License gap, stale crawl, poisoning', 'Coverage, provenance completeness', 'Legal exposure, stranded investment'],
          ['Storage & catalog', 'Schema drift, orphaned objects, missing lineage', 'Freshness, lineage coverage', 'Audit failure, cost overruns'],
          ['Processing', 'Tokenization mismatch, shuffle skew, OOM', 'Throughput, retry rate, skew', 'GPU idle time, slower releases'],
          ['Curation', 'Over-filtering, leakage, duplicate clusters', 'Retention, leakage count, dup rate', 'Higher cost per capability, quality incidents'],
          ['Delivery', 'Stragglers, non-deterministic order, cache misses', 'GPU utilization, input wait time', 'Lower utilization, missed deadlines'],
          ['Evaluation', 'Contamination, stale holdout, aggregate-only scoring', 'Slice coverage, variance', 'Bad investment decisions, rework'],
          ['Governance', 'Unenforced retention, over-broad access', 'Policy violations, audit gaps', 'Fines, blocked deals, trust loss'],
        ]}
      />

      <ArticleDivider />

      <H2 id="economics" kicker="06 · The economics">
        The new unit economics of a useful token
      </H2>

      <p>
        The phrase &ldquo;compute multiplier&rdquo; is useful because it forces a denominator. A
        model that reaches the same quality with less compute is not automatically cheaper. You have
        to count the cost of acquiring, cleaning, labeling, generating, and evaluating the data. A
        curated token can be more expensive per token than a raw one and still be cheaper per
        <em>useful</em> token.
      </p>

      <ComputeMultiplierDiagram />

      <p>
        A simple accounting frame is:
      </p>

      <div className="blog-formula" role="math" aria-label="Cost per useful token equals total data and compute cost divided by yield times signal gain">
        <span>cost per useful token</span>
        <span>=</span>
        <span className="blog-formula-fraction">
          <span>data + curation + training + inference cost</span>
          <span>yield × signal gain</span>
        </span>
      </div>

      <p>
        The formula is conceptual, not a law. &ldquo;Yield&rdquo; is the share of the raw corpus
        that survives curation. &ldquo;Signal gain&rdquo; is the capability per token, measured on
        evaluations that matter. The denominator is where the honesty lives. A pipeline that keeps
        10% of its input but doubles capability may be a bargain. A pipeline that keeps 80% but adds
        noise may be expensive even if the storage bill is low.
      </p>

      <p>
        Consider an illustrative program with a $2 million training budget and a $250,000 curation
        program. If curation cuts training compute by 25%, it saves $500,000 on the first run, for a
        net gain of $250,000 before any quality improvement. That is a respectable return, but it is
        not the main event. The larger value appears when the same curation pipeline is reused across
        ten runs, shortens the cycle from eight weeks to six, or makes a smaller model viable at
        inference. The one-time savings pay for the program; the repeatable savings change the
        product roadmap.
      </p>

      <p>
        This is also where the strategic value sits. A company that can produce the same capability
        with less compute can choose to reinvest the savings in a larger model, a lower price, a
        faster release cadence, or a private deployment that competitors cannot offer. Those choices
        are not interchangeable. The right one depends on whether the market rewards capability,
        cost, trust, or speed. The data strategy should be explicit about which lever it is trying to
        pull.
      </p>

      <H3 id="company-claims" toc>
        Reading the vendor numbers
      </H3>

      <p>
        DatologyAI&apos;s public materials make some of the strongest quantified claims in this
        market. The company reports that models trained on its curated data matched its strongest
        open-data baseline with <strong>6× less pretraining compute</strong>; the baseline was a
        hand-built mixture of 39 public datasets. It also reports a fully post-trained 30B-A3B model
        scoring <strong>46.8%</strong> across 25 benchmarks versus <strong>37.7%</strong> for the
        baseline <Cite id="datology_series_b" />.
      </p>

      <p>
        On its compute-multiplier page, the company reports 4–10× fewer training FLOPs for 3B and 8B
        models in its multilingual ÜberWeb experiment (headlined as 10×), up to 8× for a CLIP
        image-text experiment, and up to 100–150× less compute for vision-language models
        <Cite id="datology_compute" />. These are striking numbers. They are also
        <strong>company-reported</strong>. They have not been independently replicated in this
        article, and the baseline construction, evaluation suite, and compute accounting matter
        enormously.
      </p>

      <DataTable
        caption="Table 5. DatologyAI's public claims, evidence status, and commercial meaning"
        columns={['Claim', 'What the company says', 'Status', 'Commercial implication']}
        rows={[
          [
            'Series B',
            '$100M at a $1B valuation; co-led by Bain Capital Ventures and NEA; Battery Ventures and HRT Ventures joined; Amplify, Felicis, and Radical returned',
            <>
              Company announcement <Cite id="datology_series_b" />. Primary source for the
              transaction, not independent confirmation.
            </>,
            'Signals investor conviction in the category; not proof of customer ROI',
          ],
          [
            'Pretraining efficiency',
            'Matched a strong 39-dataset baseline with 6× less pretraining compute',
            <>
              Company-reported benchmark <Cite id="datology_series_b" />. Requires independent
              replication and baseline review.
            </>,
            'Same capability for less GPU spend, or a larger model at the same budget',
          ],
          [
            'Multilingual curation',
            '4–10× fewer training FLOPs for ÜberWeb (headline: 10×)',
            <>
              Company-reported <Cite id="datology_compute" />. The headline rounds a 4–10× range;
              not independently verified here.
            </>,
            'Cheaper localization and faster entry into new language markets',
          ],
          [
            'Vision-language',
            'Up to 100–150× less compute; ~12-point accuracy gain across 20 tests',
            <>
              Company-reported <Cite id="datology_compute" />. Results depend on the comparison set.
            </>,
            'Lower cost to build multimodal products; changes build-vs-buy economics',
          ],
          [
            'Thomson Reuters',
            'Thomson-1 preferred 57% to 33% in blind expert evals; ~100× lower cost per legal agentic task; ~$450K final training compute',
            <>
              Company-reported case study <Cite id="datology_series_b" />. The customer is named; the
              metrics are still vendor-published.
            </>,
            'Domain model economics: own the capability and avoid per-task rental costs',
          ],
        ]}
        note={
          <>
            &ldquo;Company-reported&rdquo; does not mean false. It means the evidence is a vendor
            publication, not an independent audit. Treat it as a strong hypothesis, not a settled
            fact — and translate it into your own cost model before making a commitment.
          </>
        }
      />

      <p>
        The business implications are real even after discounting the numbers. If data quality can
        reduce the compute needed to hit a target, then the budget conversation changes. A team might
        spend more on curation and less on GPU hours. It might train a smaller model for inference
        cost reasons. It might decide to own a domain model instead of renting a general one. These
        are strategic choices, not just engineering preferences.
      </p>

      <StatGrid
        stats={[
          {
            value: '6×',
            label: 'less pretraining compute',
            detail: 'Company-reported; matched a 39-dataset baseline.',
            source: 'DatologyAI, December 2026',
          },
          {
            value: '$100M',
            label: 'Series B',
            detail: 'At a $1B valuation; company announcement.',
            source: 'DatologyAI, December 2026',
          },
          {
            value: '57% / 33%',
            label: 'blind expert preference',
            detail: 'Thomson-1 vs. GPT-5.6 Sol on legal tasks; company-reported.',
            source: 'DatologyAI case study',
          },
        ]}
      />

      <PullQuote attribution="A rule for the business case" source="Author's analysis">
        A compute multiplier is not a business case until it survives the fully loaded cost of the
        data program, the value of the time saved, and the price the market will pay for the result.
      </PullQuote>

      <Callout variant="analysis" label="Business lens" title="The denominator is the strategy">
        <p>
          A compute multiplier is only actionable if you can measure your own baseline. The useful
          question is not &ldquo;what multiplier does this vendor claim?&rdquo; It is &ldquo;what is
          our current cost to reach this evaluation target, and what would have to be true for a
          curation investment to beat that?&rdquo;
        </p>
        <p>
          Write down the current cost to reach the target. Add the fully loaded cost of the data
          program: acquisition, licensing, curation labor, evaluation, legal review, failed runs, and
          the people who operate it. Compare that with the value of faster time-to-market, lower
          inference cost, and any pricing or retention benefit. If the multiplier does not survive
          that arithmetic, it is a benchmark, not a business case.
        </p>
      </Callout>

      <H3 id="decision-framework" toc>
        A practical investment decision framework
      </H3>

      <p>
        The useful question is not &ldquo;should we use synthetic data or curation?&rdquo; It is
        &ldquo;which intervention removes the binding constraint on a capability we can measure, at a
        cost we can recover?&rdquo; The framework below turns the technical discussion into a budget
        decision. It is a starting point for a bounded pilot, not a substitute for one.
      </p>

      <DataTable
        caption="Table 6. When data investment makes economic sense — and when it does not"
        columns={['Situation', 'Default decision', 'Economic rationale', 'Evidence gate']}
        rows={[
          [
            'Proprietary data, a high-value repeated task, and a trusted evaluation',
            'Run a bounded build-or-buy pilot',
            'Savings and differentiation compound across many runs and customers',
            'Baseline, protected holdout, and a pre-registered success metric',
          ],
          [
            'Generic public data and a commodity task',
            'Buy or rent the capability; do not build a data function',
            'There is no defensible data advantage, and the vendor can amortize scale',
            'The vendor must beat your baseline on your evaluation, not its own',
          ],
          [
            'Privacy or regulation blocks access to real records',
            'Pilot synthetic data or de-identification',
            'The value is access and risk reduction, not compute savings',
            'Privacy attack tests plus utility measured on a real holdout',
          ],
          [
            'Rare, dangerous, or expensive-to-collect events',
            'Use simulation or targeted synthesis',
            'The value is coverage that real collection cannot supply affordably',
            'Sim-to-real validation on production slices, not simulator scores',
          ],
          [
            'No evaluation infrastructure or an unclear capability specification',
            'Do not invest yet; fix measurement first',
            'Curation cannot optimize an undefined target, and results will not be attributable',
            'Capability spec, evaluation owner, and a stable baseline',
          ],
          [
            'One training run and a small compute budget',
            'Buy tooling; avoid building a platform',
            'Fixed program cost may never amortize across enough runs',
            'Payback inside the first program or a clear reuse plan',
          ],
          [
            'Regulated provenance, consent, and audit requirements',
            'Invest in governance before curation',
            'A dataset that cannot be used has zero value, regardless of quality',
            'License, consent, lineage, retention, and legal review',
          ],
          [
            'Data cannot leave the environment, or exit costs are high',
            'Prefer in-environment and portable tooling',
            'Lock-in and migration cost can exceed the compute savings',
            'Exit plan and a data portability test before signing',
          ],
        ]}
        note={
          <>
            This is a decision aid, not a forecast. &ldquo;Pilot&rdquo; means a time-boxed experiment
            with a baseline, a protected evaluation, a pre-registered success metric, and explicit
            stop criteria. The same intervention can be rational in one company and irrational in
            another because the value depends on reuse, margin, and the cost of being wrong.
          </>
        }
      />

      <p>
        The governing rule is straightforward: invest when the expected value of the capability gain,
        multiplied by reuse and volume, exceeds the fully loaded program cost plus switching cost — and
        when the evaluation can actually detect the gain. If the gain is real but unmeasurable, fix the
        evaluation first. If the gain is measurable but one-off, buy the capability instead of building
        a function. If the gain is neither measurable nor reusable, the honest answer is no.
      </p>

      <Callout variant="warning" label="Stop signals" title="When the answer should be no">
        <ul className="blog-bullet-list">
          <li>No trusted evaluation exists, or the only benchmark is known to be contaminated.</li>
          <li>The company has no proprietary data or domain expertise that the model can exploit.</li>
          <li>The workload is a one-off run with no credible path to reuse or a product decision.</li>
          <li>The vendor cannot reproduce your baseline or explain its privacy and provenance tests.</li>
          <li>Licensing, consent, or residency issues are unresolved, or the exit cost is prohibitive.</li>
        </ul>
      </Callout>

      <ArticleDivider />

      <H2 id="market" kicker="07 · The market">
        A capability map of the data-for-AI market
      </H2>

      <p>
        The market is not a single &ldquo;data market.&rdquo; It is a set of adjacent workflows, each
        with different buyers and different evidence requirements. Curation platforms sell better
        training mixtures. Synthetic-data vendors sell privacy-safe records, test data, or generated
        instruction data. Labeling companies sell human judgment and evaluation. Infrastructure
        providers sell storage, compute, and serving. The boundaries are blurring, but the workflows
        are still distinct.
      </p>

      <p>
        The buyer is rarely a single person. A head of AI may own the model roadmap, the chief data
        officer may own the data platform, the CISO may control access to sensitive records, and
        procurement may own the vendor relationship. The budget can sit in research, infrastructure,
        security, or a business unit. That fragmentation is why vendors sell workflows rather than
        &ldquo;data.&rdquo; A curation platform that shortens model iteration can be justified from an
        R&amp;D budget. A privacy-safe synthetic dataset can be justified from a compliance or
        security budget. A labeling service can be justified from a product budget. The same
        capability can have a different economic buyer depending on the industry.
      </p>

      <CompanyLandscapeDiagram />

      <p>
        DatologyAI positions itself as a frontier data curation platform with a four-stage product
        and a research organization. NVIDIA&apos;s NeMo Curator is an open-source, scalable curation
        platform spanning text, image, video, and audio <Cite id="nvidia_curator" />. Hugging Face
        provides open datasets and the tooling to load and process them
        <Cite id="huggingface_datasets" />. MOSTLY AI, now presented under the Syntho brand, and
        Tonic.ai focus on synthetic and de-identified data for privacy-sensitive workflows
        <Cite ids={['mostlyai', 'tonic']} />.
        Scale AI and Snorkel AI emphasize data development, labeling, and evaluation
        <Cite ids={['scale', 'snorkel']} />. Together AI sells inference and GPU infrastructure
        <Cite id="together" />.
      </p>

      <p>
        The business models in this market follow four broad patterns. Usage-based data platforms
        monetize volume and workflow lock-in, but they carry cloud and compute costs. Enterprise
        software with in-environment deployment earns trust and higher switching costs, but it has
        longer sales cycles and a services burden. Open-source tooling spreads adoption quickly, then
        monetizes support, managed services, or a hosted control plane. Labeling and expert-data
        businesses scale with headcount unless they automate the workflow, which is why every one of
        them is investing in tooling and evaluation. These are different margin structures, and they
        produce different incentives: a usage-based platform benefits when customers store more data;
        an enterprise platform benefits when customers trust it with more sensitive data; an
        open-source project benefits when the ecosystem standardizes on its interfaces.
      </p>

      <H3 id="company-comparison" toc>
        Company-by-company comparison
      </H3>

      <p>
        The category map hides real differences in product, buyer, and economics. The table below
        compares the companies discussed in this article at the level that matters for a build-versus-buy
        decision: what they actually sell, who buys it, how they charge, and where they sit
        competitively. It is a capability comparison, not a market-share ranking.
      </p>

      <DataTable
        caption="Table 7. Company comparison: products, buyers, business models, and positioning"
        columns={['Company', 'Actual product(s)', 'Primary customer', 'Commercial model', 'Competitive position', 'Evidence']}
        rows={[
          [
            'DatologyAI',
            <>Curation Studio: Clean, Calibrate, Create, Compose; in-environment deployment <Cite id="datology_product" /></>,
            'Enterprises and AI builders with proprietary data, including regulated industries',
            'Enterprise platform; pricing not public (analysis)',
            'Research-led curation with data residency and model ownership',
            <>Company materials; financing verified, results company-reported <Cite id="datology_series_b" /></>,
          ],
          [
            'NVIDIA',
            <>NeMo Curator (Apache-2.0); NeMo Data Designer for synthetic data <Cite ids={['nvidia_curator', 'nvidia_sdg']} /></>,
            'Teams training on NVIDIA GPUs and the NeMo stack',
            'Open source plus NVIDIA AI Enterprise and ecosystem revenue (analysis)',
            'GPU-native and integrated; distribution through the NVIDIA stack',
            'Documentation and repository license verified',
          ],
          [
            'Hugging Face',
            'Hub, Datasets, Inference Providers, Enterprise Hub',
            'ML community, startups, and enterprises',
            'Freemium plus subscriptions and usage (analysis)',
            'Open ecosystem and distribution; not a managed curation service',
            <>Dataset tooling documented <Cite id="huggingface_datasets" /></>,
          ],
          [
            'Together AI',
            'Serverless and dedicated inference, fine-tuning, GPU clusters, AI Factory',
            'Developers and AI-native companies',
            'Usage-based inference and compute',
            'Cost-efficient open-model serving and infrastructure',
            <>Company positioning <Cite id="together" /></>,
          ],
          [
            'Scale AI',
            'Data Engine, expert evaluations, managed AI systems',
            'Frontier labs, enterprises, and government',
            'Managed data services plus platform',
            'Human data and evaluation at scale; broader systems delivery',
            <>Company positioning <Cite id="scale" /></>,
          ],
          [
            'Snorkel AI',
            'Expert data development, programmatic labeling heritage, specialized agents',
            'Frontier model teams and enterprises',
            'Enterprise data programs and software',
            'Expert-curated data and evaluation; services-heavy delivery',
            <>Company positioning <Cite id="snorkel" /></>,
          ],
          [
            'MOSTLY AI',
            'Synthetic data platform, Apache-2.0 SDK, mock and simulated data',
            'Data teams in privacy-sensitive industries',
            'Open-source SDK plus enterprise platform',
            'Privacy-safe tabular and text synthesis; brand now presented under Syntho',
            <>Site verified <Cite id="mostlyai" />; corporate structure not verified</>,
          ],
          [
            'Tonic.ai',
            'Tonic Fabricate, Textual, and Structural',
            'Security, data engineering, and QA teams in finance and healthcare',
            'Enterprise software',
            'De-identification and test data for safe AI training and development',
            <>Product pages verified <Cite id="tonic" /></>,
          ],
        ]}
        note={
          <>
            Commercial model is the author&apos;s classification from public positioning; vendors do
            not all disclose pricing, and several sell multiple motions. &ldquo;Primary customer&rdquo;
            is the core buyer, not the only one. MOSTLY AI&apos;s site now presents the brand as
            &ldquo;MOSTLY AI powered by Syntho&rdquo; (accessed December 2026); the transaction
            structure was not verified here.
          </>
        }
      />

      <p>
        Where does the value accrue? Generic synthetic data is likely to commoditize as generators
        improve and open models catch up. Proprietary data, domain evaluation, and the workflow that
        turns both into a reliable release are stickier. A vendor that only sells generated rows has
        a weak moat. A vendor that owns the evaluation loop, the provenance system, and the
        enterprise deployment path has a much stronger position. That is the strategic difference
        between selling a dataset and selling a capability.
      </p>

      <p>
        Consolidation is already visible. Gretel.ai now redirects to NVIDIA&apos;s synthetic-data
        use-case page, and Gretel&apos;s robots.txt states that Gretel.ai is now NVIDIA
        <Cite id="gretel_nvidia" />. That is a verified domain-level signal, not a complete account
        of the acquisition&apos;s terms or product roadmap. It is a reminder that the vendor map is
        unstable: capabilities that were separate products can become features of a platform.
      </p>

      <DataTable
        caption="Table 8. How to evaluate vendors in each category"
        columns={['Category', 'Representative vendors', 'What to verify', 'Typical buyer / budget']}
        rows={[
          [
            'Curation & composition',
            'DatologyAI, NVIDIA NeMo Curator, Hugging Face',
            'Baseline strength, evaluation suite, reproducibility, data residency',
            'Head of AI / data platform; R&D and infrastructure budget',
          ],
          [
            'Synthetic & privacy',
            'NVIDIA + Gretel, MOSTLY AI, Tonic.ai',
            'Privacy guarantees, utility preservation, provenance, legal terms',
            'CISO, data governance, engineering; compliance and dev budget',
          ],
          [
            'Labeling & evaluation',
            'Scale AI, Snorkel AI',
            'Annotator expertise, adjudication, contamination controls, slice coverage',
            'AI product and research leaders; model-development budget',
          ],
          [
            'Open data & infrastructure',
            'Hugging Face, Together AI',
            'License clarity, dataset card quality, serving cost, portability',
            'ML platform and engineering; cloud and GPU budget',
          ],
        ]}
        note={
          <>
            The map is intentionally non-exhaustive. It excludes companies whose current status
            could not be verified during research, and it is about capability, not market share. The
            buyer column is a generalization: in large organizations, several budget owners may
            co-sign the same purchase.
          </>
        }
      />

      <p>
        A buyer should ask a different question in each category. For curation: &ldquo;Can you show
        me a baseline I would have built, on an evaluation I trust, with the same compute budget?&rdquo;
        For synthetic data: &ldquo;What exactly is preserved, what is not, and how do you test
        privacy?&rdquo; For labeling: &ldquo;Who are the experts, how are disagreements resolved, and
        how do you prevent leakage?&rdquo; For infrastructure: &ldquo;What is the cost per useful
        token at my scale, including egress and idle time?&rdquo;
      </p>

      <p>
        The commercial question behind each of those is the same: what does the vendor change about
        the buyer&apos;s cost, risk, or speed, and can the buyer verify it without rebuilding the
        vendor&apos;s benchmark? A curation vendor that cannot reproduce your baseline is selling a
        story. A synthetic-data vendor that cannot explain its privacy tests is selling a liability.
        A labeling vendor that cannot show adjudication quality is selling throughput. The strongest
        vendors in this market will be the ones that make their evidence portable enough for a
        customer to audit.
      </p>

      <ArticleDivider />

      <H2 id="datology-case" kicker="08 · The case study">
        DatologyAI: a vertically integrated data refinery
      </H2>

      <p>
        DatologyAI is a useful case study because it sits at the intersection of research, product,
        and capital. The company announced a <strong>$100 million Series B at a $1 billion
        valuation</strong>, co-led by Bain Capital Ventures and New Enterprise Associates, with
        Battery Ventures and HRT Ventures joining and Amplify Partners, Felicis, and Radical Ventures
        returning <Cite id="datology_series_b" />. That is a primary-source fact about the financing
        round, not an independent assessment of the company&apos;s technology.
      </p>

      <p>
        DatologyAI describes its mission as helping organizations turn proprietary data and
        expertise into capable models they can own, and it frames its platform as a data refinery
        for that work <Cite id="datology_about" />. That framing is useful because it treats
        curation as a production process rather than a one-off dataset sale.
      </p>

      <p>
        The product is a four-stage data refinery. DatologyAI&apos;s public product page names the
        stages <strong>Clean, Calibrate, Create, and Compose</strong>
        <Cite id="datology_product" />. Some secondary summaries describe the second stage as
        &ldquo;Curate&rdquo;; the official page uses &ldquo;Calibrate,&rdquo; which covers quality
        annotation, redundancy reduction, resampling, and matching the data distribution to the
        task. The distinction is small but worth getting right: &ldquo;curate&rdquo; is the category,
        &ldquo;calibrate&rdquo; is the product stage.
      </p>

      <DatologyWorkflowDiagram />

      <p>
        The deployment model is part of the pitch. Datology says Curation Studio runs entirely within
        each customer&apos;s private environment, with automated pipelines configured by the
        customer&apos;s team; the data stays in the environment and the customer retains ownership of
        the model <Cite ids={['datology_product', 'datology_series_b']} />. The company names
        Thomson Reuters, Hudson River Trading, Unconventional AI, and Deepgram among its customers
        <Cite id="datology_series_b" />. For regulated enterprises, in-environment execution can be
        more important than a marginal benchmark gain.
      </p>

      <p>
        The commercial model is enterprise software wrapped around a data workflow, not a dataset
        marketplace. That distinction matters. A dataset sale is a one-time transaction with a
        measurable unit and a short relationship. A workflow platform can become part of how the
        customer builds and releases models, which creates recurring revenue, higher switching costs,
        and a deeper feedback loop. In-environment deployment supports that model because it answers
        the security objection that blocks many data-rich enterprises from sending proprietary
        corpora to a vendor. The trade-off is a longer sales cycle, a heavier deployment motion, and a
        services burden that can dilute software margins if the product is not repeatable.
      </p>

      <p>
        The strategic bet is that the most valuable data is the data a customer cannot or will not
        move. If that is true, the winning platform is not the one with the largest public corpus. It
        is the one that can operate inside the customer&apos;s environment, encode the customer&apos;s
        domain, and prove the result on the customer&apos;s evaluation. That is the strategic logic
        that could justify a valuation of this size; the benchmark numbers are evidence for the
        thesis, not the business itself.
      </p>

      <H3 id="datology-thomson" toc>
        The Thomson Reuters case: what it does and does not prove
      </H3>

      <p>
        The most detailed public case is Thomson Reuters. According to Datology&apos;s announcement,
        the companies curated training data for Thomson-1, a legal model the customer owns. In blind
        expert evaluations on complex legal tasks, Thomson-1 was preferred over GPT-5.6 Sol by
        <strong>57% to 33%</strong>. On legal agentic tasks, it delivered comparable performance at
        roughly <strong>100× lower cost per task</strong>. The final training run cost approximately
        <strong>$450,000</strong> in GPU compute and was completed by a team of fewer than three dozen
        people <Cite id="datology_series_b" />.
      </p>

      <p>
        These numbers are remarkable, and they should be read with care. They are
        <strong>company-reported</strong>. The evaluation was run by the companies, not by an
        independent lab. The comparison model is identified, but the full evaluation set, prompt
        distribution, and human-rater protocol are not public in the announcement. The cost figure
        covers the final training run&apos;s GPU compute, not the full program cost — data
        acquisition, curation, engineering, failed runs, and inference are separate. None of that
        makes the result false. It makes it a case study, not a controlled experiment.
      </p>

      <p>
        The business math is still worth examining. If the model handles a meaningful share of legal
        research or drafting work, a $450,000 final training run can be small relative to the value
        of differentiated answers and the cost of renting a general frontier model per task. But the
        decision depends on the full program: data acquisition, curation, expert review, evaluation,
        inference, maintenance, and the error rate the firm can tolerate. A domain model that is
        slightly better but much more expensive to maintain is not a win. The interesting claim is
        not the training cost by itself; it is the possibility of owning a capability at a lower
        marginal cost than renting one.
      </p>

      <Callout variant="company" title="What the case does suggest">
        <p>
          It suggests a plausible economic pattern: a domain model trained on curated proprietary
          data can be competitive on domain tasks while being cheaper to operate than a general
          frontier model. That pattern is worth testing in other domains, with a pre-registered
          evaluation and a full cost accounting.
        </p>
      </Callout>

      <H3 id="datology-analysis" toc>
        Strengths, dependencies, and risks
      </H3>

      <p>
        <strong>Strengths.</strong> The company combines research, product, and deployment in one
        workflow. The four-stage framing maps to real data-engineering decisions. The in-environment
        model addresses a genuine enterprise objection. The customer names are specific, and the
        case study includes cost and team-size numbers that are easy to interrogate.
      </p>

      <p>
        <strong>Commercial strengths.</strong> The pitch is tied to a budget the buyer already has:
        model development, data engineering, and infrastructure. In-environment deployment supports
        high-trust industries where moving data is not an option. The customer references span legal,
        trading, AI, and voice, which suggests the workflow is not limited to one vertical. If the
        platform is repeatable, those references can shorten sales cycles in adjacent accounts.
      </p>

      <p>
        <strong>Dependencies.</strong> The value depends on the customer having proprietary data
        worth curating, a clear evaluation target, and the engineering capacity to configure and run
        pipelines. It also depends on the customer&apos;s ability to own and serve the resulting
        model. A curation platform cannot compensate for a weak capability spec or a contaminated
        evaluation. Commercially, it also depends on the buyer being able to consolidate budgets that
        may sit in different departments, and on the vendor&apos;s ability to deliver the same
        outcome without a bespoke services project every time.
      </p>

      <p>
        <strong>Risks.</strong> Vendor benchmarks are not independent audits. The &ldquo;ownership&rdquo;
        story depends on licensing and model weights, not just data residency. Synthetic data
        introduces legal and factual risk. And the compute multiplier is sensitive to the baseline:
        a strong baseline narrows the gain; a weak one inflates it. There is also platform risk: cloud
        providers, open-source curation tools, and foundation-model vendors can bundle adjacent
        capabilities, compress prices, or make the workflow a feature rather than a product. The
        right posture is curiosity plus verification.
      </p>

      <ArticleDivider />

      <H2 id="future" kicker="09 · The implications">
        What this means for data engineers
      </H2>

      <p>
        The most important consequence of this shift is organizational. When data quality becomes a
        primary lever, the data team moves from a service provider at the edge of the model lifecycle
        to a co-owner of model capability. That changes the work: more experimentation, more
        evaluation, more governance, and more cost accounting.
      </p>

      <p>
        The budget shift is as important as the tooling shift. When data becomes the lever, the CFO,
        CIO, and general counsel become stakeholders in data quality. The team that can present a
        cost-per-capability curve, a risk register, and a reproducible evaluation is in a much
        stronger position than the team that asks for a larger data budget without a business model.
        Data engineering becomes a function that can justify investment in the language of margin,
        time-to-market, and risk — not only in the language of pipelines.
      </p>

      <p>
        The durable competitive advantage is not a one-time curated dataset. It is the organizational
        ability to turn proprietary data into evaluated capability faster than competitors. That
        ability compounds: better evaluation finds better data, better data improves the model, and a
        better model generates more usage, which generates more data. A competitor can buy the same
        generator or the same cloud. It cannot easily buy the operating loop, the domain expertise,
        or the trust that comes from years of controlled releases.
      </p>

      <FutureLifecycleDiagram />

      <p>
        The operating model I expect to become standard has two loops. The <strong>outer loop</strong>
        handles data supply: sourcing, licensing, ingestion, curation, synthesis, and composition.
        The <strong>inner loop</strong> handles model iteration: evaluate, diagnose, re-mix, retrain.
        The inner loop runs fast; the outer loop runs carefully. Governance cuts across both, because
        provenance, privacy, licensing, lineage, and access control are not paperwork — they are
        properties of the data product.
      </p>

      <H3 id="role-shift" toc>
        From pipeline builder to data-product engineer
      </H3>

      <p>
        The title &ldquo;data engineer&rdquo; will not disappear. The center of gravity will move.
        The valuable engineer will be able to design a data contract, build a reproducible curation
        pipeline, instrument it with quality metrics, run a controlled experiment, and explain the
        result in business terms. SQL and Python remain table stakes. Distributed systems, statistics,
        and evaluation design become differentiators.
      </p>

      <DataTable
        caption="Table 9. How the data engineering role is changing"
        columns={['Capability', 'Analytics era', 'Training-data era', 'Business value']}
        rows={[
          ['Primary consumer', 'Dashboards and analysts', 'Models, evaluations, and agents', 'Faster decisions and better products'],
          ['Unit of work', 'Table or dashboard', 'Versioned data product and mixture', 'Reusable asset with lower marginal cost'],
          ['Quality bar', 'Freshness, correctness, completeness', 'Yield, signal, diversity, contamination', 'Fewer incidents, stronger brand trust'],
          ['Failure mode', 'Stale report', 'Silent capability regression', 'Revenue loss and regulatory risk'],
          ['Cost metric', 'Storage and query cost', 'Cost per useful token and per inference', 'Gross margin and pricing flexibility'],
          ['Governance', 'Access and retention', 'License, consent, provenance, audit trail', 'Deal readiness and audit pass'],
          ['Collaboration', 'Business stakeholders', 'Research, ML platform, legal, product', 'Faster approvals, less rework'],
        ]}
      />

      <p>
        The skill stack is broader than &ldquo;learn Spark.&rdquo; Spark and distributed compute
        still matter, especially for petabyte-scale curation. But so do tokenizer-aware processing,
        embedding-based deduplication, data versioning, evaluation harnesses, privacy attacks,
        license metadata, and cost modeling. The engineer who can connect those pieces is the one
        who can answer the question the business actually asks: <em>what data investment will move
        the metric, and what will it cost?</em>
      </p>

      <H3 id="predictions" toc>
        Five predictions, labeled as predictions
      </H3>

      <Callout variant="prediction" title="These are projections, not facts">
        <p>
          The following are my predictions, informed by the evidence in this article. They are
          directional and should be treated as hypotheses.
        </p>
      </Callout>

      <ol className="blog-numbered-list">
        <li>
          <strong>Training mixtures become versioned artifacts.</strong> Teams will treat a mixture
          manifest, its filters, and its evaluation holdout as a release artifact, with diffs and
          rollbacks. The practice is already visible in public curation pipelines; it will become
          standard.
        </li>
        <li>
          <strong>Evaluation engineering becomes a named role.</strong> As data interventions
          multiply, the bottleneck moves to trustworthy measurement. Teams will invest in
          contamination-resistant, slice-aware evaluation infrastructure.
        </li>
        <li>
          <strong>Synthetic data consolidates around verification.</strong> The winners will not be
          the systems that generate the most tokens. They will be the systems that can verify,
          filter, and prove provenance at the lowest cost.
        </li>
        <li>
          <strong>In-environment curation becomes a procurement requirement.</strong> Regulated
          enterprises will prefer data platforms that run where the data lives, with enforceable
          access and audit controls.
        </li>
        <li>
          <strong>The data engineering role absorbs model economics.</strong> Cost per useful token,
          inference cost, and data acquisition cost will become part of the same optimization
          problem, not separate budgets.
        </li>
      </ol>

      <ArticleDivider />

      <H2 id="limitations" kicker="10 · The limits">
        What we still do not know
      </H2>

      <p>
        A credible article about data quality has to be candid about the evidence gaps. The most
        important gap is independent replication. Many of the strongest numbers in this market are
        published by the companies that sell the solution. That does not make them wrong, but it
        changes the burden of proof. Buyers should run their own baselines, with their own data and
        evaluations, before treating a multiplier as a budget assumption.
      </p>

      <ul className="blog-bullet-list">
        <li>
          <strong>Benchmark contamination.</strong> Public evaluations are increasingly present in
          training corpora. A model can improve on a benchmark because it memorized it, not because
          it learned the capability.
        </li>
        <li>
          <strong>Synthetic-data diversity.</strong> Generation can narrow the distribution even when
          average quality rises. The long tail is often where robustness lives.
        </li>
        <li>
          <strong>Legal uncertainty.</strong> Licensing, copyright, privacy, and terms of service for
          synthetic and derived data are still evolving. A technically valid pipeline can be
          commercially unusable.
        </li>
        <li>
          <strong>Recursive degradation.</strong> Model collapse research shows the risk of training
          on unfiltered model output. The mitigations are real, but they add cost and complexity.
        </li>
        <li>
          <strong>Full-program economics.</strong> Vendor benchmarks often report training compute,
          not the full cost of data acquisition, curation, labeling, failed experiments, and
          inference. The multiplier can shrink when the denominator is complete.
        </li>
        <li>
          <strong>Lock-in and opportunity cost.</strong> A curation platform, evaluation harness, or
          synthetic-data pipeline can become expensive to replace. The greater risk is spending a
          year optimizing the wrong capability: a benchmark your customers do not care about, or a
          dataset that cannot be used under your own license terms.
        </li>
      </ul>

      <p>
        The business risk is not only paying too much. It is paying for the wrong capability. A data
        program that improves an internal benchmark but does not change conversion, cost, risk, or
        retention is an expensive hobby. The strongest guardrail is a capability specification tied
        to a business outcome, reviewed by the people who own that outcome, and evaluated on data
        the model has never seen.
      </p>

      <Callout variant="warning" title="A five-question claim audit">
        <p>
          When someone claims a data-quality multiplier, ask: What was the baseline? What evaluation
          was used, and was it contaminated? What compute is included? What data, people, and legal
          costs are excluded? Has anyone independent reproduced it? Add two commercial questions:
          what does the full program cost over three years, and what is the exit cost if the vendor
          or the model does not work? If the answers are missing, treat the number as a hypothesis.
        </p>
      </Callout>

      <H3 id="claim-audit" toc>
        Claim and source audit
      </H3>

      <p>
        Every reference URL in this article was checked in December 2026. One link — NVIDIA&apos;s
        synthetic-data page — had moved and was updated to its current location. Link health is not
        evidentiary strength, so the table below separates independent research from company
        announcements, company-reported benchmarks, verified primary facts, and the illustrative
        arithmetic used in this article. &ldquo;Verified&rdquo; means the cited source supports the
        statement; it does not mean the underlying result has been independently reproduced.
      </p>

      <DataTable
        caption="Table 10. Claim and source audit"
        columns={['Claim', 'Source', 'Evidence class', 'Audit result', 'How to use it']}
        rows={[
          [
            'Model size and training tokens should scale together for a fixed compute budget',
            <>Hoffmann et al., 2022 <Cite id="hoffmann2022" /></>,
            'Independent research',
            'Source present; not re-run here',
            'Directional support for the data-compute trade-off, not a law for every model',
          ],
          [
            'Public human-generated text could become a binding constraint on scaling',
            <>Villalobos et al., 2022, revised 2024 <Cite id="villalobos2024" /></>,
            'Independent research',
            'Projection with stated assumptions',
            'Treat as a scenario, not a dated forecast',
          ],
          [
            'Repeated training on the same data has diminishing returns',
            <>Muennighoff et al., 2023, revised 2025 <Cite id="muennighoff2023" /></>,
            'Independent research',
            'Supports the direction; limits vary by data and model',
            'Use to justify deduplication and mixture work, not a fixed epoch cap',
          ],
          [
            'Data pruning can beat power-law scaling in some settings',
            <>Sorscher et al., 2022 <Cite id="sorscher2022" /></>,
            'Independent research',
            'Method- and benchmark-dependent',
            'Promising, but validate on your own protected evaluation',
          ],
          [
            'Unrestricted recursive training on generated data can degrade models',
            <>Shumailov et al., Nature, 2024 <Cite id="shumailov2024" /></>,
            'Peer-reviewed research',
            'Supports the risk; mitigations exist',
            'Use to require verification and real-data anchors',
          ],
          [
            'Curation choices materially affect multimodal model performance',
            <>DataComp, 2023 <Cite id="datacomp2023" /></>,
            'Independent benchmark research',
            'Benchmark-specific',
            'Evidence that curation matters, not a universal multiplier',
          ],
          [
            '$100M Series B at a $1B valuation; named co-leads and investors',
            <>DatologyAI announcement, December 2026 <Cite id="datology_series_b" /></>,
            'Company announcement',
            'Primary source for the transaction; valuation not independently audited',
            'Treat the financing as fact; treat the strategic narrative as a thesis',
          ],
          [
            'Matched a strong 39-dataset baseline with 6× less pretraining compute',
            <>DatologyAI announcement <Cite id="datology_series_b" /></>,
            'Company-reported benchmark',
            'Not independently replicated; baseline construction matters',
            'A strong hypothesis for a pilot, not a budget assumption',
          ],
          [
            '4–10× fewer FLOPs for ÜberWeb; up to 8× for CLIP; up to 100–150× for VLMs',
            <>DatologyAI compute page <Cite id="datology_compute" /></>,
            'Company-reported',
            'Headline 10× rounds a 4–10× range; comparison sets differ',
            'Ask for the baseline, evaluation, and compute accounting',
          ],
          [
            'Thomson-1 preferred 57% to 33%; ~100× lower cost per legal task; ~$450K final training compute',
            <>DatologyAI case study <Cite id="datology_series_b" /></>,
            'Company-reported case study',
            'Customer named; rater protocol and full evaluation are not public; compute covers the final run only',
            'Evidence of a plausible pattern, not a controlled experiment',
          ],
          [
            'NVIDIA NeMo Curator is open source and spans text, image, video, and audio',
            <>NVIDIA docs and GitHub <Cite id="nvidia_curator" /></>,
            'Primary source',
            'Apache-2.0 license confirmed; capability claims match documentation',
            'Verified product fact; not an endorsement of fit',
          ],
          [
            'Gretel.ai is now NVIDIA',
            <>gretel.ai redirect and robots.txt <Cite id="gretel_nvidia" /></>,
            'Verified domain signal',
            'Redirect and “now NVIDIA” notice confirmed; terms and roadmap not verified',
            'Evidence of consolidation, not a complete acquisition account',
          ],
          [
            'MOSTLY AI brand is now presented under Syntho',
            <>mostly.ai, accessed December 2026 <Cite id="mostlyai" /></>,
            'Verified branding',
            'Branding confirmed; corporate structure and terms not verified',
            'Check the current entity and support path before procurement',
          ],
          [
            'Illustrative ROI: $2M training run, 15% token reduction, ~$300K saved; $250K program with 25% compute cut',
            'Author&apos;s arithmetic in sections 04 and 06',
            'Illustrative analysis',
            'Hypothetical inputs, explicitly labeled; excludes full program costs',
            'Use the structure, replace the assumptions with your own',
          ],
        ]}
        note={
          <>
            The audit is a reading aid, not a replication study. For company-reported claims, the
            correct conclusion is &ldquo;the vendor says so, and the mechanism is plausible,&rdquo; not
            &ldquo;the number is independently true.&rdquo; For independent research, the correct
            conclusion is that the direction is supported under the conditions studied.
          </>
        }
      />

      <p>
        There is also a human question. Data-centric AI depends on domain expertise: lawyers who can
        judge a legal answer, doctors who can spot a clinical error, engineers who can tell a good
        code patch from a plausible one. Synthetic generation can scale examples, but it cannot
        manufacture judgment. The organizations that win will be the ones that build tight loops
        between expert judgment and automated data processing.
      </p>

      <ArticleDivider />

      <H2 id="conclusion" kicker="11 · The conclusion">
        The data layer is becoming the model layer
      </H2>

      <p>
        The old story was simple: scale compute, scale parameters, scale tokens. The new story is
        more demanding. The tokens have to be selected, deduplicated, licensed, composed, evaluated,
        and governed. The model&apos;s capability is increasingly a function of the data supply chain,
        not just the training run.
      </p>

      <p>
        Synthetic data expands the supply, but only when it is verified. Curation improves the
        yield, but only when it is measured. Data-centric AI turns evaluation into a control signal,
        but only when the evaluation is trustworthy. The compute multiplier is a useful frame, but
        only when the denominator is honest.
      </p>

      <p>
        The business translation is direct. A company that can raise yield, shorten iteration, and
        prove quality can lower the cost of the capability it sells, price more aggressively, or
        offer a private deployment that a general model cannot match. A company that cannot measure
        those effects will keep buying compute and calling it strategy. The difference is not data
        volume. It is the operating discipline that turns data into a repeatable advantage.
      </p>

      <p>
        For data engineers, this is an opportunity to own a more consequential layer of the stack.
        The work is still pipelines, storage, and distributed systems. The difference is that the
        output is not a dashboard. It is the distribution a model learns from — and increasingly,
        the economics of the entire AI product.
      </p>

      <Callout variant="key" title="The bottom line">
        <p>
          Compute is still the engine. Data is becoming the steering. The teams that win will be the
          ones that can measure both — and translate the result into a capability the business can
          price, sell, and defend.
        </p>
      </Callout>

      <div className="blog-article-footer">
        <div>
          <p className="blog-kicker">Filed under</p>
          <TagList tags={meta.tags} />
        </div>
        <p>
          Written by <strong>{meta.author.name}</strong>. Published {meta.displayDate}. Source labels
          distinguish primary documentation, company-reported results, independent research, and
          author analysis.
        </p>
      </div>

      <References references={meta.references} />
    </>
  );
}

export default Content;
