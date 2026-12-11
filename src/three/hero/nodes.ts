/**
 * The six parts of the hero platform. Geometry positions live here so the
 * canvas and the DOM catalogue read the same source.
 */

export type NodeKey = 'sources' | 'stream' | 'compute' | 'model' | 'lakehouse' | 'serve';

export interface HeroNode {
  key: NodeKey;
  index: string;
  label: string;
  title: string;
  note: string;
  role: string;
  position: [number, number, number];
  radius: number;
  tag?: [number, number, number];
}

export const HERO_NODES: HeroNode[] = [
  {
    key: 'sources',
    index: '01',
    label: 'Sources',
    title: 'Landed sources',
    note: 'CSV · JSON · Parquet',
    role: 'Files, API payloads and exports land here. Each source keeps its own schema until ingestion checks types and drift.',
    position: [-2.05, -0.12, 0.85],
    radius: 0.78,
    tag: [0, 1.05, 0],
  },
  {
    key: 'stream',
    index: '02',
    label: 'Event log',
    title: 'Event stream',
    note: 'Topics · partitions',
    role: 'A Kafka-style log keeps order and click events in partitions. Consumers read at their own pace, so a slow report never blocks checkout.',
    position: [-1.65, 1.26, -1.4],
    radius: 0.62,
    tag: [0.22, 0.78, 0],
  },
  {
    key: 'compute',
    index: '03',
    label: 'Compute cluster',
    title: 'Distributed compute',
    note: 'Partitions · executors',
    role: 'Spark splits the work across executors. Joins, casts and aggregations run in parallel, then write partitioned Parquet.',
    position: [-0.52, 0.12, -0.05],
    radius: 0.92,
    tag: [0, 1.18, 0],
  },
  {
    key: 'model',
    index: '04',
    label: 'dbt models',
    title: 'Tested models',
    note: 'Staging · marts',
    role: 'Staging, intermediate and mart models carry tests. A failing test stops the publish step before an analyst sees the table.',
    position: [0.85, -0.1, 0.9],
    radius: 0.72,
    tag: [-0.3, 0.66, 0],
  },
  {
    key: 'lakehouse',
    index: '05',
    label: 'Lakehouse',
    title: 'Lakehouse storage',
    note: 'Parquet · snapshots',
    role: 'Parquet files plus a table log. ACID updates, snapshots and time travel, on storage that stays cheap.',
    position: [1.72, -0.15, -0.68],
    radius: 0.85,
    tag: [0.28, 1.44, 0],
  },
  {
    key: 'serve',
    index: '06',
    label: 'Serving layer',
    title: 'Serving layer',
    note: 'SQL · Streamlit',
    role: 'Dashboards and SQL extracts read the marts. The operational view shows freshness, volume and failed checks.',
    position: [2.12, 1.14, 0.4],
    radius: 0.75,
    tag: [-0.12, 1.18, 0],
  },
];

export const NODE_MAP = Object.fromEntries(HERO_NODES.map((node) => [node.key, node])) as Record<
  NodeKey,
  HeroNode
>;

