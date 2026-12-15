'use client';

/**
 * Los cuatro instrumentos que aparecen cuando la niebla se abre (UX.md §6, llegada a la
 * portada). Procedurales y de pocos polígonos: cada uno con su acento de identidad.
 * TODO: reemplazar por modelos de Blender (UX.md §9) cuando existan.
 */
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react';
import * as THREE from 'three';
import { color, instrumentColor } from '@/design/tokens';

type Materials = Record<'accent' | 'dark' | 'light' | 'metal', THREE.MeshStandardMaterial>;

function useMaterials(accent: string): Materials {
  const materials = useMemo(() => {
    const make = (c: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
      new THREE.MeshStandardMaterial({
        color: c,
        roughness: 0.55,
        metalness: 0.1,
        transparent: true,
        opacity: 0,
        ...extra,
      });
    return {
      accent: make(accent, { emissive: new THREE.Color(accent), emissiveIntensity: 0.18 }),
      dark: make(color.noche, { roughness: 0.4 }),
      light: make(color.niebla, {
        emissive: new THREE.Color(color.niebla),
        emissiveIntensity: 0.08,
      }),
      metal: make(color.alba, {
        metalness: 0.7,
        roughness: 0.3,
        emissive: new THREE.Color(color.alba),
        emissiveIntensity: 0.15,
      }),
    };
  }, [accent]);
  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials]);
  return materials;
}

function Piano({ m }: { m: Materials }) {
  const whites = 9;
  return (
    <group rotation={[0.55, -0.25, 0]}>
      <mesh material={m.dark} position={[0, 0, -0.32]}>
        <boxGeometry args={[2.3, 0.32, 0.5]} />
      </mesh>
      {Array.from({ length: whites }, (_, i) => (
        <mesh key={`w${i}`} material={m.accent} position={[(i - (whites - 1) / 2) * 0.24, 0, 0.12]}>
          <boxGeometry args={[0.22, 0.14, 0.9]} />
        </mesh>
      ))}
      {[0, 1, 3, 4, 5, 7].map((i) => (
        <mesh
          key={`b${i}`}
          material={m.dark}
          position={[(i - (whites - 1) / 2 + 0.5) * 0.24, 0.1, -0.06]}
        >
          <boxGeometry args={[0.13, 0.14, 0.52]} />
        </mesh>
      ))}
    </group>
  );
}

function Microphone({ m }: { m: Materials }) {
  return (
    <group rotation={[0, 0, -0.32]}>
      <mesh material={m.accent} position={[0, 0.55, 0]}>
        <sphereGeometry args={[0.36, 24, 16]} />
      </mesh>
      <mesh material={m.metal} position={[0, 0.55, 0]}>
        <torusGeometry args={[0.37, 0.025, 8, 32]} />
      </mesh>
      <mesh material={m.dark} position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.16, 0.09, 1.15, 20]} />
      </mesh>
      <mesh material={m.metal} position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.2, 0.17, 0.12, 20]} />
      </mesh>
    </group>
  );
}

function Guitar({ m }: { m: Materials }) {
  return (
    <group rotation={[0.1, 0.35, -0.5]} scale={0.9}>
      <mesh material={m.accent} position={[0, -0.45, 0]} scale={[1, 1, 0.28]}>
        <sphereGeometry args={[0.62, 28, 18]} />
      </mesh>
      <mesh material={m.accent} position={[0, 0.25, 0]} scale={[1, 1, 0.28]}>
        <sphereGeometry args={[0.46, 28, 18]} />
      </mesh>
      <mesh material={m.dark} position={[0, -0.12, 0.15]}>
        <circleGeometry args={[0.17, 24]} />
      </mesh>
      <mesh material={m.dark} position={[0, 1.15, 0.02]}>
        <boxGeometry args={[0.14, 1.5, 0.08]} />
      </mesh>
      <mesh material={m.dark} position={[0, 2.0, 0.02]}>
        <boxGeometry args={[0.24, 0.34, 0.07]} />
      </mesh>
      <mesh material={m.metal} position={[0, 0.55, 0.075]}>
        <boxGeometry args={[0.07, 2.4, 0.01]} />
      </mesh>
    </group>
  );
}

function Drum({ m }: { m: Materials }) {
  return (
    <group rotation={[0.35, 0.2, 0]}>
      <mesh material={m.accent}>
        <cylinderGeometry args={[0.6, 0.6, 0.5, 32, 1, true]} />
      </mesh>
      <mesh material={m.light} position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.6, 32]} />
      </mesh>
      {[0.25, -0.25].map((y) => (
        <mesh key={y} material={m.metal} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.61, 0.035, 8, 40]} />
        </mesh>
      ))}
      <mesh material={m.metal} position={[0.75, 0.75, -0.3]} rotation={[0.25, 0, -0.2]}>
        <cylinderGeometry args={[0.03, 0.55, 0.08, 32]} />
      </mesh>
      {[-0.18, 0.18].map((x, i) => (
        <mesh
          key={x}
          material={m.light}
          position={[x, 0.62, 0.1]}
          rotation={[0.9, 0, i ? -0.45 : 0.45]}
        >
          <cylinderGeometry args={[0.025, 0.035, 1.1, 8]} />
        </mesh>
      ))}
    </group>
  );
}

const ITEMS: { id: string; accent: string; Shape: (p: { m: Materials }) => ReactNode }[] = [
  { id: 'piano', accent: instrumentColor.piano, Shape: Piano },
  { id: 'canto', accent: instrumentColor.canto, Shape: Microphone },
  { id: 'guitarra', accent: instrumentColor.guitarra, Shape: Guitar },
  { id: 'bateria', accent: instrumentColor.bateria, Shape: Drum },
];

/**
 * Dónde se ven, en coordenadas de pantalla (-1 a 1). Van en la franja baja del hero, que es
 * la parte que sigue a la vista mientras se baja, y a la derecha del texto en pantallas anchas.
 */
const WIDE_X = [0.29, 0.47, 0.68, 0.88];
const NARROW_X = [-0.66, -0.22, 0.22, 0.66];
const SCREEN_Y = -0.58;
const DISTANCE = 13;

function Instrument({
  index,
  progress,
  item,
}: {
  index: number;
  progress: MutableRefObject<number>;
  item: (typeof ITEMS)[number];
}) {
  const group = useRef<THREE.Group>(null);
  const anchor = useMemo(() => new THREE.Vector3(), []);
  const glow = useRef<THREE.PointLight>(null);
  const m = useMaterials(item.accent);
  const { Shape } = item;

  useFrame(({ clock, camera, size }) => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    const t = clock.getElapsedTime();
    // Aparecen escalonados mientras la niebla se abre, y suben: la luz nunca rebota.
    const start = 0.08 + index * 0.05;
    const shown = THREE.MathUtils.smoothstep(p, start, start + 0.18);
    const x = (size.width / size.height > 1.2 ? WIDE_X : NARROW_X)[index];
    anchor.set(x, SCREEN_Y, 0.5).unproject(camera).sub(camera.position).normalize();
    g.position.copy(camera.position).addScaledVector(anchor, DISTANCE);
    g.position.y += -(1 - shown) * 1.2 + Math.sin(t * 0.4 + index) * 0.08;
    g.rotation.y = Math.sin(t * 0.2 + index * 1.7) * 0.25;
    g.scale.setScalar(0.75 + shown * 0.1);
    g.visible = shown > 0.001;
    Object.values(m).forEach((material) => {
      material.opacity = shown;
    });
    if (glow.current) glow.current.intensity = shown * 6;
  });

  return (
    <group ref={group} visible={false}>
      <pointLight
        ref={glow}
        color={item.accent}
        intensity={0}
        distance={4}
        position={[0, 0, 1.2]}
      />
      <Shape m={m} />
    </group>
  );
}

export function Instruments({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <>
      {ITEMS.map((item, i) => (
        <Instrument key={item.id} index={i} item={item} progress={progress} />
      ))}
    </>
  );
}
