import { useEffect, useState, type CSSProperties } from 'react';
import markWhite from '@/assets/brand/mark-white.png';
import styles from './Loader.module.css';

const MIN_MS = 1200;
const MAX_MS = 4000;
/** How long the last stretch of the fill takes once the page is ready (matches the CSS). */
const FILL_END_MS = 500;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const pageLoaded = () =>
  document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise<void>((resolve) =>
        window.addEventListener('load', () => resolve(), { once: true }),
      );

type Stage = 'empty' | 'rising' | 'full' | 'leaving';

interface LoaderProps {
  /** Called when the loader has fully left the screen. */
  onDone: () => void;
}

/** One period of the wine's surface, drawn twice side by side so it can drift in a loop. */
function Wave({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 2880 48" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 24 Q360 4 720 24 T1440 24 T2160 24 T2880 24 V48 H0 Z" />
    </svg>
  );
}

/**
 * First-load intro, "a glass filling with wine": a white screen with the Florio mark in
 * bordeaux; bordeaux wine with a moving wavy surface rises from the bottom, turning the mark
 * white where it covers it; once the fonts and the page are ready (at least 1.2s, at most 4s)
 * it fills up and the whole wine layer slides up and away, its wavy edge last, revealing the
 * page. Reduced motion: bordeaux screen with the white mark and a short fade (see the CSS).
 * Layout mounts it once, so in-app navigation never shows it again.
 */
function Loader({ onDone }: LoaderProps) {
  const [stage, setStage] = useState<Stage>('empty');

  useEffect(() => {
    let cancelled = false;
    // Start rising on the next frame so the transition runs from empty.
    const raf = requestAnimationFrame(() => setStage('rising'));
    const ready = Promise.all([document.fonts.ready, pageLoaded(), wait(MIN_MS)]);
    Promise.race([ready, wait(MAX_MS)])
      .then(() => {
        if (cancelled) return;
        setStage('full');
        return wait(FILL_END_MS);
      })
      .then(() => {
        if (!cancelled) setStage('leaving');
      });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  // Safety net in case transitionend never fires (e.g. the tab is in the background).
  useEffect(() => {
    if (stage !== 'leaving') return;
    const id = setTimeout(onDone, 1200);
    return () => clearTimeout(id);
  }, [stage, onDone]);

  const mark = { '--mark': `url(${markWhite})` } as CSSProperties;

  return (
    <div
      className={`${styles.loader} ${styles[stage]}`}
      role="status"
      aria-label="Cargando Bodega Florio"
      onTransitionEnd={(event) => {
        if (stage === 'leaving' && event.target === event.currentTarget) onDone();
      }}
    >
      {/* The empty glass: the mark in bordeaux on white. */}
      <span className={`${styles.mark} ${styles.markBordeaux}`} style={mark} />

      {/* The wine: clipped to its level, with the white mark inside so it shows only where
          the wine covers it. */}
      <div className={styles.wine}>
        <span className={`${styles.mark} ${styles.markWhite}`} style={mark} />
      </div>

      {/* Its surface, riding on the level. */}
      <div className={styles.surface} aria-hidden="true">
        <Wave className={`${styles.wave} ${styles.waveBack}`} />
        <Wave className={`${styles.wave} ${styles.waveFront}`} />
      </div>

      {/* The same surface hanging under the layer as it leaves upwards. */}
      <div className={styles.tail} aria-hidden="true">
        <Wave className={`${styles.wave} ${styles.waveFront}`} />
      </div>
    </div>
  );
}

export default Loader;
