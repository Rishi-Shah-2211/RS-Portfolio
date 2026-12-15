"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Links that leave the site, each in a new tab. */
const OUT = [
  { href: SITE.resume, label: "Résumé", note: " (PDF, opens in a new tab)" },
  { href: SITE.linkedin, label: "LinkedIn", note: " (opens in a new tab)" },
  { href: SITE.github, label: "GitHub", note: " (opens in a new tab)" },
];

/** Where the full bar replaces the menu button: Tailwind's lg. */
const WIDE = "(min-width: 64rem)";

export default function Nav() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // close the menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  // The open menu covers the page below the bar. Hold the page still, keep
  // keyboard focus out of what it hides, and close on Escape (focus goes back
  // to the toggle) or when the window widens to the full bar.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = [...document.querySelectorAll<HTMLElement>("body > .skip-link, #main, body > footer")];
    root.dataset.menu = "open";
    behind.forEach((el) => (el.inert = true));
    lenis?.stop();

    const wide = window.matchMedia(WIDE);
    const onWide = () => wide.matches && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    wide.addEventListener("change", onWide);
    window.addEventListener("keydown", onKey);
    return () => {
      delete root.dataset.menu;
      behind.forEach((el) => (el.inert = false));
      lenis?.start();
      wide.removeEventListener("change", onWide);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const current = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const where = `${SITE.role} in ${SITE.location}`;
  const whereInline = `, ${SITE.role.toLowerCase()} in ${SITE.location}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 md:h-16">
        {/* name and line: stacked on phones, one phrase from sm up */}
        <div className="flex flex-col whitespace-nowrap sm:flex-row sm:items-baseline">
          <Link
            href="/"
            onClick={close}
            aria-current={pathname === "/" ? "page" : undefined}
            className="inline-flex h-11 items-center font-display text-[1.375rem] leading-none tracking-[-0.01em] text-ink"
          >
            {SITE.name}
          </Link>
          <p className="-mt-2.5 text-[0.8125rem] leading-tight text-ink-3 sm:mt-0 sm:text-[1.375rem] sm:leading-none sm:tracking-[-0.01em]">
            <span className="sm:hidden">{where}</span>
            <span className="hidden sm:inline">{whereInline}</span>
          </p>
        </div>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-base">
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
            {OUT.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center text-ink-2 transition-colors hover:text-ink"
                >
                  {l.label}
                  <span className="sr-only">{l.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="-mr-2 inline-flex h-11 shrink-0 items-center px-2 text-base font-medium text-ink lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="site-menu"
          aria-label="Main"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto overscroll-contain border-t border-rule bg-paper transition-opacity duration-200 starting:opacity-0 motion-reduce:transition-none lg:hidden"
        >
          <ul className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-8">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-rule">
                <Link
                  href={l.href}
                  onClick={close}
                  aria-current={current(l.href) ? "page" : undefined}
                  className={`flex min-h-16 items-center font-display text-[1.875rem] leading-none ${
                    current(l.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            {OUT.map((l, i) => (
              <li key={l.href} className={i < OUT.length - 1 ? "border-b border-rule" : undefined}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="flex min-h-16 items-center font-display text-[1.875rem] leading-none text-ink"
                >
                  {l.label}
                  <span className="sr-only">{l.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
