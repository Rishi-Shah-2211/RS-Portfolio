import { SITE } from "@/lib/site";

/** The one rule for language models across the work, stated once. */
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
      </div>
    </section>
  );
}
