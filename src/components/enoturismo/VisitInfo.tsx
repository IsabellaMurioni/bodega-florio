import BookingBand from '@/components/ui/BookingBand';
import { enoturismoBooking } from '@/data/experience';

/** Horarios y reserva: edge-to-edge title, hours line and the three booking channels. */
function VisitInfo() {
  return <BookingBand id="visita-title" {...enoturismoBooking} />;
}

export default VisitInfo;
