import Eyebrow from '@/components/ui/Eyebrow';
import RevealText from '@/components/ui/RevealText';
import styles from './ContactHero.module.css';

/** Contacto: bordeaux centered header (eyebrow, giant title, one intro line). */
function ContactHero() {
  return (
    <header className={styles.hero}>
      <Eyebrow as="p" className={styles.eyebrow}>
        Visitanos o escribinos
      </Eyebrow>
      <RevealText fill as="h1" className={styles.title} lines={['Contacto']} delay={200} />
      <p className={styles.intro}>
        Estamos en Maipú, Mendoza. Escribinos o llamanos y te ayudamos a planear tu visita o tu
        compra.
      </p>
    </header>
  );
}

export default ContactHero;
