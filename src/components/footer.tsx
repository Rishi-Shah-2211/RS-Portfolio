import ExtLink from "@/components/ext-link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-10 pt-14 sm:px-8 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-6">
          <p className="font-display text-display-3 text-ink">{SITE.name}</p>
          <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-ink-2">
            Software engineer in {SITE.location}. Data-heavy products, built end to end.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-8 gap-y-1 text-[0.9375rem] sm:grid-cols-4 md:col-span-6 md:grid-cols-2 md:justify-items-end lg:grid-cols-4">
          <li>
            <a href={`mailto:${SITE.email}`} className="link inline-flex min-h-11 items-center">
              Email
            </a>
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
          <li>
            <ExtLink href={SITE.resume} className="link inline-flex min-h-11 items-center">
              Résumé
            </ExtLink>
          </li>
        </ul>

        <div className="flex flex-col gap-2 border-t border-rule pt-6 text-[0.8125rem] text-ink-3 sm:flex-row sm:justify-between md:col-span-12">
          <p>© {new Date().getFullYear()} {SITE.name}</p>
          <p>Set in Newsreader and Libre Franklin.</p>
        </div>
      </div>
    </footer>
  );
}
