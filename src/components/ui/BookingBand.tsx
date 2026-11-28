import type { ReactNode } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import Reveal from '@/components/ui/Reveal';
import RevealText from '@/components/ui/RevealText';
import styles from './BookingBand.module.css';

export interface BookingColumn {
  label: string;
  content: ReactNode;
}

interface BookingBandProps {
  /** Id for the heading (the section is labelled by it). */
  id: string;
  titleLines: string[];
  columns: BookingColumn[];
}

/** Bordeaux booking band: big centered title over up to three ruled columns. */
function BookingBand({ id, titleLines, columns }: BookingBandProps) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <RevealText as="h2" id={id} className={styles.title} lines={titleLines} />
      <div className={styles.columns}>
        {columns.map(({ label, content }, i) => (
          <Reveal key={label} className={styles.col} delay={i * 120}>
            <Eyebrow as="p">{label}</Eyebrow>
            {content}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Muted line inside a column (pending data). */
export function BookingNote({ children }: { children: ReactNode }) {
  return <p className={styles.note}>{children}</p>;
}

export default BookingBand;
