import Hero from "@/components/sections/hero";
import Reel, { type ReelItem } from "@/components/sections/reel";
import Principle from "@/components/sections/principle";
import Background from "@/components/sections/background";
import { PROJECTS } from "@/lib/projects";
import { KANAN, PREP_APPS } from "@/lib/test-prep";
import { SHOW_TEST_PREP } from "@/lib/site-config";

export default function Home() {
  const items: ReelItem[] = PROJECTS.map((p) => ({
    id: p.slug,
    name: p.name,
    tagline: p.tagline,
    meta: `${p.year} · ${p.role}`,
    href: `/work/${p.slug}`,
    cta: "Case study",
    frame: p.cover ?? p.frames[0],
  }));

  if (SHOW_TEST_PREP) {
    const gre = PREP_APPS.find((a) => a.slug === "kanan-gre") ?? PREP_APPS[0];
    items.push({
      id: KANAN.id,
      name: KANAN.name,
      tagline: KANAN.tagline,
      meta: "IELTS Academic, IELTS General Training, GRE, SAT",
      href: `/work#${KANAN.id}`,
      cta: "See the four apps",
      frame: { src: gre.image, alt: "Kanan Test Labs GRE practice portal, start screen" },
    });
  }

  return (
    <main id="main" className="pt-14 md:pt-16">
      <Hero />
      <Reel items={items} />
      <Principle />
      <Background />
    </main>
  );
}
