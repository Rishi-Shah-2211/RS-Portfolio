import Link from "next/link";
import { SITE } from "@/lib/site";

const EXAMPLES = [
  {
    slug: "vantage",
    name: "Vantage",
    text: "Percentiles are computed in TypeScript. The model writes only the memo prose around them.",
  },
  {
    slug: "planmate",
    name: "Planmate",
    text: "The copilot reads the signed-in user's live roadmap rows, not an export.",
  },
  {
    slug: "optivise",
    name: "Optivise",
    text: "Each shop's data is fetched at the moment of the question and scoped to its tenant in the data layer.",
  },
];

export default function Principle() {
  return (
    <section aria-labelledby="principle-title" className="border-t border-rule">
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-32">
        <h2 id="principle-title" className="label">
          How I use language models
        </h2>
        <p className="reveal mt-6 max-w-[30ch] font-display text-display-2 text-ink">
          {SITE.principle}
        </p>
        <ul className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3">
          {EXAMPLES.map((e) => (
            <li key={e.slug} className="reveal border-t border-rule pt-5">
              <p className="font-display text-[1.5rem] leading-tight text-ink">{e.name}</p>
              <p className="mt-3 max-w-[24rem] text-[0.9375rem] leading-relaxed text-ink-2">{e.text}</p>
              <Link
                href={`/work/${e.slug}`}
                className="link mt-2 inline-flex min-h-11 items-center text-[0.9375rem]"
              >
                Read the case study<span className="sr-only">: {e.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
