"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

export type Chapter = { id: string; name: string; short?: string };

/**
 * The running rail on /work: every project on the page, with a line that
 * fills as each one is read. It appears once the first chapter reaches the
 * middle of the screen and leaves after the last. Names jump to a chapter.
 */
export default function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const n = chapters.length;
  const progress = useMotionValue(0); // 0..n, chapters read so far
  const [active, setActive] = useState(-1);
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 2;
      let a = -1;
      let local = 0;
      let lastBottom = -Infinity;
      chapters.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (i === n - 1) lastBottom = r.bottom;
        if (r.top <= line) {
          a = i;
          local = Math.min(1, Math.max(0, (line - r.top) / r.height));
        }
      });
      progress.set(a < 0 ? 0 : a + local);
      setActive(a);
      setVisible(a >= 0 && lastBottom > line);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [chapters, n, progress]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(el, { offset: -112, immediate: reduce });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 top-[var(--nav-h)] z-40 border-b border-rule bg-paper transition-[opacity,translate] duration-300 motion-reduce:transition-none ${
        visible ? "opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
      }`}
    >
      <nav aria-label="Projects on this page" className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <ol
          className="hidden h-12 items-end gap-5 lg:grid"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {chapters.map((c, i) => (
            <li key={c.id} className="min-w-0">
              <button
                type="button"
                onClick={() => go(c.id)}
                aria-current={i === active ? "true" : undefined}
                className={`block w-full pb-2 text-left text-[0.8125rem] leading-none transition-colors hover:text-ink ${
                  i === active ? "text-ink" : i < active ? "text-ink-2" : "text-ink-3"
                }`}
              >
                <span className="block truncate pb-2.5">
                  {c.short ?? c.name}
                  {c.short && <span className="sr-only">{c.name.slice(c.short.length)}</span>}
                </span>
                <Segment progress={progress} index={i} />
              </button>
            </li>
          ))}
        </ol>

        <div className="flex h-10 items-center gap-4 lg:hidden">
          <p className="min-w-0 flex-1 truncate text-[0.875rem] font-medium text-ink">
            {chapters[Math.max(0, active)]?.name}
          </p>
          <ol className="flex w-32 shrink-0 gap-1" aria-hidden>
            {chapters.map((c, i) => (
              <li key={c.id} className="flex-1">
                <Segment progress={progress} index={i} />
              </li>
            ))}
          </ol>
        </div>
      </nav>
    </div>
  );
}

function Segment({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const scaleX = useTransform(progress, (v) => Math.min(1, Math.max(0, v - index)));
  return (
    <span className="relative block h-[2px] w-full overflow-hidden bg-rule">
      <motion.span style={{ scaleX }} className="absolute inset-0 origin-left bg-accent" />
    </span>
  );
}
