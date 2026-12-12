import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * A small dark studio, generated once per canvas. Metal and glass need
 * something to reflect; a bright room makes them look like white plastic on a
 * charcoal page. This room is charcoal with three soft panels: one silver-blue
 * key, one off-white fill and one narrow gold strip. So every highlight on
 * every object belongs to the same six-colour palette.
 */
export function Env({ intensity = 1 }: { intensity?: number }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const room = new THREE.Scene();
    room.background = new THREE.Color('#101419');

    const shell = new THREE.Mesh(
      new THREE.BoxGeometry(24, 24, 24),
      new THREE.MeshBasicMaterial({ color: '#0d1116', side: THREE.BackSide }),
    );
    room.add(shell);

    const panel = (
      color: string,
      width: number,
      height: number,
      position: [number, number, number],
      rotation: [number, number, number],
    ) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }),
      );
      mesh.position.set(...position);
      mesh.rotation.set(...rotation);
      room.add(mesh);
    };

    // Key: a tall silver-blue softbox, up and to the left.
    panel('#8ca6b8', 7, 9, [-8, 5, 2], [0, Math.PI / 2, 0]);
    // Fill: off-white card, low and to the right.
    panel('#e8edf2', 5, 6, [8, 1.5, 2], [0, -Math.PI / 2, 0]);
    // Gold strip: narrow, behind the object. One warm edge, not a wash.
    panel('#c5a875', 1.4, 5, [3, 3, -8], [0, 0, 0]);
    // Ceiling bounce, very dim.
    panel('#263746', 10, 10, [0, 11, 0], [Math.PI / 2, 0, 0]);

    // Metal needs a bright source: raise the panels above display white so the
    // chrome catches a real highlight instead of reading as flat grey.
    room.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshBasicMaterial) {
        const hex = `#${child.material.color.getHexString()}`;
        const gain = hex === '#e8edf2' ? 2.8 : hex === '#8ca6b8' ? 2.4 : hex === '#c5a875' ? 2 : 0.8;
        child.material.color.multiplyScalar(gain);
      }
    });

    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(room, 0.03);
    scene.environment = target.texture;
    scene.environmentIntensity = intensity;

    shell.geometry.dispose();
    (shell.material as THREE.Material).dispose();
    room.traverse((child) => {
      if (child instanceof THREE.Mesh && child !== shell) {
        child.geometry.dispose();
        (child.material as THREE.Material).dispose();
      }
    });
    pmrem.dispose();

    return () => {
      scene.environment = null;
      target.dispose();
    };
  }, [gl, scene, intensity]);

  return null;
}
