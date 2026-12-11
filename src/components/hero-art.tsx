"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroSculpture = dynamic(() => import("@/components/hero-sculpture"), { ssr: false });

/** True when the browser can draw WebGL 2; the test context is released straight away. */
function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/**
 * The 3D piece beside the home headline, loaded only where it can be seen and
 * run well: wide screens with WebGL, and never for anyone who asks for
 * reduced motion. Phones and tablets don't download it.
 */
export default function HeroArt() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    const gl = hasWebGL();
    const update = () => setOn(gl && mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return on ? <HeroSculpture /> : null;
}
