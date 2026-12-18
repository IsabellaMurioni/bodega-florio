import { useCallback, useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { homeEnoturismo } from '@/data/home';
import styles from './EnoturismoSplit.module.css';

// Slide media by position: "1.webp", or "4.mp4" with "4-poster.webp" for a muted loop video.
const media = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('@/assets/images/enoturismo-carrusel/*.{webp,mp4}', {
      eager: true,
      import: 'default',
    }),
  ).map(([path, url]) => [path.split('/').pop()!, url]),
);

// With reduced motion the video stays on its poster frame.
const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function SlideMedia({ n, label }: { n: number; label: string }) {
  const video = media[`${n}.mp4`];
  const photo = media[`${n}.webp`];
  if (video) {
    return (
      <video
        className={styles.photo}
        src={video}
        poster={media[`${n}-poster.webp`]}
        aria-label={label}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  }
  if (photo) {
    return (
      <img
        className={styles.photo}
        src={photo}
        alt={label}
        loading={n === 1 ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
    );
  }
  return <ImagePlaceholder label={label} ratio="auto" className={styles.photo} />;
}

const SLIDE_MS = 8000;

/**
 * 50/50: text on white on the left, a full-height photo slideshow on the right. Same format as
 * the Menú Madero slideshow: crossfade, autoplay every 8 s and dots; a swipe still moves it
 * by hand. Autoplay pauses on hover or focus and is off with reduced motion.
 */
function EnoturismoSplit() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = homeEnoturismo.slides.length;
  const swipeX = useRef<number | null>(null);

  const prev = useCallback(() => setIndex((n) => (n - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((n) => (n + 1) % total), [total]);

  // Restarts after every change, so a manual step also gets its full 8 s.
  useEffect(() => {
    if (reduceMotion || paused) return;
    const timer = setTimeout(next, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [index, paused, next]);

  return (
    <section className={styles.split} aria-labelledby="home-enoturismo-title">
      <div className={styles.text}>
        <RevealText
          as="h2"
          id="home-enoturismo-title"
          fill
          className={styles.title}
          lines={homeEnoturismo.titleLines}
        />
        <Reveal className={styles.body}>
          <Button to={homeEnoturismo.cta.to}>{homeEnoturismo.cta.label}</Button>
          <p>{homeEnoturismo.text}</p>
        </Reveal>
      </div>

      <div
        className={styles.slider}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Fotos de la bodega"
      >
        <div
          className={styles.viewport}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onPointerDown={(event) => {
            swipeX.current = event.clientX;
          }}
          onPointerUp={(event) => {
            if (swipeX.current === null) return;
            const dx = event.clientX - swipeX.current;
            swipeX.current = null;
            if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
          }}
        >
          <div className={styles.track}>
            {homeEnoturismo.slides.map((label, i) => (
              <div
                key={label}
                className={i === index ? `${styles.slide} ${styles.slideOn}` : styles.slide}
                role="group"
                aria-roledescription="foto"
                aria-label={`${i + 1} de ${total}`}
                aria-hidden={i === index ? undefined : true}
              >
                <SlideMedia n={i + 1} label={label} />
              </div>
            ))}
          </div>
          <div className={styles.dots} aria-hidden="true">
            {homeEnoturismo.slides.map((label, i) => (
              <span key={label} className={i === index ? styles.dotOn : styles.dot} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EnoturismoSplit;
