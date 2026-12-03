/**
 * Bottle photos (transparent WebP cutouts) in src/assets/images/vinos, keyed by wine id: the file
 * name is the wine id. The PNG originals live in vinos/originales (not committed).
 */
const files = import.meta.glob<string>('@/assets/images/vinos/*.webp', {
  eager: true,
  import: 'default',
});

export const wineImages: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]),
);
