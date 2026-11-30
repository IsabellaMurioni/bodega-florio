import type { CSSProperties } from 'react';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import GlobeIcon from '@/components/ui/icons/GlobeIcon';
import PhoneIcon from '@/components/ui/icons/PhoneIcon';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { useReveal } from '@/hooks/useReveal';
import type { BookingBandContent, BookingChannel } from '@/types';
import styles from './BookingBand.module.css';

interface BookingBandProps extends BookingBandContent {
  /** Id for the heading (the section is labelled by it). */
  id: string;
}

/**
 * Bordeaux booking band closing a page (Enoturismo, Reservas): a one-line title spanning the
 * full width edge to edge, an optional small info line, and a row of three channel cells.
 */
function BookingBand({ id, title, titleFit, info, channels }: BookingBandProps) {
  return (
    <section
      className={styles.section}
      aria-labelledby={id}
      style={{ '--fit': titleFit } as CSSProperties}
    >
      <RevealText as="h2" id={id} className={styles.title} lines={[title]} />
      {info && (
        <Reveal>
          <p className={styles.info}>{info}</p>
        </Reveal>
      )}
      <ChannelList channels={channels} />
    </section>
  );
}

const CHANNEL_ICONS = { phone: PhoneIcon, whatsapp: WhatsAppIcon, online: GlobeIcon };

/**
 * Channels as one row of three ruled cells, as wide as the title (stacked on mobile). Each cell
 * is a link: icon in a gold circle, name, detail and arrow. The cells rise in staggered on entry;
 * on hover or focus the cell darkens, the circle fills gold and the arrow slides in.
 * Reduced motion: no entry motion, hover is only the color change.
 */
function ChannelList({ channels }: { channels: BookingChannel[] }) {
  const { ref, visible } = useReveal<HTMLUListElement>();

  return (
    <ul
      ref={ref}
      className={[styles.channels, visible && styles.visible].filter(Boolean).join(' ')}
    >
      {channels.map(({ label, detail, href, external, icon }, i) => {
        const ChannelIcon = CHANNEL_ICONS[icon];
        return (
          <li key={label} className={styles.channel} style={{ '--i': i } as CSSProperties}>
            <a
              href={href}
              className={styles.channelLink}
              {...(external && { target: '_blank', rel: 'noopener' })}
            >
              <span className={styles.channelIcon}>
                <ChannelIcon size={26} />
              </span>
              <span className={styles.channelWord}>{label}</span>
              <span className={styles.channelDetail}>{detail}</span>
              <span className={styles.channelArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default BookingBand;
