import Image, { type StaticImageData } from "next/image";
import sky from "@/assets/photos/ai-hero--1.webp";
import field from "@/assets/photos/cta-bg.webp";
import meadow from "@/assets/photos/h-abou-img.webp";
import dandelion from "@/assets/photos/h-service.webp";
import pampas from "@/assets/photos/img-h-ab.webp";
import glass from "@/assets/photos/hs-art-glass.jpg";
import haze from "@/assets/photos/hs-art-haze.jpg";
import orb from "@/assets/photos/hs-art-orb.jpg";
import streak from "@/assets/photos/hs-art-streak.jpg";
import cash from "@/assets/photos/hs-photo-cash.jpg";
import figure from "@/assets/photos/hs-photo-field.jpg";
import hands from "@/assets/photos/hs-photo-hands.jpg";
import run from "@/assets/photos/hs-photo-run.jpg";
import hill from "@/assets/photos/hs-photo-hill.jpg";
import hills from "@/assets/photos/hs-photo-hills.jpg";
import rocks from "@/assets/photos/hs-photo-rocks.jpg";
import grass from "@/assets/photos/hs-photo-grass.jpg";
import bloom from "@/assets/photos/hs-photo-bloom.jpg";
// The V0 candidates hero (template Home V2): a person against the sky. Restored after the 2026-12-09 review.
import portrait from "@/assets/photos/hero-portrait.webp";

/** The template's landscape photographs and the owner's pictures. UI illustrations are staged on these, never on grey.
 *  Imported statically so each gets a hashed, immutable URL and is resized and re-encoded (AVIF/WebP) per screen. */
export const PHOTOS = {
  sky, field, meadow, dandelion, pampas, glass, haze, orb, streak, cash, figure, hands, run, hill, hills, rocks, grass, bloom, portrait,
} satisfies Record<string, StaticImageData>;

type PhotoProps = {
  src: StaticImageData;
  alt?: string;
  className?: string;
  sizes?: string;
  /** The hero photograph: fetched first, never lazy. */
  priority?: boolean;
};

/** Photographs that sit behind content. Their CSS sets width, height and object-fit, so only the source set comes from here. */
export function Photo({ src, alt = "", className, sizes = "(max-width: 767px) 100vw, 50vw", priority }: PhotoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      sizes={sizes}
      {...(priority ? { preload: true, fetchPriority: "high" as const, loading: "eager" as const } : {})}
    />
  );
}
