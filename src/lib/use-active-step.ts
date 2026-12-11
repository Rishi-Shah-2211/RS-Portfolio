"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Index of the step currently crossing the middle of the viewport, the
 * reading line of a scroll story. Holds the last step once the reader
 * scrolls past it, so the figure never goes blank between steps.
 */
export function useActiveStep(
  refs: RefObject<(HTMLElement | null)[]>,
  count: number,
) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = (refs.current ?? []).slice(0, count).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = els.indexOf(entry.target as HTMLElement);
          if (i !== -1) setActive(i);
        }
      },
      // a thin band through the middle of the screen
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [refs, count]);

  return active;
}
