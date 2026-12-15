"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * A glossy plum torus knot turning inside a thin gold ring, with the stack
 * orbiting around it, set in the empty space beside the home headline. It
 * leans toward the pointer and pauses when the hero scrolls away. The gloss
 * comes from a small studio light map drawn on a canvas, so nothing extra is
 * downloaded. Loaded only through HeroArt.
 */

const STACK = ["TypeScript", "Next.js", "Postgres", "Three.js", "Prisma", "ONNX", "Python", "Supabase"];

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

/**
 * The stack names circling the knot, nearer ones larger and stronger. The
 * sideways swing is capped by `room` (pixels from the centre to the text on
 * the left and to the window edge on the right) so a name never runs into
 * the headline.
 */
function StackOrbit({ running, room }: { running: boolean; room: { left: number; right: number } }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !running) return;
    const chips = Array.from(el.children) as HTMLElement[];
    const half = Math.max(...chips.map((c) => c.offsetWidth)) / 2;
    let raf = 0;
    let t = 0;
    const tick = () => {
      t += 0.0045;
      const r = el.getBoundingClientRect();
      const R = Math.min(r.width, r.height) * 0.44;
      const rx = Math.max(0, Math.min(R * 1.35, room.left - half, room.right - half));
      chips.forEach((c, i) => {
        const a = t * 1.5 + (i / chips.length) * Math.PI * 2;
        const x = Math.cos(a);
        const z = Math.sin(a);
        const s = 0.66 + 0.34 * ((z + 1) / 2);
        const op = 0.2 + 0.7 * ((z + 1) / 2);
        c.style.transform = `translate(-50%,-50%) translate(${x * rx}px, ${Math.sin(a * 1.7) * R * 0.3}px) scale(${s})`;
        c.style.opacity = String(op);
        c.style.zIndex = String(Math.round(z * 10) + 10);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, room.left, room.right]);

  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0" aria-hidden>
      {STACK.map((s) => (
        <span
          key={s}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-accent/20 bg-white/80 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink opacity-0 backdrop-blur-[2px] will-change-transform"
        >
          {s}
        </span>
      ))}
    </div>
  );
}

type Box = { left: number; top: number; size: number; room: { left: number; right: number } };

export default function HeroSculpture() {
  const wrap = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [inView, setInView] = useState(true);
  const [shown, setShown] = useState(false);

  // Fit the piece to the empty space right of the headline, clear of the
  // text. It is centred on the lower lines, which are shorter than the
  // first, so the orbiting names have room to swing out on the left. Line
  // positions are read relative to the headline itself, so its entrance
  // animation does not skew them.
  useEffect(() => {
    const section = wrap.current?.parentElement;
    const h1 = document.getElementById("intro");
    if (!section || !h1) return;
    const measure = () => {
      const s = section.getBoundingClientRect();
      const h = h1.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(h1);
      const lines: { top: number; bottom: number; right: number }[] = [];
      for (const r of range.getClientRects()) {
        if (r.width < 1) continue;
        const top = r.top - h.top + h1.offsetTop;
        const line = lines.find((l) => Math.abs(l.top - top) < 8);
        if (line) line.right = Math.max(line.right, r.right - s.left);
        else lines.push({ top, bottom: top + r.height, right: r.right - s.left });
      }
      if (lines.length === 0) return;
      lines.sort((a, b) => a.top - b.top);

      const lower = lines.length > 1 ? lines.slice(1) : lines;
      const cy = (lower[0].top + lower[lower.length - 1].bottom) / 2;

      const contentRight = s.width - parseFloat(getComputedStyle(section).paddingRight);
      const textRight = Math.max(...lines.map((l) => l.right));
      const free = contentRight - textRight;
      // the knot fills about 90% of its box; keep it clear of the rule below
      const row = h1.nextElementSibling as HTMLElement | null;
      const floor = row ? (row.offsetTop - 24 - cy) / 0.45 : Infinity;
      const size = Math.round(Math.min(400, free - 32, h1.offsetHeight + 96, floor));
      if (size < 200) {
        setBox(null);
        return;
      }
      const cx = textRight + free / 2;
      const band = size * 0.44 * 0.3 + 16; // how far the names travel up and down
      const nearText = Math.max(
        ...lines.filter((l) => l.bottom > cy - band && l.top < cy + band).map((l) => l.right),
        0,
      );
      const windowRight = document.documentElement.clientWidth - s.left;
      setBox({
        left: Math.round(cx - size / 2),
        top: Math.round(cy - size / 2),
        size,
        room: { left: Math.round(cx - nearText - 24), right: Math.round(windowRight - 16 - cx) },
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
        <>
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
          <StackOrbit running={inView} room={box.room} />
        </>
      )}
    </div>
  );
}
