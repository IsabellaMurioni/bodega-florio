import type { CSSProperties, ReactNode } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import GlobeIcon from '@/components/ui/icons/GlobeIcon';
import PhoneIcon from '@/components/ui/icons/PhoneIcon';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { useReveal } from '@/hooks/useReveal';
import type { BookingChannel } from '@/types';
import styles from './BookingBand.module.css';

export interface BookingColumn {
  label: string;
  content: ReactNode;
}

interface BookingBandProps {
  /** Id for the heading (the section is labelled by it). */
  id: string;
  titleLines: string[];
  /** Ruled columns of info (Enoturismo). */
  columns?: BookingColumn[];
  /** Row of channel cells (Reservas); used instead of columns. */
  channels?: BookingChannel[];
  /** Title on a single line spanning the full width edge to edge (Reservas). */
  wideTitle?: boolean;
}

/** Bordeaux booking band: big centered title over ruled columns or large channel links. */
function BookingBand({ id, titleLines, columns, channels, wideTitle }: BookingBandProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <RevealText
        as="h2"
        id={id}
        className={[styles.title, wideTitle && styles.titleWide].filter(Boolean).join(' ')}
        lines={titleLines}
      />
      {channels ? (
        <ChannelList channels={channels} />
      ) : (
        <div className={styles.columns}>
          {columns?.map(({ label, content }, i) => (
            <Reveal key={label} className={styles.col} delay={i * 120}>
              <Eyebrow as="p">{label}</Eyebrow>
              {content}
            </Reveal>
          ))}
        </div>
      )}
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

/** Muted line inside a column (pending data). */
export function BookingNote({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

export default BookingBand;
