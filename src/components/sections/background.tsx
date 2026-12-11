import Link from "next/link";
import ExtLink from "@/components/ext-link";
import { EDUCATION, EXPERIENCE, PUBLICATION } from "@/lib/profile";

/** Home page summary of experience, the paper and the degree. */
export default function Background() {
  return (
    <section aria-labelledby="background-title" className="border-t border-rule">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="background-title" className="font-display text-display-2 text-ink">
            Background
          </h2>
          <Link href="/about" className="link inline-flex min-h-11 items-center text-[0.9375rem]">
            More about me
          </Link>
        </div>

        <dl className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3">
          <div className="reveal border-t border-rule pt-5">
            <dt className="label">Experience</dt>
            <dd className="mt-4 space-y-5">
              {EXPERIENCE.map((x) => (
                <div key={x.org}>
                  <p className="font-display text-[1.375rem] leading-tight text-ink">{x.short}</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">
                    {x.role}. {x.place.split(",")[0]}, {x.when}.
                  </p>
                </div>
              ))}
            </dd>
          </div>

          <div className="reveal border-t border-rule pt-5">
            <dt className="label">Publication</dt>
            <dd className="mt-4">
              <p className="font-display text-[1.375rem] leading-snug text-ink">{PUBLICATION.title}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">
                Co-author. ICAIS 2025, {PUBLICATION.publisher}, pages {PUBLICATION.pages}.
              </p>
              <ExtLink
                href={`https://doi.org/${PUBLICATION.doi}`}
                className="link mt-1 inline-flex min-h-11 items-center text-[0.9375rem]"
              >
                Read the paper
              </ExtLink>
            </dd>
          </div>

          <div className="reveal border-t border-rule pt-5">
            <dt className="label">Education</dt>
            <dd className="mt-4 space-y-5">
              {EDUCATION.map((e) => (
                <div key={e.degree}>
                  <p className="font-display text-[1.375rem] leading-snug text-ink">{e.degree}</p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">
                    {e.school}
                    {e.status && <> &middot; {e.status}</>}
                  </p>
                </div>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
