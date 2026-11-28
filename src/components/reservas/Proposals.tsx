import Button from '@/components/ui/Button';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import { contactReasons } from '@/data/contact';
import { proposals } from '@/data/proposals';
import { buildWhatsAppUrl } from '@/services/whatsapp';
import styles from './Proposals.module.css';

const turismo = contactReasons.find((reason) => reason.id === 'turismo');

/** The proposals as large alternating rows: photo on one side, text and "Reservar" on the other. */
function Proposals() {
  return (
    <section className={styles.section} aria-labelledby="propuestas-title">
      <RevealText
        as="h2"
        id="propuestas-title"
        className={styles.heading}
        lines={['Nuestras propuestas']}
      />

      <ol className={styles.list}>
        {proposals.map(({ id, title, summary, includes, duration, price }, index) => (
          <li key={id} className={styles.row}>
            <Reveal className={styles.media}>
              <ImagePlaceholder label={title} ratio="4 / 3" className={styles.photo} />
            </Reveal>

            <div className={styles.body}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <RevealText as="h3" className={styles.title} lines={[title]} />
              <Reveal className={styles.details}>
                <p className={styles.summary}>{summary}</p>
                {includes.length > 0 && (
                  <ul className={styles.includes}>
                    {includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {(duration || price) && (
                  <p className={styles.meta}>{[duration, price].filter(Boolean).join(' · ')}</p>
                )}
                {turismo && (
                  <Button
                    href={buildWhatsAppUrl(turismo.whatsapp, `Hola, quiero reservar: ${title}.`)}
                  >
                    Reservar
                  </Button>
                )}
              </Reveal>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Proposals;
