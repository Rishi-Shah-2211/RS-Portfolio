import Image from "next/image";
import type { Frame } from "@/lib/projects";

/**
 * transform-origin that keeps point `at` (in %) in the centre of the frame
 * once the image is scaled by `zoom`, clamped so the image never leaves
 * the frame.
 */
function origin(at: number, zoom: number) {
  if (zoom <= 1) return 50;
  const o = (at - 50 / zoom) / (1 - 1 / zoom);
  return Math.min(100, Math.max(0, o));
}

/**
 * The figure of a scroll story: a 16:10 frame showing one screen at a time.
 * Each distinct screenshot gets a single layer, so moving between two steps
 * on the same screenshot pans and zooms across it, while a new screenshot
 * cross-fades in and settles into place.
 */
export default function FrameFigure({
  frames,
  active,
  sizes,
  priority = false,
  className = "",
}: {
  frames: Frame[];
  active: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const current = frames[Math.min(Math.max(active, 0), frames.length - 1)];
  const sources = Array.from(new Set(frames.map((f) => f.src)));

  return (
    <div className={`relative aspect-[16/10] w-full overflow-hidden bg-paper-2 ${className}`}>
      {sources.map((src, i) => {
        const on = current.src === src;
        const f = on ? current : frames.find((x) => x.src === src)!;
        const zoom = f.zoom ?? 1;
        const [ax, ay] = f.at ?? [50, 50];
        return (
          <div
            key={src}
            aria-hidden={!on}
            className="absolute inset-0 transition-[opacity,transform,transform-origin] duration-[900ms] ease-editorial motion-reduce:transition-none"
            style={{
              opacity: on ? 1 : 0,
              transform: `scale(${on ? zoom : zoom * 1.04})`,
              transformOrigin: `${origin(ax, zoom)}% ${origin(ay, zoom)}%`,
            }}
          >
            <Image
              src={src}
              alt={on ? f.alt : ""}
              fill
              sizes={sizes}
              priority={priority && i === 0}
              className="object-cover"
              style={f.position ? { objectPosition: f.position } : undefined}
            />
          </div>
        );
      })}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgb(22_18_20/0.12)]" />
    </div>
  );
}
