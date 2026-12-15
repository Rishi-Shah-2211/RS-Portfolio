import HeroArt from "@/components/hero-art";

/** Home page opening: what the work is, in one line, with the knot beside it. */
export default function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-24"
    >
      <HeroArt />
      <h1 id="intro" className="rise max-w-[19ch] font-display text-display-1 text-ink">
        I design, build and ship <span className="whitespace-nowrap">data-heavy</span> software,
        end to end.
      </h1>
      <div className="rise mt-12 border-t border-rule pt-8 [animation-delay:90ms] md:mt-16">
        <p className="max-w-[38rem] font-display text-lead text-ink-2">
          Schema, server logic, interface and deployment. Seven products are live, plus a
          four-app exam suite running on one engine.
        </p>
      </div>
    </section>
  );
}
