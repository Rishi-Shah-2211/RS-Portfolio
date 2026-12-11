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

    const wide = window.matchMedia("(min-width: 48rem)");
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-5 sm:px-8 md:h-16">
        <Link
          href="/"
          onClick={close}
          aria-current={pathname === "/" ? "page" : undefined}
          className="inline-flex h-11 items-center font-display text-[1.375rem] leading-none tracking-[-0.01em] text-ink"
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
          ref={toggle}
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
        <nav
          id="site-menu"
          aria-label="Main"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto overscroll-contain border-t border-rule bg-paper transition-opacity duration-200 starting:opacity-0 motion-reduce:transition-none md:hidden"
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
            <li>
              <a
                href={SITE.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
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
