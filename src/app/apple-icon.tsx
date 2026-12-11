import { ImageResponse } from "next/og";
import { OG, loadFonts } from "@/lib/og";

/** Home-screen icon. Full bleed, since iOS applies its own mask. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const fonts = await loadFonts([
    { name: "Newsreader", query: "Newsreader:opsz,wght@72,500", weight: 500 },
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: OG.accent,
          color: OG.paper,
          fontFamily: "Newsreader",
          fontWeight: 500,
          fontSize: 92,
          letterSpacing: -3,
          lineHeight: 1,
        }}
      >
        RS
      </div>
    ),
    { ...size, fonts },
  );
}
