import React from 'react';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { SIMULATION_LABEL, sourceFiles, sourceRecords } from './dataset';
import {
  pipelineStages,
  simulation,
  type Disposition,
  type StageId,
  type StageStatus,
} from './engine';

const LAST_INDEX = pipelineStages.length - 1;

function statusFor(index: number, current: number, playing: boolean): StageStatus | 'paused' {
  if (current < 0) return 'pending';
  if (index > current) return 'pending';
  if (index === current && playing) return 'running';
  if (index === current && !playing && current < LAST_INDEX) return 'paused';
  const stage = pipelineStages[index];
  if (stage.id === 'ingestion' || stage.id === 'finalization' || stage.id === 'results') {
    return 'partial';
  }
  return 'completed';
}

function statusLabel(status: StageStatus | 'paused'): string {
  if (status === 'partial') return 'Partially completed';
  if (status === 'paused') return 'Paused';
  return status[0].toUpperCase() + status.slice(1);
}

function dispositionLabel(value: Disposition): string {
  if (value === 'confirmed') return 'Confirmed Match';
  if (value === 'ambiguous') return 'Ambiguous Candidate';
  return 'Unmatched / Exception';
}

export default function PipelineSimulator() {
  const [current, setCurrent] = React.useState(-1);
  const [playing, setPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const [selected, setSelected] = React.useState<StageId>('source');
  const [unitId, setUnitId] = React.useState(simulation.units[0]?.id ?? '');
  const reduced = React.useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  React.useEffect(() => {
    if (!playing) return;
    if (current >= LAST_INDEX) {
      setPlaying(false);
      return;
    }
    const delay = reduced ? 0 : 1100 / speed;
    const timer = window.setTimeout(() => {
      setCurrent((value) => {
        const next = Math.min(value + 1, LAST_INDEX);
        setSelected(pipelineStages[next].id);
        return next;
      });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, current, speed, reduced]);

  const runDemo = () => {
    setCurrent(0);
    setSelected('source');
    setPlaying(true);
  };

  const reset = () => {
    setPlaying(false);
    setCurrent(-1);
    setSelected('source');
  };

  const step = () => {
    setPlaying(false);
    setCurrent((value) => {
      const next = Math.min(value + 1, LAST_INDEX);
      setSelected(pipelineStages[Math.max(next, 0)].id);
      return next;
    });
  };

  const selectedStage = pipelineStages.find((stage) => stage.id === selected) ?? pipelineStages[0];
  const selectedIndex = pipelineStages.findIndex((stage) => stage.id === selected);
  const selectedStatus = statusFor(selectedIndex, current, playing);
  const selectedUnit = simulation.units.find((unit) => unit.id === unitId) ?? simulation.units[0];
  const selectedOutcome = simulation.outcomes.find((outcome) => outcome.unitId === selectedUnit?.id);
  const reached = (id: StageId) => current >= pipelineStages.findIndex((stage) => stage.id === id);

  return (
    <div className="mzn-sim">
      <div className="mzn-sim-banner">
        <strong>{SIMULATION_LABEL}</strong>
        <span>
          This walkthrough uses the northstar-week CSV values and the implemented matching rules. It
          does not execute the MIZAN backend or touch a database.
        </span>
      </div>

      <p className="mzn-sim-live" aria-live="polite">
        {current < 0
          ? 'Simulation idle. Press Run Demo or Step to start.'
          : `Stage ${current + 1} of ${pipelineStages.length}: ${pipelineStages[current].name}${playing ? ', running' : ', paused'}`}
      </p>

      <div className="mzn-sim-controls" role="toolbar" aria-label="Pipeline simulation controls">
        <button type="button" className="note-btn note-btn--yellow" onClick={runDemo}>
          <Play size={15} aria-hidden="true" />
          Run Demo
        </button>
        <button
          type="button"
          className="note-btn note-btn--paper"
          onClick={() => setPlaying((value) => !value)}
          disabled={current < 0 || current >= LAST_INDEX}
        >
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {playing ? 'Pause' : 'Resume'}
        </button>
        <button type="button" className="note-btn note-btn--paper" onClick={step} disabled={current >= LAST_INDEX}>
          <SkipForward size={15} aria-hidden="true" />
          Step
        </button>
        <button type="button" className="note-btn note-btn--mint" onClick={reset}>
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
        <label className="mzn-sim-speed">
          Speed
          <select
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
            aria-label="Playback speed"
          >
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
          </select>
        </label>
      </div>

      <ol className="mzn-pipe" aria-label="MIZAN processing stages">
        {pipelineStages.map((stage, index) => {
          const status = statusFor(index, current, playing);
          return (
            <li key={stage.id}>
              <button
                type="button"
                className={`mzn-pipe-node is-${status}${selected === stage.id ? ' is-selected' : ''}`}
                aria-pressed={selected === stage.id}
                onClick={() => setSelected(stage.id)}
              >
                <span className="mzn-pipe-index">{String(index + 1).padStart(2, '0')}</span>
                <b>{stage.name}</b>
                <small>{statusLabel(status)}</small>
              </button>
              {index < LAST_INDEX && (
                <span
                  className={`mzn-pipe-link${current > index ? ' is-live' : ''}`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      <div className="mzn-sim-grid">
        <article className="mzn-panel mzn-panel--paper">
          <h3>{selectedStage.name}</h3>
          <p>{selectedStage.purpose}</p>
          <dl className="mzn-sim-meta">
            <div>
              <dt>Input</dt>
              <dd>{selectedStage.input}</dd>
            </div>
            <div>
              <dt>Output</dt>
              <dd>{selectedStage.output}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{statusLabel(selectedStatus)}</dd>
            </div>
            <div>
              <dt>Technical detail</dt>
              <dd>{selectedStage.detail}</dd>
            </div>
          </dl>
        </article>

        <article className="mzn-panel mzn-panel--kraft">
          <h3>Records in this stage</h3>
          {!reached('source') && <p>Press Run Demo or Step to move the synthetic week into the pipeline.</p>}
          {reached('source') && !reached('ingestion') && (
            <ul className="mzn-record-list">
              {sourceFiles.map((file) => (
                <li key={file.name}>
                  <b>{file.name}</b>
                  <span>
                    {file.role} · {file.rows} {file.rows === 1 ? 'row' : 'rows'}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {reached('ingestion') && !reached('canonicalization') && (
            <ul className="mzn-record-list">
              <li>
                <b>Valid records</b>
                <span>{simulation.ingestion.valid}</span>
              </li>
              <li>
                <b>Invalid records</b>
                <span>
                  {simulation.ingestion.invalid} · orders.csv row 7 amount 12O.50
                </span>
              </li>
              {sourceRecords
                .filter((record) => record.id === 'ord-bad' || record.id === 'ord-1004' || record.id === 'pay-1004')
                .map((record) => (
                  <li key={record.id}>
                    <b>{record.reference}</b>
                    <span>
                      {record.file} row {record.row} · {record.amountText} {record.currency}
                    </span>
                  </li>
                ))}
            </ul>
          )}
          {reached('canonicalization') && !reached('comparison-units') && (
            <ul className="mzn-record-list">
              {simulation.canonical.slice(0, 8).map((record) => (
                <li key={record.id}>
                  <b>{record.reference}</b>
                  <span>
                    {record.type} · {record.amountText} EGP
                  </span>
                </li>
              ))}
              <li>
                <b>Canonical total</b>
                <span>
                  {simulation.canonical.length} records · {simulation.canonicalFailed} failed
                </span>
              </li>
            </ul>
          )}
          {reached('comparison-units') && (
            <ul className="mzn-record-list">
              {simulation.units.map((unit) => (
                <li key={unit.id}>
                  <button type="button" className="mzn-unit-pick" onClick={() => setUnitId(unit.id)}>
                    <b>{unit.key ?? unit.members[0]?.label}</b>
                    <span>
                      {unit.boundary === 'orders_to_payments' ? 'Orders → Payments' : 'Payments → Settlements'} ·{' '}
                      {unit.composition} · {unit.eligibility}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </article>
      </div>

      {reached('matching-engine') && selectedUnit && (
        <section className="mzn-engine" aria-labelledby="mzn-engine-heading">
          <h3 id="mzn-engine-heading">Matching engine evaluation</h3>
          <p>
            Eligibility decides whether a comparison unit may be evaluated. Disposition is the
            matching verdict for an eligible unit. The engine uses exact keys and exact EGP amounts.
            It does not score or rank candidates.
          </p>
          <div className="mzn-engine-grid">
            <div>
              <h4>Comparison unit</h4>
              <p>
                {selectedUnit.boundary === 'orders_to_payments'
                  ? 'Orders → Payments'
                  : 'Payments → Gateway Settlements'}{' '}
                · {selectedUnit.composition}
              </p>
              <ul className="mzn-record-list">
                {selectedUnit.members.map((member) => (
                  <li key={member.id}>
                    <b>{member.label}</b>
                    <span>
                      {member.side} · {member.amountText} EGP
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <ol className="mzn-engine-steps">
              <li>
                <b>Boundary evaluation</b>
                <span>Only the two implemented boundaries are declared on this run.</span>
              </li>
              <li>
                <b>Eligibility</b>
                <span>
                  {selectedUnit.eligibility} · {selectedUnit.eligibilityBasis}
                </span>
              </li>
              <li>
                <b>Exact amount comparison</b>
                <span>
                  {selectedOutcome?.amountCheck ??
                    'No amount comparison is recorded until the unit is eligible and evaluated.'}
                </span>
              </li>
              <li>
                <b>Rule evaluation</b>
                <span>{selectedOutcome?.reason ?? 'Ineligible or undetermined units receive no disposition.'}</span>
              </li>
              <li>
                <b>Result disposition</b>
                <span>
                  {selectedOutcome
                    ? dispositionLabel(selectedOutcome.disposition)
                    : 'No disposition — eligibility blocked evaluation'}
                </span>
              </li>
              <li>
                <b>Evidence association</b>
                <span>
                  {reached('evidence') && selectedOutcome
                    ? selectedOutcome.evidence.join(' · ')
                    : 'Evidence packets are attached after engine evaluation.'}
                </span>
              </li>
            </ol>
          </div>
        </section>
      )}

      {reached('financial') && (
        <section className="mzn-finance" aria-labelledby="mzn-finance-heading">
          <h3 id="mzn-finance-heading">Financial analysis</h3>
          <ul className="mzn-record-list">
            {simulation.financial.map((item) => (
              <li key={item.detail}>
                <b>{item.category}</b>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {reached('results') && (
        <section className="mzn-summary" aria-labelledby="mzn-summary-heading">
          <h3 id="mzn-summary-heading">Simulation summary</h3>
          <ul className="mzn-summary-grid">
            <li>
              <b>18 / 1</b>
              <span>valid / invalid source records</span>
            </li>
            <li>
              <b>12</b>
              <span>comparison units</span>
            </li>
            <li>
              <b>6</b>
              <span>confirmed matches</span>
            </li>
            <li>
              <b>1</b>
              <span>ambiguous candidate set</span>
            </li>
            <li>
              <b>3</b>
              <span>unmatched / exception</span>
            </li>
            <li>
              <b>Partial</b>
              <span>run status after finalization</span>
            </li>
          </ul>
          <p>
            Bank credit NS-BNK-1001 for 1,220.00 EGP was ingested and canonicalized. Matching Gateway
            Settlements to Bank Transactions remains deferred.
          </p>
        </section>
      )}
    </div>
  );
}
