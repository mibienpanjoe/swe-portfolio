import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/**/*.{jpg,jpeg,png}",
  { eager: true },
);

/** Resolve a content path like "/images/projects/lyn.jpg" to an optimizable asset. */
export function image(path: string): ImageMetadata {
  const found = files[`/src/assets${path}`];
  if (!found) throw new Error(`Missing image: ${path}`);
  return found.default;
}
