import Eyebrow from '@/components/ui/Eyebrow';
import { bodegaInstagram, emails } from '@/data/contact';
import styles from './ContactStrip.module.css';

/** Contacto: closing strip of two centered columns (Instagram, email). */
function ContactStrip() {
  return (
    <section className={styles.section} aria-label="Más canales">
      <div className={`container ${styles.grid}`}>
        <div className={styles.column}>
          <Eyebrow as="p" className={styles.label}>
            Instagram
          </Eyebrow>
          <a href={bodegaInstagram.href} target="_blank" rel="noopener" className={styles.link}>
            {bodegaInstagram.handle}
          </a>
        </div>

        <div className={styles.column}>
          <Eyebrow as="p" className={styles.label}>
            Email
          </Eyebrow>
          <a href={`mailto:${emails.minorista}`} className={styles.link}>
            {emails.minorista}
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactStrip;
