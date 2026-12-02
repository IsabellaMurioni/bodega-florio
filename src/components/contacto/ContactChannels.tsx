import { ChannelList } from '@/components/ui/BookingBand';
import { contactChannels } from '@/data/contact';
import styles from './ContactChannels.module.css';

/**
 * Contacto: the three channel cells under the title, the same ChannelList (and style) as
 * Enoturismo's booking band, on the bordeaux top block and flush with the map below.
 */
function ContactChannels() {
  return (
    <section className={styles.section} aria-label="Cómo contactarnos">
      <ChannelList channels={contactChannels} />
    </section>
  );
}

export default ContactChannels;
