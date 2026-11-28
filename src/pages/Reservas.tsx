import DiningMenu from '@/components/reservas/DiningMenu';
import Proposals from '@/components/reservas/Proposals';
import BookingBand from '@/components/ui/BookingBand';
import Button from '@/components/ui/Button';
import GrowHero from '@/components/ui/GrowHero';
import RevealText from '@/components/ui/RevealText';
import { contactReasons } from '@/data/contact';
import { reservasHero, reservasIntro, restaurantPhone } from '@/data/proposals';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import styles from './Reservas.module.css';

const comedor = contactReasons.find((reason) => reason.id === 'comedor');
const WHATSAPP_MESSAGE = 'Hola, quiero reservar una mesa en el restaurante de Bodega Florio.';

/** Reservas: hero with a growing photo, intro line, proposals, menu (once loaded) and booking. */
function Reservas() {
  return (
    <>
      <title>Reservas | Bodega Florio</title>
      <GrowHero {...reservasHero} />
      <RevealText as="p" className={styles.intro} lines={[reservasIntro]} />
      <Proposals />
      <DiningMenu />
      <BookingBand
        id="reserva-mesa-title"
        titleLines={['Reservá', 'tu mesa']}
        columns={[
          {
            label: 'Teléfono',
            content: (
              <p>
                <a href={`tel:${restaurantPhone.tel}`}>{restaurantPhone.display}</a>
              </p>
            ),
          },
          {
            label: 'WhatsApp',
            content: comedor && (
              <Button variant="white" href={buildWhatsAppUrl(comedor.whatsapp, WHATSAPP_MESSAGE)}>
                Reservar por WhatsApp
              </Button>
            ),
          },
          {
            label: 'Online',
            content: (
              <p>
                También podés reservar{' '}
                <a href={WINEOBS_URL} target="_blank" rel="noopener">
                  vía WineObs
                </a>
                .
              </p>
            ),
          },
        ]}
      />
    </>
  );
}

export default Reservas;
