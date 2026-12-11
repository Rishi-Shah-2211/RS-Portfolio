import type { Metadata } from "next";
import Link from "next/link";
import ChapterRail, { type Chapter } from "@/components/chapter-rail";
import Projects from "@/components/sections/projects";
import TestPrep from "@/components/sections/test-prep";
import { PROJECTS } from "@/lib/projects";
import { KANAN } from "@/lib/test-prep";
import { SHOW_TEST_PREP } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Seven products in production and a four-app exam suite, each told in three steps with a full case study: founder analytics, in-browser machine learning, grounded copilots and cross-platform tools.",
};

export default function WorkPage() {
  const chapters: Chapter[] = PROJECTS.map((p) => ({ id: p.slug, name: p.name, short: p.short }));
  if (SHOW_TEST_PREP) chapters.push({ id: KANAN.id, name: KANAN.name });

  return (
    <main id="main" className="pt-14 md:pt-16">
      <header className="mx-auto max-w-[1240px] px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-24">
        <h1 className="rise font-display text-display-1 text-ink">Work</h1>
        <div className="rise mt-10 grid gap-8 border-t border-rule pt-8 [animation-delay:120ms] md:mt-14 md:grid-cols-12 md:gap-10">
          <p className="max-w-[38rem] font-display text-lead text-ink-2 md:col-span-7">
            Seven products in production and a suite of four exam apps. Each is told in three
            steps: what it is, how it works and what it shows. Every product has a full case
            study.
          </p>
          <nav aria-label="On this page" className="md:col-span-5">
            <p className="label">On this page</p>
            <ol className="mt-2 grid gap-x-6 text-[0.9375rem] sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {chapters.map((c) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="link inline-flex min-h-11 items-center whitespace-nowrap">
                    {c.name}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      <ChapterRail chapters={chapters} />
      <Projects />
      {SHOW_TEST_PREP && <TestPrep />}

      <nav aria-label="More pages" className="border-t border-rule">
        <div className="mx-auto grid max-w-[1240px] px-5 sm:px-8 md:grid-cols-2 md:gap-10">
          <Link href="/about" className="group block border-b border-rule py-12 md:border-b-0 md:py-20">
            <span className="label">Next</span>
            <span className="mt-2 block font-display text-display-2 text-ink transition-colors group-hover:text-accent">
              About
            </span>
            <span className="mt-3 block max-w-[26rem] text-[0.9375rem] leading-relaxed text-ink-2">
              Experience, the Springer paper and the tools behind the work.
            </span>
          </Link>
          <Link href="/contact" className="group block py-12 md:py-20">
            <span className="label">Or</span>
            <span className="mt-2 block font-display text-display-2 text-ink transition-colors group-hover:text-accent">
              Contact
            </span>
            <span className="mt-3 block max-w-[26rem] text-[0.9375rem] leading-relaxed text-ink-2">
              Email, phone, LinkedIn and GitHub.
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
