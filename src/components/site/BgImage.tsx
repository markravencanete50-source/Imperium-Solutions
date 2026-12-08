import type { CSSProperties } from "react";
import Image from "next/image";

/**
 * A full-bleed photograph rendered as a real image (so search engines see it and the browser can
 * prioritise it) inside the existing positioned wrapper. The wrapper keeps its class (photo-bg, hero-bg,
 * st-bg), so the zoom animation, parallax and scrim stacking in globals.css still apply to it.
 * The photograph fills the wrapper and is cropped with object-fit: cover.
 */
export default function BgImage({
  src,
  alt,
  className,
  position = "center",
  preload = false,
  parallax,
}: {
  src: string;
  alt: string;
  className: string;
  /** object-position, the old background-position. */
  position?: string;
  /** Above the fold: preload and fetch at high priority. Everything else loads lazily. */
  preload?: boolean;
  /** Value for data-parallax; SiteMotion transforms this wrapper. */
  parallax?: string;
}) {
  const fit: CSSProperties = { objectFit: "cover", objectPosition: position };
  return (
    <div className={className} data-parallax={parallax}>
      <Image src={src} alt={alt} fill sizes="100vw" preload={preload} fetchPriority={preload ? "high" : undefined} style={fit} />
    </div>
  );
}
