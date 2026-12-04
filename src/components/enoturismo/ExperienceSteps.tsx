import useEmblaCarousel from 'embla-carousel-react';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { experienceSteps, experienceTitle } from '@/data/experience';
import styles from './ExperienceSteps.module.css';

// Step videos by position: paso-1.mp4 + paso-1-poster.webp, ... (muted loops, 3:4).
const media = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('@/assets/images/page-enoturismo/paso-*.{mp4,webp}', {
      eager: true,
      import: 'default',
    }),
  ).map(([path, url]) => [path.split('/').pop()!, url]),
);

// With reduced motion the videos stay on their poster frame.
const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * "Visitas y experiencias": four arched video cards with the step name over the bottom of the
 * video. Swipeable carousel on mobile, 4 columns on desktop. The proposals list follows it.
 */
function ExperienceSteps() {
  const [emblaRef] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    breakpoints: { '(min-width: 761px)': { active: false } },
  });

  return (
    <section className={styles.section} aria-labelledby="experiencia-title">
      <RevealText
        as="h2"
        id="experiencia-title"
        className={styles.title}
        lines={[experienceTitle]}
      />
      <div className={styles.viewport} ref={emblaRef}>
        <ol className={styles.track}>
          {experienceSteps.map(({ n, title }, i) => (
            <li key={n} className={styles.slide}>
              <Reveal delay={i * 120} className={styles.card}>
                <div className={styles.media}>
                  {media[`paso-${i + 1}.mp4`] ? (
                    <video
                      className={`${styles.photo} ${styles.video}`}
                      src={media[`paso-${i + 1}.mp4`]}
                      poster={media[`paso-${i + 1}-poster.webp`]}
                      aria-label={title}
                      autoPlay={!reduceMotion}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <ImagePlaceholder label={title} ratio="3 / 4" className={styles.photo} />
                  )}
                  <h3 className={styles.cardTitle}>{title}</h3>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSteps;
