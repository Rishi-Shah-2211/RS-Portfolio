import Link from "next/link";
import Story from "@/components/story";
import ExtLink from "@/components/ext-link";
import { PROJECTS, type Project } from "@/lib/projects";
import { domainOf } from "@/lib/site";

/**
 * /work chapters: one scroll story per product. Three steps (what it is,
 * how it works, what it shows), each with its own frame of the product.
 */
export default function Projects() {
  return (
    <>
      {PROJECTS.map((p, i) => (
        <section
          key={p.slug}
          id={p.slug}
          aria-labelledby={`${p.slug}-name`}
          className="scroll-mt-28 border-t border-rule"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <Story
              frames={p.frames}
              top={96}
              topLg={112}
              priority={i === 0}
              sizes="(min-width: 1024px) 56vw, 100vw"
              steps={[
                <What key="what" project={p} />,
                <Step key="how" label="How it works" text={p.story.how} />,
                <Step
                  key="result"
                  label="What it shows"
                  text={p.story.result}
                  after={
                    <Link
                      href={`/work/${p.slug}`}
                      className="link inline-flex min-h-11 items-center text-[0.9375rem] font-medium"
                    >
                      Read the case study<span className="sr-only">: {p.name}</span>
                    </Link>
                  }
                />,
              ]}
            />
          </div>
        </section>
      ))}
    </>
  );
}

function What({ project: p }: { project: Project }) {
  return (
    <>
      <p className="label">
        {p.year} · {p.role}
      </p>
      <h2 id={`${p.slug}-name`} className="mt-3 font-display text-display-2 text-ink">
        {p.name}
      </h2>
      <p className="mt-5 font-display text-read text-ink">{p.story.what}</p>
      <p className="mt-4 text-[0.9375rem]">
        <ExtLink href={p.url} className="link inline-flex min-h-11 items-center">
          {domainOf(p.url)}
        </ExtLink>
      </p>
    </>
  );
}

function Step({ label, text, after }: { label: string; text: string; after?: React.ReactNode }) {
  return (
    <>
      <p className="label">{label}</p>
      <p className="mt-4 font-display text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] leading-[1.45] text-ink">
        {text}
      </p>
      {after && <div className="mt-4">{after}</div>}
    </>
  );
}
