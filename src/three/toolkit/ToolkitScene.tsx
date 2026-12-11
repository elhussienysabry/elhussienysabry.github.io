import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { toolkitLayers } from '@/data/toolkit';
import { COPPER, Flow, Halo, Tag, Trace, VERDIGRIS } from '../shared';
import { makeGridTexture, makeShadowTexture } from '../textures';

/**
 * The toolkit as one stack of nine infrastructure layers. Scroll moves the
 * camera through the stack; the layer nearest the reading line lights up.
 * Every technology is its own pointer target: hover identifies it, click
 * selects it and the camera settles on its dock.
 */

type ArtKind = 'cube' | 'disc' | 'logs' | 'cluster' | 'dag' | 'faces' | 'container' | 'cloud' | 'layers';

interface DockItem {
  name: string;
  kind: ArtKind;
  x: number;
  z: number;
}

interface Dock {
  index: number;
  y: number;
  short: string;
  number: string;
  items: DockItem[];
}

const SPACING = 1.32;
const TOP = 5.35;

const DOCK_GROUPS: Array<{ short: string; items: Array<Omit<DockItem, 'z'> & { z?: number }> }> = [
  {
    short: 'Ingestion',
    items: [
      { name: 'Python', kind: 'cube', x: -0.48, z: 0.32 },
      { name: 'SQL', kind: 'disc', x: 0.42, z: 0.18 },
    ],
  },
  { short: 'Streaming', items: [{ name: 'Apache Kafka', kind: 'logs', x: 0, z: 0 }] },
  {
    short: 'Processing',
    items: [
      { name: 'Apache Spark', kind: 'cluster', x: -0.32, z: 0 },
      { name: 'PySpark', kind: 'cube', x: 0.55, z: 0.4 },
    ],
  },
  { short: 'Orchestration', items: [{ name: 'Apache Airflow', kind: 'dag', x: 0, z: 0 }] },
  {
    short: 'Storage',
    items: [
      { name: 'PostgreSQL', kind: 'disc', x: -0.42, z: 0.1 },
      { name: 'DuckDB', kind: 'faces', x: 0.5, z: -0.18 },
    ],
  },
  { short: 'Transformation', items: [{ name: 'dbt', kind: 'faces', x: 0, z: 0 }] },
  { short: 'Cloud', items: [{ name: 'Azure Data Lake Storage Gen2', kind: 'cloud', x: 0, z: 0 }] },
  {
    short: 'Lakehouse',
    items: [
      { name: 'Apache Iceberg', kind: 'layers', x: -0.35, z: 0.05 },
      { name: 'Databricks', kind: 'cluster', x: 0.52, z: 0.3 },
    ],
  },
  { short: 'Operations', items: [{ name: 'Docker', kind: 'container', x: 0, z: 0 }] },
];

const DOCKS: Dock[] = DOCK_GROUPS.map((group, index) => ({
  index,
  y: TOP - index * SPACING,
  short: group.short,
  number: toolkitLayers[index]?.number ?? String(index + 1).padStart(2, '0'),
  items: group.items.map((item) => ({ ...item, z: item.z ?? 0 })),
}));

export const TOOLKIT_DOCK_COUNT = DOCKS.length;

/* -------------------------------------------------------------------------- */
/* Art                                                                        */
/* -------------------------------------------------------------------------- */

function Edges({ size, tone = '#efe9d9', opacity = 0.2 }: { size: [number, number, number]; tone?: string; opacity?: number }) {
  const geometry = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={tone} transparent opacity={opacity} />
    </lineSegments>
  );
}

function Art({ kind, active }: { kind: ArtKind; active: boolean }) {
  const spin = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (spin.current) spin.current.rotation.y = state.clock.elapsedTime * (active ? 0.6 : 0.18);
  });

  if (kind === 'cube') {
    return (
      <group>
        <mesh rotation={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[0.38, 0.38, 0.38]} />
          <meshStandardMaterial color="#38453c" metalness={0.35} roughness={0.34} />
        </mesh>
        <Edges size={[0.38, 0.38, 0.38]} tone={COPPER} opacity={0.55} />
      </group>
    );
  }

  if (kind === 'disc') {
    return (
      <group>
        {[0, 0.13, 0.26].map((y, i) => (
          <mesh key={y} position={[0, y * 0.72, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 0.11, 28]} />
            <meshStandardMaterial color={i === 2 ? '#4a554b' : '#2a2920'} metalness={0.55} roughness={0.32} />
          </mesh>
        ))}
        <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.006, 6, 40]} />
          <meshBasicMaterial color={COPPER} toneMapped={false} />
        </mesh>
      </group>
    );
  }

  if (kind === 'logs') {
    return (
      <group>
        {[-0.24, 0, 0.24].map((x, i) => (
          <group key={x} position={[x, 0, (i % 2) * 0.12 - 0.06]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.055, 0.055, 0.52, 12]} />
              <meshStandardMaterial color={i === 1 ? '#4c5a50' : '#242a22'} metalness={0.45} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.28, 0]}>
              <sphereGeometry args={[0.022, 10, 10]} />
              <meshBasicMaterial color={i === 1 ? COPPER : VERDIGRIS} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (kind === 'cluster') {
    return (
      <group>
        <mesh castShadow>
          <icosahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial color="#a8552f" emissive="#d9714d" emissiveIntensity={active ? 1.5 : 0.8} roughness={0.3} metalness={0.35} />
        </mesh>
        <group ref={spin}>
          {Array.from({ length: 4 }).map((_, i) => {
            const angle = (i / 4) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(angle) * 0.38, (i % 2 === 0 ? 1 : -1) * 0.1, Math.sin(angle) * 0.38]}>
                <boxGeometry args={[0.1, 0.1, 0.1]} />
                <meshStandardMaterial color="#333026" metalness={0.55} roughness={0.35} />
              </mesh>
            );
          })}
        </group>
      </group>
    );
  }

  if (kind === 'dag') {
    const nodes: Array<[number, number, number]> = [
      [-0.38, 0.04, 0],
      [-0.05, 0.2, 0.1],
      [0.28, 0.08, -0.1],
      [0.44, 0.24, 0.16],
    ];
    return (
      <group>
        {nodes.map(([x, y, z], i) => (
          <group key={i} position={[x, y, z]}>
            <mesh castShadow>
              <sphereGeometry args={[i === 3 ? 0.055 : 0.045, 14, 14]} />
              <meshStandardMaterial
                color={i === 3 ? '#4c5a50' : '#2c2b21'}
                emissive={i === 3 ? COPPER : '#000000'}
                emissiveIntensity={i === 3 ? 0.5 : 0}
                roughness={0.35}
              />
            </mesh>
          </group>
        ))}
        {nodes.slice(0, 3).map(([x, y, z], i) => {
          const [nx, ny, nz] = nodes[i + 1];
          const start = new THREE.Vector3(x, y, z);
          const end = new THREE.Vector3(nx, ny, nz);
          const mid = start.clone().add(end).multiplyScalar(0.5);
          const length = start.distanceTo(end);
          const angle = Math.atan2(end.z - start.z, end.x - start.x);
          return (
            <mesh key={`rod-${i}`} position={mid} rotation={[0, -angle, Math.PI / 2 - Math.atan2(end.y - start.y, Math.hypot(end.x - start.x, end.z - start.z))]}>
              <cylinderGeometry args={[0.006, 0.006, length, 6]} />
              <meshBasicMaterial color={COPPER} transparent opacity={0.6} toneMapped={false} />
            </mesh>
          );
        })}
        <mesh position={[0.03, 0.02, 0.06]}>
          <boxGeometry args={[1.02, 0.012, 0.55]} />
          <meshStandardMaterial color="#1d1c15" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>
    );
  }

  if (kind === 'faces') {
    return (
      <group>
        {[-0.22, 0.02, 0.26].map((x, i) => (
          <group key={x} position={[x, 0.1, i * 0.07 - 0.07]} rotation={[0, i * 0.16 - 0.16, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.2, 0.44 + i * 0.05, 0.02]} />
              <meshStandardMaterial color={i === 2 ? '#4a554b' : '#2c2b21'} metalness={0.35} roughness={0.4} />
            </mesh>
            <mesh position={[0, (0.44 + i * 0.05) / 2 - 0.01, 0.012]}>
              <boxGeometry args={[0.2, 0.006, 0.004]} />
              <meshBasicMaterial color={COPPER} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    );
  }

  if (kind === 'container') {
    return (
      <group>
        <mesh castShadow>
          <boxGeometry args={[0.4, 0.42, 0.4]} />
          <meshStandardMaterial color="#2b2a21" metalness={0.45} roughness={0.36} />
        </mesh>
        <Edges size={[0.4, 0.42, 0.4]} tone={COPPER} opacity={0.6} />
        <mesh>
          <boxGeometry args={[0.24, 0.26, 0.24]} />
          <meshStandardMaterial color="#46524a" metalness={0.3} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  if (kind === 'cloud') {
    return (
      <group>
        {[
          [-0.3, 0.02, 0.06],
          [0.16, 0.16, -0.12],
          [0.36, 0.02, 0.22],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <boxGeometry args={[0.24, 0.1, 0.24]} />
            <meshStandardMaterial color={i === 1 ? '#4a554b' : '#2a2920'} metalness={0.5} roughness={0.34} />
          </mesh>
        ))}
        <mesh position={[0.1, 0.34, 0.05]}>
          <sphereGeometry args={[0.026, 12, 12]} />
          <meshBasicMaterial color={COPPER} toneMapped={false} />
        </mesh>
      </group>
    );
  }

  // layers: lakehouse table format
  return (
    <group>
      {[0, 0.13, 0.26].map((y, i) => (
        <group key={y} position={[0, y * 0.8, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.66, 0.05, 0.46]} />
            <meshStandardMaterial color={i === 2 ? '#46524a' : '#23221a'} metalness={0.45} roughness={0.34} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.68, 0.008, 0.48]} />
            <meshBasicMaterial color={i === 2 ? COPPER : '#efe9d9'} transparent opacity={i === 2 ? 0.8 : 0.12} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Dock and item                                                              */
/* -------------------------------------------------------------------------- */

function TechItem({
  item,
  hovered,
  selected,
  onHover,
  onSelect,
}: {
  item: DockItem;
  hovered: string | null;
  selected: string | null;
  onHover: (name: string | null) => void;
  onSelect: (name: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const active = hovered === item.name || selected === item.name;
  const short = item.name.split(' ')[0];

  useFrame((state, delta) => {
    if (!group.current) return;
    const target = active ? 1.12 : 1;
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, target, 7, delta));
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      active ? 0.1 + Math.sin(state.clock.elapsedTime * 1.8) * 0.012 : 0.04,
      6,
      delta,
    );
  });

  return (
    <group position={[item.x, 0.08, item.z]}>
      <Halo radius={0.3} active={active} position={[0, 0, 0]} />
      <group
        ref={group}
        onPointerOver={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHover(item.name);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHover(null);
          document.body.style.cursor = '';
        }}
        onClick={(event: ThreeEvent<MouseEvent>) => {
          event.stopPropagation();
          onSelect(selected === item.name ? null : item.name);
        }}
      >
        <group scale={1.5}>
          <Art kind={item.kind} active={active} />
        </group>
        {active ? <Tag code="TECH" label={short.toUpperCase()} position={[0, 0.62, 0]} scale={0.62} /> : null}
      </group>
    </group>
  );
}

function DockNode({
  dock,
  active,
  hovered,
  selected,
  onHover,
  onSelect,
}: {
  dock: Dock;
  active: boolean;
  hovered: string | null;
  selected: string | null;
  onHover: (name: string | null) => void;
  onSelect: (name: string | null) => void;
}) {
  const outline = useRef<THREE.LineBasicMaterial>(null);
  const glow = useRef<THREE.MeshBasicMaterial>(null);
  const grid = useMemo(() => makeGridTexture(10, 'rgba(237, 231, 217, 0.12)', false), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2.1, 0.07, 2.1)), []);

  useFrame((_, delta) => {
    if (outline.current) {
      outline.current.opacity = THREE.MathUtils.damp(outline.current.opacity, active ? 0.95 : 0.22, 5, delta);
    }
    if (glow.current) {
      glow.current.opacity = THREE.MathUtils.damp(glow.current.opacity, active ? 0.07 : 0, 5, delta);
    }
  });

  return (
    <group position={[0, dock.y, 0]}>
      <mesh receiveShadow castShadow>
        <boxGeometry args={[2.1, 0.07, 2.1]} />
        <meshStandardMaterial color="#1c1b14" metalness={0.55} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.037, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.04, 2.04]} />
        <meshBasicMaterial map={grid ?? undefined} transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.041, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.04, 2.04]} />
        <meshBasicMaterial ref={glow} color={COPPER} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>

      <lineSegments geometry={edges}>
        <lineBasicMaterial ref={outline} color={COPPER} transparent opacity={0.22} />
      </lineSegments>

      <Tag code={dock.number} label={dock.short.toUpperCase()} position={[-0.55, 0.3, 0.98]} scale={0.55} dim={!active} />

      {dock.items.map((item) => (
        <TechItem
          key={item.name}
          item={item}
          hovered={hovered}
          selected={selected}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Spine and camera                                                           */
/* -------------------------------------------------------------------------- */

function Spine({ docks }: { docks: Dock[] }) {
  const top = docks[0].y + 0.45;
  const bottom = docks[docks.length - 1].y - 0.45;
  return (
    <group position={[-1.24, 0, -1.24]}>
      <mesh position={[0, (top + bottom) / 2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, top - bottom, 8]} />
        <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.3} />
      </mesh>
      {docks.map((dock) => (
        <mesh key={dock.index} position={[0, dock.y, 0]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color={COPPER} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Beams({ docks, active }: { docks: Dock[]; active: number }) {
  const curves = useMemo(
    () =>
      docks.slice(0, -1).map((dock) => {
        const start = new THREE.Vector3(1.24, dock.y + 0.05, 1.24);
        const end = new THREE.Vector3(1.24, dock.y - SPACING - 0.05, 1.24);
        return { curve: new THREE.CatmullRomCurve3([start, end]), from: dock.index, to: dock.index + 1 };
      }),
    [docks],
  );

  return (
    <group>
      {curves.map((entry) => {
        const on = active === entry.from || active === entry.to;
        return (
          <group key={entry.from}>
            <Trace curve={entry.curve} active={on} radius={0.008} />
            <Flow curve={entry.curve} count={5} speed={0.05} active={on} size={0.03} />
          </group>
        );
      })}
    </group>
  );
}

function Rig({
  docks,
  active,
  compact,
  scrollRef,
}: {
  docks: Dock[];
  active: number;
  compact: boolean;
  scrollRef: React.MutableRefObject<number>;
}) {
  const { camera, gl } = useThree();
  const look = useRef(new THREE.Vector3(0, docks[0].y, 0));
  const orbit = useRef(0);
  const drag = useRef({ on: false, x: 0 });

  useEffect(() => {
    const canvas = gl.domElement;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      drag.current = { on: true, x: event.clientX };
    };
    const move = (event: PointerEvent) => {
      if (!drag.current.on) return;
      const dx = event.clientX - drag.current.x;
      drag.current.x = event.clientX;
      orbit.current = THREE.MathUtils.clamp(orbit.current - dx * 0.004, -0.5, 0.5);
    };
    const up = () => {
      drag.current.on = false;
    };
    canvas.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => {
      canvas.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const dockY = docks[THREE.MathUtils.clamp(active, 0, docks.length - 1)].y;
    const raw = THREE.MathUtils.clamp((scrollRef.current - 0.06) / 0.16, 0, 1);
    const zoom = compact ? 1 : raw;

    const targetY = dockY + (compact ? -0.55 : -0.18);
    look.current.lerp(new THREE.Vector3(0, targetY, 0), 1 - Math.exp(-3.4 * delta));

    const distance = THREE.MathUtils.lerp(compact ? 8.5 : 9.8, 7.8, zoom);
    const offset = new THREE.Vector3(
      (compact ? 2.0 : 2.4) + state.pointer.x * 0.3,
      (compact ? 1.0 : 0.75) - state.pointer.y * 0.2,
      distance,
    );
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit.current + state.pointer.x * 0.07);

    const desired = look.current.clone().add(offset);
    camera.position.lerp(desired, 1 - Math.exp(-3.2 * delta));
    camera.lookAt(look.current);
  });

  return null;
}

function Lights() {
  const sweep = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!sweep.current) return;
    const angle = state.clock.elapsedTime * 0.22;
    sweep.current.position.set(Math.cos(angle) * 4, 3, Math.sin(angle) * 4);
  });
  return (
    <>
      <hemisphereLight args={['#8a8168', '#0a0a07', 1.05]} />
      <directionalLight position={[5, 7, 6]} intensity={2.4} color="#fff0d8" castShadow />
      <directionalLight position={[-5, 3, -5]} intensity={1.5} color="#a9c7bb" />
      <pointLight ref={sweep} color="#c3703f" intensity={26} distance={16} decay={2} />
    </>
  );
}

function Floor() {
  const grid = useMemo(() => makeGridTexture(14, 'rgba(237, 231, 217, 0.12)', true), []);
  const shadow = useMemo(() => makeShadowTexture(), []);
  return (
    <group position={[0, DOCKS[DOCKS.length - 1].y - 0.85, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[13, 13]} />
        <meshStandardMaterial color="#0f0f0b" metalness={0.2} roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshBasicMaterial map={grid ?? undefined} transparent opacity={0.45} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[6, 6]} />
        <meshBasicMaterial map={shadow ?? undefined} transparent opacity={0.75} depthWrite={false} />
      </mesh>
    </group>
  );
}

export function ToolkitScene({
  active,
  selected,
  hovered,
  onHover,
  onSelect,
  scrollRef,
  paused = false,
  compact = false,
}: {
  active: number;
  selected: string | null;
  hovered: string | null;
  onHover: (name: string | null) => void;
  onSelect: (name: string | null) => void;
  scrollRef: React.MutableRefObject<number>;
  paused?: boolean;
  compact?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, compact ? 1.2 : 1.65]}
      shadows={!compact}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.12 }}
      camera={{ position: [5.0, 1.4, 12.6], fov: 34, near: 0.1, far: 60 }}
      frameloop={paused ? 'never' : 'always'}
      style={{ touchAction: 'pan-y' }}
      onPointerMissed={() => onSelect(null)}
    >
      <color attach="background" args={['#0d0d09']} />
      <fog attach="fog" args={['#0d0d09', 9, 24]} />
      <Lights />
      <Rig docks={DOCKS} active={active} compact={compact} scrollRef={scrollRef} />
      <Spine docks={DOCKS} />
      <Beams docks={DOCKS} active={active} />
      {DOCKS.map((dock) => (
        <DockNode
          key={dock.index}
          dock={dock}
          active={dock.index === active}
          hovered={hovered}
          selected={selected}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
      <Floor />
    </Canvas>
  );
}
