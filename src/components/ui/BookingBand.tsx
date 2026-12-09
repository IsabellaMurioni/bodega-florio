import type { CSSProperties } from 'react';
import RevealText from '@/components/ui/RevealText';
import ClockIcon from '@/components/ui/icons/ClockIcon';
import GlobeIcon from '@/components/ui/icons/GlobeIcon';
import LandlinePhoneIcon from '@/components/ui/icons/LandlinePhoneIcon';
import MailIcon from '@/components/ui/icons/MailIcon';
import PhoneIcon from '@/components/ui/icons/PhoneIcon';
import PinIcon from '@/components/ui/icons/PinIcon';
import ShopIcon from '@/components/ui/icons/ShopIcon';
import SocialIcon from '@/components/ui/icons/SocialIcon';
import WhatsAppIcon from '@/components/ui/icons/WhatsAppIcon';
import { useReveal } from '@/hooks/useReveal';
import type { BookingBandContent, BookingChannel } from '@/types';
import styles from './BookingBand.module.css';

interface BookingBandProps extends BookingBandContent {
  /** Id for the heading (the section is labelled by it). */
  id: string;
  /** Opts the title into the hover fill (R11). */
  fillTitle?: boolean;
}

/**
 * Bordeaux booking band closing a page (Enoturismo, Reservas): a one-line title spanning the
 * full width edge to edge, and a row of three channel cells.
 */
function BookingBand({ id, title, titleFit, channels, fillTitle }: BookingBandProps) {
  return (
    <section
      className={styles.section}
      aria-labelledby={id}
      style={{ '--fit': titleFit } as CSSProperties}
    >
      <RevealText fill={fillTitle} as="h2" id={id} className={styles.title} lines={[title]} />
      <ChannelList channels={channels} />
    </section>
  );
}

const CHANNEL_ICONS = {
  phone: PhoneIcon,
  landline: LandlinePhoneIcon,
  whatsapp: WhatsAppIcon,
  online: GlobeIcon,
  clock: ClockIcon,
  shop: ShopIcon,
  pin: PinIcon,
  social: SocialIcon,
};

const ACTION_ICONS = {
  whatsapp: WhatsAppIcon,
  instagram: SocialIcon,
  mail: MailIcon,
};

const newTab = (external?: boolean) => external && { target: '_blank', rel: 'noopener' };

/**
 * Channels as one row of three ruled cells, as wide as the title (stacked on mobile). A cell is
 * either one link (icon in a gold circle, name, detail, arrow) or a block with info lines and
 * its own links (pinned to the bottom, so the buttons of a row line up). The cells rise in
 * staggered on entry; on hover or focus every cell darkens and its circle fills gold (link
 * cells also slide in the arrow).
 * Reduced motion: no entry motion, hover is only the color change. Also used on its own under
 * the Home vinoteca map.
 */
export function ChannelList({ channels }: { channels: BookingChannel[] }) {
  const { ref, visible } = useReveal<HTMLUListElement>();

  return (
    <ul
      ref={ref}
      className={[styles.channels, visible && styles.visible].filter(Boolean).join(' ')}
    >
      {channels.map(({ label, icon, badge, detail, lines, actions, stack, href, external }, i) => {
        const ChannelIcon = CHANNEL_ICONS[icon];
        const body = (
          <>
            <span className={styles.channelIcon}>
              <ChannelIcon size={26} />
            </span>
            <span className={styles.channelWord}>{label}</span>
            {(badge || detail || lines) && (
              <span className={styles.channelBody}>
                {badge && (
                  <span className={`${styles.badge} ${badge.on ? styles.badgeOn : ''}`}>
                    {badge.label}
                  </span>
                )}
                {detail && <span className={styles.channelDetail}>{detail}</span>}
                {lines?.map((line) => (
                  <span key={line} className={styles.channelDetail}>
                    {line}
                  </span>
                ))}
              </span>
            )}
            {/* Pinned to the bottom of the cell, so the buttons of a row line up; with `stack`,
                one even column right under the label instead. */}
            {actions && (
              <span
                className={
                  stack ? `${styles.channelActions} ${styles.stack}` : styles.channelActions
                }
              >
                {actions.map((action) => {
                  if (action.icon) {
                    const ActionIcon = ACTION_ICONS[action.icon];
                    return (
                      <a
                        key={action.href}
                        href={action.href}
                        className={styles.channelIconButton}
                        data-magnetic
                        aria-label={action.label}
                        title={action.label}
                        {...newTab(action.external)}
                      >
                        <ActionIcon size={22} />
                      </a>
                    );
                  }
                  return (
                    <a
                      key={action.href}
                      href={action.href}
                      className={action.pill ? styles.channelPill : styles.channelAction}
                      {...newTab(action.external)}
                    >
                      {action.label}
                    </a>
                  );
                })}
              </span>
            )}
            {href && (
              <span className={styles.channelArrow} aria-hidden="true">
                ↗
              </span>
            )}
          </>
        );

        return (
          <li key={label} className={styles.channel} style={{ '--i': i } as CSSProperties}>
            {href ? (
              <a href={href} className={styles.channelLink} {...newTab(external)}>
                {body}
              </a>
            ) : (
              <div className={styles.channelLink}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default BookingBand;
