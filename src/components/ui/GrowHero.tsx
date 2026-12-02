import { useRef } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import RevealText from '@/components/ui/RevealText';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import styles from './GrowHero.module.css';

interface GrowHeroProps {
  eyebrow: string;
  title: string;
  /** What the photo (or video) below will show. Without it, only the title header is shown. */
  photoLabel?: string;
}

/**
 * White page hero (Enoturismo): giant centered title, then a photo that starts as a
 * centered rectangle and grows to full width while its pinned section scrolls (--p from
 * useScrollProgress). The placeholder can later take a wide photo or a video.
 * Without `photoLabel` (Contacto) it is just the white title header.
 */
function GrowHero({ eyebrow, title, photoLabel }: GrowHeroProps) {
  const growRef = useRef<HTMLDivElement>(null);
  useScrollProgress(growRef, 'pin');

  return (
    <>
      <header className={styles.hero}>
        <Eyebrow as="p" className={styles.eyebrow}>
          {eyebrow}
        </Eyebrow>
        <RevealText as="h1" className={styles.title} lines={[title]} delay={200} />
      </header>

      {photoLabel && (
        <div ref={growRef} className={styles.grow}>
          <div className={styles.sticky}>
            <div className={styles.frame}>
              <ImagePlaceholder label={photoLabel} ratio="auto" className={styles.photo} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GrowHero;
