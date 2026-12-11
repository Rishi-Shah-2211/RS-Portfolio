import type { Metadata } from "next";
import Image from "next/image";
import ExtLink from "@/components/ext-link";
import { EDUCATION, EXPERIENCE, PUBLICATION, TOOLS } from "@/lib/profile";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Rishi Shah, software engineer in Canada: experience, a Springer-published paper on churn prediction, education and tools.",
};

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule">
      <div className="mx-auto grid max-w-[1240px] gap-x-10 gap-y-5 px-5 py-12 sm:px-8 md:grid-cols-12 md:py-16">
        <h2 className="label md:col-span-3">{label}</h2>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main id="main" className="pt-14 md:pt-16">
      <header className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-12 md:pb-24 md:pt-24">
        <div className="md:col-span-7">
          <h1 className="rise font-display text-display-1 text-ink">About</h1>
          <p className="rise mt-8 font-display text-lead text-ink [animation-delay:90ms]">
            I&rsquo;m {SITE.name}, a software engineer in {SITE.location}. I build data-heavy
            products end to end: the schema, the server logic, the interface and the deployment.
          </p>
          <div className="mt-6 space-y-5 font-display text-read text-ink-2">
            <p>
              Recent work includes a founder-analytics platform that benchmarks SaaS startups
              against a 500-company cohort, a comparison of three machine-learning models running
              in the browser through ONNX, and a multi-tenant inventory copilot grounded in live
              PostgreSQL data. Alongside these, I built a four-app exam suite for Kanan Test Labs.
            </p>
            <p>{SITE.principle}</p>
          </div>
        </div>
        <figure className="md:col-span-4 md:col-start-9">
          <div className="relative aspect-[3514/3836] w-full overflow-hidden bg-paper-2">
            <Image
              src="/rishi.jpg"
              alt="Portrait of Rishi Shah"
              fill
              priority
              sizes="(min-width: 768px) 30vw, 100vw"
              className="object-cover"
            />
          </div>
        </figure>
      </header>

      <Row label="Experience">
        <ul className="space-y-10">
          {EXPERIENCE.map((x) => (
            <li key={x.org}>
              <h3 className="font-display text-display-3 text-ink">{x.org}</h3>
              <p className="mt-2 text-[0.9375rem] text-ink-2">
                {x.role} · {x.place} · {x.when}
              </p>
              <ul className="mt-4 max-w-[44rem] space-y-2 text-[1rem] leading-relaxed text-ink-2">
                {x.bullets.map((b) => (
                  <li key={b} className="border-l border-rule pl-4">
                    {b}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Row>

      <Row label="Publication">
        <h3 className="max-w-[36ch] font-display text-display-3 text-ink">{PUBLICATION.title}</h3>
        <p className="mt-3 max-w-[44rem] text-[1rem] leading-relaxed text-ink-2">
          Co-author. Presented at the {PUBLICATION.conference}, {PUBLICATION.host}. Published by{" "}
          {PUBLICATION.publisher}, pages {PUBLICATION.pages}.
        </p>
        <p className="mt-1 break-all text-[0.9375rem] text-ink-3">DOI {PUBLICATION.doi}</p>
        <ExtLink
          href={`https://doi.org/${PUBLICATION.doi}`}
          className="link mt-1 inline-flex min-h-11 items-center text-[0.9375rem]"
        >
          Read the paper on SpringerLink
        </ExtLink>
      </Row>

      <Row label="Education">
        <ul className="space-y-8">
          {EDUCATION.map((e) => (
            <li key={e.degree}>
              <h3 className="font-display text-display-3 text-ink">{e.degree}</h3>
              <p className="mt-2 text-[1rem] text-ink-2">
                {e.school}
                {e.status && <> &middot; {e.status}</>}
              </p>
            </li>
          ))}
        </ul>
      </Row>

      <Row label="Tools">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <div key={t.group}>
              <dt className="font-display text-[1.3125rem] text-ink">{t.group}</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{t.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </main>
  );
}
