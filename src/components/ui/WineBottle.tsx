import BottlePlaceholder from '@/components/ui/BottlePlaceholder';
import { wineImages } from '@/data/wineImages';

interface WineBottleProps {
  /** Wine id; also the photo's file name. */
  wineId: string;
  /** Wine name, for the accessible name. */
  label: string;
  /** Rendered height in px (CSS may override it); the width follows the photo. */
  height?: number;
  /** Placeholder color, used only when the wine has no photo. */
  color?: string;
  className?: string;
  /** Load right away with high priority (the hero bottle); otherwise lazy. */
  priority?: boolean;
}

/** The wine's bottle photo, or the bottle silhouette while a wine has no photo yet. */
function WineBottle({ wineId, label, height = 320, color, className, priority }: WineBottleProps) {
  const src = wineImages[wineId];
  if (!src) {
    return <BottlePlaceholder label={label} height={height} color={color} className={className} />;
  }
  return (
    <img
      src={src}
      alt={`Botella: ${label}`}
      height={height}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      draggable={false}
      // Wide formats (5L/20L) shrink to fit their slot instead of overflowing it, standing on
      // the same baseline as the bottles.
      style={{ maxWidth: '100%', objectFit: 'contain', objectPosition: 'center bottom' }}
    />
  );
}

export default WineBottle;
