import BookingBand, { BookingNote } from '@/components/ui/BookingBand';
import Button from '@/components/ui/Button';
import { contactReasons } from '@/data/contact';
import { visitHours } from '@/data/experience';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';

const turismo = contactReasons.find((reason) => reason.id === 'turismo');
const WHATSAPP_MESSAGE = 'Hola, quiero reservar una visita a Bodega Florio.';

/** Horarios y reserva: hours, languages, duration/price (pending) and the booking channels. */
function VisitInfo() {
  return (
    <BookingBand
      id="visita-title"
      titleLines={['Horarios', 'y reserva']}
      columns={[
        {
          label: 'Horarios',
          content: (
            <>
              <p>{visitHours.days}</p>
              <p>{visitHours.languages}</p>
              <BookingNote>(domingo: a confirmar)</BookingNote>
            </>
          ),
        },
        {
          label: 'Duración y precio',
          content: <BookingNote>A confirmar</BookingNote>,
        },
        {
          label: 'Reservá tu visita',
          content: (
            <>
              {turismo && (
                <>
                  <Button
                    variant="white"
                    href={buildWhatsAppUrl(turismo.whatsapp, WHATSAPP_MESSAGE)}
                  >
                    Reservar por WhatsApp
                  </Button>
                  <p>
                    {turismo.label}: <a href={`tel:${turismo.whatsapp}`}>{turismo.whatsapp}</a>
                  </p>
                </>
              )}
              <p>
                También podés reservar online{' '}
                <a href={WINEOBS_URL} target="_blank" rel="noopener">
                  vía WineObs
                </a>
                .
              </p>
            </>
          ),
        },
      ]}
    />
  );
}

export default VisitInfo;
