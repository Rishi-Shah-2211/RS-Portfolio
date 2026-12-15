import { ImageResponse } from "next/og";
import { OG, loadFonts, publicJpeg } from "@/lib/og";
import { SITE, domainOf } from "@/lib/site";

/**
 * Share card for every page without its own.
 *
 * Chat apps often crop a link preview to a square from the centre, so the
 * portrait stays full-bleed with the face on the centre line (rishi-og.jpg
 * is cropped to exactly 1200x630 for that). The copy sits on the plain wall
 * to the left of the head, where it needs no scrim.
 */
export const alt = `${SITE.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [photo, fonts] = await Promise.all([
    publicJpeg("rishi-og.jpg"),
    loadFonts([
      { name: "Newsreader", query: "Newsreader:opsz,wght@72,400", weight: 400 },
      { name: "Newsreader Text", query: "Newsreader:opsz,wght@16,500", weight: 500 },
    ]),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", position: "relative", background: OG.paper2 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt="" width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 58,
            display: "flex",
            fontFamily: "Newsreader Text",
            fontSize: 21,
            color: OG.ink2,
          }}
        >
          {domainOf(SITE.url)}
        </div>

        <div
          style={{
            position: "absolute",
            left: 60,
            top: 196,
            display: "flex",
            flexDirection: "column",
            fontFamily: "Newsreader",
            fontSize: 112,
            lineHeight: 0.96,
            letterSpacing: -3,
            color: OG.ink,
          }}
        >
          <span>Rishi</span>
          <span>Shah</span>
        </div>

        <div
          style={{
            position: "absolute",
            left: 64,
            top: 436,
            display: "flex",
            fontFamily: "Newsreader",
            fontSize: 32,
            color: OG.ink2,
          }}
        >
          Software engineer, {SITE.location}
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
