import { useRef, Suspense, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Stars, Preload } from '@react-three/drei';
import * as THREE from 'three';

/* ── Mouse parallax hook ─────────────────────────────────── */
function useMouseParallax() {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return mouse;
}

/* ── Camera rig – smooth parallax ───────────────────────── */
function CameraRig({ mouse }) {
  useFrame((state) => {
    state.camera.position.x += (mouse.current.x * 0.4 - state.camera.position.x) * 0.04;
    state.camera.position.y += (-mouse.current.y * 0.3 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

/* ── Animated lights ─────────────────────────────────────── */
function Lights() {
  const cyanRef  = useRef();
  const purpleRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    cyanRef.current.intensity   = 2.5 + Math.sin(t * 0.7) * 0.5;
    purpleRef.current.intensity = 1.8 + Math.cos(t * 0.5) * 0.4;
  });
  return (
    <>
      <ambientLight intensity={0.18} color="#1a0a2e" />
      <pointLight ref={cyanRef}   position={[ 4,  3, 3]}  color="#00f5ff" intensity={2.5} distance={14} />
      <pointLight ref={purpleRef} position={[-4, -2, 2]}  color="#a855f7" intensity={1.8} distance={12} />
      <pointLight                 position={[ 0,  5,-4]}  color="#ec4899" intensity={1.2} distance={10} />
      <directionalLight           position={[ 0,  1, 2]}  color="#ffffff" intensity={0.15} />
    </>
  );
}

/* ── Central hero orb ────────────────────────────────────── */
function HeroOrb() {
  const groupRef = useRef();
  const outerRef = useRef();
  const innerRef = useRef();
  const ringRef  = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    // Outer orb slow rotation
    outerRef.current.rotation.y  =  t * 0.12;
    outerRef.current.rotation.z  =  t * 0.06;
    // Inner core counter-rotate
    innerRef.current.rotation.y  = -t * 0.2;
    innerRef.current.rotation.x  =  t * 0.1;
    // Ring
    ringRef.current.rotation.x   =  Math.PI / 2.5 + Math.sin(t * 0.4) * 0.1;
    ringRef.current.rotation.y   =  t * 0.18;
    // Group float
    groupRef.current.position.y  = Math.sin(t * 0.6) * 0.12;
  });

  return (
    <group ref={groupRef}>
      {/* Outer distorted shell */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.3, 3]} />
        <MeshDistortMaterial
          color="#0af"
          metalness={0.85}
          roughness={0.05}
          distort={0.28}
          speed={1.8}
          emissive="#007799"
          emissiveIntensity={0.15}
          transparent opacity={0.82}
          envMapIntensity={1}
        />
      </mesh>

      {/* Inner glowing core */}
      <mesh ref={innerRef} scale={0.7}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial
          color="#a855f7"
          metalness={0.9}
          roughness={0.0}
          emissive="#a855f7"
          emissiveIntensity={0.45}
          transparent opacity={0.55}
          wireframe
        />
      </mesh>

      {/* Equatorial ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.7, 0.012, 8, 120]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#00f5ff"
          emissiveIntensity={1.2}
          transparent opacity={0.7}
          metalness={1} roughness={0}
        />
      </mesh>

      {/* Secondary ring */}
      <mesh rotation={[Math.PI / 3, 0, Math.PI / 4]}>
        <torusGeometry args={[1.9, 0.008, 8, 100]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.9}
          transparent opacity={0.5}
          metalness={1} roughness={0}
        />
      </mesh>
    </group>
  );
}

/* ── Orbiting tech nodes ─────────────────────────────────── */
function OrbitNodes() {
  const groupRef = useRef();
  const nodes = useMemo(() => [
    { angle: 0,             radius: 2.8, y:  0.4, color: '#00f5ff', size: 0.14, speed: 0.55 },
    { angle: Math.PI * 0.6, radius: 3.1, y: -0.3, color: '#a855f7', size: 0.11, speed: 0.38 },
    { angle: Math.PI * 1.2, radius: 2.6, y:  0.6, color: '#ec4899', size: 0.13, speed: 0.48 },
    { angle: Math.PI * 1.7, radius: 3.0, y: -0.5, color: '#22d3a5', size: 0.10, speed: 0.42 },
    { angle: Math.PI * 0.3, radius: 3.3, y:  0.1, color: '#00f5ff', size: 0.09, speed: 0.60 },
  ], []);

  const refs = useRef(nodes.map(() => ({ ref: null })));
  const meshRefs = refs.current.map(() => useRef());

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    nodes.forEach((node, i) => {
      const angle = node.angle + t * node.speed;
      const mr = meshRefs[i].current;
      if (!mr) return;
      mr.position.x = Math.cos(angle) * node.radius;
      mr.position.z = Math.sin(angle) * node.radius;
      mr.position.y = node.y + Math.sin(t * 0.8 + i) * 0.15;
      mr.rotation.x += 0.01;
      mr.rotation.y += 0.015;
    });
  });

  return (
    <group>
      {nodes.map((node, i) => (
        <mesh key={i} ref={meshRefs[i]}>
          <octahedronGeometry args={[node.size, 0]} />
          <meshStandardMaterial
            color={node.color}
            metalness={0.9} roughness={0.1}
            emissive={node.color}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ── Floating geometry field ─────────────────────────────── */
function FloatingShapes() {
  const shapes = useMemo(() => [
    { pos: [-3.2,  1.6, -1.5], size: 0.28, color: '#00f5ff', rotSpeed: [0.006, 0.009] },
    { pos: [ 3.4, -1.2, -2.0], size: 0.32, color: '#a855f7', rotSpeed: [0.005, 0.007] },
    { pos: [ 2.8,  2.1, -1.8], size: 0.22, color: '#ec4899', rotSpeed: [0.008, 0.005] },
    { pos: [-2.5, -1.8, -1.2], size: 0.26, color: '#22d3a5', rotSpeed: [0.007, 0.010] },
  ], []);

  const refs = shapes.map(() => useRef());

  useFrame(() => {
    shapes.forEach((s, i) => {
      if (!refs[i].current) return;
      refs[i].current.rotation.x += s.rotSpeed[0];
      refs[i].current.rotation.y += s.rotSpeed[1];
    });
  });

  return (
    <>
      {shapes.map((s, i) => (
        <Float key={i} speed={1.5 + i * 0.3} rotationIntensity={0.4} floatIntensity={0.8}>
          <mesh ref={refs[i]} position={s.pos}>
            <boxGeometry args={[s.size, s.size, s.size]} />
            <meshStandardMaterial
              color={s.color} metalness={0.85} roughness={0.12}
              emissive={s.color} emissiveIntensity={0.22}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

/* ── GPU-optimised particles ─────────────────────────────── */
function Particles({ count = 120 }) {
  const ref = useRef();
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [[0,0.96,1],[0.66,0.33,0.97],[0.93,0.28,0.6]];
    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random() - 0.5) * 14;
      pos[i*3+1] = (Math.random() - 0.5) * 10;
      pos[i*3+2] = (Math.random() - 0.5) * 8 - 2;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i*3] = c[0]; col[i*3+1] = c[1]; col[i*3+2] = c[2];
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.elapsedTime * 0.0006;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.15) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.65} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/* ── Main export ─────────────────────────────────────────── */
export default function HeroCanvas() {
  const mouse = useMouseParallax();

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 48 }}
      gl={{
        antialias: true, alpha: true,
        powerPreference: 'high-performance',
        stencil: false, depth: true,
      }}
      dpr={[1, Math.min(window.devicePixelRatio, 1.8)]}
      frameloop="always"
      performance={{ min: 0.6 }}
    >
      <Suspense fallback={null}>
        <CameraRig mouse={mouse} />
        <Lights />
        <Stars radius={60} depth={40} count={280} factor={1.8} saturation={0.4} fade speed={0.4} />
        <Particles count={100} />
        <HeroOrb />
        <OrbitNodes />
        <FloatingShapes />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
