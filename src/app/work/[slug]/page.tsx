import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Story from "@/components/story";
import ExtLink from "@/components/ext-link";
import { PROJECTS } from "@/lib/projects";
import { domainOf } from "@/lib/site";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  const sections = [
    { title: "The problem", body: p.problem },
    { title: "The approach", body: p.approach },
    { title: "The outcome", body: p.outcome },
  ];

  return (
    <main id="main" className="pt-14 md:pt-16">
      <article>
        <header className="mx-auto max-w-[1240px] px-5 pt-10 sm:px-8 md:pt-16">
          <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-ink-3">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/work" className="link inline-flex min-h-11 items-center">
                  Work
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink-2">
                {p.name}
              </li>
            </ol>
          </nav>
          <h1 className="rise mt-6 font-display text-display-1 text-ink">{p.name}</h1>
          <p className="rise mt-5 max-w-[34ch] font-display text-lead text-ink-2 [animation-delay:90ms]">
            {p.tagline}
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-rule pt-6 md:mt-14 md:grid-cols-4">
            <div>
              <dt className="label">Year</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-ink">{p.year}</dd>
            </div>
            <div>
              <dt className="label">Role</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-ink">{p.role}</dd>
            </div>
            <div>
              <dt className="label">Status</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-ink">Live</dd>
            </div>
            <div>
              <dt className="label">Live site</dt>
              <dd className="mt-0.5 text-[0.9375rem]">
                <ExtLink href={p.url} className="link inline-flex min-h-8 items-center">
                  {domainOf(p.url)}
                </ExtLink>
              </dd>
            </div>
          </dl>
        </header>

        <div className="mx-auto mt-6 max-w-[1240px] px-5 sm:px-8 md:mt-10">
          <Story
            frames={p.frames}
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            steps={sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-display-3 text-ink">{s.title}</h2>
                <p className="mt-4 font-display text-read text-ink-2">{s.body}</p>
              </div>
            ))}
          />
        </div>

        {p.more?.map((f) => (
          <figure key={f.src} className="reveal mx-auto max-w-[1240px] px-5 pb-16 sm:px-8 md:pb-24">
            <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
              <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1240px) 1176px, 100vw" className="object-cover" />
            </div>
            <figcaption className="label mt-3">{f.alt}</figcaption>
          </figure>
        ))}

        <section className="border-t border-rule">
          <div className="mx-auto grid max-w-[1240px] gap-x-10 gap-y-6 px-5 py-16 sm:px-8 md:grid-cols-12 md:py-24">
            <h2 className="label md:col-span-3">Highlights</h2>
            <ul className="border-t border-rule md:col-span-9">
              {p.highlights.map((h) => (
                <li key={h} className="border-b border-rule py-4 font-display text-[1.3125rem] leading-snug text-ink">
                  {h}
                </li>
              ))}
            </ul>
            <h2 className="label mt-6 md:col-span-3">Built with</h2>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-ink-2 md:col-span-9">
              {p.stack.join(", ")}
            </p>
          </div>
        </section>

        <nav aria-label="Next case study" className="border-t border-rule">
          <Link
            href={`/work/${next.slug}`}
            className="group mx-auto block max-w-[1240px] px-5 py-16 sm:px-8 md:py-24"
          >
            <span className="label">Next case study</span>
            <span className="mt-3 block font-display text-display-1 text-ink transition-colors group-hover:text-accent">
              {next.name}
            </span>
            <span className="mt-4 block max-w-[34ch] font-display text-lead text-ink-2">
              {next.tagline}
            </span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
