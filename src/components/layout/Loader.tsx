import { useEffect, useState, type CSSProperties } from 'react';
import markWhite from '@/assets/brand/mark-white.png';
import styles from './Loader.module.css';

const DROP_MS = 450;
const MIN_MS = 1200;
const MAX_MS = 4000;
/** How long the stain takes to finish covering once the page is ready (matches the CSS). */
const FILL_END_MS = 500;
/** Radius the stain circle is drawn at; CSS scales it up to cover the screen. */
const BASE_R = 10;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const pageLoaded = () =>
  document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise<void>((resolve) =>
        window.addEventListener('load', () => resolve(), { once: true }),
      );

/** Scale that makes the stain reach past every corner, with room for its rippling edge. */
const coverScale = () => (Math.hypot(window.innerWidth, window.innerHeight) / 2 + 120) / BASE_R;

type Stage = 'drop' | 'spread' | 'full' | 'leaving';

interface LoaderProps {
  /** Called when the loader has fully left the screen. */
  onDone: () => void;
}

/**
 * First-load intro, "a drop of wine": on a white screen a single drop of wine falls to the
 * center and spreads like wine soaking into paper, an organic, rippling stain (SVG turbulence
 * displacement) with a darker rim, until the whole screen is bordeaux and the Florio mark shows
 * large in white. Once the fonts and the page are ready (at least 1.2s, at most 4s) the whole
 * screen fades out softly (isa, 09/12/2026).
 * Reduced motion: bordeaux screen with the mark and a short fade (see the CSS).
 * Layout mounts it once, so in-app navigation never shows it again.
 */
function Loader({ onDone }: LoaderProps) {
  const [stage, setStage] = useState<Stage>('drop');
  const [cover] = useState(coverScale);

  useEffect(() => {
    let cancelled = false;
    const landed = wait(DROP_MS).then(() => {
      if (!cancelled) setStage('spread');
    });
    const ready = Promise.all([document.fonts.ready, pageLoaded(), wait(MIN_MS), landed]);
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
    };
  }, []);

  // Safety net in case transitionend never fires (e.g. the tab is in the background).
  useEffect(() => {
    if (stage !== 'leaving') return;
    const id = setTimeout(onDone, 1200);
    return () => clearTimeout(id);
  }, [stage, onDone]);

  return (
    <div
      className={`${styles.loader} ${styles[stage]}`}
      style={{ '--cover': cover } as CSSProperties}
      role="status"
      aria-label="Cargando Bodega Florio"
      onTransitionEnd={(event) => {
        if (stage !== 'leaving') return;
        // The loader's own fade (not a child's transition).
        if (event.target === event.currentTarget) onDone();
      }}
    >
      <svg className={styles.canvas} aria-hidden="true">
        <defs>
          {/* Liquid edge: slowly shifting noise pushes the circle's outline around. */}
          <filter
            id="loader-liquid"
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="2" seed="7">
              <animate
                attributeName="baseFrequency"
                dur="3.2s"
                values="0.009;0.013;0.009"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              scale="70"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <g filter="url(#loader-liquid)">
          {/* Darker rim, like the edge of a wine stain, then the stain itself on top. */}
          <circle className={`${styles.stain} ${styles.rim}`} cx="50%" cy="50%" r={BASE_R} />
          <circle className={`${styles.stain} ${styles.body}`} cx="50%" cy="50%" r={BASE_R} />
        </g>
      </svg>

      <span className={styles.droplet} aria-hidden="true" />
      <img src={markWhite} alt="" width={120} height={120} className={styles.mark} />
    </div>
  );
}

export default Loader;
