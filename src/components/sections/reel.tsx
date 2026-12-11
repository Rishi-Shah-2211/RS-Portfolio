"use client";

import Link from "next/link";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import FrameFigure from "@/components/frame-figure";
import type { Frame } from "@/lib/projects";

export type ReelItem = {
  id: string;
  name: string;
  tagline: string;
  meta: string;
  href: string;
  cta: string;
  frame: Frame;
};

/**
 * The home page index, scrubbed by scroll: the screen holds while the
 * reader scrolls, and each stretch of scroll brings the next piece of work
 * into the frame. Readers who ask for reduced motion get a plain list.
 */
export default function Reel({ items }: { items: ReelItem[] }) {
  return (
    <>
      <Scrubbed items={items} />
      <Listed items={items} />
    </>
  );
}

function Scrubbed({ items }: { items: ReelItem[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(items.length - 1, Math.max(0, Math.floor(v * items.length)));
    setActive((prev) => (prev === i ? prev : i));
  });

  return (
    <section
      ref={ref}
      aria-label="Selected work"
      className="relative hidden border-t border-rule motion-safe:block"
      style={{ height: `calc(100svh + ${items.length * 45}svh)` }}
    >
      <div className="sticky top-[var(--nav-h)] flex h-[calc(100svh-var(--nav-h))] items-center">
        <div className="mx-auto grid w-full max-w-[1240px] items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-7">
            <FrameFigure
              frames={items.map((it) => it.frame)}
              active={active}
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
          </div>

          <div className="lg:order-1 lg:col-span-5">
            <h2 className="label">Selected work</h2>

            <ol className="mt-4 hidden lg:block">
              {items.map((it, i) => (
                <li key={it.id}>
                  <Link
                    href={it.href}
                    aria-current={i === active ? "true" : undefined}
                    className={`block py-[0.18rem] font-display text-[clamp(1.75rem,1.05rem+1.1vw,2.5rem)] leading-[1.12] tracking-[-0.015em] transition-colors duration-300 hover:text-ink ${
                      i === active ? "text-ink" : "text-ink-3"
                    }`}
                  >
                    {it.name}
                  </Link>
                </li>
              ))}
            </ol>

            {/*
              Every item's text is stacked in one grid cell, so the column is
              always as tall as its longest entry and nothing above it shifts
              when the item changes.
            */}
            <div className="mt-2 grid lg:hidden">
              {items.map((it, i) => (
                <p
                  key={it.id}
                  aria-hidden={i !== active}
                  className={`[grid-area:1/1] font-display text-display-3 text-ink transition-opacity duration-300 motion-reduce:transition-none ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {it.name}
                </p>
              ))}
            </div>

            <div className="mt-4 grid border-t border-rule pt-4 lg:mt-7 lg:pt-5">
              {items.map((it, i) => (
                <div
                  key={it.id}
                  inert={i !== active}
                  className={`[grid-area:1/1] transition-opacity duration-300 motion-reduce:transition-none ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <p className="font-display text-[1.1875rem] leading-[1.45] text-ink-2 lg:text-[1.3125rem]">
                    {it.tagline}
                  </p>
                  <p className="mt-2 flex flex-wrap items-center gap-x-6 text-[0.875rem] text-ink-3">
                    <span>{it.meta}</span>
                    <Link href={it.href} className="link inline-flex min-h-11 items-center text-ink">
                      {it.cta}
                      <span className="sr-only">: {it.name}</span>
                    </Link>
                  </p>
                </div>
              ))}
            </div>

            <ol className="mt-3 flex gap-1 lg:hidden" aria-hidden>
              {items.map((it, i) => (
                <li
                  key={it.id}
                  className={`h-[2px] flex-1 transition-colors duration-300 ${
                    i <= active ? "bg-accent" : "bg-rule"
                  }`}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Listed({ items }: { items: ReelItem[] }) {
  return (
    <section aria-label="Selected work" className="border-t border-rule motion-safe:hidden">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-24">
        <h2 className="label">Selected work</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {items.map((it) => (
            <li key={it.id}>
              <Link href={it.href} className="group block">
                <FrameFigure frames={[it.frame]} active={0} sizes="(min-width: 768px) 45vw, 100vw" />
                <p className="mt-5 font-display text-display-3 text-ink group-hover:text-accent">
                  {it.name}
                </p>
                <p className="mt-2 font-display text-[1.1875rem] leading-[1.45] text-ink-2">
                  {it.tagline}
                </p>
                <p className="mt-2 text-[0.875rem] text-ink-3">{it.meta}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
