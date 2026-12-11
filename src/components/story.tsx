"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import FrameFigure from "@/components/frame-figure";
import { useActiveStep } from "@/lib/use-active-step";
import type { Frame } from "@/lib/projects";

type Fit = { line: number; room: number; tail: number };

/**
 * A sticky scroll story, the pattern data journalism uses: the figure holds
 * still while the steps pass it, and each step brings its own frame.
 *
 * Wide screens put the figure beside the steps, which switch at the middle
 * of the screen. Narrow screens pin the figure under the fixed chrome; each
 * step is then as tall as the space left below the figure and switches at
 * the middle of that space, so the active step is always the one in view.
 * The pinned figure also lets go as the last step's text reaches it, so the
 * text never slides underneath.
 */
export default function Story({
  frames,
  steps,
  sizes,
  priority = false,
  underRail = false,
}: {
  frames: Frame[];
  steps: ReactNode[];
  sizes: string;
  priority?: boolean;
  /** pin below the /work chapter rail as well as the navigation */
  underRail?: boolean;
}) {
  const figure = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [fit, setFit] = useState<Fit | null>(null);
  const active = useActiveStep(refs, steps.length, fit?.line ?? null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const measure = () => {
      const el = figure.current;
      if (!el || wide.matches) {
        setFit(null);
        return;
      }
      const vh = window.innerHeight;
      const bottom = (parseFloat(getComputedStyle(el).top) || 0) + el.offsetHeight;
      const room = Math.max(0, Math.round(vh - bottom));

      // distance from the top of the last step's text to the bottom of its
      // step (text is centred; py-8 gives each step 64px of padding)
      const content = refs.current[steps.length - 1]?.firstElementChild as HTMLElement | null;
      const h = content?.offsetHeight ?? 0;
      const tail = content ? Math.round((Math.max(room, h + 64) + h) / 2 + 16) : 0;

      const next = { line: Math.round((bottom + vh) / 2), room, tail };
      setFit((prev) =>
        prev && prev.line === next.line && prev.room === next.room && prev.tail === next.tail ? prev : next,
      );
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    wide.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      wide.removeEventListener("change", measure);
    };
  }, [steps.length]);

  const style = {
    "--story-top": underRail ? "calc(var(--nav-h) + var(--rail-h))" : "var(--nav-h)",
    ...(fit ? { "--step-h": `${fit.room}px`, marginBottom: fit.tail } : {}),
  } as CSSProperties;

  return (
    // flow-root stops the list's negative margin collapsing into this box's own
    <div className="flow-root lg:grid lg:grid-cols-12 lg:gap-x-12" style={style}>
      <div
        ref={figure}
        className="sticky top-[var(--story-top)] z-10 -mx-5 bg-paper px-5 py-3 sm:-mx-8 sm:px-8 lg:order-2 lg:col-span-7 lg:mx-0 lg:flex lg:h-[calc(100svh-var(--story-top))] lg:items-center lg:bg-transparent lg:px-0 lg:py-0"
      >
        <FrameFigure frames={frames} active={active} sizes={sizes} priority={priority} />
      </div>
      {/*
        On phones the list hangs below the story's box by `tail`: the box
        (which bounds the pinned figure) ends where the last step's text
        begins, while the page still makes room for the whole list.
      */}
      <ol className="lg:order-1 lg:col-span-5" style={fit ? { marginBottom: -fit.tail } : undefined}>
        {steps.map((step, i) => (
          <li
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-current={i === active ? "step" : undefined}
            className={`flex min-h-[var(--step-h,60svh)] items-center py-8 transition-opacity duration-500 motion-reduce:transition-none lg:min-h-[78svh] lg:py-14 ${
              i === active ? "opacity-100" : "opacity-35"
            }`}
          >
            <div className="w-full max-w-[32rem]">{step}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
