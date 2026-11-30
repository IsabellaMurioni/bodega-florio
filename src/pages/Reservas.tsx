import DiningMenu from '@/components/reservas/DiningMenu';
import Proposals from '@/components/reservas/Proposals';
import Sobremesa from '@/components/reservas/Sobremesa';
import BookingBand from '@/components/ui/BookingBand';
import Button from '@/components/ui/Button';
import { contactReasons } from '@/data/contact';
import { reservasSobremesa, restaurantPhone } from '@/data/proposals';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';

const comedor = contactReasons.find((reason) => reason.id === 'comedor');
const WHATSAPP_MESSAGE = 'Hola, quiero reservar una mesa en el restaurante de Bodega Florio.';

/** Reservas: pinned "Sobremesa" intro, proposals, menu (once loaded) and booking. */
function Reservas() {
  return (
    <>
      <title>Reservas | Bodega Florio</title>
      <Sobremesa {...reservasSobremesa} />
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
