import { useSearchParams } from 'react-router';
import ContactChannels from '@/components/contacto/ContactChannels';
import ContactHero from '@/components/contacto/ContactHero';
import ContactMap from '@/components/contacto/ContactMap';
import ContactStrip from '@/components/contacto/ContactStrip';
import WhatsAppForm from '@/components/contacto/WhatsAppForm';
import { contactReasons } from '@/data/contact';
import type { ContactReason } from '@/types';

type ReasonId = ContactReason['id'];

const isReason = (value: string | null): value is ReasonId =>
  contactReasons.some((reason) => reason.id === value);

function Contacto() {
  const [searchParams] = useSearchParams();
  const param = searchParams.get('motivo');
  // Unknown values (including the old ?motivo=comedor) fall back to turismo.
  const initialReason: ReasonId = isReason(param) ? param : 'turismo';

  return (
    <>
      <title>Contacto | Bodega Florio</title>
      <ContactHero />
      <ContactChannels />
      <ContactMap />
      {/* Re-mount when ?motivo= changes so the preselected reason follows the URL. */}
      <WhatsAppForm key={initialReason} initialReason={initialReason} />
      <ContactStrip />
    </>
  );
}

export default Contacto;
