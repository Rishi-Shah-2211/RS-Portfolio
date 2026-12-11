"use client";

import { ReactLenis } from "lenis/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { LenisRef } from "lenis/react";

/**
 * Lenis-smoothed wheel scrolling on desktop. Touch devices keep their own
 * native momentum scrolling, and anyone who asks for reduced motion gets
 * plain native scrolling too.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const [native, setNative] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setNative(
      window.matchMedia("(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)")
        .matches,
    );
    setMounted(true);
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;
    lenis.resize();
    lenis.start();
    const id = window.requestAnimationFrame(() => {
      lenis.resize();
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    });
    return () => window.cancelAnimationFrame(id);
  }, [native, mounted]);

  if (mounted && native) return <>{children}</>;

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        autoRaf: true,
        lerp: 0.12,
        smoothWheel: true,
        syncTouch: false,
        anchors: true,
        wheelMultiplier: 1,
        overscroll: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
