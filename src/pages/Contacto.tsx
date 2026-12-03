import { useSearchParams } from 'react-router';
import ContactChannels from '@/components/contacto/ContactChannels';
import ContactHero from '@/components/contacto/ContactHero';
import ContactMap from '@/components/contacto/ContactMap';
import ContactStrip from '@/components/contacto/ContactStrip';
import WhatsAppForm from '@/components/contacto/WhatsAppForm';
import { parseFormReason } from '@/data/contactForm';

function Contacto() {
  const [searchParams] = useSearchParams();
  // Unknown values (including the old ?motivo=comedor) fall back to "visita".
  const initialReason = parseFormReason(searchParams.get('motivo'));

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
