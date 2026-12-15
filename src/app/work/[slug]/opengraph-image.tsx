import { ImageResponse } from "next/og";
import { PROJECTS } from "@/lib/projects";
import { OG, loadFonts, publicJpeg } from "@/lib/og";
import { SITE, domainOf } from "@/lib/site";

/** Share card for a case study: the product's name, its line, and its first screen. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateImageMetadata({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return [
    {
      id: "card",
      size,
      contentType,
      alt: p ? `${p.name}: ${p.tagline}` : `A case study by ${SITE.name}`,
    },
  ];
}

const SHOT = { width: 588, height: 368 }; // 16:10, the frame used on the site

export default async function CaseStudyImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug) ?? PROJECTS[0];
  const frame = p.frames[0];

  const [shot, fonts] = await Promise.all([
    publicJpeg(frame.src),
    loadFonts([
      { name: "Newsreader", query: "Newsreader:opsz,wght@72,400", weight: 400 },
      { name: "Newsreader Text", query: "Newsreader:opsz,wght@16,500", weight: 500 },
    ]),
  ]);

  // cover the 16:10 box, honouring the frame's object-position
  const scale = Math.max(SHOT.width / shot.width, SHOT.height / shot.height);
  const w = Math.round(shot.width * scale);
  const h = Math.round(shot.height * scale);
  const [px, py] = (frame.position ?? "50% 50%").split(" ").map((v) => parseFloat(v) / 100);
  const left = Math.round((SHOT.width - w) * px);
  const top = Math.round((SHOT.height - h) * py);

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          justifyContent: "space-between",
          padding: 64,
          background: OG.paper,
        }}
      >
        <div style={{ width: 436, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 30, color: OG.ink }}>
            {SITE.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Newsreader Text", fontSize: 20, color: OG.ink3 }}>
              Case study
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 12,
                fontFamily: "Newsreader",
                fontSize: 74,
                lineHeight: 1.02,
                letterSpacing: -1.6,
                color: OG.ink,
              }}
            >
              {p.name}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontFamily: "Newsreader",
                fontSize: 30,
                lineHeight: 1.3,
                color: OG.ink2,
              }}
            >
              {p.tagline}
            </div>
          </div>
          <div style={{ display: "flex", fontFamily: "Newsreader Text", fontSize: 20, color: OG.ink2 }}>
            {domainOf(SITE.url)}
          </div>
        </div>

        <div
          style={{
            width: SHOT.width,
            height: SHOT.height,
            alignSelf: "center",
            position: "relative",
            display: "flex",
            overflow: "hidden",
            background: OG.paper2,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shot.src} alt="" width={w} height={h} style={{ position: "absolute", left, top }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: SHOT.width,
              height: SHOT.height,
              border: `1px solid ${OG.rule}`,
            }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
