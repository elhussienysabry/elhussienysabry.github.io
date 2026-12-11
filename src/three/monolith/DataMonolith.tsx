import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeGridTexture, makeShadowTexture } from './textures';

/**
 * The data monolith: five machined plates suspended on four posts, lit like a
 * product photograph. Each plate is one stage of the lakehouse. Pointer tilt,
 * a slow float and a copper sweep light give it life; nothing renders when the
 * stage is off screen.
 */

const PLATES = 5;

function roundedPlateGeometry() {
  const size = 2.28;
  const radius = 0.1;
  const half = size / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-half + radius, -half);
  shape.lineTo(half - radius, -half);
  shape.quadraticCurveTo(half, -half, half, -half + radius);
  shape.lineTo(half, half - radius);
  shape.quadraticCurveTo(half, half, half - radius, half);
  shape.lineTo(-half + radius, half);
  shape.quadraticCurveTo(-half, half, -half, half - radius);
  shape.lineTo(-half, -half + radius);
  shape.quadraticCurveTo(-half, -half, -half + radius, -half);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.025,
    bevelThickness: 0.02,
    curveSegments: 10,
    steps: 1,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.center();
  return geometry;
}

function Dust({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 2.6 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4.2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  useFrame((state) => {
    if (points.current) points.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#d9ccb5"
        size={0.022}
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  );
}

function Stack({
  active,
  spreadRef,
  lowPower,
  compact,
}: {
  active: number;
  spreadRef: React.MutableRefObject<number>;
  lowPower: boolean;
  compact: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const plateRefs = useRef<Array<THREE.Group | null>>([]);
  const geometry = useMemo(() => roundedPlateGeometry(), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 32), [geometry]);
  const grid = useMemo(() => makeGridTexture(8, 'rgba(237, 231, 217, 0.24)', false), []);
  const gridTop = useMemo(() => makeGridTexture(12, 'rgba(237, 231, 217, 0.24)', true), []);
  const shadow = useMemo(() => makeShadowTexture(), []);

  const baseGap = 0.32;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const spread = spreadRef.current;

    if (group.current) {
      const targetX = -0.3 + state.pointer.y * 0.09;
      const targetY = -0.55 + state.pointer.x * 0.14;
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 2.4, delta);
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        targetY + Math.sin(t * 0.18) * 0.03,
        2.4,
        delta,
      );
      group.current.position.y = Math.sin(t * 0.55) * 0.035 + (compact ? 0.12 : -0.1);
      group.current.position.x = compact ? 0 : -0.22;
      group.current.scale.setScalar(compact ? 0.72 : 0.86);
    }

    for (let i = 0; i < PLATES; i += 1) {
      const node = plateRefs.current[i];
      if (!node) continue;
      const gap = baseGap + spread * 0.24;
      const base = (i - (PLATES - 1) / 2) * gap;
      const lift = active === i ? 0.13 : 0;
      node.position.y = THREE.MathUtils.damp(node.position.y, base + lift, 5, delta);
    }
  });

  return (
    <group>
      <group ref={group}>
        {Array.from({ length: PLATES }).map((_, index) => {
          const top = index === PLATES - 1;
          return (
            <group
              key={index}
              ref={(node) => {
                plateRefs.current[index] = node;
              }}
            >
              <mesh geometry={geometry} castShadow={!lowPower} receiveShadow>
                <meshPhysicalMaterial
                  color={top ? '#333025' : index === 0 ? '#191913' : '#23221a'}
                  metalness={0.48}
                  roughness={top ? 0.24 : 0.36}
                  clearcoat={0.5}
                  clearcoatRoughness={0.42}
                  envMapIntensity={0.6}
                />
              </mesh>

              <lineSegments geometry={edges}>
                <lineBasicMaterial
                  color={top ? '#b5603a' : '#efe9d9'}
                  transparent
                  opacity={top ? 0.85 : 0.14}
                />
              </lineSegments>

              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.028, 0]}>
                <planeGeometry args={[2.2, 2.2]} />
                <meshBasicMaterial
                  map={top ? gridTop : grid}
                  transparent
                  opacity={top ? 0.95 : 0.72}
                  depthWrite={false}
                />
              </mesh>
            </group>
          );
        })}

        {/* Mounting posts: the stack is a physical object, not floating cards. */}
        {[
          [-1.02, -1.02],
          [1.02, -1.02],
          [-1.02, 1.02],
          [1.02, 1.02],
        ].map(([x, z], i) => (
          <mesh key={i} position={[x, 0, z]}>
            <cylinderGeometry args={[0.012, 0.012, baseGap * PLATES + 0.2, 8]} />
            <meshStandardMaterial color="#8a7259" metalness={0.9} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.85, 0]}>
        <planeGeometry args={[7, 7]} />
        <meshBasicMaterial
          map={shadow ?? undefined}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Lights({ lowPower }: { lowPower: boolean }) {
  const sweep = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!sweep.current) return;
    const angle = state.clock.elapsedTime * 0.35;
    sweep.current.position.set(Math.cos(angle) * 3.4, 1.6, Math.sin(angle) * 3.4);
  });

  return (
    <>
      <hemisphereLight args={['#8a8168', '#0a0a07', 1.05]} />
      <directionalLight position={[4.5, 7, 5]} intensity={2.4} color="#fff0d8" />
      <directionalLight position={[-4, 3, -6]} intensity={1.8} color="#a9c7bb" />
      <directionalLight position={[0, -3, 5]} intensity={0.5} color="#b5603a" />
      <pointLight ref={sweep} color="#c3703f" intensity={26} distance={12} decay={2} />
      <spotLight
        position={[0, 6, 0]}
        angle={0.7}
        penumbra={1}
        intensity={22}
        distance={14}
        color="#ffe6c6"
        castShadow={!lowPower}
      />
    </>
  );
}

export function DataMonolith({
  active = PLATES - 1,
  spreadRef,
  lowPower = false,
  paused = false,
  compact = false,
}: {
  active?: number;
  spreadRef: React.MutableRefObject<number>;
  lowPower?: boolean;
  paused?: boolean;
  compact?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, lowPower ? 1.3 : 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: compact ? [4.3, 3.4, 6.2] : [4.1, 3.3, 5.2], fov: 33 }}
      frameloop={paused ? 'never' : 'always'}
      style={{ touchAction: 'pan-y' }}
    >
      <color attach="background" args={['#0d0d09']} />
      <fog attach="fog" args={['#0d0d09', 7, 15]} />
      <Lights lowPower={lowPower} />
      <Stack active={active} spreadRef={spreadRef} lowPower={lowPower} compact={compact} />
      <Dust count={lowPower ? 90 : 220} />
    </Canvas>
  );
}
