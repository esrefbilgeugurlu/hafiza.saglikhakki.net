import variants from "@/data/image-variants.json";

type Candidate = { w: number; src: string };

const MANIFEST = variants as Record<string, Candidate[]>;

/**
 * Responsive image attributes for archival images (G60).
 *
 * Returns `src` (the untouched original, used as fallback) plus `srcSet`/`sizes`
 * built from the WebP variants in data/image-variants.json. The largest
 * candidate always has the original's full width (a full-size WebP copy or the
 * original itself), so wide or high-density screens still get full resolution
 * while cards and thumbnails download a much smaller file.
 *
 * Use this for cards, thumbnails and inline figures only. Zoom/lightbox views
 * must keep the original `src` so facsimiles stay fully legible.
 *
 * `minOriginalWidth` is for images laid out at their intrinsic width
 * (`w-auto`): with a srcset the intrinsic width becomes the `sizes` value, so
 * originals narrower than that value are left without a srcset to avoid
 * upscaling them.
 */
export function responsiveImage(
  src: string,
  sizes: string,
  options: { minOriginalWidth?: number } = {}
): { src: string; srcSet?: string; sizes?: string } {
  const candidates = MANIFEST[src];
  if (!candidates || candidates.length < 2) return { src };
  const originalWidth = candidates[candidates.length - 1].w;
  if (options.minOriginalWidth && originalWidth < options.minOriginalWidth) {
    return { src };
  }
  return {
    src,
    srcSet: candidates.map((c) => `${c.src} ${c.w}w`).join(", "),
    sizes,
  };
}
