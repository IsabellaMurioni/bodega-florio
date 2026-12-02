import { locations } from '@/data/contact';
import { useReveal } from '@/hooks/useReveal';
import { BODEGA_MAPS_URL } from '@/services/links';
import Pending from './Pending';
import styles from './ContactMap.module.css';

const bodega = locations[0];

// Same place as the "Cómo llegar" link, as a keyless Google Maps embed.
const mapQuery = new URL(BODEGA_MAPS_URL).searchParams.get('query') ?? 'Bodega Florio Maipú';
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

/**
 * Contacto: full-bleed band with the bodega map (bordeaux-tinted Google Maps embed) and a white
 * card floating over its lower center. On mobile the card sits below the map.
 */
function ContactMap() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section} aria-label="Mapa de la bodega">
      <iframe
        className={styles.map}
        src={MAP_EMBED_URL}
        title="Mapa: Bodega Florio en Maipú, Mendoza"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div ref={ref} className={[styles.card, visible && styles.visible].filter(Boolean).join(' ')}>
        <h2 className={styles.title}>Bodega Florio</h2>
        <p className={styles.address}>
          {bodega.address}, {bodega.city}
          <Pending />
        </p>
        <a href={BODEGA_MAPS_URL} target="_blank" rel="noopener" className={styles.pill}>
          Cómo llegar <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}

export default ContactMap;
