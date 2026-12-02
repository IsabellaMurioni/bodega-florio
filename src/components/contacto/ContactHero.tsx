import Eyebrow from '@/components/ui/Eyebrow';
import RevealText from '@/components/ui/RevealText';
import styles from './ContactHero.module.css';

/** Contacto: white centered header (eyebrow, giant title, one intro line). */
function ContactHero() {
  return (
    <header className={styles.hero}>
      <Eyebrow as="p">Visitanos o escribinos</Eyebrow>
      <RevealText as="h1" className={styles.title} lines={['Contacto']} delay={200} />
      <p className={styles.intro}>
        Estamos en Maipú, Mendoza. Escribinos o llamanos y te ayudamos a planear tu visita o tu
        compra.
      </p>
    </header>
  );
}

export default ContactHero;
