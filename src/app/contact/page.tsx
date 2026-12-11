import type { Metadata } from "next";
import ExtLink from "@/components/ext-link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, phone, LinkedIn and GitHub for Rishi Shah, software engineer in Canada.",
};

export default function ContactPage() {
  const rows = [
    { label: "Email", node: <a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a> },
    { label: "Phone", node: <a href={SITE.phoneHref} className="link">{SITE.phone}</a> },
    { label: "LinkedIn", node: <ExtLink href={SITE.linkedin}>{SITE.linkedinLabel}</ExtLink> },
    { label: "GitHub", node: <ExtLink href={SITE.github}>{SITE.githubLabel}</ExtLink> },
    { label: "Résumé", node: <ExtLink href={SITE.resume}>Download the PDF</ExtLink> },
  ];

  return (
    <main id="main" className="pt-14 md:pt-16">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 sm:px-8 md:pb-32 md:pt-24">
        <h1 className="rise font-display text-display-1 text-ink">Contact</h1>
        <p className="rise mt-8 max-w-[34ch] font-display text-lead text-ink-2 [animation-delay:90ms]">
          Email is the quickest way to reach me. I&rsquo;m open to full-time roles, contract work
          and freelance projects, especially products that run on real data.
        </p>
        <dl className="mt-14 border-t border-rule md:mt-20">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1 border-b border-rule py-5 md:grid-cols-12 md:gap-10">
              <dt className="label md:col-span-3 md:pt-2">{r.label}</dt>
              <dd className="break-words font-display text-display-3 text-ink md:col-span-9">{r.node}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[0.9375rem] text-ink-3">Based in {SITE.location}, Eastern Time.</p>
      </div>
    </main>
  );
}
