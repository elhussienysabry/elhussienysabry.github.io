import React, { Suspense, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN, ChromeMat, DarkMat, GlassMat, GroundGlow, SignalMat, Tag } from '../shared';
import { Env } from '../field/env';
import { useField } from '../field/useField';

/**
 * Two small sculptures that sit on the page, not in a frame.
 *
 * `engine`  — a storage engine: a chrome platter, a stack of glass pages, a
 *             page index above, and a write-ahead log beside it. Three parts
 *             answer the pointer.
 * `plan`    — a query plan: a tree of chrome nodes joined by cyan edges, the
 *             shape of a join order reading from leaves to root.
 */

type Kind = 'engine' | 'plan';

const ENGINE_PARTS: Record<string, string> = {
  log: 'WRITE-AHEAD LOG · full write before the page touches disk',
  pages: 'PAGE · 8 kB units moved between memory and disk',
  index: 'INDEX · ordered keys, so a lookup skips a full scan',
};

const PLAN_PARTS: Record<string, string> = {
  root: 'ROOT · final aggregate',
  join: 'JOIN · build side, then probe',
  scan: 'SCAN · partitioned Parquet',
};

function Edges({ size, opacity = 0.4 }: { size: [number, number, number]; opacity?: number }) {
  const geometry = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={CYAN} transparent opacity={opacity} />
    </lineSegments>
  );
}

function Rod({
  from,
  to,
  radius = 0.006,
  tone = CYAN,
  opacity = 0.6,
}: {
  from: [number, number, number];
  to: [number, number, number];
  radius?: number;
  tone?: string;
  opacity?: number;
}) {
  const { position, rotation, length } = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const dir = end.clone().sub(start);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize(),
    );
    const euler = new THREE.Euler().setFromQuaternion(quaternion);
    return {
      position: [mid.x, mid.y, mid.z] as [number, number, number],
      rotation: [euler.x, euler.y, euler.z] as [number, number, number],
      length: dir.length(),
    };
  }, [from, to]);

  return (
    <mesh position={position} rotation={rotation}>
      <cylinderGeometry args={[radius, radius, length, 6]} />
      <meshBasicMaterial color={tone} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  );
}

function Part({
  id,
  position,
  hovered,
  onHover,
  label,
  children,
}: {
  id: string;
  position: [number, number, number];
  hovered: string | null;
  onHover: (id: string | null) => void;
  label: string;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  const active = hovered === id;

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.scale.setScalar(THREE.MathUtils.damp(ref.current.scale.x, active ? 1.06 : 1, 7, delta));
  });

  return (
    <group position={position}>
      <group
        ref={ref}
        onPointerOver={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHover(id);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHover(null);
          document.body.style.cursor = '';
        }}
      >
        {children}
        {active ? <Tag code="SRC" label={label} position={[0, 0.78, 0]} scale={0.55} /> : null}
      </group>
    </group>
  );
}

function Engine({
  hovered,
  onHover,
}: {
  hovered: string | null;
  onHover: (id: string | null) => void;
}) {
  const platter = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (platter.current) platter.current.rotation.y = state.clock.elapsedTime * 0.14;
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Chrome platter: the disk surface the engine reads. */}
      <group ref={platter}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.18, 0.028, 12, 128]} />
          <ChromeMat roughness={0.06} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.02]}>
          <torusGeometry args={[1.02, 0.006, 8, 128]} />
          <SignalMat opacity={0.45} />
        </mesh>
      </group>

      <Part id="pages" position={[0, -0.32, 0]} hovered={hovered} onHover={onHover} label="PAGES">
        {[0, 0.16, 0.32, 0.48].map((y, i) => (
          <group key={y} position={[0, y, 0]} rotation={[0, i * 0.14 - 0.2, 0]}>
            <mesh>
              <boxGeometry args={[0.92, 0.05, 0.64]} />
              <GlassMat opacity={i === 3 ? 0.4 : 0.22} />
            </mesh>
            <Edges size={[0.92, 0.05, 0.64]} opacity={0.28} />
          </group>
        ))}
      </Part>

      <Part id="index" position={[0, 1.28, 0]} hovered={hovered} onHover={onHover} label="INDEX">
        {[
          [0, 0, 0],
          [-0.42, -0.34, 0.06],
          [0.42, -0.34, -0.06],
          [-0.66, -0.66, 0.04],
          [-0.2, -0.66, -0.04],
          [0.2, -0.66, 0.04],
          [0.66, -0.66, -0.04],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[i === 0 ? 0.075 : 0.05, 16, 16]} />
            {i === 0 ? <SignalMat /> : <ChromeMat roughness={0.1} />}
          </mesh>
        ))}
        {[
          [0, 0, 0, -0.42, -0.34, 0.06],
          [0, 0, 0, 0.42, -0.34, -0.06],
          [-0.42, -0.34, 0.06, -0.66, -0.66, 0.04],
          [-0.42, -0.34, 0.06, -0.2, -0.66, -0.04],
          [0.42, -0.34, -0.06, 0.2, -0.66, 0.04],
          [0.42, -0.34, -0.06, 0.66, -0.66, -0.04],
        ].map(([ax, ay, az, bx, by, bz], i) => (
          <Rod key={i} from={[ax, ay, az]} to={[bx, by, bz]} radius={0.005} opacity={0.7} />
        ))}
      </Part>

      <Part id="log" position={[-1.06, 0.18, 0.5]} hovered={hovered} onHover={onHover} label="WAL">
        <mesh>
          <cylinderGeometry args={[0.11, 0.11, 0.94, 24]} />
          <GlassMat opacity={0.34} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.042, 0.042, 0.98, 16]} />
          <ChromeMat roughness={0.14} />
        </mesh>
        {[-0.3, -0.1, 0.1, 0.3].map((y) => (
          <mesh key={y} position={[0, y, 0.12]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.16, 0.006, 0.006]} />
            <SignalMat opacity={0.8} />
          </mesh>
        ))}
      </Part>
    </group>
  );
}

function Plan({
  hovered,
  onHover,
}: {
  hovered: string | null;
  onHover: (id: string | null) => void;
}) {
  const nodes = useMemo(
    () => ({
      root: [0, 1.05, 0] as [number, number, number],
      join: [0, 0.35, 0.12] as [number, number, number],
      left: [-0.72, -0.42, -0.1] as [number, number, number],
      right: [0.72, -0.42, 0.16] as [number, number, number],
      l1: [-1.05, -1.12, 0.1] as [number, number, number],
      l2: [-0.42, -1.12, -0.12] as [number, number, number],
      r1: [0.42, -1.12, 0.2] as [number, number, number],
      r2: [1.05, -1.12, -0.06] as [number, number, number],
    }),
    [],
  );

  const groups: Array<{ id: string; key: keyof typeof nodes; label: string }> = [
    { id: 'root', key: 'root', label: 'ROOT' },
    { id: 'join', key: 'join', label: 'JOIN' },
    { id: 'scan', key: 'left', label: 'SCAN' },
  ];

  return (
    <group position={[0, 0.1, 0]}>
      {Object.entries(nodes).map(([key, position]) => {
        const isRoot = key === 'root';
        const isJoin = key === 'join';
        return (
          <mesh key={key} position={position}>
            <icosahedronGeometry args={[isRoot ? 0.09 : isJoin ? 0.075 : 0.045, isRoot ? 1 : 0]} />
            {isRoot || isJoin ? <ChromeMat roughness={0.06} /> : <DarkMat />}
          </mesh>
        );
      })}

      {[
        ['root', 'join'],
        ['join', 'left'],
        ['join', 'right'],
        ['left', 'l1'],
        ['left', 'l2'],
        ['right', 'r1'],
        ['right', 'r2'],
      ].map(([a, b]) => (
        <Rod key={`${a}-${b}`} from={nodes[a as keyof typeof nodes]} to={nodes[b as keyof typeof nodes]} radius={0.006} opacity={0.55} />
      ))}

      {groups.map((entry) => (
        <Part
          key={entry.id}
          id={entry.id}
          position={nodes[entry.key]}
          hovered={hovered}
          onHover={onHover}
          label={entry.label}
        >
          <mesh>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
      ))}

      <mesh position={[0, -1.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.3, 1.308, 96]} />
        <SignalMat opacity={0.35} />
      </mesh>
    </group>
  );
}

function AnimatedGroup({
  kind,
  hovered,
  onHover,
}: {
  kind: Kind;
  hovered: string | null;
  onHover: (id: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const tilt = pointer.y * 0.08;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      Math.sin(t * 0.16) * 0.2 + pointer.x * 0.22,
      3,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, tilt, 3, delta);
    group.current.position.y = Math.sin(t * 0.7) * 0.03;
  });

  return (
    <group ref={group}>
      <GroundGlow radius={kind === 'engine' ? 2.2 : 1.8} opacity={0.12} position={[0, kind === 'engine' ? -1.1 : -1.8, 0]} />
      {kind === 'engine' ? (
        <Engine hovered={hovered} onHover={onHover} />
      ) : (
        <Plan hovered={hovered} onHover={onHover} />
      )}
    </group>
  );
}

function Scene({
  kind,
  hovered,
  onHover,
  paused,
  compact,
}: {
  kind: Kind;
  hovered: string | null;
  onHover: (id: string | null) => void;
  paused: boolean;
  compact: boolean;
}) {
  return (
    <Canvas
      dpr={[1, compact ? 1.2 : 1.7]}
      shadows={false}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.15 }}
      camera={{ position: [0, 0.35, kind === 'engine' ? 5.4 : 6], fov: kind === 'engine' ? 32 : 34 }}
      frameloop={paused ? 'never' : 'always'}
      style={{ touchAction: 'pan-y', pointerEvents: 'auto' }}
      onPointerMissed={() => onHover(null)}
    >
      <Env intensity={1.1} />
      <hemisphereLight args={['#8ca6b8', '#101419', 0.8]} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} color="#e8edf2" />
      <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#8ca6b8" />
      <pointLight position={[1.6, 0.4, 2.6]} intensity={4.5} distance={8} color="#c5a875" />
      <AnimatedGroup kind={kind} hovered={hovered} onHover={onHover} />
    </Canvas>
  );
}

export function Sculpture({
  kind,
  className = '',
}: {
  kind: Kind;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { live, inView, compact } = useField(ref);
  const [hovered, setHovered] = useState<string | null>(null);

  const parts = kind === 'engine' ? ENGINE_PARTS : PLAN_PARTS;
  const caption = hovered ? parts[hovered] : null;

  return (
    <div className={`sculpture ${className}`} ref={ref} aria-hidden="true">
      {live && inView ? (
        <div className="sculpture-canvas">
          <Suspense fallback={null}>
            <Scene kind={kind} hovered={hovered} onHover={setHovered} paused={false} compact={compact} />
          </Suspense>
        </div>
      ) : (
        <div className="artifact-fallback" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      <p className="sculpture-caption" data-on={caption ? 'true' : 'false'}>
        {caption ??
          (kind === 'engine'
            ? 'Storage engine · page, index, log'
            : 'Query plan · scan, join, aggregate')}
      </p>
    </div>
  );
}
