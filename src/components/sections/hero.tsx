import Link from "next/link";
import ExtLink from "@/components/ext-link";
import HeroArt from "@/components/hero-art";
import { SITE } from "@/lib/site";

/** Home page opening: who, what, and the four ways onward. */
export default function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-24"
    >
      <HeroArt />
      <p className="rise text-[0.9375rem] text-ink-2">
        {SITE.name}, {SITE.role.toLowerCase()} in {SITE.location}
      </p>
      <h1
        id="intro"
        className="rise mt-6 max-w-[19ch] font-display text-display-1 text-ink [animation-delay:90ms]"
      >
        I design, build and ship <span className="whitespace-nowrap">data-heavy</span> software,
        end to end.
      </h1>
      <div className="rise mt-12 grid gap-6 border-t border-rule pt-8 [animation-delay:180ms] md:mt-16 md:grid-cols-12 md:gap-10">
        <p className="max-w-[38rem] font-display text-lead text-ink-2 md:col-span-7">
          Schema, server logic, interface and deployment. Seven products are live, plus a
          four-app exam suite running on one engine.
        </p>
        <ul className="flex flex-wrap gap-x-7 text-[0.9375rem] md:col-span-5 md:justify-end md:self-end">
          <li>
            <Link href="/work" className="link inline-flex min-h-11 items-center font-medium">
              See the work
            </Link>
          </li>
          <li>
            <ExtLink href={SITE.resume} className="link inline-flex min-h-11 items-center">
              Résumé
            </ExtLink>
          </li>
          <li>
            <ExtLink href={SITE.linkedin} className="link inline-flex min-h-11 items-center">
              LinkedIn
            </ExtLink>
          </li>
          <li>
            <ExtLink href={SITE.github} className="link inline-flex min-h-11 items-center">
              GitHub
            </ExtLink>
          </li>
        </ul>
      </div>
    </section>
  );
}
