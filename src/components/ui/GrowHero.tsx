import { useRef } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import RevealText from '@/components/ui/RevealText';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import styles from './GrowHero.module.css';

interface GrowHeroProps {
  eyebrow: string;
  title: string;
  /** What the photo (or video) below will show. */
  photoLabel: string;
  /** The photo; the grey placeholder shows while it is missing. */
  src?: string;
}

/**
 * White page hero (Enoturismo): giant centered title, then a photo that starts as a
 * centered rectangle and grows to full width while its pinned section scrolls (--p from
 * useScrollProgress). On phones there is no pin: the photo sits right under the title and grows
 * to full width as it scrolls to the middle of the screen. The placeholder can later take a
 * wide photo or a video.
 */
// Phones skip the long pin: the photo grows while it scrolls through (isa, 09/12/2026).
const isPhone = typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches;

function GrowHero({ eyebrow, title, photoLabel, src }: GrowHeroProps) {
  const growRef = useRef<HTMLDivElement>(null);
  useScrollProgress(growRef, isPhone ? 'pass' : 'pin');

  return (
    <>
      <header className={styles.hero}>
        <Eyebrow as="p" className={styles.eyebrow}>
          {eyebrow}
        </Eyebrow>
        <RevealText fill as="h1" className={styles.title} lines={[title]} delay={200} />
      </header>

      <div ref={growRef} className={styles.grow}>
        <div className={styles.sticky}>
          <div className={styles.frame}>
            <ImagePlaceholder label={photoLabel} ratio="auto" className={styles.photo} src={src} />
          </div>
        </div>
      </div>
    </>
  );
}

export default GrowHero;
