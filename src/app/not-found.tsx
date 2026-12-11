import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

const PAGES = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <main id="main" className="pt-14 md:pt-16">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 sm:px-8 md:pb-32 md:pt-24">
        <p className="label">Error 404</p>
        <h1 className="mt-4 max-w-[15ch] font-display text-display-1 text-ink">
          There is no page at this address.
        </h1>
        <p className="mt-8 max-w-[34ch] font-display text-lead text-ink-2">
          The link may be out of date. Everything on the site can be reached from here.
        </p>
        <ul className="mt-10 flex flex-wrap gap-x-7 border-t border-rule pt-4 text-[0.9375rem]">
          {PAGES.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="link inline-flex min-h-11 items-center">
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
