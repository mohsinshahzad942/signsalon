"use client";
import type React from "react";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Soft studio reflections without downloading an HDR file. */
export function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const env = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return texture;
  }, [gl]);
  useEffect(() => () => env.dispose(), [env]);
  // Children of <Canvas> attach to the scene, so this sets scene.environment.
  return <primitive object={env} attach="environment" />;
}

/** The signature: a champagne-gold ring echoing the salon's emblem, drifting and turning toward the cursor. */
export function SignatureRing() {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    const g = group.current;
    if (!g || !ring.current) return;
    const t = state.clock.elapsedTime;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.45, 2.2, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.3 + 0.35, 2.2, delta);
    ring.current.rotation.z = t * 0.12;
    g.position.y = Math.sin(t * 0.6) * 0.08;
  });
  return (
    <group ref={group}>
      <mesh ref={ring} castShadow>
        <torusGeometry args={[1.55, 0.085, 48, 220]} />
        <meshPhysicalMaterial
          color="#d9b98a"
          metalness={1}
          roughness={0.16}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMapIntensity={1.35}
        />
      </mesh>
      {/* inner hairline ring in brand rose */}
      <mesh rotation={[0, 0, 0.4]}>
        <torusGeometry args={[1.32, 0.012, 16, 200]} />
        <meshStandardMaterial color="#b0365c" metalness={0.4} roughness={0.35} emissive="#b0365c" emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

type PearlProps = { position: [number, number, number]; scale: number; speed: number; seed: number; color?: string; glass?: boolean };

export function Pearl({ position, scale, speed, seed, color = "#fbf5ee", glass = false }: PearlProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + seed;
    ref.current.position.set(
      position[0] + Math.cos(t) * 0.12 + state.pointer.x * 0.18 * scale,
      position[1] + Math.sin(t * 1.3) * 0.16 + state.pointer.y * 0.12 * scale,
      position[2],
    );
  });
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      {glass ? (
        <meshPhysicalMaterial
          color={color}
          transmission={1}
          thickness={1.2}
          roughness={0.06}
          ior={1.45}
          iridescence={0.6}
          iridescenceIOR={1.3}
          clearcoat={1}
          envMapIntensity={1.2}
        />
      ) : (
        <meshPhysicalMaterial
          color={color}
          roughness={0.22}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.12}
          sheen={1}
          sheenColor="#f3d9c7"
          iridescence={0.35}
          envMapIntensity={1.1}
        />
      )}
    </mesh>
  );
}

export default function HeroScene({ active, eventSource }: { active: boolean; eventSource?: React.RefObject<HTMLElement | null> }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.2], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      aria-hidden="true"
    >
      <StudioEnvironment />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} color="#fff4e6" />
      <directionalLight position={[-4, -2, 2]} intensity={0.5} color="#f2c7d4" />
      <SignatureRing />
      <Pearl position={[1.55, 1.25, 0.6]} scale={0.2} seed={1.7} speed={0.7} />
      <Pearl position={[-1.7, -0.95, 0.9]} scale={0.26} seed={3.4} speed={0.55} />
      <Pearl position={[-1.4, 1.45, -0.4]} scale={0.12} seed={5.1} speed={0.9} />
      <Pearl position={[1.25, -1.3, 0.4]} scale={0.3} seed={6.8} speed={0.45} color="#f4d3de" glass />
      <Pearl position={[1.95, -0.1, -0.6]} scale={0.09} seed={8.5} speed={1.1} color="#e8cf9f" />
    </Canvas>
  );
}
