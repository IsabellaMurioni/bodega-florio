import { useEffect, useState } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import RevealText from '@/components/ui/RevealText';
import { ChannelList } from '@/components/ui/BookingBand';
import { vinoteca } from '@/data/contact';
import { homeVinoteca } from '@/data/home';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import type { BookingChannel } from '@/types';
import VinotecaMap from './VinotecaMap';
import styles from './VinotecaSection.module.css';

/** Whether the vinoteca is open right now, by the hour in Buenos Aires. */
function isOpenNow() {
  const hour = Number(
    new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      hourCycle: 'h23',
      timeZone: 'America/Argentina/Buenos_Aires',
    }).format(new Date()),
  );
  return hour >= vinoteca.opens && hour < vinoteca.closes;
}

/**
 * Home: Vinoteca Florio in Buenos Aires. An illustrated journey from Maipú to the shop in
 * La Boca, then the same three-cell row as the booking bands: the vinoteca (address, hours,
 * open now), directions (Google Maps) and contact: one row of round icon buttons for WhatsApp,
 * Instagram and email.
 */
function VinotecaSection() {
  // The badge follows the clock: checked on render and again every minute.
  const [open, setOpen] = useState(isOpenNow);
  useEffect(() => {
    const id = window.setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const cells: BookingChannel[] = [
    {
      label: 'Vinoteca',
      icon: 'shop',
      badge: { label: open ? 'Abierto ahora' : 'Cerrado', on: open },
      lines: [vinoteca.address, vinoteca.area, vinoteca.hours],
    },
    {
      label: 'Cómo llegar',
      icon: 'pin',
      detail: 'Ver en Google Maps',
      href: vinoteca.mapsUrl,
      external: true,
    },
    {
      label: 'Contacto',
      icon: 'landline',
      stack: true,
      actions: [
        {
          label: 'WhatsApp',
          icon: 'whatsapp',
          href: buildWhatsAppUrl(
            vinoteca.whatsapp.number,
            'Hola, les escribo a la Vinoteca Florio.',
          ),
          external: true,
        },
        {
          label: `Instagram ${vinoteca.instagram.handle}`,
          icon: 'instagram',
          href: vinoteca.instagram.href,
          external: true,
        },
        { label: `Email ${vinoteca.email}`, icon: 'mail', href: `mailto:${vinoteca.email}` },
      ],
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="home-vinoteca-title">
      <header className={styles.header}>
        <Eyebrow className={styles.eyebrow}>{homeVinoteca.eyebrow}</Eyebrow>
        <RevealText
          as="h2"
          id="home-vinoteca-title"
          fill
          className={styles.title}
          lines={homeVinoteca.titleLines}
        />
      </header>

      <VinotecaMap distance={homeVinoteca.distance} />

      <ChannelList channels={cells} />
    </section>
  );
}

export default VinotecaSection;
