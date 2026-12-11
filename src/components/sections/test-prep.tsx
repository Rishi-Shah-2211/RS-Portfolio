"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import ExtLink from "@/components/ext-link";
import { KANAN, PREP_APPS, type PrepApp } from "@/lib/test-prep";
import { domainOf } from "@/lib/site";

/**
 * Kanan Test Labs chapter on /work. On wider screens the four exams pin and
 * travel sideways as the reader scrolls down; on phones, and for readers who
 * ask for reduced motion, they stack as a plain list.
 */
export default function TestPrep() {
  return (
    <section
      id={KANAN.id}
      aria-labelledby="kanan-name"
      className="scroll-mt-28 border-t border-rule"
    >
      <div className="mx-auto grid max-w-[1240px] gap-6 px-5 pb-12 pt-20 sm:px-8 md:grid-cols-12 md:gap-10 md:pb-16 md:pt-28">
        <div className="md:col-span-5">
          <p className="label">Four live apps</p>
          <h2 id="kanan-name" className="mt-3 font-display text-display-2 text-ink">
            {KANAN.name}
          </h2>
        </div>
        <p className="font-display text-read text-ink-2 md:col-span-7 md:self-end">{KANAN.intro}</p>
      </div>

      <Track />

      <ul className="mx-auto grid max-w-[1240px] gap-x-10 gap-y-14 px-5 pb-20 sm:grid-cols-2 sm:px-8 motion-safe:sm:hidden">
        {PREP_APPS.map((app) => (
          <li key={app.slug}>
            <Card app={app} sizes="(min-width: 640px) 45vw, 100vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Track() {
  const ref = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLOListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!strip.current || !viewport.current) return;
      setDistance(Math.max(0, strip.current.scrollWidth - viewport.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (strip.current) ro.observe(strip.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance]);

  return (
    <div ref={ref} className="relative hidden h-[280svh] motion-safe:sm:block">
      <div
        ref={viewport}
        className="sticky top-24 flex h-[calc(100svh-6rem)] items-center overflow-hidden lg:top-28 lg:h-[calc(100svh-7rem)]"
      >
        <motion.ol
          ref={strip}
          style={{ x }}
          className="flex w-max gap-8 [--gutter:2rem] pl-[max(var(--gutter),calc((100%_-_1240px)/2_+_var(--gutter)))] pr-[max(var(--gutter),calc((100%_-_1240px)/2_+_var(--gutter)))] lg:gap-12"
        >
          {PREP_APPS.map((app) => (
            <li key={app.slug} className="w-[62vw] shrink-0 lg:w-[min(40vw,600px)]">
              <Card app={app} sizes="(min-width: 1024px) 40vw, 62vw" />
            </li>
          ))}
        </motion.ol>
      </div>
    </div>
  );
}

function Card({ app, sizes }: { app: PrepApp; sizes: string }) {
  const title = app.variant ? `${app.exam} ${app.variant}` : app.exam;
  return (
    <article>
      <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
        <Image
          src={app.image}
          alt={`${title} practice portal, start screen`}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(22_18_20/0.12)]" />
      </div>
      <h3 className="mt-5 font-display text-display-3 text-ink">
        {app.exam}
        {app.variant && <span className="text-ink-2"> {app.variant}</span>}
      </h3>
      <p className="mt-3 max-w-[36rem] text-[0.9375rem] leading-relaxed text-ink-2">{app.description}</p>
      <p className="label mt-3">{app.modules.join(" · ")}</p>
      <p className="mt-1 text-[0.9375rem]">
        <ExtLink href={app.url} className="link inline-flex min-h-11 items-center">
          {domainOf(app.url)}
        </ExtLink>
      </p>
    </article>
  );
}
