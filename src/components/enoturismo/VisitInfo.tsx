import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { contactReasons } from '@/data/contact';
import { visitHours } from '@/data/experience';
import { WINEOBS_URL } from '@/services/links';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import styles from './VisitInfo.module.css';

const turismo = contactReasons.find((reason) => reason.id === 'turismo');
const WHATSAPP_MESSAGE = 'Hola, quiero reservar una visita a Bodega Florio.';

/** Horarios y reserva: hours, languages, duration/price (pending) and the booking channels. */
function VisitInfo() {
  return (
    <section className={styles.section} aria-labelledby="visita-title">
      <RevealText
        as="h2"
        id="visita-title"
        className={styles.title}
        lines={['Horarios', 'y reserva']}
      />

      <div className={styles.columns}>
        <Reveal className={styles.col}>
          <Eyebrow as="p">Horarios</Eyebrow>
          <p>{visitHours.days}</p>
          <p>{visitHours.languages}</p>
          <p className={styles.note}>(domingo: a confirmar)</p>
        </Reveal>

        <Reveal className={styles.col} delay={120}>
          <Eyebrow as="p">Duración y precio</Eyebrow>
          <p className={styles.note}>A confirmar</p>
        </Reveal>

        <Reveal className={styles.col} delay={240}>
          <Eyebrow as="p">Reservá tu visita</Eyebrow>
          {turismo && (
            <>
              <Button variant="white" href={buildWhatsAppUrl(turismo.whatsapp, WHATSAPP_MESSAGE)}>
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
        </Reveal>
      </div>
    </section>
  );
}

export default VisitInfo;
