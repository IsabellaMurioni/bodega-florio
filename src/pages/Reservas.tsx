import Proposals from '@/components/reservas/Proposals';
import Sobremesa from '@/components/reservas/Sobremesa';
import BookingBand from '@/components/ui/BookingBand';
import { diningProposals, reservasBooking, reservasSobremesa } from '@/data/proposals';

/** Reservas: pinned "Sobremesa" intro, the set menus and breakfast, and booking. */
function Reservas() {
  return (
    <>
      <title>Restaurante | Bodega Florio</title>
      <Sobremesa {...reservasSobremesa} />
      <Proposals
        id="propuestas-title"
        heading="Nuestras propuestas"
        lead="Más que una visita, una experiencia."
        items={diningProposals}
      />
      <BookingBand fillTitle id="reserva-mesa-title" {...reservasBooking} />
    </>
  );
}

export default Reservas;
