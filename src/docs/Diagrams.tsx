import React from 'react';

export function ClusterTopologyDiagram() {
  return (
    <figure className="doc-figure">
      <div className="doc-figure-scroll">
        <svg
          viewBox="0 0 1000 590"
          role="img"
          aria-labelledby="cluster-topology-title cluster-topology-desc"
          className="doc-diagram"
        >
          <title id="cluster-topology-title">Spark Learning Lab Docker topology</title>
          <desc id="cluster-topology-desc">
            A host machine running a Docker bridge network with JupyterLab, a Spark master, two
            workers, a History Server, and shared data and event-log volumes.
          </desc>
          <defs>
            <marker id="topology-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="doc-diagram-arrowhead" />
            </marker>
          </defs>

          <rect x="16" y="16" width="968" height="558" rx="16" className="doc-diagram-host" />
          <text x="40" y="48" className="doc-diagram-label-strong">Host machine · Docker Engine</text>
          <text x="960" y="48" textAnchor="end" className="doc-diagram-muted">localhost only</text>

          <rect x="40" y="86" width="920" height="414" rx="12" className="doc-diagram-network" />
          <text x="62" y="112" className="doc-diagram-muted">spark-net · bridge network</text>

          <rect x="64" y="130" width="248" height="118" rx="10" className="doc-diagram-box" />
          <text x="84" y="158" className="doc-diagram-label-strong">spark-jupyter</text>
          <text x="84" y="182" className="doc-diagram-label">JupyterLab + notebook driver</text>
          <text x="84" y="203" className="doc-diagram-muted">UI 8888 · driver UI 4040</text>
          <text x="84" y="224" className="doc-diagram-muted">Python 3.13 · PySpark 4.2.1</text>

          <rect x="392" y="130" width="216" height="104" rx="10" className="doc-diagram-box" />
          <text x="412" y="158" className="doc-diagram-label-strong">spark-master</text>
          <text x="412" y="182" className="doc-diagram-label">Standalone cluster master</text>
          <text x="412" y="203" className="doc-diagram-muted">RPC 7077 · UI 8080</text>
          <text x="412" y="223" className="doc-diagram-muted">schedules, does not execute</text>

          <rect x="716" y="130" width="216" height="104" rx="10" className="doc-diagram-box" />
          <text x="736" y="158" className="doc-diagram-label-strong">spark-history</text>
          <text x="736" y="182" className="doc-diagram-label">Spark History Server</text>
          <text x="736" y="203" className="doc-diagram-muted">UI 18080</text>
          <text x="736" y="223" className="doc-diagram-muted">reads completed event logs</text>

          <rect x="64" y="320" width="248" height="132" rx="10" className="doc-diagram-box-accent" />
          <text x="84" y="348" className="doc-diagram-label-strong">spark-worker-1</text>
          <text x="84" y="372" className="doc-diagram-label">2 cores · 4 GiB advertised</text>
          <text x="84" y="395" className="doc-diagram-muted">Executor JVM for each app</text>
          <text x="84" y="416" className="doc-diagram-muted">Worker UI 8081</text>
          <text x="84" y="437" className="doc-diagram-muted">BlockManager · shuffle service</text>

          <rect x="392" y="320" width="248" height="132" rx="10" className="doc-diagram-box-accent" />
          <text x="412" y="348" className="doc-diagram-label-strong">spark-worker-2</text>
          <text x="412" y="372" className="doc-diagram-label">2 cores · 4 GiB advertised</text>
          <text x="412" y="395" className="doc-diagram-muted">Executor JVM for each app</text>
          <text x="412" y="416" className="doc-diagram-muted">Worker UI 8082</text>
          <text x="412" y="437" className="doc-diagram-muted">BlockManager · shuffle service</text>

          <rect x="716" y="292" width="216" height="184" rx="10" className="doc-diagram-box" />
          <text x="736" y="320" className="doc-diagram-label-strong">Shared host volumes</text>
          <text x="736" y="346" className="doc-diagram-muted">data → /opt/spark-data</text>
          <text x="736" y="368" className="doc-diagram-muted">events → /opt/spark-events</text>
          <text x="736" y="390" className="doc-diagram-muted">apps → /opt/spark-apps</text>
          <text x="736" y="412" className="doc-diagram-muted">conf → /opt/spark-conf</text>
          <text x="736" y="440" className="doc-diagram-muted">Persist across containers</text>
          <text x="736" y="461" className="doc-diagram-muted">Read-only: apps, conf</text>

          <path d="M 312 184 H 392" className="doc-diagram-line" markerEnd="url(#topology-arrow)" />
          <text x="352" y="174" textAnchor="middle" className="doc-diagram-edge-label">register</text>

          <path d="M 440 234 C 400 280 270 268 220 320" className="doc-diagram-line" markerEnd="url(#topology-arrow)" />
          <path d="M 540 234 V 320" className="doc-diagram-line" markerEnd="url(#topology-arrow)" />
          <text x="566" y="284" className="doc-diagram-edge-label">launch executors</text>

          <path d="M 608 182 H 716" className="doc-diagram-line" markerEnd="url(#topology-arrow)" />
          <text x="662" y="172" textAnchor="middle" className="doc-diagram-edge-label">read logs</text>

          <path d="M 188 320 V 248" className="doc-diagram-line-data" markerStart="url(#topology-arrow)" markerEnd="url(#topology-arrow)" />
          <text x="198" y="288" className="doc-diagram-edge-label">tasks · shuffle</text>

          <path d="M 312 386 H 392" className="doc-diagram-line-data" markerStart="url(#topology-arrow)" markerEnd="url(#topology-arrow)" />
          <text x="352" y="376" textAnchor="middle" className="doc-diagram-edge-label">blocks</text>

          <path d="M 640 420 C 676 420 690 420 716 420" className="doc-diagram-line-data" markerEnd="url(#topology-arrow)" />
          <text x="678" y="410" textAnchor="middle" className="doc-diagram-edge-label">read/write</text>

          <path d="M 824 292 V 234" className="doc-diagram-line-data" markerEnd="url(#topology-arrow)" />
          <text x="834" y="268" className="doc-diagram-edge-label">event logs</text>

          <line x1="62" y1="528" x2="112" y2="528" className="doc-diagram-line" />
          <text x="120" y="532" className="doc-diagram-muted">control path</text>
          <line x1="232" y1="528" x2="282" y2="528" className="doc-diagram-line-data" />
          <text x="290" y="532" className="doc-diagram-muted">data / RPC path</text>
          <text x="960" y="532" textAnchor="end" className="doc-diagram-muted">
            Host ports publish on 127.0.0.1 only
          </text>
        </svg>
      </div>
      <figcaption>
        Five containers share the <code>spark-net</code> bridge network. The driver lives in
        JupyterLab; workers host executors; the History Server reads event logs from a shared host
        volume.
      </figcaption>
    </figure>
  );
}

export function ExecutionFlowDiagram() {
  const nodes = [
    {
      n: '1',
      side: 'left',
      title: 'SparkSession created',
      body: ['The driver registers with spark-master:7077', 'and requests resources.'],
    },
    {
      n: '2',
      side: 'right',
      title: 'Master allocates resources',
      body: ['Executor JVMs are launched on the workers', 'that have free cores.'],
    },
    {
      n: '3',
      side: 'left',
      title: 'Executors register with the driver',
      body: ['Netty RPC connects each executor and its', 'BlockManager back to the driver.'],
    },
    {
      n: '4',
      side: 'right',
      title: 'An action triggers a job',
      body: ['Catalyst produces a physical plan; the DAG', 'scheduler splits it at shuffle boundaries.'],
    },
    {
      n: '5',
      side: 'left',
      title: 'Tasks run in parallel',
      body: ['One task per partition. Shuffle map outputs', 'are written to worker-local disk.'],
    },
    {
      n: '6',
      side: 'right',
      title: 'Results and history',
      body: ['The driver receives the result; event logs', 'make the run visible in the History Server.'],
    },
  ];

  return (
    <figure className="doc-figure">
      <div className="doc-figure-scroll">
        <svg
          viewBox="0 0 920 560"
          role="img"
          aria-labelledby="execution-flow-title execution-flow-desc"
          className="doc-diagram doc-diagram-flow"
        >
          <title id="execution-flow-title">Spark application execution flow</title>
          <desc id="execution-flow-desc">
            Six stages from SparkSession creation through resource allocation, executor
            registration, job planning, parallel task execution, and result collection with event
            logging.
          </desc>
          <defs>
            <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="doc-diagram-arrowhead" />
            </marker>
          </defs>

          <line x1="460" y1="54" x2="460" y2="516" className="doc-diagram-spine" />

          {nodes.map((node, index) => {
            const top = 28 + index * 82;
            const isLeft = node.side === 'left';
            const boxX = isLeft ? 28 : 512;
            const boxW = 380;
            const circleY = top + 36;
            return (
              <g key={node.n}>
                <rect x={boxX} y={top} width={boxW} height="72" rx="9" className="doc-diagram-box" />
                <text x={boxX + 18} y={top + 26} className="doc-diagram-label-strong">
                  {node.title}
                </text>
                {node.body.map((line, lineIndex) => (
                  <text
                    key={line}
                    x={boxX + 18}
                    y={top + 47 + lineIndex * 17}
                    className="doc-diagram-muted"
                  >
                    {line}
                  </text>
                ))}
                <line
                  x1={isLeft ? boxX + boxW : boxX}
                  y1={circleY}
                  x2={isLeft ? 460 : 460}
                  y2={circleY}
                  className="doc-diagram-line"
                  markerEnd="url(#flow-arrow)"
                />
                <circle cx="460" cy={circleY} r="15" className="doc-diagram-node" />
                <text x="460" y={circleY + 4} textAnchor="middle" className="doc-diagram-node-label">
                  {node.n}
                </text>
              </g>
            );
          })}

          <text x="460" y="550" textAnchor="middle" className="doc-diagram-muted">
            One action can create multiple jobs. Each job is split into stages at shuffle boundaries.
          </text>
        </svg>
      </div>
      <figcaption>
        The control path is driver → master → executors. Task results return directly to the
        driver, while shuffle blocks move between executors without passing through the master.
      </figcaption>
    </figure>
  );
}
