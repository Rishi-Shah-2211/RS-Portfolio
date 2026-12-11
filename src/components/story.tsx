"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import FrameFigure from "@/components/frame-figure";
import { useActiveStep } from "@/lib/use-active-step";
import type { Frame } from "@/lib/projects";

/**
 * A sticky scroll story, the pattern data journalism uses: the figure holds
 * still while the steps pass it, and each step brings its own frame. On
 * large screens the figure sits beside the steps; on small screens it pins
 * under the fixed chrome and the steps scroll beneath it.
 */
export default function Story({
  frames,
  steps,
  sizes,
  priority = false,
  top = 56,
  topLg = 64,
}: {
  frames: Frame[];
  steps: ReactNode[];
  sizes: string;
  priority?: boolean;
  /** height of the fixed chrome above the story on small and large screens */
  top?: number;
  topLg?: number;
}) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const active = useActiveStep(refs, steps.length);

  return (
    <div
      className="lg:grid lg:grid-cols-12 lg:gap-x-12"
      style={{ "--story-top": `${top}px`, "--story-top-lg": `${topLg}px` } as CSSProperties}
    >
      <div className="sticky top-[var(--story-top)] z-10 -mx-5 bg-paper px-5 py-3 sm:-mx-8 sm:px-8 lg:top-[var(--story-top-lg)] lg:order-2 lg:col-span-7 lg:mx-0 lg:flex lg:h-[calc(100svh-var(--story-top-lg))] lg:items-center lg:bg-transparent lg:px-0 lg:py-0">
        <FrameFigure frames={frames} active={active} sizes={sizes} priority={priority} />
      </div>
      <ol className="lg:order-1 lg:col-span-5">
        {steps.map((step, i) => (
          <li
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-current={i === active ? "step" : undefined}
            className={`flex min-h-[68svh] items-center py-14 transition-opacity duration-500 motion-reduce:transition-none lg:min-h-[78svh] ${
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
