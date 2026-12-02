import type { ComponentType, CSSProperties, ReactNode } from 'react';
import type { IconProps } from '@/components/ui/icons/Icon';
import PhoneIcon from '@/components/ui/icons/PhoneIcon';
import PinIcon from '@/components/ui/icons/PinIcon';
import ShopIcon from '@/components/ui/icons/ShopIcon';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { contactReasons, locations } from '@/data/contact';
import { useReveal } from '@/hooks/useReveal';
import { BODEGA_MAPS_URL } from '@/services/links';
import type { ContactReason } from '@/types';
import Pending from './Pending';
import styles from './ContactCards.module.css';

const bodega = locations[0];
const waLink = (number: string) => `https://wa.me/${number.replace(/\D/g, '')}`;

interface CardProps {
  icon: ComponentType<IconProps>;
  title: string;
  /** Big Krylon line: the phone number, or the place. */
  headline: string;
  children: ReactNode;
  actions: ReactNode;
  index: number;
}

function Card({ icon: CardIcon, title, headline, children, actions, index }: CardProps) {
  return (
    <li className={styles.card} style={{ '--i': index } as CSSProperties}>
      <span className={styles.icon}>
        <CardIcon size={24} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.headline}>{headline}</p>
      <div className={styles.text}>{children}</div>
      <div className={styles.actions}>{actions}</div>
    </li>
  );
}

function PhonePills({ reason }: { reason: ContactReason }) {
  return (
    <>
      <a href={`tel:${reason.whatsapp}`} className={styles.pill}>
        <PhoneIcon size={16} />
        Llamar
      </a>
      <a href={waLink(reason.whatsapp)} target="_blank" rel="noopener" className={styles.pill}>
        <WhatsAppIcon size={16} />
        WhatsApp
      </a>
    </>
  );
}

/**
 * Contacto: three equal cards (visits and restaurant, sales and shipping, the winery). On hover
 * or focus a card fills bordeaux, its icon circle turns gold and the pills invert. They rise in
 * staggered on entry (none with reduced motion). Stacked on mobile.
 */
function ContactCards() {
  const { ref, visible } = useReveal<HTMLUListElement>();
  const turismo = contactReasons.find((reason) => reason.id === 'turismo');
  const minorista = contactReasons.find((reason) => reason.id === 'minorista');

  return (
    <section className={styles.section} aria-label="Cómo contactarnos">
      <ul
        ref={ref}
        className={['container', styles.grid, visible && styles.visible].filter(Boolean).join(' ')}
      >
        {turismo && (
          <Card
            icon={PhoneIcon}
            title="Visitas y restaurante"
            headline={turismo.display}
            actions={<PhonePills reason={turismo} />}
            index={0}
          >
            Tours, degustaciones y reservas en el restaurante.
          </Card>
        )}

        {minorista && (
          <Card
            icon={ShopIcon}
            title="Venta y envíos"
            headline={minorista.display}
            actions={<PhonePills reason={minorista} />}
            index={1}
          >
            Hacemos envíos a todo el país.
          </Card>
        )}

        <Card
          icon={PinIcon}
          title="La bodega"
          headline="Maipú, Mendoza"
          actions={
            <a href={BODEGA_MAPS_URL} target="_blank" rel="noopener" className={styles.pill}>
              Cómo llegar <span aria-hidden="true">↗</span>
            </a>
          }
          index={2}
        >
          {bodega.address}, {bodega.city}
          <Pending className={styles.pending} />
          <br />
          {bodega.hours}
          <Pending className={styles.pending} />
        </Card>
      </ul>
    </section>
  );
}

export default ContactCards;
