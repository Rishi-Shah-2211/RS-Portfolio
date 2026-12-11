import { ImageResponse } from "next/og";
import { OG, loadFonts } from "@/lib/og";

/** Tab icon: the initials in Newsreader, cut at a small optical size. */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const fonts = await loadFonts([
    { name: "Newsreader", query: "Newsreader:opsz,wght@14,600", weight: 600 },
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: OG.accent,
          color: OG.paper,
          fontFamily: "Newsreader",
          fontWeight: 600,
          fontSize: 18,
          letterSpacing: -0.5,
          lineHeight: 1,
        }}
      >
        RS
      </div>
    ),
    { ...size, fonts },
  );
}
