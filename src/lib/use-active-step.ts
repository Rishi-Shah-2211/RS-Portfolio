"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Index of the step at the reading line of a scroll story: the last step
 * whose top has crossed it. The line is the middle of the screen unless
 * `line` gives it in pixels from the top (on phones, the middle of the space
 * left below a pinned figure). Before the first step the first is active,
 * and after the last the last stays active, so the figure never goes blank.
 */
export function useActiveStep(
  refs: RefObject<(HTMLElement | null)[]>,
  count: number,
  line: number | null = null,
) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = (refs.current ?? []).slice(0, count).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (els.length === 0) return;

    const vh = window.innerHeight;
    const y = line ?? vh / 2;

    // Read positions whenever a step crosses the line. Working from geometry
    // rather than from which entry fired also covers jumps, such as an
    // anchor link that lands past several steps at once.
    const update = () => {
      let i = 0;
      els.forEach((el, k) => {
        if (el.getBoundingClientRect().top <= y) i = k;
      });
      setActive(i);
    };

    // a band two pixels high along the reading line
    const rootMargin = `-${Math.max(0, Math.round(y) - 1)}px 0px -${Math.max(0, Math.round(vh - y) - 1)}px 0px`;
    const io = new IntersectionObserver(update, { rootMargin, threshold: 0 });
    els.forEach((el) => io.observe(el));
    update();
    return () => io.disconnect();
  }, [refs, count, line]);

  return active;
}
