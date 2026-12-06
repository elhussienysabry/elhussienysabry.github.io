import {
  CheckCircle2,
  ExternalLink,
  HardDrive,
  Info,
  MonitorPlay,
  Network,
  PlayCircle,
  Terminal,
} from 'lucide-react';
import { Badge, Callout, CodeBlock, DocPageHeader, DocSection, DocTable, Steps } from '../DocUI';
import { REPO_URL, docUrl, notebookUrl } from '../content';

export function GettingStartedPage() {
  return (
    <div className="doc-prose">
      <DocPageHeader
        eyebrow="Start here"
        title="Getting Started"
        description="Start the Docker stack, verify the Spark cluster, open JupyterLab, and run the first applications."
        meta={
          <>
            <Badge tone="blue">~15 minutes</Badge>
            <Badge tone="green">Docker Compose v2</Badge>
            <Badge>Spark 4.2.1</Badge>
          </>
        }
      />

      <Callout variant="note" title="What you are starting">
        Five containers: a Spark master, two workers, a History Server, and JupyterLab. The
        workers advertise four cores and 8 GiB of executor capacity in total. All published ports
        bind to <code>127.0.0.1</code> on the host.
      </Callout>

      <DocSection id="prerequisites" title="Prerequisites">
        <p>
          The stack is designed for a local Linux or macOS Docker host. The repository README
          lists these requirements:
        </p>
        <DocTable
          columns={['Requirement', 'Detail']}
          rows={[
            ['Docker Engine', 'Docker 24 or newer, with the Docker daemon running'],
            ['Docker Compose', 'Compose v2 or newer (`docker compose`, not legacy `docker-compose`)'],
            ['Memory', '8 GB RAM recommended for the full stack'],
            ['Disk', '15 GB free disk space for images, data, and outputs'],
            [
              'Host ports',
              '4040, 4041, 7077, 8080–8082, 8888, and 18080 must be available',
            ],
            ['Git', 'To clone the repository; the stack itself does not require Git'],
          ]}
        />
        <div className="doc-icon-list">
          <div>
            <Network size={17} />
            <div>
              <strong>No cloud account required.</strong>
              <p>Everything runs locally against deterministic synthetic datasets.</p>
            </div>
          </div>
          <div>
            <HardDrive size={17} />
            <div>
              <strong>Host data persists.</strong>
              <p>
                Notebooks, datasets, apps, configuration, and event logs live in host-mounted
                directories.
              </p>
            </div>
          </div>
        </div>
        <p>
          If Docker is not running on Linux, start it before continuing:
        </p>
        <CodeBlock
          code={`sudo systemctl start docker
docker info`}
          language="bash"
        />
      </DocSection>

      <DocSection id="setup" title="Clone and configure">
        <p>
          Clone the repository and optionally create a local environment file. The defaults work
          without changes; <code>.env</code> is where you override the worker capacity, timezone,
          or Jupyter token.
        </p>
        <CodeBlock
          filename="terminal"
          code={`git clone https://github.com/elhussienysabry/Spark-Docker.git
cd Spark-Docker
cp .env.example .env`}
        />
        <DocTable
          compact
          columns={['Variable', 'Default', 'Effect']}
          rows={[
            ['SPARK_WORKER_CORES', '2', 'Cores advertised by each worker'],
            ['SPARK_WORKER_MEMORY', '4g', 'Executor memory advertised by each worker'],
            ['JUPYTER_TOKEN', 'spark', 'Token used to open JupyterLab'],
            ['TZ', 'Africa/Cairo', 'Timezone applied to the containers'],
          ]}
        />
        <p>
          The repository layout keeps runtime state outside the images. You will work with these
          directories:
        </p>
        <DocTable
          compact
          columns={['Host path', 'Inside the containers', 'Purpose']}
          rows={[
            ['notebooks/', '/home/jovyan/work', 'Jupyter notebooks'],
            ['apps/', '/opt/spark-apps', 'Read-only example applications'],
            ['data/', '/opt/spark-data', 'Datasets, outputs, and warehouse'],
            ['events/', '/opt/spark-events', 'Spark event logs'],
            ['conf/', '/opt/spark-conf', 'Read-only Spark configuration'],
          ]}
        />
      </DocSection>

      <DocSection id="start-cluster" title="Start the cluster">
        <p>
          The first start builds the local <code>spark-local:4.2.1</code> image and pulls the
          JupyterLab PySpark image. Expect a few minutes for the first build; later starts are
          much faster.
        </p>
        <CodeBlock
          filename="terminal"
          code={`docker compose up -d
docker compose ps
docker compose logs -f --tail=50`}
        />
        <p>
          The Compose stack uses health checks for the master and History Server. Workers wait
          for the master to become healthy before registering. Confirm that all five services are
          running:
        </p>
        <DocTable
          columns={['Service', 'Container', 'Expected state']}
          rows={[
            ['spark-master', 'spark-master', 'Up (healthy)'],
            ['spark-worker-1', 'spark-worker-1', 'Up'],
            ['spark-worker-2', 'spark-worker-2', 'Up'],
            ['spark-history', 'spark-history', 'Up (healthy)'],
            ['spark-jupyter', 'spark-jupyter', 'Up'],
          ]}
        />
        <Callout variant="tip" title="Shortcuts">
          <p>
            <code>make up</code>, <code>make ps</code>, and <code>make logs</code> wrap the same
            commands. Run <code>make help</code> for the complete target list.
          </p>
        </Callout>
      </DocSection>

      <DocSection id="services" title="Access the services">
        <p>
          Every UI is published on the host loopback interface. Keep the stack on the same
          machine you are browsing from, or use an SSH tunnel.
        </p>
        <DocTable
          columns={['Service', 'URL', 'Notes']}
          rows={[
            [
              'JupyterLab',
              <a href="http://localhost:8888/?token=spark" target="_blank" rel="noopener noreferrer">
                http://localhost:8888/?token=spark
              </a>,
              'Token comes from JUPYTER_TOKEN in .env',
            ],
            [
              'Spark Master UI',
              <a href="http://localhost:8080" target="_blank" rel="noopener noreferrer">
                http://localhost:8080
              </a>,
              'Workers, applications, and resource status',
            ],
            [
              'Worker UIs',
              <>
                <a href="http://localhost:8081" target="_blank" rel="noopener noreferrer">
                  :8081
                </a>{' '}
                /{' '}
                <a href="http://localhost:8082" target="_blank" rel="noopener noreferrer">
                  :8082
                </a>
              </>,
              'Executors and logs for each worker',
            ],
            [
              'Spark History Server',
              <a href="http://localhost:18080" target="_blank" rel="noopener noreferrer">
                http://localhost:18080
              </a>,
              'Completed applications from shared event logs',
            ],
            [
              'Driver UI',
              <>
                <a href="http://localhost:4040" target="_blank" rel="noopener noreferrer">
                  http://localhost:4040
                </a>{' '}
                (Jupyter) /{' '}
                <a href="http://localhost:4041" target="_blank" rel="noopener noreferrer">
                  :4041
                </a>{' '}
                (spark-submit)
              </>,
              'Only while a driver is running',
            ],
          ]}
        />
        <p>
          JupyterLab's token is stored in <code>.env</code>. To print the URL with the configured
          token, run:
        </p>
        <CodeBlock code="make jupyter-url" />
      </DocSection>

      <DocSection id="verify-cluster" title="Verify the cluster">
        <p>
          Before running notebooks, confirm that the runtime versions match and that both workers
          are registered. A Python or Spark version mismatch between the driver and executors
          produces confusing serialization and import errors later.
        </p>
        <CodeBlock
          filename="terminal"
          code={`docker compose exec spark-master /opt/spark/bin/spark-submit --version
docker compose exec jupyter python -c "import pyspark; print(pyspark.__version__)"
docker compose exec spark-master python3 --version
docker compose exec jupyter python3 --version`}
        />
        <p>
          Both Spark commands should report <code>4.2.1</code>; both Python commands should
          report <code>3.13.x</code>. Open the Master UI at{' '}
          <a href="http://localhost:8080" target="_blank" rel="noopener noreferrer">
            localhost:8080
          </a>{' '}
          and check the <strong>Workers</strong> table:
        </p>
        <DocTable
          columns={['Worker', 'State', 'Cores', 'Memory']}
          rows={[
            ['spark-worker-1', 'ALIVE', '2 (0 used)', '4096 MB'],
            ['spark-worker-2', 'ALIVE', '2 (0 used)', '4096 MB'],
          ]}
        />
        <div className="doc-check-grid">
          {[
            'Two workers are ALIVE',
            'Each worker advertises 2 cores and 4096 MB',
            'Spark reports 4.2.1 in the cluster and Jupyter images',
            'Python reports 3.13.x in both images',
          ].map((item) => (
            <div key={item}>
              <CheckCircle2 size={15} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="first-application" title="Run your first application">
        <p>
          The repository includes three sample jobs under <code>apps/</code>: a Monte Carlo Pi
          estimate, a word count, and a sales report. The Makefile submits them through{' '}
          <code>spark-submit</code> from the master container.
        </p>
        <CodeBlock
          filename="terminal"
          code={`make test

# Or run them individually:
make pi
make wordcount
make sales`}
        />
        <Steps
          items={[
            {
              title: 'Pi estimate',
              body: (
                <p>
                  Generates samples across partitions and prints an estimate around 3.14. This is
                  the quickest end-to-end task distribution check.
                </p>
              ),
            },
            {
              title: 'Word count',
              body: (
                <p>
                  Reads a text file, splits lines into words, and writes the full counts under{' '}
                  <code>data/output/wordcount/</code>.
                </p>
              ),
            },
            {
              title: 'Sales report',
              body: (
                <p>
                  Reads the 48-row sample sales CSV, computes revenue by region and product, and
                  writes Parquet under <code>data/output/sales_report/</code>.
                </p>
              ),
            },
          ]}
        />
        <p>
          After the jobs finish, open the History Server. Each application appears with its name
          and a link to the completed Spark UI:
        </p>
        <CodeBlock code="http://localhost:18080" />
        <p>
          You can also submit an arbitrary application with the <code>APP</code> variable:
        </p>
        <CodeBlock code="make submit APP=wordcount.py" />
        <Callout variant="note" title="Validate the repository">
          <p>
            Run <code>make validate</code> to check notebook JSON and Python syntax, then verify
            local documentation links. This does not execute the notebooks.
          </p>
        </Callout>
      </DocSection>

      <DocSection id="jupyter" title="Use JupyterLab">
        <p>
          Open the quickstart notebook from the file browser. Notebooks live under{' '}
          <code>work/</code>, which maps to <code>notebooks/</code> on the host.
        </p>
        <p>
          Because the driver runs inside the <code>jupyter</code> container while executors run
          in the worker containers, the session must advertise a reachable driver hostname. The
          quickstart notebook uses this configuration:
        </p>
        <CodeBlock
          language="python"
          filename="00_spark_quickstart.ipynb"
          code={`from pyspark.sql import SparkSession

spark = (
    SparkSession.builder
    .appName("Docker Quickstart")
    .master("spark://spark-master:7077")
    .config("spark.driver.host", "jupyter")
    .config("spark.driver.bindAddress", "0.0.0.0")
    .config("spark.eventLog.enabled", "true")
    .config("spark.eventLog.dir", "file:///opt/spark-events")
    .config("spark.sql.warehouse.dir", "file:///opt/spark-data/warehouse")
    .config("spark.hadoop.fs.permissions.umask-mode", "000")
    .config("spark.sql.shuffle.partitions", "8")
    .getOrCreate()
)
spark.sparkContext.setLogLevel("WARN")

print(f"Spark {spark.version}")
print(f"Master: {spark.sparkContext.master}")
print(f"Default parallelism: {spark.sparkContext.defaultParallelism}")`}
        />
        <p>
          The expected output includes <code>Spark 4.2.1</code>,{' '}
          <code>Master: spark://spark-master:7077</code>, and{' '}
          <code>Default parallelism: 4</code>. The parallelism comes from the two workers
          advertising two cores each.
        </p>
        <div className="doc-link-row">
          <a href={notebookUrl('00_spark_quickstart.ipynb')} target="_blank" rel="noopener noreferrer">
            <PlayCircle size={15} />
            Quickstart notebook
            <ExternalLink size={13} />
          </a>
          <a href={docUrl('03-jupyter.md')} target="_blank" rel="noopener noreferrer">
            <Terminal size={15} />
            JupyterLab guide
            <ExternalLink size={13} />
          </a>
        </div>
      </DocSection>

      <DocSection id="history-server" title="Inspect completed applications">
        <p>
          The History Server reads <code>file:///opt/spark-events</code>, which is the shared{' '}
          <code>events/</code> directory on the host. The defaults retain up to 50 applications
          and run a cleaner that removes logs older than 7 days.
        </p>
        <DocTable
          compact
          columns={['Setting', 'Value']}
          rows={[
            ['spark.eventLog.enabled', 'true'],
            ['spark.eventLog.dir', 'file:///opt/spark-events'],
            ['spark.history.fs.logDirectory', 'file:///opt/spark-events'],
            ['spark.history.retainedApplications', '50'],
            ['spark.history.fs.cleaner.maxAge', '7d'],
          ]}
        />
        <p>
          Notebook sessions also write event logs when they use the quickstart configuration.
          If the History Server looks empty, confirm that the application enabled event logging
          and wrote to the shared directory.
        </p>
      </DocSection>

      <DocSection id="stop-clean" title="Stop and clean up">
        <p>
          Stopping the stack keeps notebooks, data, and event logs because they live on the host.
        </p>
        <CodeBlock
          filename="terminal"
          code={`docker compose down

# Optional: remove generated outputs and event logs
make clean-output

# Start again later
docker compose up -d`}
        />
        <DocTable
          compact
          columns={['Command', 'Effect']}
          rows={[
            ['docker compose down', 'Stops and removes containers; host data is kept'],
            ['docker compose down -v', 'Also removes named volumes, if any are added later'],
            [
              'make clean-output',
              'Deletes data/output, data/warehouse, and event logs through a one-off container',
            ],
          ]}
        />
        <p>
          Generated Spark output is owned by UID 185. If deleting files from the host fails with a
          permission error, use <code>make clean-output</code> instead of <code>rm</code>.
        </p>
      </DocSection>

      <DocSection id="troubleshooting" title="Troubleshooting essentials">
        <p>
          Start with the container state and the service logs. The repository has a longer
          troubleshooting guide covering ports, worker registration, executor imports, driver
          networking, event logs, and permissions.
        </p>
        <DocTable
          columns={['Symptom', 'First checks']}
          rows={[
            [
              'Docker daemon is not running',
              'Start Docker, then confirm with docker info',
            ],
            [
              'Port already allocated',
              'Find the listener with ss -ltnp; change the host port or stop the conflicting service',
            ],
            [
              'No workers in the Master UI',
              'docker compose ps, worker logs, and name resolution from a worker',
            ],
            [
              'Notebook job hangs with zero executors',
              'Set spark.driver.host to jupyter and spark.driver.bindAddress to 0.0.0.0',
            ],
            [
              'ModuleNotFoundError in an executor',
              'Install the package in the Spark image, not only in Jupyter',
            ],
            [
              'History Server is empty',
              'Check event-log settings, the shared events/ directory, and file permissions',
            ],
            [
              'Permission denied under data/ or events/',
              'Use make clean-output; Spark containers run as UID 185',
            ],
          ]}
        />
        <div className="doc-icon-list">
          <div>
            <Info size={17} />
            <div>
              <strong>Health check</strong>
              <p>
                Run <code>docker compose ps</code>, inspect the master log, and curl the Master
                UI, History Server, and Jupyter endpoints before changing configuration.
              </p>
            </div>
          </div>
          <div>
            <MonitorPlay size={17} />
            <div>
              <strong>Full guide</strong>
              <p>
                <a href={docUrl('05-troubleshooting.md')} target="_blank" rel="noopener noreferrer">
                  Read the repository troubleshooting guide
                </a>{' '}
                for detailed symptoms and fixes.
              </p>
            </div>
          </div>
        </div>
        <div className="doc-link-row">
          <a href={docUrl('01-quickstart.md')} target="_blank" rel="noopener noreferrer">
            Quickstart guide
            <ExternalLink size={13} />
          </a>
          <a href={docUrl('02-running-jobs.md')} target="_blank" rel="noopener noreferrer">
            Running jobs
            <ExternalLink size={13} />
          </a>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
            Repository
            <ExternalLink size={13} />
          </a>
        </div>
      </DocSection>
    </div>
  );
}
