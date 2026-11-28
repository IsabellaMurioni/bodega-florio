import useEmblaCarousel from 'embla-carousel-react';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { experienceSteps, experienceTitle } from '@/data/experience';
import styles from './ExperienceSteps.module.css';

/** The visit, step by step: arched-photo cards. Swipeable carousel on mobile, 4 columns on desktop. */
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
          {experienceSteps.map(({ n, title, text }, i) => (
            <li key={n} className={styles.slide}>
              <Reveal delay={i * 120} className={styles.card}>
                <ImagePlaceholder label={title} ratio="3 / 4" className={styles.photo} />
                <span className={styles.number} aria-hidden="true">
                  {n}
                </span>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.text}>{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ExperienceSteps;
