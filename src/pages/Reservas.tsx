import DiningMenu from '@/components/reservas/DiningMenu';
import Proposals from '@/components/reservas/Proposals';
import Sobremesa from '@/components/reservas/Sobremesa';
import BookingBand from '@/components/ui/BookingBand';
import { reservasBooking, reservasSobremesa } from '@/data/proposals';

/** Reservas: pinned "Sobremesa" intro, proposals, menu (once loaded) and booking. */
function Reservas() {
  return (
    <>
      <title>Restaurante | Bodega Florio</title>
      <Sobremesa {...reservasSobremesa} />
      <Proposals />
      <DiningMenu />
      <BookingBand id="reserva-mesa-title" {...reservasBooking} />
    </>
  );
}

export default Reservas;
