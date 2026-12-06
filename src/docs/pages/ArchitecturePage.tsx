import {
  ArrowRightLeft,
  Boxes,
  Cable,
  Database,
  HardDrive,
  MemoryStick,
  Network,
  Server,
  Workflow,
} from 'lucide-react';
import { Badge, Callout, DocPageHeader, DocSection, DocTable, Steps, SubHeading } from '../DocUI';
import { ClusterTopologyDiagram, ExecutionFlowDiagram } from '../Diagrams';
import { docUrl } from '../content';

export function ArchitecturePage() {
  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Understand"
        title="Architecture"
        description="How the Docker environment, Spark Standalone cluster, driver, executors, JupyterLab, and History Server fit together."
        meta={
          <>
            <Badge tone="blue">5 containers</Badge>
            <Badge tone="purple">4 volumes</Badge>
            <Badge tone="green">4 cores / 8 GiB advertised</Badge>
          </>
        }
      />

      <Callout variant="note" title="The short version">
        The <strong>master</strong> schedules applications but does not execute work. Two{' '}
        <strong>workers</strong> advertise resources and host <strong>executors</strong>. The{' '}
        <strong>driver</strong> runs in JupyterLab for notebook sessions, builds the plan, and
        coordinates tasks. The <strong>History Server</strong> replays completed runs from shared
        event logs.
      </Callout>

      <DocSection id="topology" title="Cluster topology">
        <p>
          The Compose project defines five services on one user-defined bridge network called{' '}
          <code>spark-net</code>. Containers resolve each other by service hostname. Four host
          directories are mounted into the Spark containers; the notebooks directory is mounted
          into JupyterLab.
        </p>
        <ClusterTopologyDiagram />
        <p>
          Published ports bind to <code>127.0.0.1</code> on the host. Docker's bridge network
          gives each container an internal address, while the host only exposes the specific UIs
          and RPC ports listed below.
        </p>
      </DocSection>

      <DocSection id="components" title="Components">
        <p>
          Each container has one primary responsibility. Keeping the driver separate from the
          workers makes the control path and the data path visible in the Spark UI.
        </p>
        <DocTable
          columns={['Component', 'Container', 'Responsibility', 'Exposed UI / port']}
          rows={[
            [
              'Cluster master',
              'spark-master',
              'Registers applications and workers, allocates executor resources, tracks application state',
              '8080 UI, 7077 RPC',
            ],
            [
              'Worker 1',
              'spark-worker-1',
              'Advertises 2 cores and 4 GiB, launches executor JVMs on request',
              '8081 UI',
            ],
            [
              'Worker 2',
              'spark-worker-2',
              'Advertises 2 cores and 4 GiB, launches executor JVMs on request',
              '8082 host → 8081 container',
            ],
            [
              'Notebook driver',
              'spark-jupyter',
              'Runs JupyterLab, the PySpark driver, the DAG scheduler, and the driver UI',
              '8888 Jupyter, 4040 driver UI',
            ],
            [
              'History Server',
              'spark-history',
              'Reads completed event logs and serves the Spark application history UI',
              '18080',
            ],
          ]}
        />
        <Callout variant="tip" title="The master is a scheduler, not a worker">
          <p>
            No user code runs inside <code>spark-master</code>. If the master is busy, it is
            coordinating applications, not processing partitions.
          </p>
        </Callout>
      </DocSection>

      <DocSection id="worker-vs-executor" title="Worker vs executor">
        <p>
          The words are often used interchangeably, but they describe different lifetimes and
          different processes. A worker is a long-lived daemon started by Compose. An executor is
          a JVM launched by a worker for one application.
        </p>
        <DocTable
          columns={['Aspect', 'Worker', 'Executor']}
          rows={[
            ['Lifetime', 'Long-lived; starts with the container', 'Per application; released when the application ends'],
            ['Process', 'One worker daemon per worker container', 'One JVM (plus Python workers for PySpark) per application'],
            ['Responsibility', 'Registers resources with the master and launches executors', 'Runs tasks, caches blocks, and serves shuffle data'],
            ['Owns', 'Cores and memory advertised to the master', 'Task slots, execution memory, storage memory, and shuffle files'],
            ['Visible in', 'Master UI → Workers', 'Application UI → Executors'],
          ]}
        />
        <p>
          This lab advertises <strong>2 cores and 4 GiB per worker</strong>. With the default
          executor request of <strong>1 core and 2 GiB</strong>, one application can obtain up to
          four executor slots across the two workers.
        </p>
      </DocSection>

      <DocSection id="communication" title="Communication flow">
        <p>
          Spark uses Netty for asynchronous control messages and data transfer. The master
          allocates resources, but it is not on the hot path for tasks or shuffle blocks.
        </p>
        <div className="doc-two-col">
          <div className="doc-panel">
            <div className="doc-panel-title">
              <Cable size={16} />
              Control path
            </div>
            <ol className="doc-compact-list">
              <li>The driver registers the application with the master.</li>
              <li>The master asks workers to launch executor JVMs.</li>
              <li>Executors register directly with the driver.</li>
              <li>The driver dispatches tasks over Netty RPC.</li>
            </ol>
          </div>
          <div className="doc-panel">
            <div className="doc-panel-title">
              <ArrowRightLeft size={16} />
              Data path
            </div>
            <ol className="doc-compact-list">
              <li>Each task processes one partition on an executor.</li>
              <li>Shuffle map outputs are written to worker-local disk.</li>
              <li>Reducers fetch blocks directly from map-side executors.</li>
              <li>Broadcast variables use peer-to-peer transfer after the initial copy.</li>
            </ol>
          </div>
        </div>
        <Callout variant="warning" title="Driver host configuration matters">
          <p>
            For notebook sessions, the driver runs in the <code>jupyter</code> container. Set{' '}
            <code>spark.driver.host</code> to <code>jupyter</code> and{' '}
            <code>spark.driver.bindAddress</code> to <code>0.0.0.0</code>. If the driver
            advertises <code>localhost</code>, workers try to connect to themselves and the job
            stalls with no executor completing work.
          </p>
        </Callout>
      </DocSection>

      <DocSection id="execution-lifecycle" title="Execution lifecycle">
        <p>
          A Spark application moves through resource allocation, planning, task execution, and
          cleanup. The driver is responsible for the plan and the result; executors do the
          partition-level work.
        </p>
        <ExecutionFlowDiagram />
        <Steps
          items={[
            {
              title: 'Create the session',
              body: (
                <p>
                  The driver starts, reads configuration, and connects to{' '}
                  <code>spark://spark-master:7077</code>. The master records the application and
                  its resource request.
                </p>
              ),
            },
            {
              title: 'Allocate executors',
              body: (
                <p>
                  Workers launch executor JVMs with the requested cores and memory. Executors
                  register with the driver and expose their BlockManagers.
                </p>
              ),
            },
            {
              title: 'Build the plan',
              body: (
                <p>
                  DataFrame and SQL operations pass through Catalyst. RDD operations form a
                  lineage graph. An action turns the plan into one or more jobs.
                </p>
              ),
            },
            {
              title: 'Split at shuffles',
              body: (
                <p>
                  The DAG scheduler cuts the graph at wide dependencies. Each stage becomes a task
                  set with one task per partition.
                </p>
              ),
            },
            {
              title: 'Run tasks',
              body: (
                <p>
                  The task scheduler places tasks on executors. Narrow transformations stay within
                  a stage; shuffle data crosses the network.
                </p>
              ),
            },
            {
              title: 'Return and record',
              body: (
                <p>
                  Results return to the driver. Event logs capture jobs, stages, tasks, and
                  executor events for the History Server.
                </p>
              ),
            },
          ]}
        />
      </DocSection>

      <DocSection id="network" title="Network and ports">
        <p>
          All host bindings use <code>127.0.0.1</code>. Inside the bridge network, the master is
          reachable at <code>spark-master:7077</code> and workers at their service hostnames.
          The workers' web UI port is 8081 inside each container; Compose maps worker 2 to host
          port 8082.
        </p>
        <DocTable
          columns={['Host port', 'Container port', 'Service', 'Purpose']}
          rows={[
            ['7077', '7077', 'spark-master', 'Standalone cluster RPC'],
            ['8080', '8080', 'spark-master', 'Master web UI'],
            ['4041', '4040', 'spark-master', 'Driver UI for jobs submitted from the master'],
            ['8081', '8081', 'spark-worker-1', 'Worker 1 web UI'],
            ['8082', '8081', 'spark-worker-2', 'Worker 2 web UI'],
            ['18080', '18080', 'spark-history', 'History Server UI'],
            ['8888', '8888', 'spark-jupyter', 'JupyterLab'],
            ['4040', '4040', 'spark-jupyter', 'Driver UI for notebook sessions'],
          ]}
        />
        <div className="doc-icon-list">
          <div>
            <Network size={17} />
            <div>
              <strong>Service discovery</strong>
              <p>
                Containers use Docker DNS names such as <code>spark-master</code> and{' '}
                <code>jupyter</code>. Do not use <code>localhost</code> in cluster-facing
                configuration.
              </p>
            </div>
          </div>
          <div>
            <Server size={17} />
            <div>
              <strong>Host firewall</strong>
              <p>
                Because ports bind to loopback, the UIs are not exposed to your LAN by default.
                Use an SSH tunnel if you need remote access.
              </p>
            </div>
          </div>
        </div>
      </DocSection>

      <DocSection id="storage" title="Storage and configuration">
        <p>
          The Spark daemons share four host directories. JupyterLab additionally mounts the
          notebooks directory. This is what makes data, outputs, configuration, and history
          survive container recreation.
        </p>
        <DocTable
          columns={['Host directory', 'Container path', 'Access', 'Contents']}
          rows={[
            ['conf/', '/opt/spark-conf', 'Read-only', 'spark-defaults.conf shared by all Spark services'],
            ['apps/', '/opt/spark-apps', 'Read-only', 'Sample PySpark applications'],
            ['data/', '/opt/spark-data', 'Read-write', 'Synthetic datasets, outputs, and warehouse'],
            ['events/', '/opt/spark-events', 'Read-write', 'Event logs consumed by the History Server'],
            ['notebooks/', '/home/jovyan/work', 'Read-write', 'Curriculum notebooks and Jupyter work'],
          ]}
        />
        <SubHeading>Configuration defaults</SubHeading>
        <p>
          <code>conf/spark-defaults.conf</code> is mounted read-only into the master, workers,
          History Server, and Jupyter. It sets the master URL, event logging, executor defaults,
          AQE, shuffle partitions, Kryo serialization, and the driver UI port.
        </p>
        <DocTable
          compact
          columns={['Setting', 'Value', 'Why it is set']}
          rows={[
            ['spark.master', 'spark://spark-master:7077', 'Default master for cluster-side submissions'],
            ['spark.eventLog.enabled', 'true', 'History Server visibility'],
            ['spark.executor.memory', '2g', 'Fits four executor slots in the advertised worker memory'],
            ['spark.executor.cores', '1', 'Allows one application to spread across four cores'],
            ['spark.sql.adaptive.enabled', 'true', 'Adaptive query execution for shuffles and joins'],
            ['spark.sql.shuffle.partitions', '8', 'Right-sized for a four-core teaching cluster'],
            ['spark.serializer', 'KryoSerializer', 'Faster serialization than Java serialization'],
            ['spark.ui.port', '4040', 'Driver UI mapped by the Jupyter service'],
          ]}
        />
      </DocSection>

      <DocSection id="memory" title="Memory model">
        <p>
          Worker memory is advertised capacity, not a Docker memory limit. The Compose file does
          not set per-container memory limits; the host must have enough physical memory for the
          worker daemons, executor heaps, off-heap overhead, and JupyterLab.
        </p>
        <div className="doc-memory-grid">
          <div className="doc-memory-stat">
            <MemoryStick size={18} />
            <strong>4 GiB</strong>
            <span>Advertised executor memory per worker</span>
          </div>
          <div className="doc-memory-stat">
            <MemoryStick size={18} />
            <strong>2 GiB</strong>
            <span>Default executor heap request</span>
          </div>
          <div className="doc-memory-stat">
            <MemoryStick size={18} />
            <strong>~384 MiB</strong>
            <span>Default off-heap overhead at 2 GiB heap</span>
          </div>
          <div className="doc-memory-stat">
            <MemoryStick size={18} />
            <strong>1 GiB</strong>
            <span>SPARK_DAEMON_MEMORY for each Spark daemon</span>
          </div>
        </div>
        <p>
          The executor JVM divides heap into reserved, user, and unified Spark memory. The unified
          region is shared dynamically between execution (shuffles, joins, sorts) and storage
          (cached blocks). When execution needs memory, it can evict cached blocks; when execution
          cannot obtain enough memory, it spills to disk.
        </p>
        <Callout variant="warning" title="Do not confuse advertised memory with container limits">
          <p>
            The workers advertise 4 GiB each and the executors request 2 GiB heaps, but the Docker
            containers themselves have no memory cap in this Compose file. On a small host,
            monitor free memory; adding Compose limits without adjusting Spark memory can cause
            OOM kills.
          </p>
        </Callout>
      </DocSection>

      <DocSection id="deployment-mode" title="Deployment modes">
        <p>
          The lab uses <strong>client mode</strong> for its main workflow. The driver runs in the
          container that submits the application: JupyterLab for notebooks, or{' '}
          <code>spark-master</code> for <code>spark-submit</code>. Cluster mode is supported by
          Spark Standalone but is not the default workflow.
        </p>
        <DocTable
          columns={['Mode', 'Driver location', 'Trade-off', 'Use in this lab']}
          rows={[
            [
              'Client',
              'Jupyter container or spark-master container',
              'Driver logs and UI are local; the client must stay connected',
              'Notebooks, spark-submit examples, interactive shells',
            ],
            [
              'Cluster',
              'A worker container, managed by the master',
              'Client can disconnect after submission; driver output appears in the History Server',
              'Supported with spark-submit --deploy-mode cluster; not used by the notebook curriculum',
            ],
          ]}
        />
        <p>
          For notebook sessions, the driver is part of the Jupyter container. For jobs submitted
          from <code>spark-master</code>, the driver runs in <code>spark-master</code> and its UI
          is published on host port 4041. In both cases, executors run in the worker containers.
        </p>
        <div className="doc-link-row">
          <a href={docUrl('SPARK_ARCHITECTURE.md')} target="_blank" rel="noopener noreferrer">
            <Workflow size={15} />
            Full architecture guide
          </a>
          <a href={docUrl('00-spark-complete-guide.md')} target="_blank" rel="noopener noreferrer">
            <Boxes size={15} />
            Complete Spark guide
          </a>
          <a href={docUrl('DATASETS.md')} target="_blank" rel="noopener noreferrer">
            <Database size={15} />
            Dataset inventory
          </a>
        </div>
      </DocSection>
    </div>
  );
}
