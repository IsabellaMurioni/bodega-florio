import Eyebrow from '@/components/ui/Eyebrow';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import historiaPhoto from '@/assets/images/page-enoturismo/historia.webp';
import { historia } from '@/data/experience';
import styles from './Historia.module.css';

/** "Nuestra historia" (anchor #historia, linked from Home): text beside a photo. */
function Historia() {
  return (
    <section id="historia" className={styles.section} aria-labelledby="historia-title">
      <div className={styles.text}>
        <Eyebrow as="p">{historia.eyebrow}</Eyebrow>
        <RevealText
          as="h2"
          id="historia-title"
          fill
          className={styles.title}
          lines={historia.titleLines}
        />
        <div className={styles.body}>
          {historia.paragraphs.map((paragraph, i) => (
            <RevealText key={i} as="p" lines={[paragraph]} delay={150 + i * 120} />
          ))}
        </div>
      </div>
      <Reveal className={styles.media}>
        <ImagePlaceholder
          label={historia.photoLabel}
          ratio="4 / 5"
          className={styles.photo}
          src={historiaPhoto}
        />
      </Reveal>
    </section>
  );
}

export default Historia;
