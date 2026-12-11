"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close the menu on navigation and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-5 sm:px-8 md:h-16">
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="font-display text-[1.375rem] leading-none tracking-[-0.01em] text-ink"
        >
          {SITE.name}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.9375rem]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href) ? "page" : undefined}
                  className={`inline-flex h-11 items-center underline-offset-[0.45em] transition-colors hover:text-ink ${
                    current(l.href)
                      ? "text-ink underline decoration-accent decoration-2"
                      : "text-ink-2"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center text-ink-2 transition-colors hover:text-ink"
              >
                Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="-mr-2 inline-flex h-11 items-center px-2 text-[0.9375rem] font-medium text-ink md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="site-menu" aria-label="Main" className="border-t border-rule bg-paper md:hidden">
          <ul className="mx-auto max-w-[1240px] px-5 pb-6 sm:px-8">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-rule">
                <Link
                  href={l.href}
                  aria-current={current(l.href) ? "page" : undefined}
                  className={`flex min-h-16 items-center font-display text-[1.875rem] leading-none ${
                    current(l.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-16 items-center font-display text-[1.875rem] leading-none text-ink"
              >
                Résumé<span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
