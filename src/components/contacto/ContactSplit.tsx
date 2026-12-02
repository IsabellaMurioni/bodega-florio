import type { ComponentType, CSSProperties, ReactNode } from 'react';
import ClockIcon from '@/components/ui/icons/ClockIcon';
import GlobeIcon from '@/components/ui/icons/GlobeIcon';
import type { IconProps } from '@/components/ui/icons/Icon';
import PhoneIcon from '@/components/ui/icons/PhoneIcon';
import PinIcon from '@/components/ui/icons/PinIcon';
import ShopIcon from '@/components/ui/icons/ShopIcon';
import SocialIcon from '@/components/ui/icons/SocialIcon';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { contactReasons, emails, locations, vinoteca } from '@/data/contact';
import { useReveal } from '@/hooks/useReveal';
import { BODEGA_MAPS_URL, INSTAGRAM_VINOTECA_URL } from '@/services/links';
import type { ContactReason } from '@/types';
import styles from './ContactSplit.module.css';

const bodega = locations[0];

// Same place as the "Cómo llegar" link, as a keyless Google Maps embed.
const mapQuery = new URL(BODEGA_MAPS_URL).searchParams.get('query') ?? 'Bodega Florio Maipú';
const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

/** Address and hours still to be confirmed with the winery; marked only in dev. */
function Pending() {
  if (!import.meta.env.DEV) return null;
  return <span className={styles.pending}> (a confirmar)</span>;
}

const waLink = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;

interface RowProps {
  icon: ComponentType<IconProps>;
  title: string;
  children: ReactNode;
  index: number;
}

/** One ruled row: icon in a gold circle, a Krylon name and its details/links. */
function Row({ icon: RowIcon, title, children, index }: RowProps) {
  return (
    <li className={styles.row} style={{ '--i': index } as CSSProperties}>
      <span className={styles.icon}>
        <RowIcon size={24} />
      </span>
      <div className={styles.rowBody}>
        <h3 className={styles.rowTitle}>{title}</h3>
        {children}
      </div>
    </li>
  );
}

function PhoneActions({ reason }: { reason: ContactReason }) {
  return (
    <>
      <p className={styles.phone}>{reason.display}</p>
      <div className={styles.actions}>
        <a href={`tel:${reason.whatsapp}`} className={styles.pill}>
          <PhoneIcon size={16} />
          Llamar
        </a>
        <a href={waLink(reason.whatsapp)} target="_blank" rel="noopener" className={styles.pill}>
          <WhatsAppIcon size={16} />
          WhatsApp
        </a>
      </div>
    </>
  );
}

/**
 * Contacto: the bodega map on the left (bordeaux-tinted Google Maps embed) and, on a bordeaux
 * panel at the right, every way to reach us as ruled rows (BookingBand cell style), plus the
 * Buenos Aires vinoteca. Stacks on mobile, map first. Rows rise in staggered on entry
 * (none with reduced motion).
 */
function ContactSplit() {
  const { ref, visible } = useReveal<HTMLElement>();
  const turismo = contactReasons.find((reason) => reason.id === 'turismo');
  const minorista = contactReasons.find((reason) => reason.id === 'minorista');

  return (
    <section
      ref={ref}
      className={[styles.section, visible && styles.visible].filter(Boolean).join(' ')}
      aria-label="Dónde encontrarnos y cómo contactarnos"
    >
      <div className={styles.mapCol}>
        <iframe
          className={styles.map}
          src={MAP_EMBED_URL}
          title="Mapa: Bodega Florio en Maipú, Mendoza"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <a href={BODEGA_MAPS_URL} target="_blank" rel="noopener" className={styles.directions}>
          Cómo llegar <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className={styles.panel}>
        <ul className={styles.list}>
          <Row icon={PinIcon} title="La bodega" index={0}>
            <p className={styles.detail}>
              {bodega.address}, {bodega.city}
              <Pending />
            </p>
            {bodega.hours && (
              <p className={`${styles.detail} ${styles.withIcon}`}>
                <ClockIcon size={16} />
                <span>
                  {bodega.hours}
                  <Pending />
                </span>
              </p>
            )}
          </Row>

          {turismo && (
            <Row icon={PhoneIcon} title={turismo.label} index={1}>
              <PhoneActions reason={turismo} />
            </Row>
          )}

          {minorista && (
            <Row icon={ShopIcon} title="Venta minorista" index={2}>
              <p className={styles.detail}>Hacemos envíos a todo el país</p>
              <PhoneActions reason={minorista} />
            </Row>
          )}

          <Row icon={GlobeIcon} title="Email ventas" index={3}>
            <a href={`mailto:${emails.minorista}`} className={styles.link}>
              {emails.minorista}
            </a>
          </Row>

          <Row icon={SocialIcon} title="Instagram" index={4}>
            <a href={INSTAGRAM_VINOTECA_URL} target="_blank" rel="noopener" className={styles.link}>
              {vinoteca.instagram.handle}
            </a>
          </Row>
        </ul>

        <div className={styles.vinoteca} style={{ '--i': 5 } as CSSProperties}>
          <h3 className={styles.vinotecaTitle}>Vinoteca Florio — La Boca, Buenos Aires</h3>
          <p className={styles.detail}>
            {vinoteca.address}, {vinoteca.area}
          </p>
          <p className={styles.detail}>{vinoteca.hours}</p>
          <div className={styles.actions}>
            <a
              href={waLink(vinoteca.whatsapp.number)}
              target="_blank"
              rel="noopener"
              className={styles.pill}
            >
              <WhatsAppIcon size={16} />
              WhatsApp {vinoteca.whatsapp.display}
            </a>
            <a href={vinoteca.mapsUrl} target="_blank" rel="noopener" className={styles.link}>
              Cómo llegar ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSplit;
