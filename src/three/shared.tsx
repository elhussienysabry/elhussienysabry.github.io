import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeTagTexture } from './textures';

/**
 * Shared 3D parts for both interactive scenes: nameplates, pipeline traces,
 * travelling data points and the copper selection halo.
 * All values are damped, so nothing snaps between interaction states.
 */

export const COPPER = '#d9a06a';
export const SIGNAL = '#d9714d';
export const BONE = '#efe9d9';
export const VERDIGRIS = '#8fbf9b';

export function Tag({
  code,
  label,
  position,
  scale = 1,
  dim = false,
}: {
  code: string;
  label: string;
  position: [number, number, number];
  scale?: number;
  dim?: boolean;
}) {
  const texture = useMemo(() => makeTagTexture(code, label), [code, label]);
  const ref = useRef<THREE.Sprite>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const target = dim ? 0.3 : 0.96;
    const material = ref.current.material as THREE.SpriteMaterial;
    material.opacity = THREE.MathUtils.damp(material.opacity, target, 6, delta);
  });

  if (!texture) return null;

  return (
    <sprite ref={ref} position={position} scale={[1.5 * scale, 0.296 * scale, 1]} renderOrder={20}>
      <spriteMaterial map={texture} transparent depthTest={false} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

export function Trace({
  curve,
  active = false,
  radius = 0.009,
  tone = COPPER,
}: {
  curve: THREE.CatmullRomCurve3;
  active?: boolean;
  radius?: number;
  tone?: string;
}) {
  const geometry = useMemo(() => new THREE.TubeGeometry(curve, 72, radius, 5, false), [curve, radius]);
  const ref = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.opacity = THREE.MathUtils.damp(
      ref.current.opacity,
      active ? 0.95 : 0.38,
      5,
      delta,
    );
  });

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial ref={ref} color={tone} transparent opacity={0.22} depthWrite={false} />
    </mesh>
  );
}

export function Flow({
  curve,
  count = 14,
  speed = 0.055,
  color = COPPER,
  active = false,
  paused = false,
  size = 0.032,
}: {
  curve: THREE.CatmullRomCurve3;
  count?: number;
  speed?: number;
  color?: string;
  active?: boolean;
  paused?: boolean;
  size?: number;
}) {
  const ref = useRef<THREE.Points>(null);
  const material = useRef<THREE.PointsMaterial>(null);
  const clock = useRef(0);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  const offsets = useMemo(
    () => Array.from({ length: count }, (_, i) => i / count + Math.random() * 0.012),
    [count],
  );

  useFrame((_, delta) => {
    if (paused || !ref.current) return;
    clock.current = (clock.current + delta * speed * (active ? 2.6 : 1)) % 1;

    const attribute = ref.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < count; i += 1) {
      const t = (offsets[i] + clock.current) % 1;
      const point = curve.getPointAt(t);
      attribute.setXYZ(i, point.x, point.y, point.z);
    }
    attribute.needsUpdate = true;

    if (material.current) {
      material.current.opacity = THREE.MathUtils.damp(
        material.current.opacity,
        active ? 1 : 0.5,
        5,
        delta,
      );
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        ref={material}
        color={color}
        size={active ? size * 1.35 : size}
        sizeAttenuation
        transparent
        opacity={0.5}
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

/** Copper ground ring that marks the hovered or selected component. */
export function Halo({
  radius = 0.7,
  active = false,
  position = [0, 0, 0],
}: {
  radius?: number;
  active?: boolean;
  position?: [number, number, number];
}) {
  const ring = useRef<THREE.Group>(null);
  const inner = useRef<THREE.MeshBasicMaterial>(null);
  const outer = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state, delta) => {
    const target = active ? 1 : 0;
    if (inner.current) inner.current.opacity = THREE.MathUtils.damp(inner.current.opacity, target, 8, delta);
    if (outer.current) outer.current.opacity = THREE.MathUtils.damp(outer.current.opacity, target * 0.35, 8, delta);
    if (ring.current) {
      ring.current.rotation.z = state.clock.elapsedTime * 0.15;
      const s = THREE.MathUtils.damp(ring.current.scale.x, active ? 1 : 0.82, 6, delta);
      ring.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={ring} position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[radius, radius + 0.012, 72]} />
        <meshBasicMaterial ref={inner} color={COPPER} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <ringGeometry args={[radius + 0.06, radius + 0.068, 72]} />
        <meshBasicMaterial ref={outer} color={COPPER} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
