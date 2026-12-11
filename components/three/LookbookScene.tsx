"use client";
import type React from "react";
import { Component, Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lookbook } from "@/data/business";
import imageLoader from "@/lib/image-loader";
import { Pearl, SignatureRing, StudioEnvironment } from "./HeroScene";

/**
 * three.js version of the hero lookbook. The salon's photographs are textured
 * panels standing in a real 3D line that recedes into champagne fog, with the
 * gold signature ring and pearls floating behind them. The DOM component owns
 * the state; this scene reads `p` (current look, a float) every frame.
 */

const N = lookbook.length;
const CARD_H = 2.05;
const CARD_W = CARD_H * 0.76;
// depth stops:    -1     0      1      2      3      4      5
const KX = [-2.9, -0.62, 0.6, 1.42, 2.05, 2.55, 2.95];
const KY = [-0.2, -0.08, 0.1, 0.24, 0.34, 0.42, 0.48];
const KZ = [1.6, 0, -1.4, -2.8, -4.2, -5.6, -7.0];
const KR = [0.42, 0.14, -0.1, -0.2, -0.26, -0.3, -0.32];
const KO = [0, 1, 1, 1, 0.92, 0.6, 0];

const wrap = (x: number, n: number) => ((x % n) + n) % n;
function sample(t: number[], d: number) {
  const k = Math.min(Math.max(d + 1, 0), t.length - 1);
  const i = Math.min(Math.floor(k), t.length - 2);
  return t[i] + (t[i + 1] - t[i]) * (k - i);
}


/** Rounded-corner alpha mask, drawn once. */
function useRoundedMask() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = Math.round(256 / 0.76);
    const g = c.getContext("2d")!;
    g.fillStyle = "#000";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#fff";
    g.beginPath();
    g.roundRect(1, 1, c.width - 2, c.height - 2, 30);
    g.fill();
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }, []);
}

/** Soft elliptical floor shadow, drawn once. */
function useShadowTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(20,28,58,0.55)");
    r.addColorStop(1, "rgba(20,28,58,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
}

type CardsProps = {
  pRef: React.RefObject<number>;
  onPick: (i: number) => void;
};

function Cards({ pRef, onPick }: CardsProps) {
  const urls = useMemo(() => lookbook.map((l) => imageLoader({ src: l.photo.src, width: 1280 })), []);
  const textures = useLoader(THREE.TextureLoader, urls);
  const gl = useThree((s) => s.gl);
  const mask = useRoundedMask();
  const shadow = useShadowTexture();
  const groups = useRef<(THREE.Group | null)[]>([]);
  const mats = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const shadowMats = useRef<(THREE.MeshBasicMaterial | null)[]>([]);

  // Fit each photo like CSS object-fit: cover, honouring the focus point.
  useEffect(() => {
    textures.forEach((t, i) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
      const img = t.image as { width: number; height: number };
      const imgA = img.width / img.height;
      const cardA = CARD_W / CARD_H;
      const [fx, fy] = (lookbook[i].focus ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
      if (imgA > cardA) {
        const r = cardA / imgA;
        t.repeat.set(r, 1);
        t.offset.set((1 - r) * fx, 0);
      } else {
        const r = imgA / cardA;
        t.repeat.set(1, r);
        t.offset.set(0, (1 - r) * (1 - fy));
      }
      t.needsUpdate = true;
    });
  }, [textures, gl]);

  useFrame(() => {
    const p = pRef.current ?? 0;
    for (let i = 0; i < N; i++) {
      const g = groups.current[i];
      if (!g) continue;
      let d = wrap(i - p, N);
      if (d >= N - 1) d -= N;
      g.position.set(sample(KX, d), sample(KY, d), sample(KZ, d));
      g.rotation.y = sample(KR, d);
      const o = sample(KO, d);
      const m = mats.current[i];
      if (m) m.opacity = o;
      const s = shadowMats.current[i];
      if (s) s.opacity = o * 0.9;
      g.visible = o > 0.003;
    }
  });

  return (
    <>
      {lookbook.map((l, i) => (
        <group
          key={l.photo.src}
          ref={(g) => {
            groups.current[i] = g;
          }}
        >
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onPick(i);
            }}
            onPointerOver={() => (document.body.style.cursor = "pointer")}
            onPointerOut={() => (document.body.style.cursor = "")}
          >
            <planeGeometry args={[CARD_W, CARD_H]} />
            <meshBasicMaterial
              ref={(m) => {
                mats.current[i] = m;
              }}
              map={textures[i]}
              alphaMap={mask}
              transparent
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, -CARD_H / 2 - 0.06, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[CARD_W * 1.15, 0.42]} />
            <meshBasicMaterial
              ref={(m) => {
                shadowMats.current[i] = m;
              }}
              map={shadow}
              transparent
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}

/** If a photo cannot load (offline, blocked CDN), hand over to the CSS version. */
class TextureBoundary extends Component<{ onError: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Camera: fit the line to the stage and drift gently with the pointer. */
function Rig() {
  useFrame((state, delta) => {
    const { size } = state;
    const aspect = size.width / Math.max(size.height, 1);
    const dist = 7.4 / Math.min(1, aspect / 0.95);
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, 0.9 + state.pointer.x * 0.35, 2, delta);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, 0.35 + state.pointer.y * 0.22, 2, delta);
    cam.position.z = THREE.MathUtils.damp(cam.position.z, dist, 3, delta);
    cam.lookAt(0.95, 0.15, -2.2);
  });
  return null;
}

export default function LookbookScene({
  active,
  pRef,
  onPick,
  onError,
  eventSource,
}: {
  onError: () => void;
  active: boolean;
  pRef: React.RefObject<number>;
  onPick: (i: number) => void;
  eventSource: React.RefObject<HTMLElement | null>;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      eventSource={eventSource as React.RefObject<HTMLElement>}
      eventPrefix="client"
      dpr={[1, 1.75]}
      camera={{ position: [0.9, 0.35, 7.4], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        scene.fog = new THREE.Fog("#f6efe4", 8.5, 16);
      }}
    >
      <StudioEnvironment />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} color="#fff4e6" />
      <directionalLight position={[-4, -2, 2]} intensity={0.5} color="#f2c7d4" />
      <Rig />
      <group position={[1.9, 0.55, -3.6]} scale={1.55}>
        <SignatureRing />
      </group>
      <Pearl position={[-1.75, 1.35, 0.6]} scale={0.16} seed={1.7} speed={0.7} />
      <Pearl position={[0.6, -1.45, 0.8]} scale={0.22} seed={3.4} speed={0.55} color="#f4d3de" glass />
      <Pearl position={[3.4, 1.7, -2]} scale={0.14} seed={5.1} speed={0.9} />
      <Pearl position={[-2.1, -1.2, -0.6]} scale={0.1} seed={8.5} speed={1.1} color="#e8cf9f" />
      <TextureBoundary onError={onError}>
        <Suspense fallback={null}>
          <Cards pRef={pRef} onPick={onPick} />
        </Suspense>
      </TextureBoundary>
    </Canvas>
  );
}
