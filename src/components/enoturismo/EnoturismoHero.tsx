import { useRef } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import RevealText from '@/components/ui/RevealText';
import { enoturismoHero } from '@/data/experience';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import styles from './EnoturismoHero.module.css';

/**
 * White hero with the giant centered title, then a photo that starts as a centered rectangle and
 * grows to full width while its pinned section scrolls (--p from useScrollProgress). The
 * placeholder can later take a wide photo or a video.
 */
function EnoturismoHero() {
  const growRef = useRef<HTMLDivElement>(null);
  useScrollProgress(growRef, 'pin');

  return (
    <>
      <header className={styles.hero}>
        <Eyebrow as="p" className={styles.eyebrow}>
          {enoturismoHero.eyebrow}
        </Eyebrow>
        <RevealText as="h1" className={styles.title} lines={[enoturismoHero.title]} delay={200} />
      </header>

      <div ref={growRef} className={styles.grow}>
        <div className={styles.sticky}>
          <div className={styles.frame}>
            <ImagePlaceholder
              label={enoturismoHero.photoLabel}
              ratio="auto"
              className={styles.photo}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default EnoturismoHero;
