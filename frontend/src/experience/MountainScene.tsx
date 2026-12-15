'use client';

/**
 * Escena 3D procedural del monte para la portada (UX.md §6). Sin modelos externos:
 * el relieve sale de ruido y se colorea por altura, de noche abajo a alba en la cima.
 * TODO: modelo final de Blender (UX.md §9) cuando exista.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { color } from '@/design/tokens';
import { Instruments } from './Instruments';

/** Ruido de valor 2D determinista (sin dependencias). */
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function valueNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number) {
  let total = 0;
  let amplitude = 0.5;
  let frequency = 1;
  for (let i = 0; i < 5; i++) {
    total += amplitude * valueNoise(x * frequency, y * frequency);
    frequency *= 2;
    amplitude *= 0.5;
  }
  return total;
}

const PEAK_HEIGHT = 15;

/** Ruido con crestas: aristas afiladas como las de un monte real. */
function ridged(x: number, y: number) {
  let total = 0;
  let amplitude = 0.55;
  let frequency = 1;
  for (let i = 0; i < 5; i++) {
    const n = 1 - Math.abs(valueNoise(x * frequency, y * frequency) * 2 - 1);
    total += amplitude * n * n;
    frequency *= 2.1;
    amplitude *= 0.5;
  }
  return total;
}

function falloff(x: number, z: number, cx: number, cz: number, rx: number, rz: number) {
  const d = Math.hypot((x - cx) / rx, (z - cz) / rz);
  return Math.max(0, 1 - d);
}

function heightAt(x: number, z: number) {
  // Cima principal detrás y a la derecha, hombro a la izquierda, valle al frente.
  const main = falloff(x, z, 5, -16, 16, 11);
  const shoulder = falloff(x, z, -12, -12, 13, 9);
  const mass = Math.max(main ** 1.15 * 10, shoulder ** 1.3 * 6);
  const crest = ridged(x * 0.075 + 7, z * 0.075 + 3) * 7 * Math.max(main, shoulder * 0.8);
  const hills = fbm(x * 0.09, z * 0.09) * 2.2;
  const front = Math.min(1, Math.max(0, (z + 4) / 14)); // el valle se aplana hacia la cámara
  return mass + crest + hills * (1 - front * 0.7) - 2.2;
}

function Mountain() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(90, 60, 150, 100);
    g.rotateX(-Math.PI / 2);
    const position = g.attributes.position;
    const colors = new Float32Array(position.count * 3);
    const base = new THREE.Color(color.noche);
    const mid = new THREE.Color(color.piedra);
    const light = new THREE.Color(color.alba);
    const mist = new THREE.Color(color.latente);
    const c = new THREE.Color();
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const z = position.getZ(i);
      const h = heightAt(x, z);
      position.setY(i, h);
      const t = THREE.MathUtils.clamp(h / PEAK_HEIGHT, 0, 1);
      c.copy(base).lerp(mid, Math.min(1, Math.max(0, t - 0.12) * 1.2));
      c.lerp(mist, Math.max(0, t - 0.45) * 0.5);
      c.lerp(light, Math.max(0, t - 0.72) * 1.6);
      // El valle al frente queda en penumbra: la luz solo toca lo alto y lo lejano.
      const valley = THREE.MathUtils.smoothstep(z, -8, 12);
      c.multiplyScalar(1 - 0.75 * valley * (1 - t));
      colors.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors flatShading roughness={0.95} metalness={0} />
    </mesh>
  );
}

function makeFogTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.35)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const FOG_LAYERS = [
  { y: 0.8, z: 4, scale: [70, 7], opacity: 0.4, speed: 0.012 },
  { y: 3, z: -4, scale: [80, 8], opacity: 0.3, speed: -0.009 },
  { y: 6, z: -11, scale: [90, 9], opacity: 0.22, speed: 0.007 },
  { y: 1.8, z: 10, scale: [60, 6], opacity: 0.35, speed: -0.014 },
] as const;

function Fog({ progress }: { progress: MutableRefObject<number> }) {
  const texture = useMemo(() => makeFogTexture(), []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const open = progress.current; // la niebla se abre con el scroll
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const layer = FOG_LAYERS[i];
      mesh.position.x = Math.sin(t * layer.speed * 6 + i) * 6 + (i % 2 ? 1 : -1) * open * 30;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = layer.opacity * (1 - open * 0.85);
    });
  });

  return (
    <>
      {FOG_LAYERS.map((layer, i) => (
        <mesh
          key={i}
          ref={(m) => {
            refs.current[i] = m;
          }}
          position={[0, layer.y, layer.z]}
          scale={[layer.scale[0], layer.scale[1], 1]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={texture}
            color={color.cielo}
            transparent
            depthWrite={false}
            opacity={layer.opacity}
          />
        </mesh>
      ))}
    </>
  );
}

const PARTICLES = 140;

/** Partículas de luz que suben (celebrar con luz, nunca rebotar). */
function RisingLight() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(PARTICLES * 3);
    for (let i = 0; i < PARTICLES; i++) {
      p[i * 3] = (hash(i, 1) - 0.5) * 50;
      p[i * 3 + 1] = hash(i, 2) * 20;
      p[i * 3 + 2] = (hash(i, 3) - 0.5) * 30 - 6;
    }
    return p;
  }, []);

  useFrame((_, delta) => {
    const geometry = points.current?.geometry;
    if (!geometry) return;
    const attr = geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < PARTICLES; i++) {
      let y = attr.getY(i) + delta * (0.25 + hash(i, 4) * 0.5);
      if (y > 22) y = 0;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color.alba}
        size={0.12}
        sizeAttenuation
        transparent
        opacity={0.7}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** El ascenso: la cámara sube y se acerca a la cima mientras se hace scroll. */
function Ascent({ progress }: { progress: MutableRefObject<number> }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const p = progress.current;
    const breathe = Math.sin(clock.getElapsedTime() * 0.25) * 0.3;
    camera.position.set(breathe, 3 + p * 7, 24 - p * 10);
    target.set(2, 5 + p * 4, -14);
    camera.lookAt(target);
  });
  return null;
}

/**
 * Vigila los primeros segundos: si el equipo no sostiene una animación fluida,
 * avisa una vez para que la portada pase al video en bucle (DEMO.md, plan B).
 */
function Watchdog({ onSlow }: { onSlow?: () => void }) {
  const sample = useRef({ frames: 0, time: 0, start: -1, done: false });
  useFrame((_, delta) => {
    const s = sample.current;
    if (s.done || !onSlow) return;
    s.time += delta;
    // El primer segundo se descarta: ahí compila sombreadores y sube geometría.
    if (s.time < 1) return;
    if (s.start < 0) {
      s.start = s.time;
      return;
    }
    s.frames += 1;
    const span = s.time - s.start;
    if (span >= 2.5) {
      s.done = true;
      if (s.frames / span < 24) onSlow();
    }
  });
  return null;
}

export interface MountainSceneProps {
  /** 0 al llegar, 1 cuando el hero salió de la vista. */
  progress: MutableRefObject<number>;
  /** Se llama una vez si el equipo no mueve la escena con fluidez. */
  onSlow?: () => void;
}

export default function MountainScene({ progress, onSlow }: MountainSceneProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Sin pantalla, sin cuadros: la escena se pausa cuando el hero sale de la vista.
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapper} style={{ position: 'absolute', inset: 0 }}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        camera={{ fov: 42, near: 0.1, far: 200, position: [0, 3, 24] }}
      >
        <hemisphereLight args={[color.cielo, color.noche, 0.4]} />
        <directionalLight position={[14, 3, -30]} intensity={2.6} color={color.alba} />
        <directionalLight position={[-12, 8, 20]} intensity={0.35} color={color.cielo} />
        <Mountain />
        <Fog progress={progress} />
        <RisingLight />
        <Instruments progress={progress} />
        <Ascent progress={progress} />
        <Watchdog onSlow={onSlow} />
      </Canvas>
    </div>
  );
}
