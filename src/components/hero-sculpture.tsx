"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * A glossy plum torus knot turning inside a thin gold ring, set in the empty
 * space beside the home headline. It leans toward the pointer and pauses when
 * the hero scrolls away. The gloss comes from a small studio light map drawn
 * on a canvas, so nothing extra is downloaded. Loaded only through HeroArt.
 */

// Scene colours: the knot is the site accent (--color-accent); the gold ring
// and the rose fill light are the warm tones that light it.
const PLUM = "#6e2746";
const GOLD = "#ad8754";
const ROSE = "#d8bccb";

/** shared smoothed pointer, -1..1 on each axis */
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

function StudioEnv() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 256;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.35, "#f0e6ec");
    g.addColorStop(0.62, "#b98e6a");
    g.addColorStop(1, "#2a1520");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 256);
    // two soft light strips: the highlights that read as gloss
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.fillRect(0, 18, 64, 26);
    ctx.fillStyle = "rgba(216,188,203,0.75)";
    ctx.fillRect(0, 120, 64, 14);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromEquirectangular(tex).texture;
    scene.environment = env;

    return () => {
      scene.environment = null;
      env.dispose();
      tex.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Knot() {
  const knot = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;

    if (knot.current) {
      knot.current.rotation.y += d * 0.26;
      knot.current.rotation.x += d * 0.1;
      knot.current.rotation.z += (pointer.x * 0.35 - knot.current.rotation.z) * 0.05;
      knot.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.06;
    }
    if (ring.current) ring.current.rotation.z += d * 0.14;

    const cam = state.camera;
    cam.position.x += (pointer.x * 0.55 - cam.position.x) * 0.05;
    cam.position.y += (-pointer.y * 0.45 - cam.position.y) * 0.05;
    cam.lookAt(0, 0, 0);
  });

  return (
    <>
      <mesh ref={knot}>
        <torusKnotGeometry args={[1.05, 0.34, 220, 34]} />
        <meshPhysicalMaterial
          color={PLUM}
          metalness={0.96}
          roughness={0.11}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.6}
        />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI * 0.42, 0, 0]}>
        <torusGeometry args={[1.85, 0.022, 16, 150]} />
        <meshPhysicalMaterial color={GOLD} metalness={1} roughness={0.18} envMapIntensity={1.8} />
      </mesh>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 4]} intensity={1.5} />
      <directionalLight position={[-4, -2, 2]} intensity={0.8} color={ROSE} />
    </>
  );
}

type Box = { left: number; top: number; size: number };

export default function HeroSculpture() {
  const wrap = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [inView, setInView] = useState(true);
  const [shown, setShown] = useState(false);

  // Fit the piece to the empty space right of the headline: centred in it,
  // level with the headline, clear of the text. Layout offsets are used for
  // height so the headline's entrance animation does not skew the reading.
  useEffect(() => {
    const section = wrap.current?.parentElement;
    const h1 = document.getElementById("intro");
    if (!section || !h1) return;
    const measure = () => {
      const s = section.getBoundingClientRect();
      const right = s.width - parseFloat(getComputedStyle(section).paddingRight);
      const range = document.createRange();
      range.selectNodeContents(h1);
      const lines = [...range.getClientRects()];
      if (lines.length === 0) return;
      const textRight = Math.max(...lines.map((r) => r.right)) - s.left;
      const free = right - textRight;
      const size = Math.round(Math.min(400, free - 32, h1.offsetHeight + 96));
      if (size < 200) {
        setBox(null);
        return;
      }
      setBox({
        left: Math.round(textRight + (free - size) / 2),
        top: Math.round(h1.offsetTop + h1.offsetHeight / 2 - size / 2),
        size,
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className={`pointer-events-none absolute transition-opacity duration-700 ${shown ? "opacity-100" : "opacity-0"}`}
      style={box ? { left: box.left, top: box.top, width: box.size, height: box.size } : { display: "none" }}
    >
      {box && (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={inView ? "always" : "never"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 6], fov: 40 }}
          onCreated={() => setShown(true)}
        >
          <StudioEnv />
          <Knot />
        </Canvas>
      )}
    </div>
  );
}
