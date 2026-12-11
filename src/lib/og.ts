import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/site";

/**
 * Colour tokens for the next/og share cards and icons, which are drawn
 * outside the stylesheet. Same values as the @theme block in globals.css.
 */
export const OG = {
  paper: "#f5f2ed",
  paper2: "#ece7e0",
  ink: "#161214",
  ink2: "#4a4247",
  ink3: "#675f65",
  rule: "rgba(22, 18, 20, 0.14)",
  accent: "#6e2746",
} as const;

type Weight = 400 | 500 | 600;
export type OgFont = { name: string; data: ArrayBuffer; weight: Weight; style: "normal" };

/**
 * One static instance of a Google font as TrueType, the format next/og
 * reads. Returns null when the network is unavailable, so a card falls back
 * to the default face instead of failing the build.
 */
async function googleFont(query: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(`https://fonts.googleapis.com/css2?family=${query}`).then((r) => r.text());
    const src = css.match(/src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function loadFonts(
  specs: { name: string; query: string; weight: Weight }[],
): Promise<OgFont[]> {
  const data = await Promise.all(specs.map((s) => googleFont(s.query)));
  return specs.flatMap((s, i) => {
    const d = data[i];
    return d ? [{ name: s.name, data: d, weight: s.weight, style: "normal" as const }] : [];
  });
}

/**
 * A JPEG from /public as a data URL, with its pixel size. Read from disk when
 * the card is drawn at build time; a card drawn on request runs where /public
 * is not on disk, so it fetches the file from the live site instead.
 */
export async function publicJpeg(path: string) {
  let buf: Buffer;
  try {
    buf = await readFile(join(process.cwd(), "public", path));
  } catch {
    const res = await fetch(new URL(path, SITE.url));
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    buf = Buffer.from(await res.arrayBuffer());
  }
  return { src: `data:image/jpeg;base64,${buf.toString("base64")}`, ...jpegSize(buf) };
}

/** Reads width and height from the first start-of-frame marker. */
function jpegSize(buf: Buffer) {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xff) {
      i++;
      continue;
    }
    // C0 to CF are frame headers, except C4 (Huffman), C8 (reserved) and CC (arithmetic)
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("Could not read the JPEG's dimensions");
}
