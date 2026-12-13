import React, { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CYAN, ChromeMat, DarkMat, GOLD, GlassMat, GoldMat, GroundGlow, ICE, SignalMat } from '../shared';
import { Env } from '../field/env';
import { useField, useScrollProgress } from '../field/useField';

/**
 * Small free-standing objects that belong to the page composition.
 *
 * Each kind is a different data-engineering idea drawn with the same material
 * language as the hero and the toolkit: smoked glass, chrome and one cyan
 * signal. They sit in open space beside text, never inside a frame.
 */

export type ArtifactKind =
  | 'lakehouse'
  | 'cluster'
  | 'columns'
  | 'merge'
  | 'socket'
  | 'btree'
  | 'signal';

function Rod({
  from,
  to,
  radius = 0.006,
  tone = CYAN,
  opacity = 0.55,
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

/** Smoked glass for the page objects: less mirror than the hero, so the
 *  object reads as a material on paper instead of a bright plastic toy. */
function Smoke({ opacity = 0.46 }: { opacity?: number }) {
  return (
    <meshPhysicalMaterial
      color="#93aebe"
      metalness={0.26}
      roughness={0.1}
      transparent
      opacity={opacity}
      clearcoat={0.6}
      clearcoatRoughness={0.16}
      envMapIntensity={1.05}
      side={THREE.DoubleSide}
      depthWrite={false}
    />
  );
}

function Edges({ size, opacity = 0.3 }: { size: [number, number, number]; opacity?: number }) {
  const geometry = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={CYAN} transparent opacity={opacity} />
    </lineSegments>
  );
}

function Node({
  position,
  radius = 0.055,
  chrome = true,
}: {
  position: [number, number, number];
  radius?: number;
  chrome?: boolean;
}) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      {chrome ? <ChromeMat roughness={0.08} /> : <SignalMat />}
    </mesh>
  );
}

/* -------------------------------------------------------------------------- */
/* Objects                                                                    */
/* -------------------------------------------------------------------------- */

/** RetailFlow: three medallion layers over one storage spine. */
function Lakehouse() {
  const layers = [
    { y: -0.62, w: 2.1, d: 1.3, op: 0.16 },
    { y: 0, w: 1.62, d: 1.02, op: 0.22 },
    { y: 0.58, w: 1.16, d: 0.74, op: 0.3 },
  ];

  return (
    <group rotation={[0.18, -0.4, 0]}>
      {layers.map((layer, index) => (
        <group key={layer.y} position={[0, layer.y, index * 0.06]}>
          <mesh position={[0, -0.075, 0]}>
            <boxGeometry args={[layer.w * 0.94, 0.07, layer.d * 0.94]} />
            <DarkMat roughness={0.34} />
          </mesh>
          <mesh>
            <boxGeometry args={[layer.w, 0.085, layer.d]} />
            <Smoke opacity={layer.op + 0.12} />
          </mesh>
          <Edges size={[layer.w, 0.085, layer.d]} opacity={0.5} />
          <mesh position={[0, 0, layer.d / 2 + 0.004]}>
            <boxGeometry args={[layer.w * 0.9, 0.012, 0.008]} />
            <SignalMat opacity={0.9} />
          </mesh>
        </group>
      ))}

      <mesh position={[-0.98, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 1.75, 12]} />
        <ChromeMat roughness={0.12} />
      </mesh>

      {layers.map((layer) => (
        <React.Fragment key={`link-${layer.y}`}>
          <Rod from={[-0.98, layer.y, 0]} to={[-0.98, layer.y, 0.18]} radius={0.004} />
          <Node position={[-0.98, layer.y, 0.2]} radius={0.038} chrome={false} />
        </React.Fragment>
      ))}
    </group>
  );
}

/** Spark-Docker: one shard, three executors, one scheduler. */
function Cluster() {
  const nodes = useMemo(() => {
    const list: Array<[number, number, number]> = [];
    for (let i = 0; i < 9; i += 1) {
      const angle = (i / 9) * Math.PI * 2;
      const radius = i % 2 === 0 ? 1.22 : 0.95;
      list.push([Math.cos(angle) * radius, Math.sin(angle * 2) * 0.34, Math.sin(angle) * radius]);
    }
    return list;
  }, []);

  return (
    <group rotation={[0.22, 0.2, 0]}>
      <mesh>
        <icosahedronGeometry args={[0.42, 1]} />
        <ChromeMat roughness={0.05} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.46, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.28} toneMapped={false} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.1, 0.005, 6, 128]} />
        <SignalMat opacity={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.5, 0]}>
        <torusGeometry args={[1.3, 0.003, 6, 128]} />
        <SignalMat opacity={0.22} />
      </mesh>

      {nodes.map((position, index) => (
        <React.Fragment key={index}>
          <Rod from={[0, 0, 0]} to={position} radius={0.003} opacity={0.26} />
          <Node position={position} radius={index % 3 === 0 ? 0.055 : 0.038} />
        </React.Fragment>
      ))}
    </group>
  );
}

/** SalesPulse: a small columnar store, one thin glass shelf. */
function Columns() {
  const bars = [
    { x: -0.9, h: 0.7 },
    { x: -0.45, h: 1.15 },
    { x: 0, h: 1.6 },
    { x: 0.45, h: 0.95 },
    { x: 0.9, h: 1.3 },
  ];

  return (
    <group position={[0, -0.1, 0]} rotation={[0.16, -0.34, 0]}>
      {bars.map((bar, index) => (
        <group key={bar.x} position={[bar.x, bar.h / 2 - 0.85, (index % 2) * 0.12 - 0.06]}>
          <mesh>
            <cylinderGeometry args={[0.085, 0.085, bar.h, 6]} />
            <Smoke opacity={0.4} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.09, 0.09, bar.h, 6]} />
            <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.16} toneMapped={false} />
          </mesh>
          <mesh position={[0, bar.h / 2 + 0.012, 0]}>
            <cylinderGeometry args={[0.086, 0.086, 0.012, 24]} />
            <ChromeMat roughness={0.14} />
          </mesh>
          <mesh position={[0, bar.h / 2 + 0.02, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.006, 16]} />
            <SignalMat opacity={0.9} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, -0.86, 0]}>
        <boxGeometry args={[2.5, 0.04, 0.9]} />
        <DarkMat roughness={0.34} />
      </mesh>
      <Edges size={[2.5, 0.04, 0.9]} opacity={0.5} />
    </group>
  );
}

/** MergeMate: two schemas resolve into one consolidated table. */
function Merge() {
  const left = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.8, 0.62, -0.3),
        new THREE.Vector3(-1.1, 0.55, 0),
        new THREE.Vector3(-0.45, 0.16, 0.12),
        new THREE.Vector3(-0.06, 0, 0),
      ]),
    [],
  );
  const right = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.85, -0.42, 0.34),
        new THREE.Vector3(-1.2, -0.3, 0.16),
        new THREE.Vector3(-0.5, -0.08, -0.08),
        new THREE.Vector3(-0.06, 0, 0),
      ]),
    [],
  );
  const out = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.1, 0, 0),
        new THREE.Vector3(0.8, 0.02, 0.05),
        new THREE.Vector3(1.45, -0.04, 0.18),
        new THREE.Vector3(1.9, 0, 0.22),
      ]),
    [],
  );

  const tubes = useMemo(
    () => ({
      left: new THREE.TubeGeometry(left, 60, 0.012, 5, false),
      right: new THREE.TubeGeometry(right, 60, 0.012, 5, false),
      out: new THREE.TubeGeometry(out, 60, 0.016, 5, false),
    }),
    [left, right, out],
  );

  return (
    <group rotation={[0.18, 0.35, 0]}>
      <mesh geometry={tubes.left}>
        <meshBasicMaterial color={CYAN} transparent opacity={0.7} toneMapped={false} />
      </mesh>
      <mesh geometry={tubes.right}>
        <meshBasicMaterial color={CYAN} transparent opacity={0.7} toneMapped={false} />
      </mesh>
      <mesh geometry={tubes.out}>
        <meshBasicMaterial color={CYAN} transparent opacity={0.95} toneMapped={false} />
      </mesh>

      <mesh>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <ChromeMat roughness={0.06} />
      </mesh>
      <mesh position={[1.95, 0, 0.22]}>
        <boxGeometry args={[0.5, 0.34, 0.5]} />
        <Smoke opacity={0.4} />
      </mesh>
      <mesh position={[1.95, 0, 0.22]}>
        <boxGeometry args={[0.42, 0.26, 0.42]} />
        <DarkMat roughness={0.36} />
      </mesh>
      <group position={[1.95, 0, 0.22]}>
        <Edges size={[0.5, 0.34, 0.5]} opacity={0.5} />
      </group>

      <Node position={[-1.85, 0.66, -0.32]} radius={0.05} />
      <Node position={[-1.88, -0.44, 0.36]} radius={0.05} />
      <Node position={[1.95, 0.19, 0.22]} radius={0.035} chrome={false} />
    </group>
  );
}

/** Termchat: two sockets, one open channel. */
function Socket() {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outer.current) outer.current.rotation.x = t * 0.16;
    if (inner.current) inner.current.rotation.y = -t * 0.2;
  });

  return (
    <group rotation={[0.3, 0.2, 0]}>
      <group ref={outer}>
        <mesh>
          <torusGeometry args={[0.78, 0.035, 12, 128]} />
          <ChromeMat roughness={0.08} />
        </mesh>
        <mesh position={[0.78, 0, 0]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <GlassMat opacity={0.4} />
        </mesh>
      </group>
      <group ref={inner} rotation={[0, 0, Math.PI / 2.4]}>
        <mesh>
          <torusGeometry args={[0.52, 0.022, 12, 128]} />
          <ChromeMat roughness={0.14} />
        </mesh>
      </group>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.02, 1.026, 96]} />
        <SignalMat opacity={0.32} />
      </mesh>
      {[0, 2.1, 4.2].map((angle) => (
        <Node
          key={angle}
          position={[Math.cos(angle) * 1.02, 0.3 + Math.sin(angle) * 0.1, Math.sin(angle) * 1.02]}
          radius={0.032}
          chrome={false}
        />
      ))}
    </group>
  );
}

/** Engineering notes: a B-tree, three levels, fan-out four. */
function BTree() {
  const levels = [1, 0.2, -0.5];
  const xs = [
    [0],
    [-0.95, 0.95],
    [-1.4, -0.5, 0.5, 1.4],
  ];
  const keys = [0.42, 0.34, 0.26];

  return (
    <group rotation={[0.14, 0.32, 0]} position={[0, 0.16, 0]}>
      {levels.map((y, level) =>
        xs[level].map((x, i) => (
          <group key={`${level}-${x}`} position={[x, y, (i % 2) * 0.16 - 0.08]}>
            <mesh>
              <boxGeometry args={[keys[level], keys[level] * 0.52, keys[level] * 0.62]} />
              <Smoke opacity={0.52} />
            </mesh>
            <mesh position={[0, -keys[level] * 0.255, 0]}>
              <boxGeometry args={[keys[level] * 0.9, keys[level] * 0.04, keys[level] * 0.54]} />
              <ChromeMat roughness={0.16} />
            </mesh>
            <Edges size={[keys[level], keys[level] * 0.52, keys[level] * 0.62]} opacity={0.9} />
            <mesh position={[0, keys[level] * 0.27, 0]}>
              <boxGeometry args={[keys[level] * 0.72, 0.006, keys[level] * 0.05]} />
              <GoldMat opacity={0.8} />
            </mesh>
          </group>
        )),
      )}

      {xs[0].flatMap((x) =>
        xs[1].map((child) => (
          <Rod
            key={`a-${x}-${child}`}
            from={[x, levels[0] - 0.16, 0]}
            to={[child, levels[1] + 0.14, 0]}
            radius={0.004}
            opacity={0.4}
          />
        )),
      )}
      {xs[1].flatMap((x, index) =>
        [xs[2][index * 2], xs[2][index * 2 + 1]].map((child) => (
          <Rod
            key={`b-${x}-${child}`}
            from={[x, levels[1] - 0.14, 0]}
            to={[child, levels[2] + 0.1, 0]}
            radius={0.004}
            opacity={0.4}
          />
        )),
      )}

      <mesh position={[0, levels[2] - 0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.72, 1.726, 96]} />
        <SignalMat opacity={0.24} />
      </mesh>
    </group>
  );
}

/** Contact: a wireframe signal field with one bright beacon. */
function Signal() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.elapsedTime * 0.06;
  });

  return (
    <group ref={group} rotation={[0.28, 0, 0]}>
      <mesh>
        <sphereGeometry args={[1.02, 48, 32]} />
        <Smoke opacity={0.28} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.05, 18, 12]} />
        <meshBasicMaterial color={ICE} wireframe transparent opacity={0.42} toneMapped={false} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.06, 0.006, 8, 128]} />
        <ChromeMat roughness={0.14} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0.7, 0]}>
        <torusGeometry args={[1.06, 0.004, 6, 128]} />
        <SignalMat opacity={0.5} />
      </mesh>
      <mesh position={[0.58, 0.62, 0.6]}>
        <sphereGeometry args={[0.055, 20, 20]} />
        <GoldMat />
      </mesh>
      <mesh position={[0.58, 0.62, 0.6]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshBasicMaterial color={GOLD} transparent opacity={0.12} toneMapped={false} />
      </mesh>
    </group>
  );
}

const OBJECTS: Record<ArtifactKind, React.ComponentType> = {
  lakehouse: Lakehouse,
  cluster: Cluster,
  columns: Columns,
  merge: Merge,
  socket: Socket,
  btree: BTree,
  signal: Signal,
};

const CAMERA: Record<ArtifactKind, { position: [number, number, number]; fov: number }> = {
  lakehouse: { position: [0, 0.5, 5.6], fov: 30 },
  cluster: { position: [0, 0.35, 5.4], fov: 30 },
  columns: { position: [0, 0.45, 5.4], fov: 30 },
  merge: { position: [0, 0.25, 7], fov: 32 },
  socket: { position: [0, 0.2, 5.2], fov: 30 },
  btree: { position: [0, 0.3, 5.6], fov: 30 },
  signal: { position: [0, 0.2, 5.4], fov: 30 },
};

function Spinner({ kind, scroll }: { kind: ArtifactKind; scroll: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const Object = OBJECTS[kind];

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      Math.sin(t * 0.22) * 0.16 + pointer.x * 0.28 + scroll.current * 0.32,
      3,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      pointer.y * 0.1,
      3,
      delta,
    );
    group.current.position.y = Math.sin(t * 0.8) * 0.035;
  });

  return (
    <group ref={group}>
      <GroundGlow radius={2.1} opacity={0.1} position={[0, -1.25, 0]} />
      <Object />
    </group>
  );
}

function Scene({
  kind,
  paused,
  compact,
  scroll,
}: {
  kind: ArtifactKind;
  paused: boolean;
  compact: boolean;
  scroll: React.MutableRefObject<number>;
}) {
  const camera = CAMERA[kind];

  return (
    <Canvas
      dpr={[1, compact ? 1.15 : 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.2 }}
      camera={camera}
      frameloop={paused ? 'never' : 'always'}
      style={{ touchAction: 'pan-y', pointerEvents: 'auto' }}
    >
      <Env intensity={1.4} />
      <hemisphereLight args={['#8ca6b8', '#101419', 1]} />
      <directionalLight position={[3.5, 5, 4]} intensity={2.8} color="#e8edf2" />
      <directionalLight position={[-4, 1.5, -3]} intensity={1.8} color="#8ca6b8" />
      <directionalLight position={[0, 0.5, 6]} intensity={1} color="#e8edf2" />
      <pointLight position={[1.4, -0.4, 3]} intensity={6} distance={9} color="#c5a875" />
      <Spinner kind={kind} scroll={scroll} />
    </Canvas>
  );
}

export function Artifact({
  kind,
  className = '',
  caption,
}: {
  kind: ArtifactKind;
  className?: string;
  caption?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { live, inView, compact } = useField(ref);
  const scroll = useScrollProgress(ref);

  return (
    <div className={`artifact artifact--${kind} ${className}`} ref={ref} aria-hidden="true">
      {live && inView ? (
        <div className="artifact-canvas">
          <Suspense fallback={null}>
            <Scene kind={kind} paused={false} compact={compact} scroll={scroll} />
          </Suspense>
        </div>
      ) : (
        <div className={`artifact-fallback artifact-fallback--${kind}`}>
          <span />
          <span />
          <span />
        </div>
      )}
      {caption ? <p className="artifact-caption">{caption}</p> : null}
    </div>
  );
}
