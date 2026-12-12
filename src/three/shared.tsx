import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { makeGlowTexture, makeTagTexture } from './textures';

/**
 * Shared 3D parts for the free-standing scenes: nameplates, data paths,
 * travelling points, the selection halo and the soft ground glow.
 *
 * One material system for the whole site: brushed aluminium, smoked glass and
 * a silver-blue edge light, with muted gold for the one selected mark. Nothing
 * in a scene may use a colour outside the page palette.
 */

export const CYAN = '#8ca6b8';
export const ICE = '#e8edf2';
export const BLUE = '#263746';
export const CHROME = '#dde6ee';
export const DARK = '#1b2430';
export const BONE = '#e8edf2';
export const GOLD = '#c5a875';
export const STEEL = '#263746';

/* -------------------------------------------------------------------------- */
/* Materials                                                                  */
/* -------------------------------------------------------------------------- */

export function GlassMat({
  tone = CYAN,
  opacity = 0.26,
  roughness = 0.08,
}: {
  tone?: string;
  opacity?: number;
  roughness?: number;
}) {
  return (
    <meshPhysicalMaterial
      color={tone}
      metalness={0.14}
      roughness={roughness}
      transparent
      opacity={opacity}
      clearcoat={1}
      clearcoatRoughness={0.08}
      envMapIntensity={1.4}
      side={THREE.DoubleSide}
      depthWrite={false}
    />
  );
}

/** Brushed aluminium: a wide, soft highlight rather than a mirror. */
export function ChromeMat({ tone = CHROME, roughness = 0.2 }: { tone?: string; roughness?: number }) {
  return <meshStandardMaterial color={tone} metalness={1} roughness={roughness} envMapIntensity={1.5} />;
}

/** Dark anodised steel for plinths and undersides. */
export function DarkMat({ tone = '#2a3b4b', roughness = 0.38 }: { tone?: string; roughness?: number }) {
  return <meshStandardMaterial color={tone} metalness={0.7} roughness={roughness} envMapIntensity={1.1} />;
}

export function SignalMat({ tone = CYAN, opacity = 1 }: { tone?: string; opacity?: number }) {
  return (
    <meshBasicMaterial color={tone} transparent opacity={opacity} toneMapped={false} depthWrite={false} />
  );
}

/** The single gold mark in a scene. Use it once per object, never as a fill. */
export function GoldMat({ opacity = 1 }: { opacity?: number }) {
  return <meshBasicMaterial color={GOLD} transparent opacity={opacity} toneMapped={false} depthWrite={false} />;
}

/* -------------------------------------------------------------------------- */
/* Nameplate                                                                  */
/* -------------------------------------------------------------------------- */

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
    const target = dim ? 0.34 : 0.96;
    const material = ref.current.material as THREE.SpriteMaterial;
    material.opacity = THREE.MathUtils.damp(material.opacity, target, 6, delta);
  });

  if (!texture) return null;

  return (
    <sprite ref={ref} position={position} scale={[1.7 * scale, 0.336 * scale, 1]} renderOrder={20}>
      <spriteMaterial map={texture} transparent depthTest={false} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

/* -------------------------------------------------------------------------- */
/* Data paths                                                                 */
/* -------------------------------------------------------------------------- */

export function Trace({
  curve,
  active = false,
  radius = 0.009,
  tone = CYAN,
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
    ref.current.opacity = THREE.MathUtils.damp(ref.current.opacity, active ? 0.95 : 0.34, 5, delta);
  });

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial ref={ref} color={tone} transparent opacity={0.2} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export function Flow({
  curve,
  count = 14,
  speed = 0.055,
  color = CYAN,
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
      material.current.opacity = THREE.MathUtils.damp(material.current.opacity, active ? 1 : 0.55, 5, delta);
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        ref={material}
        color={color}
        size={active ? size * 1.4 : size}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        toneMapped={false}
      />
    </points>
  );
}

/* -------------------------------------------------------------------------- */
/* Halo and ground glow                                                       */
/* -------------------------------------------------------------------------- */

/** Cyan ring that marks the hovered or selected component. */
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
      const s = THREE.MathUtils.damp(ring.current.scale.x, active ? 1 : 0.84, 6, delta);
      ring.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={ring} position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <mesh>
        <ringGeometry args={[radius, radius + 0.012, 72]} />
        <meshBasicMaterial ref={inner} color={CYAN} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh>
        <ringGeometry args={[radius + 0.06, radius + 0.068, 72]} />
        <meshBasicMaterial ref={outer} color={CYAN} transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Soft cyan pool of light under a floating object: grounds it without a floor. */
export function GroundGlow({
  radius = 1.1,
  opacity = 0.22,
  position = [0, 0, 0],
}: {
  radius?: number;
  opacity?: number;
  position?: [number, number, number];
}) {
  const texture = useMemo(() => makeGlowTexture(), []);
  if (!texture) return null;
  return (
    <sprite position={position} scale={[radius * 2, radius * 2, 1]} renderOrder={1}>
      <spriteMaterial map={texture} color={CYAN} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
    </sprite>
  );
}
