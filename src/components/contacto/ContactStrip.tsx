import Eyebrow from '@/components/ui/Eyebrow';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { bodegaInstagram, contactReasons, emails } from '@/data/contact';
import styles from './ContactStrip.module.css';

const waLink = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;

// What each WhatsApp line is for, as shown in the strip.
const phoneLabels: Record<string, string> = {
  turismo: 'Visitas y restaurante',
  minorista: 'Venta y envíos a todo el país',
};

/** Contacto: closing strip of three centered columns (phones, Instagram, email). */
function ContactStrip() {
  return (
    <section className={styles.section} aria-label="Más canales">
      <div className={`container ${styles.grid}`}>
        <div className={styles.column}>
          <Eyebrow as="p" className={styles.label}>
            Teléfono
          </Eyebrow>
          {contactReasons.map((reason) => (
            <div key={reason.id} className={styles.phone}>
              <p className={styles.text}>{phoneLabels[reason.id] ?? reason.label}</p>
              <p className={styles.number}>{reason.display}</p>
              <a
                href={waLink(reason.whatsapp)}
                target="_blank"
                rel="noopener"
                className={styles.pill}
                aria-label={`WhatsApp ${phoneLabels[reason.id] ?? reason.label}`}
              >
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
            </div>
          ))}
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
