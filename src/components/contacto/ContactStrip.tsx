import Eyebrow from '@/components/ui/Eyebrow';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { bodegaInstagram, emails, vinoteca } from '@/data/contact';
import styles from './ContactStrip.module.css';

const waLink = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;

/** Contacto: closing strip of three centered columns (email, Instagram, the vinoteca). */
function ContactStrip() {
  return (
    <section className={styles.section} aria-label="Más canales">
      <div className={`container ${styles.grid}`}>
        <div className={styles.column}>
          <Eyebrow as="p" className={styles.label}>
            Email ventas
          </Eyebrow>
          <a href={`mailto:${emails.minorista}`} className={styles.link}>
            {emails.minorista}
          </a>
        </div>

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
            {vinoteca.name} · La Boca
          </Eyebrow>
          <p className={styles.text}>
            {vinoteca.address}, {vinoteca.area}
            <br />
            {vinoteca.hours}
            <br />
            {vinoteca.whatsapp.display}
          </p>
          <a
            href={waLink(vinoteca.whatsapp.number)}
            target="_blank"
            rel="noopener"
            className={styles.pill}
            aria-label={`WhatsApp de ${vinoteca.name}`}
          >
            <WhatsAppIcon size={16} />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactStrip;
