import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { makeChartTexture, makeGridTexture, makeShadowTexture } from '../textures';
import { COPPER, Flow, Halo, Tag, Trace, VERDIGRIS } from '../shared';
import { NODE_MAP, type HeroNode, type NodeKey } from './nodes';

/**
 * The hero as a working data platform: sources feed a compute cluster, which
 * writes models, a lakehouse and a serving layer. Every component is a real
 * pointer target: hover highlights it, click focuses the camera and opens the
 * explanation. Particles travel on the actual pipeline curves.
 */

/* -------------------------------------------------------------------------- */
/* Small building blocks                                                      */
/* -------------------------------------------------------------------------- */

function Slab({
  size,
  position,
  color = '#23221a',
  metalness = 0.5,
  roughness = 0.34,
  edge = true,
  edgeOpacity = 0.18,
  rotation,
}: {
  size: [number, number, number];
  position?: [number, number, number];
  color?: string;
  metalness?: number;
  roughness?: number;
  edge?: boolean;
  edgeOpacity?: number;
  rotation?: [number, number, number];
}) {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(...size)), [size]);
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
      </mesh>
      {edge ? (
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#efe9d9" transparent opacity={edgeOpacity} />
        </lineSegments>
      ) : null}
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
    const scale = active ? 1.05 : 1;
    const current = inner.current.scale.x;
    inner.current.scale.setScalar(THREE.MathUtils.damp(current, scale, 8, delta));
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
      <Halo radius={node.radius + 0.22} active={active} position={[0, -0.5, 0]} />
      <group ref={inner} onPointerOver={enter} onPointerOut={leave} onClick={click}>
        <group scale={1.22}>{children}</group>
        <Tag
          code={node.index}
          label={node.label.toUpperCase()}
          position={node.tag ?? [0, 0.9, 0]}
          dim={false}
        />
        {active ? (
          <pointLight color={COPPER} intensity={5} distance={3.4} decay={2} position={[0, 1.1, 0.4]} />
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
      <Slab size={[1.04, 0.08, 0.86]} position={[0, -0.02, 0]} color="#1b1a14" />
      {[
        [-0.26, 0.2, -0.2, 0],
        [0.14, 0.2, -0.02, 1],
        [-0.06, 0.48, 0.14, 2],
      ].map(([x, y, z, i]) => (
        <Slab
          key={i}
          size={[0.34, 0.24, 0.44]}
          position={[x, y, z]}
          color={i === 2 ? '#4a4636' : '#332f24'}
          edgeOpacity={0.24}
          rotation={[0, i * 0.16, 0]}
        />
      ))}
      <mesh position={[0.52, 0.34, 0.22]}>
        <cylinderGeometry args={[0.028, 0.028, 0.66, 10]} />
        <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0.52, 0.68, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.07, 0.011, 8, 24]} />
        <meshBasicMaterial color={COPPER} toneMapped={false} />
      </mesh>
    </group>
  );
}

function StreamNode({ active }: { active: boolean }) {
  const ring = useRef<THREE.Group>(null);
  const bars = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (ring.current) ring.current.rotation.y = state.clock.elapsedTime * (active ? 0.4 : 0.16);
    if (bars.current) {
      bars.current.children.forEach((child, i) => {
        child.position.y = 0.22 + Math.sin(state.clock.elapsedTime * 1.6 + i * 0.9) * 0.028;
      });
    }
    if (ring.current) {
      const scale = active ? 1 : 0.96;
      ring.current.scale.setScalar(THREE.MathUtils.damp(ring.current.scale.x, scale, 5, delta));
    }
  });

  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.46, 0.5, 0.1, 36]} />
        <meshStandardMaterial color="#1d1c15" metalness={0.55} roughness={0.36} />
      </mesh>
      <group ref={bars}>
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.26, 0.22, Math.sin(angle) * 0.26]}>
              <cylinderGeometry args={[0.038, 0.038, 0.42, 10]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#4c5a50' : '#242a22'}
                metalness={0.45}
                roughness={0.35}
              />
            </mesh>
          );
        })}
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.5, 12]} />
          <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.28} />
        </mesh>
      </group>
      <group ref={ring} position={[0, 0.32, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.006, 6, 56]} />
          <meshBasicMaterial color={COPPER} transparent opacity={0.75} toneMapped={false} />
        </mesh>
        <mesh position={[0.42, 0, 0]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshBasicMaterial color={VERDIGRIS} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

function Compute({ active }: { active: boolean }) {
  const core = useRef<THREE.Mesh>(null);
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
      {/* Pedestal */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.46, 0.52, 0.14, 40]} />
        <meshStandardMaterial color="#1e1d16" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.44, 0.008, 6, 56]} />
        <meshBasicMaterial color={COPPER} transparent opacity={0.65} toneMapped={false} />
      </mesh>

      {/* Core */}
      <mesh ref={core} position={[0, 0.46, 0]}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial
          color="#a8552f"
          emissive="#d9714d"
          emissiveIntensity={active ? 2.1 : 1.1}
          metalness={0.35}
          roughness={0.28}
        />
      </mesh>

      <mesh ref={ringA} position={[0, 0.46, 0]}>
        <torusGeometry args={[0.33, 0.008, 8, 64]} />
        <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh ref={ringB} position={[0, 0.46, 0]}>
        <torusGeometry args={[0.4, 0.006, 8, 64]} />
        <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Executors */}
      <group ref={executors}>
        {Array.from({ length: 4 }).map((_, i) => {
          const angle = (i / 4) * Math.PI * 2 + 0.4;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.62, 0.18, Math.sin(angle) * 0.62]}>
              <boxGeometry args={[0.12, 0.12, 0.12]} />
              <meshStandardMaterial color="#333026" metalness={0.55} roughness={0.35} />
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
      <Slab size={[1.0, 0.06, 0.6]} position={[0, 0, 0]} color="#1b1a14" />
      {[-0.3, 0, 0.3].map((x, i) => (
        <group key={x} position={[x, 0.3, -0.02]} rotation={[0, i * 0.12 - 0.12, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.26, 0.48 + i * 0.06, 0.022]} />
            <meshStandardMaterial
              color={i === 2 ? '#4f5a4f' : '#37342a'}
              metalness={0.3}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, (0.48 + i * 0.06) / 2 - 0.02, 0.014]}>
            <boxGeometry args={[0.26, 0.008, 0.004]} />
            <meshBasicMaterial color={COPPER} toneMapped={false} />
          </mesh>
        </group>
      ))}
      {[-0.24, 0, 0.24].map((x, i) => (
        <mesh key={x} position={[x, 0.1, 0.22]}>
          <sphereGeometry args={[0.024, 12, 12]} />
          <meshStandardMaterial
            color={i === 2 ? VERDIGRIS : '#4a4738'}
            emissive={i === 2 ? VERDIGRIS : '#000000'}
            emissiveIntensity={i === 2 ? 0.6 : 0}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function Lakehouse() {
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.06, 0.055, 0.72)), []);
  return (
    <group>
      {[0, 0.36, 0.72].map((y, tier) => (
        <group key={y} position={[0, y, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.06, 0.055, 0.72]} />
            <meshStandardMaterial
              color={tier === 2 ? '#4f5a4f' : '#2c2a20'}
              metalness={0.45}
              roughness={0.34}
            />
          </mesh>
          <lineSegments geometry={edges}>
            <lineBasicMaterial color={tier === 2 ? COPPER : '#efe9d9'} transparent opacity={tier === 2 ? 0.85 : 0.16} />
          </lineSegments>
          {[-0.3, 0, 0.3].map((x, i) => (
            <mesh key={x} position={[x, 0.09, -0.06 + (i % 2) * 0.14]}>
              <boxGeometry args={[0.13, 0.11, 0.16]} />
              <meshStandardMaterial color="#3a372b" metalness={0.5} roughness={0.4} />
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
        <mesh key={i} position={[x, 0.4, z]}>
          <cylinderGeometry args={[0.014, 0.014, 0.86, 8]} />
          <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.3} />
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
        <cylinderGeometry args={[0.2, 0.24, 0.08, 24]} />
        <meshStandardMaterial color="#1e1d16" metalness={0.6} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.34, -0.02]}>
        <cylinderGeometry args={[0.024, 0.024, 0.62, 10]} />
        <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.3} />
      </mesh>
      <group position={[0, 0.62, 0.02]} rotation={[-0.2, 0.32, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.02, 0.66, 0.035]} />
          <meshStandardMaterial color="#171710" metalness={0.5} roughness={0.36} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[0.94, 0.58]} />
          <meshBasicMaterial map={chart ?? undefined} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Ground and pipelines                                                       */
/* -------------------------------------------------------------------------- */

const CURVES: Array<{ from: NodeKey; to: NodeKey; lift: number; points?: THREE.Vector3[] }> = [
  { from: 'sources', to: 'compute', lift: 0.22 },
  { from: 'stream', to: 'compute', lift: 0.5 },
  { from: 'compute', to: 'model', lift: 0.25 },
  { from: 'model', to: 'lakehouse', lift: 0.2 },
  { from: 'lakehouse', to: 'serve', lift: 1.2 },
];

function buildCurve(from: NodeKey, to: NodeKey, lift: number) {
  const a = NODE_MAP[from].position;
  const b = NODE_MAP[to].position;
  const start = new THREE.Vector3(a[0], a[1] - 0.34, a[2]);
  const end = new THREE.Vector3(b[0], b[1] - 0.34, b[2]);
  const mid = start.clone().lerp(end, 0.5);
  mid.y = Math.min(start.y, end.y) - 0.12 + lift * 0.5;
  mid.x += (end.z - start.z) * 0.14;
  const control = new THREE.Vector3(mid.x, mid.y + lift, mid.z);
  return new THREE.CatmullRomCurve3([start, control, end], false, 'catmullrom', 0.4);
}

function Conduit({ curve, active }: { curve: THREE.CatmullRomCurve3; active: boolean }) {
  const flat = useMemo(() => {
    const points = curve.getPoints(48).map((point) => new THREE.Vector3(point.x, -0.642, point.z));
    return new THREE.CatmullRomCurve3(points);
  }, [curve]);
  const geometry = useMemo(() => new THREE.TubeGeometry(flat, 64, 0.012, 5, false), [flat]);
  const material = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((_, delta) => {
    if (!material.current) return;
    material.current.opacity = THREE.MathUtils.damp(material.current.opacity, active ? 0.85 : 0.3, 5, delta);
  });

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial ref={material} color={COPPER} transparent opacity={0.3} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Ground() {
  const grid = useMemo(() => makeGridTexture(18, 'rgba(237, 231, 217, 0.1)', false), []);
  const plinthGrid = useMemo(() => makeGridTexture(14, 'rgba(237, 231, 217, 0.14)', true), []);
  const shadow = useMemo(() => makeShadowTexture(), []);

  return (
    <group>
      {/* The model sits on a machined plinth, like an engineering maquette. */}
      <group position={[0, -0.72, -0.05]}>
        <mesh receiveShadow>
          <boxGeometry args={[6.4, 0.14, 4.1]} />
          <meshStandardMaterial color="#111009" metalness={0.45} roughness={0.52} />
        </mesh>
        <mesh position={[0, 0.075, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6.25, 3.95]} />
          <meshBasicMaterial map={plinthGrid ?? undefined} transparent opacity={0.4} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.076, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.9, 3.6]} />
          <meshBasicMaterial map={shadow ?? undefined} transparent opacity={0.5} depthWrite={false} />
        </mesh>
      </group>

      {/* The dark room around it. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.86, 0]} receiveShadow>
        <planeGeometry args={[22, 15]} />
        <meshStandardMaterial color="#0b0b08" metalness={0.1} roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.85, 0]}>
        <planeGeometry args={[18, 12]} />
        <meshBasicMaterial map={grid ?? undefined} transparent opacity={0.22} depthWrite={false} />
      </mesh>
    </group>
  );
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
  const look = useRef(new THREE.Vector3(0, 0.55, -0.1));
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
      orbit.current.y = THREE.MathUtils.clamp(orbit.current.y - dx * 0.004, -0.4, 0.4);
      orbit.current.x = THREE.MathUtils.clamp(orbit.current.x + dy * 0.003, -0.18, 0.3);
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
    const target = focus ? NODE_MAP[focus].position : [0, 0.42, -0.15];
    const desiredLook = new THREE.Vector3(
      target[0] * (focus ? 0.78 : 1) + (focus ? 0 : 0.18),
      target[1] * (focus ? 0.62 : 1) + (focus ? 0 : 0.12),
      target[2] * (focus ? 0.72 : 1),
    );
    look.current.lerp(desiredLook, 1 - Math.exp(-3.2 * delta));

    const scroll = scrollRef.current;
    const distance = (focus ? 0.8 : 1) * (compact ? 1.1 : 1);
    const offset = new THREE.Vector3(
      (compact ? 1.1 : 1.2) + pointer.x * 0.38,
      (compact ? 3.9 : 4.2) - pointer.y * 0.26 + scroll * 0.5,
      (compact ? 9.5 : 9.9) + orbit.current.x * 2.2,
    );
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), orbit.current.y + pointer.x * 0.1);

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
      <hemisphereLight args={['#a89e83', '#0a0a07', 1.8]} />
      <directionalLight position={[5, 8, 6]} intensity={3.6} color="#fff1da" castShadow />
      <directionalLight position={[-5, 4, -6]} intensity={2.3} color="#b6d0c5" />
      <directionalLight position={[0, -3, 5]} intensity={0.8} color="#b5603a" />
      <directionalLight position={[1.5, 2.2, 7]} intensity={1.15} color="#f3e7cf" />
      <pointLight ref={sweep} color="#c3703f" intensity={30} distance={14} decay={2} />
      <spotLight
        position={[0, 7.5, 2]}
        angle={0.75}
        penumbra={1}
        intensity={26}
        distance={18}
        color="#ffe6c6"
        castShadow
      />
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
      dpr={[1, lowPower ? 1.25 : 1.7]}
      shadows={!lowPower}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMappingExposure: 1.12 }}
      camera={{ position: [2.4, 4.2, 9.2], fov: 40, near: 0.1, far: 60 }}
      frameloop={paused ? 'never' : 'always'}
      style={{ touchAction: 'pan-y' }}
      onPointerMissed={() => onSelect(null)}
    >
      <color attach="background" args={['#0d0d09']} />
      <fog attach="fog" args={['#0d0d09', 14, 26]} />
      <Lights />
      <Rig scrollRef={scrollRef} focus={selected} compact={compact} />

      <Ground />

      {curves.map((entry) => {
        const active = selected === entry.to || selected === entry.from;
        return (
          <group key={`${entry.from}-${entry.to}`}>
            <Trace curve={entry.curve} active={active} radius={0.012} />
            <Flow curve={entry.curve} active={active} paused={paused} count={lowPower ? 10 : 16} size={0.055} />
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
    </Canvas>
  );
}
