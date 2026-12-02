import { useSearchParams } from 'react-router';
import ContactSplit from '@/components/contacto/ContactSplit';
import WhatsAppForm from '@/components/contacto/WhatsAppForm';
import GrowHero from '@/components/ui/GrowHero';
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
      <GrowHero eyebrow="Visitanos o escribinos" title="Contacto" />
      <ContactSplit />
      {/* Re-mount when ?motivo= changes so the preselected reason follows the URL. */}
      <WhatsAppForm key={initialReason} initialReason={initialReason} />
    </>
  );
}

export default Contacto;
