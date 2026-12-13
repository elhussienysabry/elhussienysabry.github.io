import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { makeChartTexture } from '../textures';
import { CYAN, ChromeMat, DarkMat, Flow, GlassMat, GroundGlow, Halo, SignalMat, Tag, Trace } from '../shared';
import { Env } from '../field/env';
import { NODE_MAP, type HeroNode, type NodeKey } from './nodes';

/**
 * The hero as a working data platform, built from smoked glass and chrome and
 * left floating on the page. There is no frame, no floor and no dark panel:
 * the parts sit in the same paper space as the headline, and the camera is
 * low enough that the model overlaps the type.
 *
 * Every part is a real pointer target. Hover names it, click focuses the
 * camera and opens the note. Particles travel the actual pipeline curves.
 */

/* -------------------------------------------------------------------------- */
/* Small building blocks                                                      */
/* -------------------------------------------------------------------------- */

function Slab({
  size,
  position,
  rotation,
  opacity = 0.22,
  tone,
}: {
  size: [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
  opacity?: number;
  tone?: string;
}) {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={size} />
        <GlassMat opacity={opacity} tone={tone} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={CYAN} transparent opacity={0.4} />
      </lineSegments>
    </group>
  );
}

function Node({
  node,
  hovered,
  selected,
  onHover,
  onSelect,
  children,
}: {
  node: HeroNode;
  hovered: boolean;
  selected: boolean;
  onHover: (key: NodeKey | null) => void;
  onSelect: (key: NodeKey | null) => void;
  children: React.ReactNode;
}) {
  const inner = useRef<THREE.Group>(null);
  const active = hovered || selected;

  useFrame((state, delta) => {
    if (!inner.current) return;
    const scale = active ? 1.06 : 1;
    inner.current.scale.setScalar(THREE.MathUtils.damp(inner.current.scale.x, scale, 8, delta));
    inner.current.position.y = selected
      ? Math.sin(state.clock.elapsedTime * 1.5) * 0.018 + 0.05
      : THREE.MathUtils.damp(inner.current.position.y, 0, 6, delta);
  });

  const enter = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(node.key);
    document.body.style.cursor = 'pointer';
  };
  const leave = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(null);
    document.body.style.cursor = '';
  };
  const click = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(selected ? null : node.key);
  };

  return (
    <group position={node.position}>
      <GroundGlow radius={node.radius * 1.5} opacity={active ? 0.3 : 0.16} position={[0, -0.52, 0]} />
      <Halo radius={node.radius + 0.2} active={active} position={[0, -0.5, 0]} />
      <group ref={inner} onPointerOver={enter} onPointerOut={leave} onClick={click}>
        <group scale={1.2}>{children}</group>
        <Tag code={node.index} label={node.label.toUpperCase()} position={node.tag ?? [0, 0.9, 0]} scale={0.82} />
        {active ? (
          <pointLight color={CYAN} intensity={6} distance={3.2} decay={2} position={[0, 1, 0.4]} />
        ) : null}
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* The components                                                             */
/* -------------------------------------------------------------------------- */

function Sources() {
  return (
    <group>
      <Slab size={[1.06, 0.06, 0.88]} position={[0, -0.02, 0]} opacity={0.18} />
      {[
        [-0.26, 0.2, -0.2, 0],
        [0.14, 0.2, -0.02, 1],
        [-0.06, 0.46, 0.14, 2],
      ].map(([x, y, z, i]) => (
        <Slab
          key={i}
          size={[0.34, 0.24, 0.44]}
          position={[x, y, z]}
          opacity={i === 2 ? 0.4 : 0.22}
          rotation={[0, i * 0.16, 0]}
        />
      ))}
      <mesh position={[0.52, 0.34, 0.22]}>
        <cylinderGeometry args={[0.026, 0.026, 0.66, 12]} />
        <ChromeMat />
      </mesh>
      <mesh position={[0.52, 0.68, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.07, 0.01, 8, 24]} />
        <SignalMat />
      </mesh>
    </group>
  );
}

function StreamNode({ active }: { active: boolean }) {
  const rings = useRef<THREE.Group>(null);
  const dots = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (rings.current) {
      rings.current.rotation.y = t * (active ? 0.5 : 0.2);
      rings.current.children.forEach((child, i) => {
        child.rotation.z = t * 0.2 * (i % 2 === 0 ? 1 : -1);
      });
    }
    if (dots.current) {
      dots.current.rotation.y = t * (active ? 1.1 : 0.45);
      dots.current.children.forEach((child, i) => {
        child.position.y = Math.sin(t * 1.6 + i * 1.1) * 0.16;
      });
    }
    if (rings.current) {
      rings.current.scale.setScalar(THREE.MathUtils.damp(rings.current.scale.x, active ? 1.04 : 1, 5, delta));
    }
  });

  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.4, 0.44, 0.1, 40]} />
        <GlassMat opacity={0.3} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.56, 24]} />
        <GlassMat opacity={0.4} tone="#e6fbff" />
      </mesh>
      <group ref={rings} position={[0, 0.32, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[Math.PI / 2 + i * 0.22, i * 0.5, 0]}>
            <torusGeometry args={[0.36 + i * 0.05, 0.008, 8, 64]} />
            <ChromeMat roughness={0.14} />
          </mesh>
        ))}
      </group>
      <group ref={dots} position={[0, 0.32, 0]}>
        {Array.from({ length: 5 }).map((_, i) => {
          const angle = (i / 5) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.4, 0, Math.sin(angle) * 0.4]}>
              <sphereGeometry args={[0.02, 10, 10]} />
              <SignalMat tone={i % 2 === 0 ? CYAN : '#bfe9f2'} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function Compute({ active }: { active: boolean }) {
  const core = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const executors = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speed = active ? 2.2 : 1;
    if (core.current) {
      core.current.rotation.y += delta * 0.4 * speed;
      core.current.rotation.x += delta * 0.15 * speed;
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.28 * speed;
      wire.current.rotation.z += delta * 0.1 * speed;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.42 * speed;
    if (ringB.current) {
      ringB.current.rotation.y = t * 0.3 * speed;
      ringB.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.4) * 0.2;
    }
    if (executors.current) {
      executors.current.rotation.y = t * 0.18 * speed;
      executors.current.children.forEach((child, i) => {
        child.position.y = 0.18 + Math.sin(t * 1.1 + i * 1.4) * 0.035;
      });
    }
  });

  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.44, 0.5, 0.1, 44]} />
        <GlassMat opacity={0.24} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.44, 0.007, 6, 64]} />
        <SignalMat opacity={0.8} />
      </mesh>

      <mesh ref={core} position={[0, 0.46, 0]}>
        <icosahedronGeometry args={[0.2, 1]} />
        <ChromeMat roughness={0.05} />
      </mesh>
      <mesh ref={wire} position={[0, 0.46, 0]} scale={1.16}>
        <icosahedronGeometry args={[0.2, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={active ? 0.85 : 0.45} toneMapped={false} />
      </mesh>

      <mesh ref={ringA} position={[0, 0.46, 0]}>
        <torusGeometry args={[0.33, 0.006, 8, 72]} />
        <ChromeMat roughness={0.12} />
      </mesh>
      <mesh ref={ringB} position={[0, 0.46, 0]}>
        <torusGeometry args={[0.4, 0.005, 8, 72]} />
        <ChromeMat roughness={0.12} />
      </mesh>

      <group ref={executors}>
        {Array.from({ length: 4 }).map((_, i) => {
          const angle = (i / 4) * Math.PI * 2 + 0.4;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.62, 0.18, Math.sin(angle) * 0.62]}>
              <boxGeometry args={[0.11, 0.11, 0.11]} />
              <DarkMat />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function ModelNode() {
  return (
    <group>
      <Slab size={[1.0, 0.05, 0.6]} position={[0, 0, 0]} opacity={0.16} />
      {[-0.3, 0, 0.3].map((x, i) => (
        <group key={x} position={[x, 0.3, -0.02]} rotation={[0, i * 0.12 - 0.12, 0]}>
          <mesh>
            <boxGeometry args={[0.26, 0.48 + i * 0.06, 0.02]} />
            <GlassMat opacity={i === 2 ? 0.42 : 0.24} />
          </mesh>
          <mesh position={[0, (0.48 + i * 0.06) / 2 - 0.01, 0.012]}>
            <boxGeometry args={[0.26, 0.006, 0.004]} />
            <SignalMat />
          </mesh>
        </group>
      ))}
      {[-0.24, 0, 0.24].map((x, i) => (
        <mesh key={x} position={[x, 0.1, 0.22]}>
          <sphereGeometry args={[0.022, 12, 12]} />
          {i === 2 ? <SignalMat /> : <ChromeMat roughness={0.2} />}
        </mesh>
      ))}
    </group>
  );
}

function Lakehouse() {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.06, 0.05, 0.72)), []);
  return (
    <group>
      {[0, 0.34, 0.68].map((y, tier) => (
        <group key={y} position={[0, y, 0]}>
          <mesh>
            <boxGeometry args={[1.06, 0.05, 0.72]} />
            <GlassMat opacity={tier === 2 ? 0.4 : 0.2} />
          </mesh>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color={tier === 2 ? CYAN : '#cfeef4'} transparent opacity={tier === 2 ? 0.9 : 0.3} />
          </lineSegments>
          {[-0.3, 0, 0.3].map((x, i) => (
            <mesh key={x} position={[x, 0.08, -0.06 + (i % 2) * 0.14]}>
              <boxGeometry args={[0.13, 0.1, 0.16]} />
              <DarkMat />
            </mesh>
          ))}
        </group>
      ))}
      {[
        [-0.5, -0.34],
        [0.5, -0.34],
        [-0.5, 0.34],
        [0.5, 0.34],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.38, z]}>
          <cylinderGeometry args={[0.012, 0.012, 0.82, 8]} />
          <ChromeMat roughness={0.18} />
        </mesh>
      ))}
    </group>
  );
}

function ServeNode() {
  const chart = useMemo(() => makeChartTexture(), []);
  return (
    <group>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.18, 0.22, 0.07, 28]} />
        <GlassMat opacity={0.3} />
      </mesh>
      <mesh position={[0, 0.32, -0.02]}>
        <cylinderGeometry args={[0.022, 0.022, 0.58, 12]} />
        <ChromeMat roughness={0.16} />
      </mesh>
      <group position={[0, 0.6, 0.02]} rotation={[-0.18, 0.3, 0]}>
        <mesh>
          <boxGeometry args={[1.0, 0.64, 0.03]} />
          <GlassMat opacity={0.34} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.92, 0.56]} />
          <meshBasicMaterial map={chart ?? undefined} transparent opacity={0.94} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Pipelines                                                                  */
/* -------------------------------------------------------------------------- */

const CURVES: Array<{ from: NodeKey; to: NodeKey; lift: number }> = [
  { from: 'sources', to: 'compute', lift: 0.22 },
  { from: 'stream', to: 'compute', lift: 0.5 },
  { from: 'compute', to: 'model', lift: 0.25 },
  { from: 'model', to: 'lakehouse', lift: 0.2 },
  { from: 'lakehouse', to: 'serve', lift: 1.2 },
];

function buildCurve(from: NodeKey, to: NodeKey, lift: number) {
  const a = NODE_MAP[from].position;
  const b = NODE_MAP[to].position;
  const start = new THREE.Vector3(a[0], a[1] - 0.3, a[2]);
  const end = new THREE.Vector3(b[0], b[1] - 0.3, b[2]);
  const mid = start.clone().lerp(end, 0.5);
  mid.y = Math.min(start.y, end.y) - 0.1 + lift * 0.5;
  mid.x += (end.z - start.z) * 0.14;
  const control = new THREE.Vector3(mid.x, mid.y + lift, mid.z);
  return new THREE.CatmullRomCurve3([start, control, end], false, 'catmullrom', 0.4);
}

/* -------------------------------------------------------------------------- */
/* Camera rig                                                                 */
/* -------------------------------------------------------------------------- */

function Rig({
  scrollRef,
  focus,
  compact,
}: {
  scrollRef: React.MutableRefObject<number>;
  focus: NodeKey | null;
  compact: boolean;
}) {
  const { camera, gl } = useThree();
  const look = useRef(new THREE.Vector3(0.9, 0.5, 0));
  const orbit = useRef({ y: 0, x: 0 });
  const drag = useRef({ on: false, x: 0, y: 0 });

  useEffect(() => {
    const canvas = gl.domElement;
    const down = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      drag.current = { on: true, x: event.clientX, y: event.clientY };
    };
    const move = (event: PointerEvent) => {
      if (!drag.current.on) return;
      const dx = event.clientX - drag.current.x;
      const dy = event.clientY - drag.current.y;
      drag.current.x = event.clientX;
      drag.current.y = event.clientY;
      orbit.current.y = THREE.MathUtils.clamp(orbit.current.y - dx * 0.004, -0.42, 0.42);
      orbit.current.x = THREE.MathUtils.clamp(orbit.current.x + dy * 0.003, -0.2, 0.32);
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
    const { pointer } = state;
    const target = focus ? NODE_MAP[focus].position : [0.9, 0.5, 0];
    const desiredLook = new THREE.Vector3(
      target[0] * (focus ? 0.82 : 1),
      target[1] * (focus ? 0.7 : 1) + (focus ? 0 : 0.1),
      target[2] * (focus ? 0.8 : 1),
    );
    look.current.lerp(desiredLook, 1 - Math.exp(-3.2 * delta));

    const scroll = scrollRef.current;
    const distance = (focus ? 0.72 : 1) * (compact ? 1.12 : 1);
    const offset = new THREE.Vector3(
      (compact ? 0.55 : 0.9) + pointer.x * 0.4,
      (compact ? 1.35 : 1.55) - pointer.y * 0.3 + scroll * 0.8,
      (compact ? 10.2 : 9.4) + scroll * 1.4 + orbit.current.x * 2.2,
    );
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit.current.y + pointer.x * 0.12);

    const desired = look.current.clone().add(offset.multiplyScalar(distance));
    camera.position.lerp(desired, 1 - Math.exp(-3.4 * delta));
    camera.lookAt(look.current);
  });

  return null;
}

/* -------------------------------------------------------------------------- */
/* Lights                                                                     */
/* -------------------------------------------------------------------------- */

function Lights() {
  const sweep = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!sweep.current) return;
    const angle = state.clock.elapsedTime * 0.25;
    sweep.current.position.set(Math.cos(angle) * 4.2, 2.4, Math.sin(angle) * 4.2);
  });

  return (
    <>
      <hemisphereLight args={['#8ca6b8', '#101419', 0.8]} />
      <directionalLight position={[5, 8, 6]} intensity={2.6} color="#e8edf2" />
      <directionalLight position={[-5, 4, -6]} intensity={1.7} color="#8ca6b8" />
      <directionalLight position={[0, -3, 5]} intensity={0.6} color="#263746" />
      <pointLight ref={sweep} color={CYAN} intensity={16} distance={14} decay={2} />
      <pointLight position={[2.4, 1.2, 2.6]} color="#c5a875" intensity={7} distance={9} decay={2} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene                                                                      */
/* -------------------------------------------------------------------------- */

export function InfraScene({
  selected,
  hovered,
  onHover,
  onSelect,
  scrollRef,
  paused = false,
  lowPower = false,
  compact = false,
}: {
  selected: NodeKey | null;
  hovered: NodeKey | null;
  onHover: (key: NodeKey | null) => void;
  onSelect: (key: NodeKey | null) => void;
  scrollRef: React.MutableRefObject<number>;
  paused?: boolean;
  lowPower?: boolean;
  compact?: boolean;
}) {
  const curves = useMemo(
    () => CURVES.map((entry) => ({ ...entry, curve: buildCurve(entry.from, entry.to, entry.lift) })),
    [],
  );

  return (
    <Canvas
      dpr={[1, lowPower ? 1.3 : 1.75]}
      shadows={false}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.05 }}
      camera={{ position: [2.1, 2.3, 9.2], fov: 36, near: 0.1, far: 60 }}
      frameloop={paused ? 'never' : 'always'}
      style={{ touchAction: 'pan-y' }}
      onPointerMissed={() => onSelect(null)}
    >
      <Env intensity={1.2} />
      <Lights />
      <Rig scrollRef={scrollRef} focus={selected} compact={compact} />

      <group position={[0.85, 0.05, 0]}>
        {curves.map((entry) => {
          const active = selected === entry.to || selected === entry.from;
          return (
            <group key={`${entry.from}-${entry.to}`}>
              <Trace curve={entry.curve} active={active} radius={0.011} />
              <Flow curve={entry.curve} active={active} paused={paused} count={lowPower ? 9 : 15} size={0.05} />
            </group>
          );
        })}

        <Node
          node={NODE_MAP.sources}
          hovered={hovered === 'sources'}
          selected={selected === 'sources'}
          onHover={onHover}
          onSelect={onSelect}
        >
          <Sources />
        </Node>

        <Node
          node={NODE_MAP.stream}
          hovered={hovered === 'stream'}
          selected={selected === 'stream'}
          onHover={onHover}
          onSelect={onSelect}
        >
          <StreamNode active={hovered === 'stream' || selected === 'stream'} />
        </Node>

        <Node
          node={NODE_MAP.compute}
          hovered={hovered === 'compute'}
          selected={selected === 'compute'}
          onHover={onHover}
          onSelect={onSelect}
        >
          <Compute active={hovered === 'compute' || selected === 'compute'} />
        </Node>

        <Node
          node={NODE_MAP.model}
          hovered={hovered === 'model'}
          selected={selected === 'model'}
          onHover={onHover}
          onSelect={onSelect}
        >
          <ModelNode />
        </Node>

        <Node
          node={NODE_MAP.lakehouse}
          hovered={hovered === 'lakehouse'}
          selected={selected === 'lakehouse'}
          onHover={onHover}
          onSelect={onSelect}
        >
          <Lakehouse />
        </Node>

        <Node
          node={NODE_MAP.serve}
          hovered={hovered === 'serve'}
          selected={selected === 'serve'}
          onHover={onHover}
          onSelect={onSelect}
        >
          <ServeNode />
        </Node>

        {/* Loose chrome shards: foreground and background depth, no meaning. */}
        {[
          [-2.9, 1.5, 1.8, 0.09],
          [2.9, -0.9, 1.4, 0.07],
          [-2.4, -1.1, -1.6, 0.06],
          [3.1, 1.7, -1.2, 0.05],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} rotation={[i * 0.7, i * 1.1, i * 0.4]}>
            <tetrahedronGeometry args={[r, 0]} />
            <ChromeMat roughness={0.06} />
          </mesh>
        ))}
      </group>
    </Canvas>
  );
}
